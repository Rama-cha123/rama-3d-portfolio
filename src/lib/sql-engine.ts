/**
 * Safe, isolated, read-only in-memory SQL query evaluator for the portfolio SQL Playground.
 * Supports SELECT, FROM, INNER/LEFT JOIN ... ON ..., WHERE, GROUP BY, HAVING,
 * ORDER BY, LIMIT, CTEs (WITH ... AS (...)), aggregates (COUNT, SUM, AVG, MIN, MAX, ROUND),
 * and window functions (ROW_NUMBER, RANK, SUM() OVER (PARTITION BY ... ORDER BY ...)).
 */

import { customersTable, ordersTable, productsTable } from "@/data/analytics";

export type SqlRow = Record<string, string | number | null>;

export interface SqlExecutionResult {
  columns: string[];
  rows: SqlRow[];
  executionMs: number;
  error?: string;
}

type TableMap = Record<string, SqlRow[]>;

const BASE_TABLES: TableMap = {
  orders: ordersTable as unknown as SqlRow[],
  customers: customersTable as unknown as SqlRow[],
  products: productsTable as unknown as SqlRow[],
};

const BLOCKED_KEYWORDS =
  /\b(INSERT|UPDATE|DELETE|DROP|ALTER|TRUNCATE|CREATE|REPLACE|ATTACH|PRAGMA|GRANT|REVOKE)\b/i;

function splitTopLevel(input: string, delimiter: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let inQuote = false;
  let quoteChar = "";
  let current = "";
  for (let i = 0; i < input.length; i++) {
    const ch = input[i]!;
    if (inQuote) {
      current += ch;
      if (ch === quoteChar && input[i - 1] !== "\\") inQuote = false;
      continue;
    }
    if (ch === "'" || ch === '"') {
      inQuote = true;
      quoteChar = ch;
      current += ch;
      continue;
    }
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);

    if (
      depth === 0 &&
      input.slice(i, i + delimiter.length).toLowerCase() === delimiter.toLowerCase()
    ) {
      parts.push(current.trim());
      current = "";
      i += delimiter.length - 1;
      continue;
    }
    current += ch;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function resolveField(row: SqlRow, token: string): string | number | null {
  const clean = token.trim();
  if (/^'.*'$/.test(clean) || /^".*"$/.test(clean)) {
    return clean.slice(1, -1);
  }
  if (/^-?\d+(\.\d+)?$/.test(clean)) {
    return Number(clean);
  }
  if (clean in row) return row[clean] ?? null;
  const dotIdx = clean.indexOf(".");
  if (dotIdx !== -1) {
    if (clean in row) return row[clean] ?? null;
    const bare = clean.slice(dotIdx + 1);
    if (bare in row) return row[bare] ?? null;
  }
  return null;
}

function evalCondition(row: SqlRow, expr: string): boolean {
  const trimmed = expr.trim();
  if (!trimmed) return true;

  const orParts = splitTopLevel(trimmed, " OR ");
  if (orParts.length > 1) return orParts.some((p) => evalCondition(row, p));

  const andParts = splitTopLevel(trimmed, " AND ");
  if (andParts.length > 1) return andParts.every((p) => evalCondition(row, p));

  if (trimmed.startsWith("(") && trimmed.endsWith(")")) {
    return evalCondition(row, trimmed.slice(1, -1));
  }

  const inMatch = trimmed.match(/^(.+?)\s+IN\s*\((.+)\)$/i);
  if (inMatch) {
    const left = resolveField(row, inMatch[1]!);
    const items = splitTopLevel(inMatch[2]!, ",").map((x) => resolveField(row, x));
    return items.some((x) => x === left);
  }

  const likeMatch = trimmed.match(/^(.+?)\s+LIKE\s+(.+)$/i);
  if (likeMatch) {
    const left = String(resolveField(row, likeMatch[1]!) ?? "");
    const pattern = String(resolveField(row, likeMatch[2]!) ?? "")
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      .replace(/%/g, ".*")
      .replace(/_/g, ".");
    return new RegExp(`^${pattern}$`, "i").test(left);
  }

  const cmpMatch = trimmed.match(/^(.+?)\s*(>=|<=|!=|<>|=|>|<)\s*(.+)$/);
  if (!cmpMatch) {
    throw new Error(`Unsupported WHERE condition: "${trimmed}"`);
  }
  const left = resolveField(row, cmpMatch[1]!);
  const op = cmpMatch[2]!;
  const right = resolveField(row, cmpMatch[3]!);

  if (left === null || right === null) {
    if (op === "=" || op === ("==" as string)) return left === right;
    if (op === "!=" || op === "<>") return left !== right;
    return false;
  }

  switch (op) {
    case "=":
      return left === right;
    case "!=":
    case "<>":
      return left !== right;
    case ">":
      return Number(left) > Number(right);
    case ">=":
      return typeof left === "string" && typeof right === "string"
        ? left >= right
        : Number(left) >= Number(right);
    case "<":
      return Number(left) < Number(right);
    case "<=":
      return typeof left === "string" && typeof right === "string"
        ? left <= right
        : Number(left) <= Number(right);
    default:
      return false;
  }
}

interface ParsedOrder {
  field: string;
  dir: "ASC" | "DESC";
}

function parseOrderBy(clause: string): ParsedOrder[] {
  return splitTopLevel(clause, ",").map((item) => {
    const m = item.trim().match(/^(.+?)(?:\s+(ASC|DESC))?$/i);
    return {
      field: (m?.[1] ?? item).trim(),
      dir: (m?.[2]?.toUpperCase() as "ASC" | "DESC" | undefined) ?? "ASC",
    };
  });
}

function sortRows(rows: SqlRow[], orders: ParsedOrder[]): SqlRow[] {
  if (orders.length === 0) return rows;
  return [...rows].sort((a, b) => {
    for (const o of orders) {
      const va = resolveField(a, o.field);
      const vb = resolveField(b, o.field);
      if (va === vb) continue;
      if (va === null) return 1;
      if (vb === null) return -1;
      const cmp =
        typeof va === "number" && typeof vb === "number"
          ? va - vb
          : String(va).localeCompare(String(vb));
      if (cmp !== 0) return o.dir === "DESC" ? -cmp : cmp;
    }
    return 0;
  });
}

function computeAggregate(groupRows: SqlRow[], expr: string): number | string | null {
  const clean = expr.trim();
  const roundMatch = clean.match(/^ROUND\((.+),\s*(\d+)\)$/i);
  if (roundMatch) {
    const inner = computeAggregate(groupRows, roundMatch[1]!);
    const digits = Number(roundMatch[2]!);
    if (typeof inner === "number") {
      const factor = 10 ** digits;
      return Math.round(inner * factor) / factor;
    }
    return inner;
  }

  const fnMatch = clean.match(/^(COUNT|SUM|AVG|MIN|MAX)\((.+)\)$/i);
  if (fnMatch) {
    const fn = fnMatch[1]!.toUpperCase();
    const arg = fnMatch[2]!.trim();
    if (fn === "COUNT") {
      if (arg === "*") return groupRows.length;
      const distinctMatch = arg.match(/^DISTINCT\s+(.+)$/i);
      if (distinctMatch) {
        const vals = new Set(
          groupRows.map((r) => resolveField(r, distinctMatch[1]!)).filter((v) => v !== null),
        );
        return vals.size;
      }
      return groupRows.filter((r) => resolveField(r, arg) !== null).length;
    }
    const nums = groupRows
      .map((r) => resolveField(r, arg))
      .filter((v): v is number => typeof v === "number" && !Number.isNaN(v));
    if (nums.length === 0) return 0;
    if (fn === "SUM") return nums.reduce((a, b) => a + b, 0);
    if (fn === "AVG") return nums.reduce((a, b) => a + b, 0) / nums.length;
    if (fn === "MIN") return Math.min(...nums);
    if (fn === "MAX") return Math.max(...nums);
  }

  return resolveField(groupRows[0] ?? {}, clean);
}

function hasAggregate(selectItems: string[]): boolean {
  return selectItems.some(
    (item) => /\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(item) && !/\bOVER\s*\(/i.test(item),
  );
}

function normalizeWhitespace(sql: string): string {
  let out = "";
  let inQuote = false;
  let quoteChar = "";
  let prevSpace = false;
  for (let i = 0; i < sql.length; i++) {
    const ch = sql[i]!;
    if (inQuote) {
      out += ch;
      if (ch === quoteChar && sql[i - 1] !== "\\") inQuote = false;
      prevSpace = false;
      continue;
    }
    if (ch === "'" || ch === '"') {
      inQuote = true;
      quoteChar = ch;
      out += ch;
      prevSpace = false;
      continue;
    }
    if (/\s/.test(ch)) {
      if (!prevSpace) out += " ";
      prevSpace = true;
    } else {
      out += ch;
      prevSpace = false;
    }
  }
  return out.trim();
}

function executeSelect(rawQuery: string, tables: TableMap): { columns: string[]; rows: SqlRow[] } {
  const q = normalizeWhitespace(rawQuery).replace(/;+\s*$/, "");

  // Keyword clause splitter at top-level parentheses
  const clauseRegex = /\b(SELECT|FROM|WHERE|GROUP\s+BY|HAVING|ORDER\s+BY|LIMIT)\b/gi;
  const matches: { kw: string; index: number; end: number }[] = [];
  let depth = 0;
  let inQuote = false;
  let quoteChar = "";

  for (let i = 0; i < q.length; i++) {
    const ch = q[i]!;
    if (inQuote) {
      if (ch === quoteChar && q[i - 1] !== "\\") inQuote = false;
      continue;
    }
    if (ch === "'" || ch === '"') {
      inQuote = true;
      quoteChar = ch;
      continue;
    }
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (depth === 0) {
      clauseRegex.lastIndex = i;
      const m = clauseRegex.exec(q);
      if (m && m.index === i) {
        matches.push({
          kw: m[1]!.replace(/\s+/g, " ").toUpperCase(),
          index: i,
          end: i + m[0].length,
        });
        i = i + m[0].length - 1;
      }
    }
  }

  const sections: Record<string, string> = {};
  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i]!;
    const next = matches[i + 1];
    sections[cur.kw] = q.slice(cur.end, next ? next.index : q.length).trim();
  }

  if (!sections["SELECT"] || !sections["FROM"]) {
    throw new Error("Query must include SELECT and FROM clauses.");
  }

  // Parse FROM + JOINs
  const fromStr = sections["FROM"]!;
  const joinParts = splitTopLevel(fromStr, " JOIN ");
  const baseMatch = joinParts[0]!
    .replace(/\b(INNER|LEFT)\s*$/i, "")
    .trim()
    .match(/^([a-zA-Z_][\w]*)(?:\s+(?:AS\s+)?([a-zA-Z_][\w]*))?$/i);
  if (!baseMatch) throw new Error(`Invalid FROM table: "${joinParts[0]}"`);

  const baseName = baseMatch[1]!.toLowerCase();
  const baseAlias = baseMatch[2] ?? baseName;
  const baseData = tables[baseName];
  if (!baseData) {
    throw new Error(
      `Unknown table "${baseMatch[1]}". Available tables: ${Object.keys(tables).join(", ")}`,
    );
  }

  let workingRows: SqlRow[] = baseData.map((r) => {
    const prefixed: SqlRow = { ...r };
    for (const [k, v] of Object.entries(r)) {
      prefixed[`${baseAlias}.${k}`] = v;
    }
    return prefixed;
  });

  for (let j = 1; j < joinParts.length; j++) {
    const rawJoin = joinParts[j]!.replace(/\b(INNER|LEFT)\s*$/i, "").trim();
    const jm = rawJoin.match(/^([a-zA-Z_][\w]*)(?:\s+(?:AS\s+)?([a-zA-Z_][\w]*))?\s+ON\s+(.+)$/i);
    if (!jm) throw new Error(`Invalid JOIN syntax near "${rawJoin}"`);
    const jTableName = jm[1]!.toLowerCase();
    const jAlias = jm[2] ?? jTableName;
    const jRows = tables[jTableName];
    if (!jRows) throw new Error(`Unknown joined table "${jm[1]}"`);
    const onParts = jm[3]!.split("=").map((s) => s.trim());
    if (onParts.length !== 2) throw new Error(`Unsupported ON clause: "${jm[3]}"`);
    const [leftCol, rightCol] = onParts as [string, string];

    const nextRows: SqlRow[] = [];
    for (const leftRow of workingRows) {
      for (const rightRow of jRows) {
        const rightPrefixed: SqlRow = {};
        for (const [k, v] of Object.entries(rightRow)) {
          rightPrefixed[`${jAlias}.${k}`] = v;
        }
        const lv = resolveField(leftRow, leftCol) ?? resolveField(rightPrefixed, leftCol);
        const rv = resolveField(rightPrefixed, rightCol) ?? resolveField(leftRow, rightCol);
        if (lv !== null && lv === rv) {
          nextRows.push({ ...leftRow, ...rightRow, ...rightPrefixed });
        }
      }
    }
    workingRows = nextRows;
  }

  // WHERE
  if (sections["WHERE"]) {
    const whereExpr = sections["WHERE"]!;
    workingRows = workingRows.filter((r) => evalCondition(r, whereExpr));
  }

  // SELECT expressions
  const rawSelectItems = splitTopLevel(sections["SELECT"]!, ",");
  const selectSpecs = rawSelectItems.map((raw) => {
    const asMatch = raw.match(/^(.+?)\s+AS\s+([a-zA-Z_][\w]*)$/i);
    if (asMatch) {
      return { expr: asMatch[1]!.trim(), alias: asMatch[2]!.trim() };
    }
    const bare = raw.trim();
    const dotIdx = bare.indexOf(".");
    return {
      expr: bare,
      alias: dotIdx !== -1 ? bare.slice(dotIdx + 1) : bare,
    };
  });

  // GROUP BY or Aggregate
  const groupByCols = sections["GROUP BY"]
    ? splitTopLevel(sections["GROUP BY"]!, ",").map((s) => s.trim())
    : [];

  let resultRows: SqlRow[] = [];

  if (groupByCols.length > 0 || hasAggregate(rawSelectItems)) {
    const groups = new Map<string, SqlRow[]>();
    if (groupByCols.length === 0) {
      groups.set("__all__", workingRows);
    } else {
      for (const r of workingRows) {
        const key = groupByCols.map((col) => String(resolveField(r, col) ?? "")).join("||");
        const bucket = groups.get(key) ?? [];
        bucket.push(r);
        groups.set(key, bucket);
      }
    }

    for (const groupRows of groups.values()) {
      const outRow: SqlRow = {};
      for (const spec of selectSpecs) {
        if (spec.expr === "*") {
          Object.assign(outRow, groupRows[0]);
        } else {
          outRow[spec.alias] = computeAggregate(groupRows, spec.expr);
        }
      }
      resultRows.push(outRow);
    }

    if (sections["HAVING"]) {
      const havingExpr = sections["HAVING"]!;
      resultRows = resultRows.filter((r) => evalCondition(r, havingExpr));
    }
  } else {
    // Non-aggregated projection + possible window functions
    const windowSpecs = selectSpecs.filter((s) => /\bOVER\s*\(/i.test(s.expr));
    const regularSpecs = selectSpecs.filter((s) => !/\bOVER\s*\(/i.test(s.expr));

    resultRows = workingRows.map((r) => {
      const out: SqlRow = {};
      for (const spec of regularSpecs) {
        if (spec.expr === "*") {
          for (const [k, v] of Object.entries(r)) {
            if (!k.includes(".")) out[k] = v;
          }
        } else {
          out[spec.alias] = resolveField(r, spec.expr);
        }
      }
      return out;
    });

    // Apply window functions on resultRows + workingRows alignment
    if (windowSpecs.length > 0) {
      // Keep original reference for field lookup during window calculation
      const paired = workingRows.map((src, idx) => ({ src, out: resultRows[idx]! }));

      for (const ws of windowSpecs) {
        const wm = ws.expr.match(/^(ROW_NUMBER|RANK|SUM)\(([^)]*)\)\s+OVER\s*\(([^)]*)\)$/i);
        if (!wm) throw new Error(`Unsupported window function: "${ws.expr}"`);
        const fn = wm[1]!.toUpperCase();
        const arg = wm[2]!.trim();
        const overBody = wm[3]!.trim();

        const partMatch = overBody.match(/PARTITION\s+BY\s+(.+?)(?=\s+ORDER\s+BY|$)/i);
        const orderMatch = overBody.match(/ORDER\s+BY\s+(.+)$/i);
        const partCols = partMatch ? splitTopLevel(partMatch[1]!, ",").map((s) => s.trim()) : [];
        const orderSpecs = orderMatch ? parseOrderBy(orderMatch[1]!) : [];

        const partitions = new Map<string, typeof paired>();
        for (const item of paired) {
          const pKey =
            partCols.length === 0
              ? "__all__"
              : partCols.map((c) => String(resolveField(item.src, c) ?? "")).join("||");
          const list = partitions.get(pKey) ?? [];
          list.push(item);
          partitions.set(pKey, list);
        }

        for (const list of partitions.values()) {
          if (orderSpecs.length > 0) {
            list.sort((a, b) => {
              for (const o of orderSpecs) {
                const va = resolveField(a.src, o.field);
                const vb = resolveField(b.src, o.field);
                if (va === vb) continue;
                if (va === null) return 1;
                if (vb === null) return -1;
                const cmp =
                  typeof va === "number" && typeof vb === "number"
                    ? va - vb
                    : String(va).localeCompare(String(vb));
                if (cmp !== 0) return o.dir === "DESC" ? -cmp : cmp;
              }
              return 0;
            });
          }

          if (fn === "ROW_NUMBER") {
            list.forEach((item, idx) => {
              item.out[ws.alias] = idx + 1;
            });
          } else if (fn === "RANK") {
            let lastVal: string | null = null;
            let lastRank = 1;
            list.forEach((item, idx) => {
              const sig = orderSpecs.map((o) => String(resolveField(item.src, o.field))).join("|");
              if (idx > 0 && sig === lastVal) {
                item.out[ws.alias] = lastRank;
              } else {
                lastRank = idx + 1;
                lastVal = sig;
                item.out[ws.alias] = lastRank;
              }
            });
          } else if (fn === "SUM") {
            if (orderSpecs.length > 0) {
              let running = 0;
              for (const item of list) {
                running += Number(resolveField(item.src, arg) ?? 0);
                item.out[ws.alias] = running;
              }
            } else {
              const total = list.reduce(
                (acc, item) => acc + Number(resolveField(item.src, arg) ?? 0),
                0,
              );
              for (const item of list) {
                item.out[ws.alias] = total;
              }
            }
          }
        }
      }
      resultRows = paired.map((p) => p.out);
    }
  }

  // ORDER BY
  if (sections["ORDER BY"]) {
    resultRows = sortRows(resultRows, parseOrderBy(sections["ORDER BY"]!));
  }

  // LIMIT
  if (sections["LIMIT"]) {
    const n = Number.parseInt(sections["LIMIT"]!, 10);
    if (!Number.isNaN(n) && n >= 0) {
      resultRows = resultRows.slice(0, n);
    }
  }

  const columns =
    selectSpecs.some((s) => s.expr === "*") && resultRows[0]
      ? Object.keys(resultRows[0])
      : selectSpecs.map((s) => s.alias);

  return { columns, rows: resultRows };
}

export function executeReadOnlySql(query: string): SqlExecutionResult {
  const start = performance.now();
  const trimmed = query.trim();
  if (!trimmed) {
    return { columns: [], rows: [], executionMs: 0, error: "Enter a SELECT or WITH query to run." };
  }
  if (BLOCKED_KEYWORDS.test(trimmed)) {
    return {
      columns: [],
      rows: [],
      executionMs: 0,
      error:
        "Read-only playground: write/DDL statements (INSERT, UPDATE, DELETE, DROP, ALTER) are disabled.",
    };
  }

  try {
    const tables: TableMap = { ...BASE_TABLES };
    let mainQuery = trimmed;

    if (/^WITH\b/i.test(trimmed)) {
      let idx = 4; // after WITH
      while (idx < trimmed.length) {
        while (idx < trimmed.length && /[\s,]/.test(trimmed[idx]!)) idx++;
        const nameMatch = trimmed.slice(idx).match(/^([a-zA-Z_][\w]*)\s+AS\s*\(/i);
        if (!nameMatch) break;
        const cteName = nameMatch[1]!.toLowerCase();
        idx += nameMatch[0].length;
        let depth = 1;
        const bodyStart = idx;
        let inQuote = false;
        let quoteChar = "";
        while (idx < trimmed.length && depth > 0) {
          const ch = trimmed[idx]!;
          if (inQuote) {
            if (ch === quoteChar && trimmed[idx - 1] !== "\\") inQuote = false;
          } else if (ch === "'" || ch === '"') {
            inQuote = true;
            quoteChar = ch;
          } else if (ch === "(") {
            depth++;
          } else if (ch === ")") {
            depth--;
          }
          idx++;
        }
        const cteBody = trimmed.slice(bodyStart, idx - 1);
        const cteResult = executeSelect(cteBody, tables);
        tables[cteName] = cteResult.rows;

        const rest = trimmed.slice(idx).trimStart();
        if (/^SELECT\b/i.test(rest)) {
          mainQuery = rest;
          break;
        }
      }
    }

    const { columns, rows } = executeSelect(mainQuery, tables);
    return {
      columns,
      rows,
      executionMs: Math.max(0.1, Number((performance.now() - start).toFixed(2))),
    };
  } catch (err) {
    return {
      columns: [],
      rows: [],
      executionMs: Math.max(0.1, Number((performance.now() - start).toFixed(2))),
      error: err instanceof Error ? err.message : "Failed to parse SQL query.",
    };
  }
}
