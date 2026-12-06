import { describe, expect, it } from "vitest";
import { computeDashboardMetrics, filterOrders, ordersTable, ordersToCsv } from "@/data/analytics";

describe("Analytics dataset and BI aggregations", () => {
  it("computes consistent KPI totals across all synthetic orders", () => {
    const all = filterOrders({
      dateRange: "ALL",
      category: "All Categories",
      region: "All Regions",
    });
    expect(all.length).toBe(ordersTable.length);
    const metrics = computeDashboardMetrics(all);
    expect(metrics.orderCount).toBe(ordersTable.length);
    expect(metrics.totalRevenue).toBeGreaterThan(0);
    expect(metrics.uniqueCustomers).toBeGreaterThan(0);
    expect(metrics.monthlyTrends.length).toBe(12);
  });

  it("filters accurately by dateRange, category, and region", () => {
    const q4 = filterOrders({
      dateRange: "Q4",
      category: "Cloud AI Services",
      region: "India",
    });
    for (const row of q4) {
      expect(row.month >= "2025-10").toBe(true);
      expect(row.category).toBe("Cloud AI Services");
      expect(row.region).toBe("India");
    }
  });

  it("exports valid CSV with header + filtered rows", () => {
    const subset = ordersTable.slice(0, 3);
    const csv = ordersToCsv(subset);
    const lines = csv.trim().split("\n");
    expect(lines.length).toBe(4);
    expect(lines[0]).toContain("orderId,orderDate");
  });
});
