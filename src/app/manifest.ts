import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Insurance Center — Augusta GA",
    short_name: "Insurance Center",
    description:
      "Independent insurance agency serving Augusta, GA and the Carolinas since 1960.",
    start_url: "/",
    display: "standalone",
    background_color: "#fefcf8",
    theme_color: "#0c2340",
    icons: [
      { src: "/icon.png", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
