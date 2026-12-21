import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Сайт собирается в статические файлы (папка out/), чтобы его можно было
  // раздавать из Yandex Object Storage, а не только с Vercel.
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
