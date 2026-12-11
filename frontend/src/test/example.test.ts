import { describe, expect, it } from "vitest";
import { mapOverviewCards } from "../services/dataMapper.js";

describe("mapOverviewCards", () => {
  it("derives the dashboard summary from supplied values", () => {
    const result = mapOverviewCards({
      totalRecords: 100,
      whoViolations: 25,
      avgComplianceScore: 72,
      citiesMonitored: 12,
      blockchainRecords: 7,
      topPollutedCities: [
        { city: "Alpha", score: 80 },
        { city: "Beta", score: 55 },
        { city: "Gamma", score: 20 },
      ],
      blockchainStats: { anchored: 7 },
    });

    expect(result).toMatchObject({
      citiesMonitored: 12,
      activeFlagsToday: 25,
      blockchainRecords: 7,
      dataVerifiedPct: "75.0",
      avgScore: 72,
      compliant: 1,
      warning: 1,
      violation: 1,
    });
    expect(result.tickerItems).toContain("7 records anchored on Algorand blockchain");
  });

  it("returns a documented empty-state summary when data is unavailable", () => {
    expect(mapOverviewCards(null)).toMatchObject({
      citiesMonitored: 188,
      activeFlagsToday: 0,
      dataVerifiedPct: 0,
      tickerItems: [],
    });
  });
});
