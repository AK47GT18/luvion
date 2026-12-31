import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Luvion Group — Electric Mobility in Malawi",
    short_name: "Luvion",
    description:
      "100% electric motorcycles, Kabaza management, and Vroom city rides in Lilongwe, Malawi.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#4B5AB2",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
