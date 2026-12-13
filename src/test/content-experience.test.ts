import { describe, expect, it } from "vitest";

import * as site from "@/content/site";
import * as technologies from "@/content/technologies";

// Owner's rule: experience is 5+ years everywhere and 7+ years must never appear.
describe("experience figure", () => {
  const allCopy = JSON.stringify({ site, technologies });

  it("never shows 7+ years", () => {
    expect(allCopy).not.toMatch(/7\s*\+|\b7\s*years?\b|\bseven\b/i);
  });

  it("shows 5+ years in the badge, about, expertise and experience copy", () => {
    expect(site.profile.experience).toBe("5+ Years of Experience");
    expect(site.about.paragraphs.join(" ")).toContain("5+ years");
    expect(site.coreExpertise.heading).toContain("5+ years");
    expect(site.experience.heading).toContain("5+ Years");
    expect(site.experience.durationValue).toBe("5+");
    expect(site.seo.description).toContain("5+ years");
  });
});

// Owner's rule: 5+ years is total experience, kept distinct from tenure at Origin Tek Solutions.
describe("total experience vs current company", () => {
  it("labels 5+ years as total experience and never as time at Origin Tek Solutions", () => {
    expect(site.experience.totalLabel).toMatch(/total/i);
    expect(site.heroHighlights[0]?.label).toMatch(/total/i);
    const copy = JSON.stringify(site);
    expect(copy).not.toMatch(/at Origin Tek Solutions with 5\+/i);
    expect(copy).not.toMatch(/5\+ years (at|with) Origin Tek/i);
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
