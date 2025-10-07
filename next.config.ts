import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // unoptimized: true, ===> ini untuk memperbolehkan semua gambar dari luar

    remotePatterns: [
      {
        protocol: "https",
        hostname: "bmw.astra.co.id",
        port: "",
        pathname: "/**",
      },
      // {
      //   protocol: "https",
      //   hostname: "bmw.astra.co.id",
      //   port: "",
      //   pathname: "/**",
      // },
    ],
  }
};

export default nextConfig;
