import {
  Activity,
  ArrowRight,
  Database,
  Download,
  Filter,
  Info,
  Play,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Terminal,
  TrendingUp,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ANALYTICS_DATASET_META,
  analyticalWorkflow,
  computeDashboardMetrics,
  customersTable,
  filterOrders,
  ordersTable,
  ordersToCsv,
  productsTable,
  sqlPresets,
  type AnalyticsFilterState,
} from "@/data/analytics";
import { executeReadOnlySql } from "@/lib/sql-engine";
import { cn } from "@/lib/utils";
import { Reveal, Section, SectionHeading } from "./primitives";

const CATEGORY_COLORS = ["#00D9FF", "#8B5CF6", "#38BDF8", "#A78BFA"];

function downloadCsvFile(filename: string, csvText: string) {
  const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function DataAnalyticsLab() {
  const [filters, setFilters] = useState<AnalyticsFilterState>({
    dateRange: "ALL",
    category: "All Categories",
    region: "All Regions",
  });
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const [showAllRows, setShowAllRows] = useState(false);

  // SQL Playground state
  const [selectedPresetId, setSelectedPresetId] = useState(sqlPresets[0]!.id);
  const [sqlText, setSqlText] = useState(sqlPresets[0]!.query);
  const [sqlResult, setSqlResult] = useState(() => executeReadOnlySql(sqlPresets[0]!.query));
  const [hasRunClientQuery, setHasRunClientQuery] = useState(false);

  const filteredOrders = useMemo(() => filterOrders(filters), [filters]);
  const metrics = useMemo(() => computeDashboardMetrics(filteredOrders), [filteredOrders]);

  const visibleOrders = showAllRows ? filteredOrders : filteredOrders.slice(0, 8);

  const handleRunSql = () => {
    setHasRunClientQuery(true);
    setSqlResult(executeReadOnlySql(sqlText));
  };

  const handleSelectPreset = (id: string) => {
    const preset = sqlPresets.find((p) => p.id === id);
    if (!preset) return;
    setSelectedPresetId(id);
    setSqlText(preset.query);
    setHasRunClientQuery(true);
    setSqlResult(executeReadOnlySql(preset.query));
  };

  return (
    <Section id="analytics" className="overflow-hidden">
      <div className="glow-orb -right-32 top-24 size-[520px] bg-cyan" />

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          index="02"
          eyebrow="Data Analytics Lab"
          title={
            <>
              Interactive BI &amp;{" "}
              <span className="font-serif font-normal italic text-aurora">SQL Playground.</span>
            </>
          }
          lead="A live analytical workspace powered by client-side aggregations, synchronized cross-filters, CSV export, and an isolated read-only SQL engine."
        />
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-2xl border border-cyan/30 bg-cyan/10 px-4 py-2.5 text-xs text-foreground">
            <Info className="size-4 shrink-0 text-cyan" aria-hidden="true" />
            <span>{ANALYTICS_DATASET_META.label}</span>
          </div>
        </Reveal>
      </div>

      {/* Interactive BI Dashboard */}
      <Reveal className="mt-12">
        <div className="glass rounded-3xl p-5 sm:p-8 shadow-deep">
          {/* Filter Bar */}
          <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                <Filter className="size-3.5 text-cyan" aria-hidden="true" /> Filters
              </span>

              {/* Date range */}
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Date range filter">
                {ANALYTICS_DATASET_META.dateRanges.map((dr) => (
                  <button
                    key={dr.id}
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, dateRange: dr.id }))}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-xs font-medium transition",
                      filters.dateRange === dr.id
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-surface text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {dr.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="sr-only" htmlFor="analytics-category-select">
                Filter by category
              </label>
              <select
                id="analytics-category-select"
                value={filters.category}
                onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
                className="rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground focus:border-cyan focus:outline-none"
              >
                {ANALYTICS_DATASET_META.categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <label className="sr-only" htmlFor="analytics-region-select">
                Filter by region
              </label>
              <select
                id="analytics-region-select"
                value={filters.region}
                onChange={(e) => setFilters((f) => ({ ...f, region: e.target.value }))}
                className="rounded-xl border border-border bg-surface px-3 py-2 text-xs text-foreground focus:border-cyan focus:outline-none"
              >
                {ANALYTICS_DATASET_META.regions.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() =>
                  setFilters({
                    dateRange: "ALL",
                    category: "All Categories",
                    region: "All Regions",
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs text-muted-foreground transition hover:text-foreground"
                title="Reset filters"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset
              </button>

              <button
                type="button"
                onClick={() =>
                  downloadCsvFile(
                    `analytics-export-${filters.dateRange.toLowerCase()}.csv`,
                    ordersToCsv(filteredOrders),
                  )
                }
                disabled={filteredOrders.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan/40 bg-cyan/15 px-3.5 py-2 text-xs font-semibold text-cyan transition hover:bg-cyan/25 disabled:opacity-40"
              >
                <Download className="size-3.5" aria-hidden="true" />
                Export CSV
              </button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard
              label="Total Revenue (Demo)"
              value={`$${metrics.totalRevenue.toLocaleString("en-US")}`}
              sub={`${filteredOrders.length} filtered orders`}
              icon={TrendingUp}
              accent="cyan"
            />
            <KpiCard
              label="Order Count"
              value={String(metrics.orderCount)}
              sub={`Avg order $${metrics.avgOrderValue.toLocaleString("en-US")}`}
              icon={ShoppingBag}
              accent="violet"
            />
            <KpiCard
              label="Customer Count"
              value={String(metrics.uniqueCustomers)}
              sub={`of ${customersTable.length} active accounts`}
              icon={Users}
              accent="cyan"
            />
            <KpiCard
              label="Coverage"
              value={`${metrics.monthlyTrends.length} mo`}
              sub={`${metrics.regionalPerformance.length} regions represented`}
              icon={Activity}
              accent="violet"
            />
          </div>

          {/* Charts Grid */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            {/* Monthly Trends */}
            <div className="rounded-2xl border border-border bg-background/70 p-5 lg:col-span-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="eyebrow">Time Series</p>
                  <h3 className="mt-1 font-display text-base font-semibold">
                    Monthly Revenue Trend
                  </h3>
                </div>
                <span className="font-mono text-xs text-cyan">USD</span>
              </div>
              <div className="h-64 w-full">
                {metrics.monthlyTrends.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={metrics.monthlyTrends}>
                      <defs>
                        <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00D9FF" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#00D9FF" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
                      <XAxis dataKey="label" stroke="#94A3B8" fontSize={11} />
                      <YAxis
                        stroke="#94A3B8"
                        fontSize={11}
                        tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0B1224",
                          border: "1px solid rgba(0,217,255,0.3)",
                          borderRadius: "12px",
                          color: "#F1F5F9",
                          fontSize: "12px",
                        }}
                        formatter={(value: number) => [
                          `$${value.toLocaleString("en-US")}`,
                          "Revenue",
                        ]}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#00D9FF"
                        strokeWidth={2.2}
                        fill="url(#revGrad)"
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <EmptyChartNotice />
                )}
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="rounded-2xl border border-border bg-background/70 p-5 lg:col-span-3">
              <p className="eyebrow">Mix</p>
              <h3 className="mt-1 font-display text-base font-semibold">Category Breakdown</h3>
              <div className="mt-4 h-64 w-full">
                {metrics.categoryBreakdown.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={metrics.categoryBreakdown}
                      layout="vertical"
                      margin={{ left: 6, right: 12 }}
                    >
                      <CartesianGrid stroke="rgba(148,163,184,0.1)" horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis
                        type="category"
                        dataKey="category"
                        width={108}
                        stroke="#94A3B8"
                        fontSize={11}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0B1224",
                          border: "1px solid rgba(139,92,246,0.35)",
                          borderRadius: "12px",
                          color: "#F1F5F9",
                          fontSize: "12px",
                        }}
                        formatter={(value: number) => [
                          `$${value.toLocaleString("en-US")}`,
                          "Revenue",
                        ]}
                      />
                      <Bar dataKey="revenue" radius={[0, 6, 6, 0]} isAnimationActive={false}>
                        {metrics.categoryBreakdown.map((entry, idx) => (
                          <Cell
                            key={entry.category}
                            fill={CATEGORY_COLORS[idx % CATEGORY_COLORS.length]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <EmptyChartNotice />
                )}
              </div>
            </div>

            {/* Regional Performance */}
            <div className="rounded-2xl border border-border bg-background/70 p-5 lg:col-span-3">
              <p className="eyebrow">Geography</p>
              <h3 className="mt-1 font-display text-base font-semibold">Regional Performance</h3>
              <div className="mt-4 h-64 w-full">
                {metrics.regionalPerformance.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={metrics.regionalPerformance}>
                      <CartesianGrid stroke="rgba(148,163,184,0.1)" vertical={false} />
                      <XAxis dataKey="region" stroke="#94A3B8" fontSize={10} />
                      <YAxis
                        stroke="#94A3B8"
                        fontSize={10}
                        tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0B1224",
                          border: "1px solid rgba(0,217,255,0.3)",
                          borderRadius: "12px",
                          color: "#F1F5F9",
                          fontSize: "12px",
                        }}
                        formatter={(value: number) => [
                          `$${value.toLocaleString("en-US")}`,
                          "Revenue",
                        ]}
                      />
                      <Bar
                        dataKey="revenue"
                        fill="#8B5CF6"
                        radius={[6, 6, 0, 0]}
                        isAnimationActive={false}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <EmptyChartNotice />
                )}
              </div>
            </div>
          </div>

          {/* Insight Summary */}
          <div className="mt-6 rounded-2xl border border-violet/30 bg-violet/10 p-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-violet">
              <Sparkles className="size-4" aria-hidden="true" />
              <span>Dynamic Insight Summary (Computed from Filtered Slice)</span>
            </div>
            <ul className="mt-3 grid gap-2 text-sm text-foreground md:grid-cols-3">
              {metrics.insights.map((insight) => (
                <li
                  key={insight}
                  className="rounded-xl border border-border/70 bg-background/60 p-3.5 text-xs leading-relaxed text-muted-foreground"
                >
                  {insight}
                </li>
              ))}
            </ul>
          </div>

          {/* Underlying Data Table */}
          <div className="mt-6 rounded-2xl border border-border bg-background/70 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-semibold">
                  Filtered Transactions Table
                </h3>
                <p className="text-xs text-muted-foreground">
                  Showing {visibleOrders.length} of {filteredOrders.length} synthetic demonstration
                  records
                </p>
              </div>
              {filteredOrders.length > 8 && (
                <button
                  type="button"
                  onClick={() => setShowAllRows((v) => !v)}
                  className="rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground transition hover:border-cyan/50 hover:text-foreground"
                >
                  {showAllRows ? "Show top 8" : `Show all ${filteredOrders.length}`}
                </button>
              )}
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead>
                  <tr className="border-b border-border font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    <th className="py-2.5 pr-4">Order ID</th>
                    <th className="py-2.5 pr-4">Date</th>
                    <th className="py-2.5 pr-4">Customer</th>
                    <th className="py-2.5 pr-4">Category</th>
                    <th className="py-2.5 pr-4">Region</th>
                    <th className="py-2.5 pr-4 text-right">Qty</th>
                    <th className="py-2.5 pr-4 text-right">Revenue</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {visibleOrders.map((row) => (
                    <tr key={row.orderId} className="hover:bg-surface/60">
                      <td className="py-2.5 pr-4 font-mono text-cyan">{row.orderId}</td>
                      <td className="py-2.5 pr-4 font-mono text-muted-foreground">
                        {row.orderDate}
                      </td>
                      <td className="py-2.5 pr-4 font-mono">{row.customerId}</td>
                      <td className="py-2.5 pr-4">{row.category}</td>
                      <td className="py-2.5 pr-4 text-muted-foreground">{row.region}</td>
                      <td className="py-2.5 pr-4 text-right font-mono">{row.quantity}</td>
                      <td className="py-2.5 pr-4 text-right font-mono font-semibold text-foreground">
                        ${row.revenue.toLocaleString("en-US")}
                      </td>
                      <td className="py-2.5">
                        <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] text-muted-foreground">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {visibleOrders.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-muted-foreground">
                        No records match the current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[11px] text-muted-foreground">
              {ANALYTICS_DATASET_META.disclaimer}
            </p>
          </div>
        </div>
      </Reveal>

      {/* Analytical Workflow Visualization */}
      <Reveal className="mt-10">
        <div className="glass rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow text-cyan">Methodology Pipeline</p>
              <h3 className="mt-1 font-display text-xl font-bold sm:text-2xl">
                End-to-End Analytical Workflow
              </h3>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              Select any stage to inspect deliverables
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {analyticalWorkflow.map((stage, idx) => {
              const isSelected = activeWorkflowIdx === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveWorkflowIdx(idx)}
                  className={cn(
                    "group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition",
                    isSelected
                      ? "border-cyan bg-cyan/10 shadow-glow"
                      : "border-border bg-background/60 hover:border-cyan/40",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-xs",
                        isSelected ? "text-cyan" : "text-muted-foreground",
                      )}
                    >
                      {stage.step}
                    </span>
                    {idx < analyticalWorkflow.length - 1 && (
                      <ArrowRight
                        className="hidden size-3.5 text-muted-foreground lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="mt-3 font-display text-sm font-semibold text-foreground">
                    {stage.title}
                  </p>
                </button>
              );
            })}
          </div>

          {analyticalWorkflow[activeWorkflowIdx] && (
            <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-border bg-background/70 p-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan">
                  Stage {analyticalWorkflow[activeWorkflowIdx]!.step} ·{" "}
                  {analyticalWorkflow[activeWorkflowIdx]!.title}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {analyticalWorkflow[activeWorkflowIdx]!.detail}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs text-foreground">
                {analyticalWorkflow[activeWorkflowIdx]!.artifact}
              </span>
            </div>
          )}
        </div>
      </Reveal>

      {/* Interactive SQL Playground */}
      <Reveal className="mt-10">
        <div className="glass rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan">
                <Terminal className="size-4" aria-hidden="true" />
                <span>Interactive Read-Only SQL Playground</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold">
                Query the Demonstration Schema Live
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                Run or modify read-only SQL queries against isolated in-memory tables (
                <code className="font-mono text-cyan">orders</code> [{ordersTable.length} rows],{" "}
                <code className="font-mono text-cyan">customers</code> [{customersTable.length}{" "}
                rows], <code className="font-mono text-cyan">products</code> [{productsTable.length}{" "}
                rows]). Demonstrates aggregations, JOINs, GROUP BY, filtering, CTEs, and window
                functions.
              </p>
            </div>
            <button
              type="button"
              onClick={handleRunSql}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <Play className="size-3.5 fill-current" aria-hidden="true" />
              Run SQL Query
            </button>
          </div>

          {/* Preset Query Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {sqlPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={cn(
                  "rounded-xl border px-3.5 py-2 text-left text-xs transition",
                  selectedPresetId === preset.id
                    ? "border-cyan/60 bg-cyan/15 text-foreground"
                    : "border-border bg-background/60 text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="block font-semibold">{preset.title}</span>
                <span className="font-mono text-[10px] text-cyan">{preset.concept}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            {/* Editor */}
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between rounded-t-2xl border border-b-0 border-border bg-surface-2/80 px-4 py-2">
                <span className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                  <Database className="size-3.5 text-cyan" aria-hidden="true" />
                  query.sql (read-only)
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {hasRunClientQuery ? `${sqlResult.executionMs} ms` : "ready"}
                </span>
              </div>
              <label className="sr-only" htmlFor="sql-playground-editor">
                SQL query editor
              </label>
              <textarea
                id="sql-playground-editor"
                value={sqlText}
                onChange={(e) => setSqlText(e.target.value)}
                rows={12}
                spellCheck={false}
                className="w-full rounded-b-2xl border border-border bg-background/90 p-4 font-mono text-xs leading-relaxed text-foreground focus:border-cyan focus:outline-none"
              />
            </div>

            {/* Output Table */}
            <div className="rounded-2xl border border-border bg-background/80 p-4 lg:col-span-7">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                  Query Result · {sqlResult.rows.length} rows
                </span>
                {sqlResult.rows.length > 0 && !sqlResult.error && (
                  <button
                    type="button"
                    onClick={() => {
                      const header = sqlResult.columns.join(",");
                      const body = sqlResult.rows
                        .map((r) =>
                          sqlResult.columns.map((c) => `"${String(r[c] ?? "")}"`).join(","),
                        )
                        .join("\n");
                      downloadCsvFile("sql-query-result.csv", `${header}\n${body}`);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-[11px] text-muted-foreground hover:text-foreground"
                  >
                    <Download className="size-3" aria-hidden="true" /> CSV
                  </button>
                )}
              </div>

              {sqlResult.error ? (
                <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 font-mono text-xs text-destructive">
                  {sqlResult.error}
                </div>
              ) : (
                <div className="max-h-[290px] overflow-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-border font-mono text-[11px] uppercase text-cyan">
                        {sqlResult.columns.map((col) => (
                          <th key={col} className="whitespace-nowrap py-2 pr-4">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {sqlResult.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-surface/50">
                          {sqlResult.columns.map((col) => {
                            const val = row[col];
                            return (
                              <td
                                key={col}
                                className="whitespace-nowrap py-2 pr-4 font-mono text-foreground"
                              >
                                {typeof val === "number"
                                  ? val.toLocaleString("en-US")
                                  : String(val ?? "NULL")}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function KpiCard({
  label,
  value,
  sub,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  icon: typeof TrendingUp;
  accent: "cyan" | "violet";
}) {
  return (
    <div className="rounded-2xl border border-border bg-background/70 p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <Icon
          className={cn("size-4", accent === "cyan" ? "text-cyan" : "text-violet")}
          aria-hidden="true"
        />
      </div>
      <p className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
    </div>
  );
}

function EmptyChartNotice() {
  return (
    <div className="grid h-full place-items-center text-center text-xs text-muted-foreground">
      No data available for current filter selection.
    </div>
  );
}
