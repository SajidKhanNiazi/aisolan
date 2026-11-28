import { describe, it, expect } from "vitest";
import manifest from "@/app/manifest";
import fs from "fs";
import path from "path";

describe("Bookzello PWA — Web Manifest & Configuration", () => {
  it("provides valid App Router Web Manifest conforming to PWA installability criteria", () => {
    const pwaManifest = manifest();

    expect(pwaManifest.name).toBe("Bookzello");
    expect(pwaManifest.short_name).toBe("Bookzello");
    expect(pwaManifest.display).toBe("standalone");
    expect(pwaManifest.start_url).toBe("/dashboard");
    expect(pwaManifest.scope).toBe("/");
    expect(pwaManifest.theme_color).toBe("#1852E8");
    expect(pwaManifest.background_color).toBe("#FFFFFF");

    // Icons array must include 192, 512, and maskable icons
    const icons = pwaManifest.icons || [];
    expect(icons.length).toBeGreaterThanOrEqual(4);

    const icon192 = icons.find((i) => i.sizes === "192x192" && i.purpose === "any");
    const icon192Maskable = icons.find((i) => i.sizes === "192x192" && i.purpose === "maskable");
    const icon512 = icons.find((i) => i.sizes === "512x512" && i.purpose === "any");
    const icon512Maskable = icons.find((i) => i.sizes === "512x512" && i.purpose === "maskable");

    expect(icon192).toBeDefined();
    expect(icon192Maskable).toBeDefined();
    expect(icon512).toBeDefined();
    expect(icon512Maskable).toBeDefined();

    // Verify files actually exist in public directory
    expect(fs.existsSync(path.join(process.cwd(), "public", "icon-192.png"))).toBe(true);
    expect(fs.existsSync(path.join(process.cwd(), "public", "icon-512.png"))).toBe(true);
    expect(fs.existsSync(path.join(process.cwd(), "public", "icon-maskable-192.png"))).toBe(true);
    expect(fs.existsSync(path.join(process.cwd(), "public", "icon-maskable-512.png"))).toBe(true);
    expect(fs.existsSync(path.join(process.cwd(), "public", "apple-touch-icon.png"))).toBe(true);
  });
});

describe("Bookzello PWA — Safe Service Worker & Caching Rules", () => {
  const swPath = path.join(process.cwd(), "public", "sw.js");

  it("verifies service worker file exists in public/sw.js", () => {
    expect(fs.existsSync(swPath)).toBe(true);
  });

  it("verifies service worker strictly forbids caching of sensitive data, non-GET mutations, and APIs", () => {
    const swContent = fs.readFileSync(swPath, "utf-8");

    // Never intercept non-GET requests (mutations, bookings)
    expect(swContent).toContain('request.method !== "GET"');

    // Never cache API routes
    expect(swContent).toContain('/api/');

    // Never cache RSC payloads
    expect(swContent).toContain('_rsc');

    // Network-first for navigation requests
    expect(swContent).toContain('request.mode === "navigate"');

    // Honest offline fallback page
    expect(swContent).toContain('/offline.html');
  });

  it("verifies public/offline.html exists and provides zero-dependency offline screen", () => {
    const offlinePath = path.join(process.cwd(), "public", "offline.html");
    expect(fs.existsSync(offlinePath)).toBe(true);

    const offlineContent = fs.readFileSync(offlinePath, "utf-8");
    expect(offlineContent).toContain("Offline — Bookzello");
    expect(offlineContent).toContain("Retry Connection");
    expect(offlineContent).toContain("window.addEventListener('online'");
  });
});

describe("Bookzello PWA — Root Layout Viewport & Mobile Meta", () => {
  const layoutPath = path.join(process.cwd(), "src", "app", "layout.tsx");

  it("exports proper mobile viewport configuration with themeColor and viewportFit cover", () => {
    const layoutContent = fs.readFileSync(layoutPath, "utf-8");

    expect(layoutContent).toContain('themeColor: "#1852E8"');
    expect(layoutContent).toContain('viewportFit: "cover"');
    expect(layoutContent).toContain('appleWebApp:');
    expect(layoutContent).toContain('capable: true');
    expect(layoutContent).toContain('applicationName: "Bookzello"');
    expect(layoutContent).toContain('<PwaRegister />');
  });
});

