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

// Owner's rule: recruitment services are strictly C2C and C2H; no W2 or full-time hiring.
describe("recruitment services", () => {
  it("offers only C2C (Corp-to-Corp) and C2H (Contract-to-Hire)", () => {
    expect(site.services.items.map((s) => `${s.short} (${s.name})`)).toEqual([
      "C2C (Corp-to-Corp)",
      "C2H (Contract-to-Hire)",
    ]);
  });

  it("never mentions W2 or full-time hiring", () => {
    expect(JSON.stringify({ site, technologies })).not.toMatch(/\bW-?2\b|full[- ]?time/i);
  });

  it("never lists Contract Recruitment or Direct Client Hiring", () => {
    expect(JSON.stringify({ site, technologies })).not.toMatch(/contract recruitment|direct client/i);
  });

  it("highlights C2C and C2H in About, Expertise and Specializations", () => {
    for (const text of [
      site.about.paragraphs.join(" "),
      site.about.focusAreas.join(" "),
      site.coreExpertise.heading,
      site.specializations.items.join(" "),
    ]) {
      expect(text).toMatch(/C2C/);
      expect(text).toMatch(/C2H/);
    }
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

describe("highlighted recruitment functions", () => {
  it("highlights candidate sourcing, resume screening and candidate submissions in About and Specializations", () => {
    expect(site.highlightedFunctions).toEqual(["Candidate Sourcing", "Resume Screening", "Candidate Submissions"]);
    for (const fn of site.highlightedFunctions) {
      expect(site.about.focusAreas).toContain(fn);
      expect(site.specializations.items).toContain(fn);
    }
  });
});
