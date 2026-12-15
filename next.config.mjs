import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  trailingSlash: true,
};

// Resolve once before rendering. Next passes this value to its build workers.
export default function config() {
  const lookup = fileURLToPath(new URL("./scripts/app-store-version.py", import.meta.url));
  const version = process.env.RUNTOMAX_APP_STORE_VERSION ?? execFileSync("python3", [lookup], { encoding: "utf8" }).trim();
  if (!/^[0-9]+(?:\.[0-9]+){0,2}$/.test(version)) {
    throw new Error("Expected a numeric App Store release version");
  }
  process.env.RUNTOMAX_APP_STORE_VERSION = version;
  return { ...nextConfig, env: { RUNTOMAX_APP_STORE_VERSION: version } };
}
