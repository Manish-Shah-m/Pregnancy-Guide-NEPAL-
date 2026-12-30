import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pregnancy Guide Nepal", short_name: "PregnancyGuide", description: "Maternal health companion for mothers in Nepal.",
    start_url: "/", scope: "/", display: "standalone", orientation: "portrait", background_color: "#fcfaf6", theme_color: "#0b1330", lang: "en",
    categories: ["health", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [{ name: "Warning signs", url: "/health/safety" }, { name: "Find care", url: "/discover/find-care" }, { name: "My diary", url: "/health/wellness" }],
  };
}
