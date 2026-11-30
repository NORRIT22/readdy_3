import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Readdy — Language Learning",
    short_name: "Readdy",
    description: "Build language skills through focused lessons, daily practice, and meaningful progress.",
    start_url: "/learn",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#0B1222",
    theme_color: "#080E21",
    categories: ["education", "productivity"],
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
