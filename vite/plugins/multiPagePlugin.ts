import { Plugin } from "vite";
import { existsSync } from "fs";
import path from "path";
import { getPagesDir, detectPagesDir } from "../config/pages.js";

/**
 * Custom Vite plugin to serve HTML pages from configured pages directory in development
 * Maps root-level URLs (e.g., /about.html) to pages directory
 * @param pagesPath - Relative path to pages directory (required)
 */
function multipageDevPlugin(pagesPath: string): Plugin {
  return {
    name: "vite:multipage-dev",
    configureServer(server) {
      // Validate that the pages directory exists when the server starts
      const pagesDir = getPagesDir(pagesPath);

      server.middlewares.use((req, _res, next) => {
        if (req.url && req.url.endsWith(".html")) {
          const fileName = req.url.replace(/^\//, "");
          const pagePath = path.resolve(pagesDir, fileName);

          if (existsSync(pagePath)) {
            // Transform the URL to let Vite handle the file processing
            const relativePath = path.relative(process.cwd(), pagePath);
            req.url = `/${relativePath}`;
          }
        }
        next();
      });
    },
  };
}

/**
 * Auto-detecting version of multipageDevPlugin
 * Searches for common pages directories
 */
function multipageDevPluginAuto(): Plugin {
  return {
    name: "vite:multipage-dev-auto",
    configureServer(server) {
      const detectedPath = detectPagesDir();

      if (!detectedPath) {
        throw new Error(
          "multipageDevPluginAuto: Could not find pages directory.\n" +
          "Searched for: src/pages, src/views, app/pages, pages, views, templates\n" +
          "Use multipageDevPlugin(path) to specify explicitly.",
        );
      }

      console.log(`Auto-detected pages directory: ${detectedPath}`);
      const pagesDir = getPagesDir(detectedPath);

      server.middlewares.use((req, _res, next) => {
        if (req.url && req.url.endsWith(".html")) {
          const fileName = req.url.replace(/^\//, "");
          const pagePath = path.resolve(pagesDir, fileName);

          if (existsSync(pagePath)) {
            // Transform the URL to let Vite handle the file processing
            const relativePath = path.relative(process.cwd(), pagePath);
            req.url = `/${relativePath}`;
          }
        }
        next();
      });
    },
  };
}

export { multipageDevPlugin, multipageDevPluginAuto };