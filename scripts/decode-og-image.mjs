// public/og-image.jpg is regenerated from scripts/og-image.html, but binary
// files cannot be pushed through the GitHub connector used for this repo.
// The JPEG therefore also lives base64-encoded in scripts/og-image.jpg.b64
// and the build decodes it over the stale copy Vite puts in dist/.
import { readFileSync, writeFileSync } from "node:fs";

const encoded = readFileSync(new URL("./og-image.jpg.b64", import.meta.url), "utf8");
writeFileSync(new URL("../dist/og-image.jpg", import.meta.url), Buffer.from(encoded, "base64"));
