import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Firas - The Inked Engineer",
    short_name: "TheInkedEngineer",
    description:
      "Hi, I am Firas & I build things. I am a Staff Software Engineer working across mobile products, developer infrastructure, and AI tooling, sharing technical articles and creative projects.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4D35E",
    theme_color: "#F4D35E",
    lang: "en",
    categories: ["technology", "software", "development", "blog"],
    // Add icons here if/when corresponding files exist in /public
    // icons: [
    //   { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    //   { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
    // ],
  }
}

