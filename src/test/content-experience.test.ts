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
