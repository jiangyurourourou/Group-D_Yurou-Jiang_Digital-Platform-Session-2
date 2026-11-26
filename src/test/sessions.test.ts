import { describe, expect, it } from "vitest";

import { sessions } from "@/data/sessions";

const linkedin = sessions.find((s) => s.id === "linkedin-13-nov");

describe("13 Nov LinkedIn session", () => {
  it("sits after the 30 Oct session, last in date order", () => {
    expect(sessions.map((s) => s.id)).toEqual([
      "vibe-1-yibo",
      "vibe-2-nirvan",
      "vibe-3-rishabh",
      "marketing-30-oct",
      "linkedin-13-nov",
      "vitaliy-cape",
    ]);
  });

  it("shows the short label on the tab and the full title on the page", () => {
    expect(linkedin?.tabLabel).toBe("13 Nov · LinkedIn: from SEO to GEO");
    expect(linkedin?.title).toBe("LinkedIn in the Era of LLM: from SEO to GEO");
  });

  it("shows Cindy Leong's name, title and CL initials", () => {
    expect(linkedin?.speaker).toMatchObject({
      name: "Cindy Leong",
      role: "Head of Scaled Agency Development, APAC, LinkedIn",
      initials: "CL",
      accent: "linkedin",
    });
  });

  it("explains GEO in the callout card", () => {
    expect(linkedin?.callout?.title).toBe("What is GEO?");
    expect(linkedin?.callout?.text).toBe(
      "SEO helps you rank in search engines. GEO (Generative Engine Optimization) helps your brand show up in answers from AI tools like ChatGPT, Claude and Gemini.",
    );
  });

  it("has no game yet, so the hub shows a placeholder instead of a score", () => {
    expect(linkedin?.games).toEqual([]);
    expect(linkedin?.takeaways).toEqual(["Coming soon – slides not yet released"]);
  });
});
