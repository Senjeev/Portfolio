/**
 * Copies text. Returns "copied" when the clipboard API or the legacy
 * execCommand path worked, or "manual" when the visitor has to copy it.
 */
export async function copyText(text, { nav = globalThis.navigator, doc = globalThis.document } = {}) {
  try {
    if (nav?.clipboard?.writeText) {
      await nav.clipboard.writeText(text);
      return "copied";
    }
  } catch {
    // Permission denied or insecure context: fall through to the legacy path.
  }
  try {
    const area = doc.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    doc.body.appendChild(area);
    area.select();
    const ok = doc.execCommand?.("copy");
    area.remove();
    if (ok) return "copied";
  } catch {
    // Fall through to manual copy.
  }
  return "manual";
}
