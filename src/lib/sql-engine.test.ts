import { describe, expect, it } from "vitest";
import { sqlPresets } from "@/data/analytics";
import { executeReadOnlySql } from "@/lib/sql-engine";

describe("Read-only SQL playground engine", () => {
  it("executes every preset query without error and returns rows", () => {
    for (const preset of sqlPresets) {
      const res = executeReadOnlySql(preset.query);
      expect(res.error).toBeUndefined();
      expect(res.columns.length).toBeGreaterThan(0);
      expect(res.rows.length).toBeGreaterThan(0);
    }
  });

  it("blocks destructive DDL and DML statements", () => {
    for (const bad of [
      "DROP TABLE orders;",
      "DELETE FROM orders WHERE orderId = 'ORD-202501';",
      "UPDATE orders SET revenue = 0;",
      "INSERT INTO orders VALUES ('x');",
    ]) {
      const res = executeReadOnlySql(bad);
      expect(res.error).toBeDefined();
      expect(res.rows).toHaveLength(0);
    }
  });

  it("supports CTE + window RANK() OVER partition", () => {
    const res = executeReadOnlySql(sqlPresets[3]!.query);
    expect(res.error).toBeUndefined();
    expect(res.columns).toContain("region_rank");
    expect(res.columns).toContain("region_total");
    const first = res.rows[0];
    expect(first?.["region_rank"]).toBe(1);
  });
});
