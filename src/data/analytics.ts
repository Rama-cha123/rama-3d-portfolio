/**
 * Synthetic demonstration dataset for the interactive Data Analytics Lab & SQL Playground.
 * Explicitly labeled synthetic — built to demonstrate genuine client-side BI aggregation,
 * filtering, CSV export, and read-only SQL execution without misrepresenting client work.
 */

export type AnalyticsCategory =
  "Cloud AI Services" | "Analytics Suites" | "Data Pipelines" | "ML Tooling";

export type AnalyticsRegion = "North America" | "Europe" | "APAC" | "India";

export interface CustomerRecord {
  customerId: string;
  companyName: string;
  segment: "Enterprise" | "Mid-Market" | "Startup";
  region: AnalyticsRegion;
  signupQuarter: string;
}

export interface ProductRecord {
  productId: string;
  productName: string;
  category: AnalyticsCategory;
  unitPrice: number;
}

export interface OrderRecord {
  orderId: string;
  orderDate: string; // YYYY-MM-DD
  month: string; // YYYY-MM
  monthLabel: string; // e.g., Jan 2025
  customerId: string;
  productId: string;
  category: AnalyticsCategory;
  region: AnalyticsRegion;
  quantity: number;
  revenue: number;
  status: "Completed" | "Renewed";
}

export const ANALYTICS_DATASET_META = {
  label: "Synthetic Demonstration Dataset (2025 B2B SaaS Telemetry)",
  disclaimer:
    "All metrics, orders, and SQL tables in this Analytics Lab are synthetic demonstration records created to showcase interactive BI filtering, SQL querying, and insight synthesis.",
  dateRanges: [
    { id: "ALL", label: "Full Year 2025" },
    { id: "H1", label: "H1 (Jan – Jun 2025)" },
    { id: "H2", label: "H2 (Jul – Dec 2025)" },
    { id: "Q4", label: "Q4 (Oct – Dec 2025)" },
  ] as const,
  categories: [
    "All Categories",
    "Cloud AI Services",
    "Analytics Suites",
    "Data Pipelines",
    "ML Tooling",
  ] as const,
  regions: ["All Regions", "North America", "Europe", "APAC", "India"] as const,
};

export const customersTable: CustomerRecord[] = [
  {
    customerId: "CUST-101",
    companyName: "NorthStar Retail",
    segment: "Enterprise",
    region: "North America",
    signupQuarter: "2024-Q3",
  },
  {
    customerId: "CUST-102",
    companyName: "Meridian Logistics",
    segment: "Mid-Market",
    region: "Europe",
    signupQuarter: "2024-Q4",
  },
  {
    customerId: "CUST-103",
    companyName: "Veda FinTech",
    segment: "Enterprise",
    region: "India",
    signupQuarter: "2024-Q4",
  },
  {
    customerId: "CUST-104",
    companyName: "Pacific BioLabs",
    segment: "Mid-Market",
    region: "APAC",
    signupQuarter: "2025-Q1",
  },
  {
    customerId: "CUST-105",
    companyName: "Apex Commerce",
    segment: "Enterprise",
    region: "North America",
    signupQuarter: "2024-Q2",
  },
  {
    customerId: "CUST-106",
    companyName: "Helios Energy",
    segment: "Mid-Market",
    region: "Europe",
    signupQuarter: "2025-Q1",
  },
  {
    customerId: "CUST-107",
    companyName: "Deccan Mobility",
    segment: "Startup",
    region: "India",
    signupQuarter: "2025-Q1",
  },
  {
    customerId: "CUST-108",
    companyName: "Kuroda Robotics",
    segment: "Enterprise",
    region: "APAC",
    signupQuarter: "2024-Q3",
  },
  {
    customerId: "CUST-109",
    companyName: "Cobalt Health",
    segment: "Mid-Market",
    region: "North America",
    signupQuarter: "2025-Q2",
  },
  {
    customerId: "CUST-110",
    companyName: "Nordic Freight",
    segment: "Enterprise",
    region: "Europe",
    signupQuarter: "2024-Q4",
  },
  {
    customerId: "CUST-111",
    companyName: "Surya AgriTech",
    segment: "Startup",
    region: "India",
    signupQuarter: "2025-Q2",
  },
  {
    customerId: "CUST-112",
    companyName: "HarborCloud Media",
    segment: "Mid-Market",
    region: "APAC",
    signupQuarter: "2025-Q3",
  },
];

export const productsTable: ProductRecord[] = [
  {
    productId: "PRD-01",
    productName: "Inference API Pro",
    category: "Cloud AI Services",
    unitPrice: 2400,
  },
  {
    productId: "PRD-02",
    productName: "Executive BI Core",
    category: "Analytics Suites",
    unitPrice: 1850,
  },
  {
    productId: "PRD-03",
    productName: "StreamETL Connector",
    category: "Data Pipelines",
    unitPrice: 1450,
  },
  {
    productId: "PRD-04",
    productName: "FeatureStore Studio",
    category: "ML Tooling",
    unitPrice: 2100,
  },
  {
    productId: "PRD-05",
    productName: "RAG Vector Gateway",
    category: "Cloud AI Services",
    unitPrice: 2750,
  },
  {
    productId: "PRD-06",
    productName: "Cohort Pulse Engine",
    category: "Analytics Suites",
    unitPrice: 1600,
  },
];

const MONTHS = [
  { month: "2025-01", label: "Jan 2025" },
  { month: "2025-02", label: "Feb 2025" },
  { month: "2025-03", label: "Mar 2025" },
  { month: "2025-04", label: "Apr 2025" },
  { month: "2025-05", label: "May 2025" },
  { month: "2025-06", label: "Jun 2025" },
  { month: "2025-07", label: "Jul 2025" },
  { month: "2025-08", label: "Aug 2025" },
  { month: "2025-09", label: "Sep 2025" },
  { month: "2025-10", label: "Oct 2025" },
  { month: "2025-11", label: "Nov 2025" },
  { month: "2025-12", label: "Dec 2025" },
];

const rawSeed: Array<[number, number, number, number, "Completed" | "Renewed"]> = [
  [0, 0, 0, 2, "Completed"],
  [0, 1, 1, 3, "Completed"],
  [0, 2, 2, 2, "Renewed"],
  [0, 3, 3, 1, "Completed"],
  [1, 4, 4, 2, "Completed"],
  [1, 5, 5, 2, "Renewed"],
  [1, 6, 2, 3, "Completed"],
  [1, 7, 1, 2, "Completed"],
  [2, 0, 4, 3, "Renewed"],
  [2, 2, 0, 2, "Completed"],
  [2, 3, 5, 2, "Completed"],
  [2, 8, 3, 2, "Completed"],
  [3, 4, 1, 3, "Renewed"],
  [3, 9, 0, 3, "Completed"],
  [3, 10, 2, 2, "Completed"],
  [3, 1, 4, 2, "Completed"],
  [4, 2, 4, 3, "Renewed"],
  [4, 5, 3, 2, "Completed"],
  [4, 6, 1, 3, "Completed"],
  [4, 7, 0, 3, "Renewed"],
  [5, 0, 1, 4, "Completed"],
  [5, 8, 2, 2, "Completed"],
  [5, 9, 4, 3, "Renewed"],
  [5, 10, 5, 2, "Completed"],
  [6, 3, 0, 3, "Completed"],
  [6, 4, 4, 3, "Renewed"],
  [6, 6, 5, 3, "Completed"],
  [6, 11, 1, 2, "Completed"],
  [7, 1, 2, 3, "Renewed"],
  [7, 2, 0, 4, "Completed"],
  [7, 5, 4, 3, "Completed"],
  [7, 9, 3, 3, "Renewed"],
  [8, 0, 4, 4, "Completed"],
  [8, 7, 1, 3, "Renewed"],
  [8, 10, 0, 3, "Completed"],
  [8, 11, 2, 3, "Completed"],
  [9, 2, 4, 4, "Renewed"],
  [9, 4, 0, 4, "Completed"],
  [9, 6, 3, 3, "Completed"],
  [9, 8, 5, 3, "Renewed"],
  [10, 0, 0, 5, "Completed"],
  [10, 3, 4, 4, "Renewed"],
  [10, 7, 2, 4, "Completed"],
  [10, 9, 1, 4, "Renewed"],
  [11, 2, 4, 5, "Completed"],
  [11, 4, 3, 4, "Renewed"],
  [11, 10, 1, 4, "Completed"],
  [11, 11, 0, 4, "Completed"],
];

export const ordersTable: OrderRecord[] = rawSeed.map(([mIdx, cIdx, pIdx, qty, status], i) => {
  const m = MONTHS[mIdx]!;
  const cust = customersTable[cIdx]!;
  const prod = productsTable[pIdx]!;
  const day = String(((i * 7) % 25) + 2).padStart(2, "0");
  return {
    orderId: `ORD-${String(202501 + i)}`,
    orderDate: `${m.month}-${day}`,
    month: m.month,
    monthLabel: m.label,
    customerId: cust.customerId,
    productId: prod.productId,
    category: prod.category,
    region: cust.region,
    quantity: qty,
    revenue: qty * prod.unitPrice,
    status,
  };
});

export interface AnalyticsFilterState {
  dateRange: "ALL" | "H1" | "H2" | "Q4";
  category: string;
  region: string;
}

export function filterOrders(filters: AnalyticsFilterState): OrderRecord[] {
  return ordersTable.filter((o) => {
    if (filters.dateRange === "H1" && o.month > "2025-06") return false;
    if (filters.dateRange === "H2" && o.month < "2025-07") return false;
    if (filters.dateRange === "Q4" && o.month < "2025-10") return false;
    if (filters.category !== "All Categories" && o.category !== filters.category) return false;
    if (filters.region !== "All Regions" && o.region !== filters.region) return false;
    return true;
  });
}

export function computeDashboardMetrics(rows: OrderRecord[]) {
  const totalRevenue = rows.reduce((sum, r) => sum + r.revenue, 0);
  const orderCount = rows.length;
  const uniqueCustomers = new Set(rows.map((r) => r.customerId)).size;
  const avgOrderValue = orderCount > 0 ? Math.round(totalRevenue / orderCount) : 0;

  const monthlyMap = new Map<
    string,
    { month: string; label: string; revenue: number; orders: number }
  >();
  for (const r of rows) {
    const existing = monthlyMap.get(r.month) ?? {
      month: r.month,
      label: r.monthLabel.replace(" 2025", ""),
      revenue: 0,
      orders: 0,
    };
    existing.revenue += r.revenue;
    existing.orders += 1;
    monthlyMap.set(r.month, existing);
  }
  const monthlyTrends = Array.from(monthlyMap.values()).sort((a, b) =>
    a.month.localeCompare(b.month),
  );

  const categoryMap = new Map<string, { category: string; revenue: number; orders: number }>();
  for (const r of rows) {
    const existing = categoryMap.get(r.category) ?? { category: r.category, revenue: 0, orders: 0 };
    existing.revenue += r.revenue;
    existing.orders += 1;
    categoryMap.set(r.category, existing);
  }
  const categoryBreakdown = Array.from(categoryMap.values()).sort((a, b) => b.revenue - a.revenue);

  const regionMap = new Map<
    string,
    { region: string; revenue: number; orders: number; customers: Set<string> }
  >();
  for (const r of rows) {
    const existing = regionMap.get(r.region) ?? {
      region: r.region,
      revenue: 0,
      orders: 0,
      customers: new Set<string>(),
    };
    existing.revenue += r.revenue;
    existing.orders += 1;
    existing.customers.add(r.customerId);
    regionMap.set(r.region, existing);
  }
  const regionalPerformance = Array.from(regionMap.values())
    .map((x) => ({
      region: x.region,
      revenue: x.revenue,
      orders: x.orders,
      customers: x.customers.size,
    }))
    .sort((a, b) => b.revenue - a.revenue);

  const topCategory = categoryBreakdown[0];
  const topRegion = regionalPerformance[0];
  const peakMonth = [...monthlyTrends].sort((a, b) => b.revenue - a.revenue)[0];

  const insights: string[] = [];
  if (rows.length === 0) {
    insights.push(
      "No transactions match the active filter combination. Broaden the region or category filter.",
    );
  } else {
    if (topCategory && totalRevenue > 0) {
      const share = ((topCategory.revenue / totalRevenue) * 100).toFixed(1);
      insights.push(
        `${topCategory.category} leads revenue at $${topCategory.revenue.toLocaleString("en-US")} (${share}% of filtered volume across ${topCategory.orders} orders).`,
      );
    }
    if (topRegion) {
      insights.push(
        `${topRegion.region} is the highest-performing region with $${topRegion.revenue.toLocaleString("en-US")} across ${topRegion.customers} active accounts.`,
      );
    }
    if (peakMonth) {
      insights.push(
        `Peak monthly velocity occurred in ${peakMonth.label} ($${peakMonth.revenue.toLocaleString("en-US")} across ${peakMonth.orders} orders), with average order value at $${avgOrderValue.toLocaleString("en-US")}.`,
      );
    }
  }

  return {
    totalRevenue,
    orderCount,
    uniqueCustomers,
    avgOrderValue,
    monthlyTrends,
    categoryBreakdown,
    regionalPerformance,
    insights,
  };
}

export function ordersToCsv(rows: OrderRecord[]): string {
  const headers = [
    "orderId",
    "orderDate",
    "customerId",
    "productId",
    "category",
    "region",
    "quantity",
    "revenue",
    "status",
  ];
  const escape = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const lines = [
    headers.join(","),
    ...rows.map((r) =>
      [
        r.orderId,
        r.orderDate,
        r.customerId,
        r.productId,
        r.category,
        r.region,
        r.quantity,
        r.revenue,
        r.status,
      ]
        .map(escape)
        .join(","),
    ),
  ];
  return lines.join("\n");
}

export interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  detail: string;
  artifact: string;
}

export const analyticalWorkflow: WorkflowStage[] = [
  {
    id: "raw",
    step: "01",
    title: "Raw Data",
    detail:
      "Ingest transactional order logs, customer dimension records, and product SKU catalogs.",
    artifact: "orders, customers, products",
  },
  {
    id: "clean",
    step: "02",
    title: "Data Cleaning",
    detail:
      "Validate date formats, deduplicate primary keys, enforce numeric types, and check referential integrity.",
    artifact: "0 orphan keys · schema verified",
  },
  {
    id: "eda",
    step: "03",
    title: "Exploratory Data Analysis",
    detail: "Inspect revenue distributions, order velocity by quarter, and category concentration.",
    artifact: "IQR outliers · seasonality check",
  },
  {
    id: "sql",
    step: "04",
    title: "SQL Queries",
    detail:
      "Join fact and dimension tables using CTEs, GROUP BY rollups, and window ranking functions.",
    artifact: "WITH cte AS (...) · RANK() OVER",
  },
  {
    id: "viz",
    step: "05",
    title: "Visualization",
    detail:
      "Surface interactive time-series, category share, and regional comparisons with synced filters.",
    artifact: "Recharts + KPI cards",
  },
  {
    id: "insights",
    step: "06",
    title: "Business Insights",
    detail: "Synthesize high-value segments, expansion opportunities, and exportable CSV evidence.",
    artifact: "Actionable summary",
  },
];

export interface SqlPreset {
  id: string;
  title: string;
  concept: string;
  description: string;
  query: string;
}

export const sqlPresets: SqlPreset[] = [
  {
    id: "agg-category",
    title: "Category Revenue & Order Rollup",
    concept: "Aggregation + GROUP BY",
    description:
      "Computes total revenue, order count, and average order value per product category.",
    query: `SELECT
  category,
  COUNT(*) AS order_count,
  SUM(revenue) AS total_revenue,
  ROUND(AVG(revenue), 0) AS avg_order_value
FROM orders
GROUP BY category
ORDER BY total_revenue DESC;`,
  },
  {
    id: "join-segment",
    title: "Customer Segment Revenue Join",
    concept: "INNER JOIN + Filtering",
    description:
      "Joins orders with customers to evaluate revenue contribution by customer segment in H2.",
    query: `SELECT
  c.segment,
  o.region,
  COUNT(*) AS orders_count,
  SUM(o.revenue) AS segment_revenue
FROM orders o
JOIN customers c ON o.customerId = c.customerId
WHERE o.month >= '2025-07'
GROUP BY c.segment, o.region
ORDER BY segment_revenue DESC
LIMIT 8;`,
  },
  {
    id: "cte-regional",
    title: "High-Value Regional Orders",
    concept: "CTE (WITH clause) + HAVING",
    description:
      "Uses a CTE to isolate completed or renewed enterprise orders above $6,000 before summarizing.",
    query: `WITH high_value_orders AS (
  SELECT
    o.orderId,
    o.region,
    o.revenue,
    c.segment
  FROM orders o
  JOIN customers c ON o.customerId = c.customerId
  WHERE o.revenue >= 6000
)
SELECT
  region,
  segment,
  COUNT(*) AS high_value_count,
  SUM(revenue) AS total_revenue
FROM high_value_orders
GROUP BY region, segment
ORDER BY total_revenue DESC;`,
  },
  {
    id: "window-rank",
    title: "Account Ranking & Running Revenue",
    concept: "Window Functions (RANK & SUM OVER)",
    description:
      "Aggregates revenue per customer inside a CTE, then ranks accounts within each region using window functions.",
    query: `WITH account_totals AS (
  SELECT
    c.companyName,
    c.region,
    c.segment,
    SUM(o.revenue) AS account_revenue
  FROM orders o
  JOIN customers c ON o.customerId = c.customerId
  GROUP BY c.companyName, c.region, c.segment
)
SELECT
  companyName,
  region,
  segment,
  account_revenue,
  RANK() OVER (PARTITION BY region ORDER BY account_revenue DESC) AS region_rank,
  SUM(account_revenue) OVER (PARTITION BY region) AS region_total
FROM account_totals
ORDER BY region ASC, region_rank ASC;`,
  },
];
