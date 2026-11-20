import { beforeEach, describe, expect, it } from "vitest";
import {
  DASHBOARD_STORAGE_KEY,
  DEFAULT_DASHBOARD_DATA,
  cloneDashboardData,
  loadDashboardData,
  resetDashboardData,
  saveDashboardData,
} from "./dashboardData.js";

describe("dashboard data", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("contains the supplied three channels and product counts", () => {
    expect(DEFAULT_DASHBOARD_DATA.channels.internal.products).toHaveLength(9);
    expect(DEFAULT_DASHBOARD_DATA.channels.external.products).toHaveLength(8);
    expect(DEFAULT_DASHBOARD_DATA.channels.partner.products).toHaveLength(1);
    expect(DEFAULT_DASHBOARD_DATA.channels.internal.products.map((item) => item.name)).toEqual([
      "Life Guard",
      "Trip Guard",
      "Edu Protect",
      "Travel Safe",
      "Kebakaran",
      "Property All Risks",
      "Motor TLO",
      "Mobil TLO",
      "Mobil Comprehensive",
    ]);
  });

  it("returns an isolated default clone when storage is empty", () => {
    const first = loadDashboardData(localStorage);
    first.channels.internal.summary.active = 99;

    const second = loadDashboardData(localStorage);
    expect(second.channels.internal.summary.active).toBe(9);
    expect(DEFAULT_DASHBOARD_DATA.channels.internal.summary.active).toBe(9);
  });

  it("falls back to defaults when stored JSON is corrupt", () => {
    localStorage.setItem(DASHBOARD_STORAGE_KEY, "{broken");

    const result = loadDashboardData(localStorage);
    expect(result.channels.internal.summary.overallProgress).toBe(46);
    expect(result.channels.partner.products[0].name).toBe("Trip Guard");
  });

  it("saves and reloads an edited dashboard", () => {
    const edited = cloneDashboardData(DEFAULT_DASHBOARD_DATA);
    edited.channels.internal.products[0].progress = 72;
    edited.channels.internal.summary.alert = "Testing regresi sedang berjalan.";

    saveDashboardData(localStorage, edited);
    const result = loadDashboardData(localStorage);

    expect(result.channels.internal.products[0].progress).toBe(72);
    expect(result.channels.internal.summary.alert).toBe("Testing regresi sedang berjalan.");
  });

  it("deep-clones nested data", () => {
    const clone = cloneDashboardData(DEFAULT_DASHBOARD_DATA);
    clone.channels.internal.products[0].history[0].text = "Changed";

    expect(DEFAULT_DASHBOARD_DATA.channels.internal.products[0].history[0].text).toBe(
      "Analisis kebutuhan selesai.",
    );
  });

  it("reset restores and persists exact defaults", () => {
    const edited = cloneDashboardData(DEFAULT_DASHBOARD_DATA);
    edited.channels.external.summary.ready = 7;
    saveDashboardData(localStorage, edited);

    const reset = resetDashboardData(localStorage);

    expect(reset.channels.external.summary.ready).toBe(1);
    expect(loadDashboardData(localStorage)).toEqual(DEFAULT_DASHBOARD_DATA);
  });
});
