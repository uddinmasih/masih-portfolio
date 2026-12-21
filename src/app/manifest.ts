import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Masih Uddin — Full Stack Developer & AI Enthusiast",
    short_name: "Masih Uddin",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f3ea",
    theme_color: "#f7f3ea",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
