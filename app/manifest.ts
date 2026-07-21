import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {

  return {

    name: "Larisa Store",

    short_name: "Larisa",

    description:
      "Parfum dan buhur premium dengan aroma elegan dari Larisa Store.",

    start_url: "/",

    display: "standalone",

    background_color: "#ffffff",

    theme_color: "#059669",

    icons: [
      {
        src: "./favicon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],

  };

}