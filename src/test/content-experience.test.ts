import { describe, expect, it } from "vitest";

import * as site from "@/content/site";
import * as technologies from "@/content/technologies";

// Owner's rule: no years-of-experience figure appears anywhere on the site.
describe("experience figure", () => {
  it("never states a number of years of experience", () => {
    const allCopy = JSON.stringify({ site, technologies });
    expect(allCopy).not.toMatch(/\d\s*\+\s*years?|\b\d+\s*years?\b|\byears of\b/i);
    expect(JSON.stringify(site)).not.toMatch(/\b[57]\s*\+/);
  });

  it("keeps the designation as Lead Technical Recruiter at Origin Tek Solutions", () => {
    expect(site.experience.role).toBe("Lead Technical Recruiter");
    expect(site.experience.company).toBe("Origin Tek Solutions");
  });
});

describe("recruitment workflow", () => {
  it("ends with Joining / Onboarding Follow-up", () => {
    expect(site.recruitmentProcess.steps.at(-1)?.title).toBe("Joining / Onboarding Follow-up");
  });
});

describe("technology directory", () => {
  it("keeps all 31 domains and 446 skills and roles", () => {
    const items = technologies.techCategories.flatMap((c) => c.groups.flatMap((g) => g.items));
    expect(technologies.techCategories).toHaveLength(31);
    expect(items).toHaveLength(446);
  });
});

// Owner's rule: no hiring model (C2C, C2H, W2, full-time) appears anywhere.
describe("hiring models", () => {
  it("never mentions C2C, C2H, W2 or full-time hiring", () => {
    expect(JSON.stringify({ site, technologies })).not.toMatch(
      /\bC2C\b|\bC2H\b|corp[- ]to[- ]corp|contract[- ]to[- ]hire|\bW-?2\b|full[- ]?time|contract recruitment|direct client/i,
    );
  });
});

// Owner's rule: no visa status or work authorization reference appears anywhere.
describe("visa and work authorization", () => {
  it("never mentions visa status or work authorization", () => {
    expect(JSON.stringify({ site, technologies })).not.toMatch(
      /visa|work authori[sz]ation|\bH-?1-?B\b|\bH-?4\b|\bEAD\b|\bOPT\b|\bGC\b|green card|\bUSC\b|US citizen/i,
    );
  });
});

// Owner's rule: the professional focus is these six areas.
describe("professional focus", () => {
  it("highlights the six focus areas in About and Specializations", () => {
    expect(site.highlightedFunctions).toEqual([
      "US IT Recruitment",
      "Technical Candidate Sourcing",
      "Resume Screening",
      "Candidate Marketing",
      "Candidate Submissions",
      "Vendor Coordination",
    ]);
    for (const fn of site.highlightedFunctions) {
      expect(site.about.focusAreas).toContain(fn);
      expect(site.specializations.items).toContain(fn);
    }
  });
});
