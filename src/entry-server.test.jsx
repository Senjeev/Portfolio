// @vitest-environment node
import { describe, expect, it } from "vitest";
import { render } from "./entry-server.jsx";

describe("prerender", () => {
  const html = render();

  it("renders the name, every section and the resume link", () => {
    expect(html).toContain("Senjeev G");
    ["about", "experience", "skills", "projects", "education", "contact"].forEach((id) =>
      expect(html).toContain(`id="${id}"`),
    );
    expect(html).toContain("/Senjeev-G.pdf");
    expect(html).toContain("Coimbatore Institute of Technology");
  });

  it("does not leak undefined or object placeholders", () => {
    expect(html).not.toContain("undefined");
    expect(html).not.toContain("[object Object]");
  });
});
