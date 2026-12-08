import { describe, expect, it, vi } from "vitest";
import { copyText } from "./clipboard";

function fakeDoc(execResult) {
  const area = { style: {}, setAttribute: vi.fn(), select: vi.fn(), remove: vi.fn(), value: "" };
  return {
    area,
    doc: {
      createElement: vi.fn(() => area),
      body: { appendChild: vi.fn() },
      execCommand: vi.fn(() => execResult),
    },
  };
}

describe("copyText", () => {
  it("uses the async clipboard API when available", async () => {
    const writeText = vi.fn().mockResolvedValue();
    await expect(copyText("hi", { nav: { clipboard: { writeText } }, doc: fakeDoc(false).doc })).resolves.toBe("copied");
    expect(writeText).toHaveBeenCalledWith("hi");
  });

  it("falls back to execCommand when the clipboard API rejects", async () => {
    const { doc, area } = fakeDoc(true);
    const nav = { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } };
    await expect(copyText("hi", { nav, doc })).resolves.toBe("copied");
    expect(doc.execCommand).toHaveBeenCalledWith("copy");
    expect(area.value).toBe("hi");
    expect(area.remove).toHaveBeenCalled();
  });

  it("falls back to execCommand when there is no clipboard API", async () => {
    const { doc } = fakeDoc(true);
    await expect(copyText("hi", { nav: {}, doc })).resolves.toBe("copied");
  });

  it("asks for a manual copy when nothing works", async () => {
    const { doc } = fakeDoc(false);
    await expect(copyText("hi", { nav: {}, doc })).resolves.toBe("manual");
  });

  it("asks for a manual copy when the DOM path throws", async () => {
    const doc = { createElement: () => { throw new Error("no dom"); } };
    await expect(copyText("hi", { nav: {}, doc })).resolves.toBe("manual");
  });
});
