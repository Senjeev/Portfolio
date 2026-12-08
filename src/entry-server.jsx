import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

/** Renders the whole page to an HTML string at build time. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
