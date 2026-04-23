import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === "production";
const isDesktopShell = process.env.NEXT_PUBLIC_DESKTOP_SHELL === "tauri";
const tauriDevHost = process.env.TAURI_DEV_HOST ?? "127.0.0.1";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  assetPrefix:
    isDesktopShell && !isProduction ? `http://${tauriDevHost}:3000` : undefined,
  turbopack: {
    root: currentDirectory,
  },
};

export default nextConfig;
