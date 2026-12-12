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
