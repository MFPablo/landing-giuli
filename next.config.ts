import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // El taller se dividió en dos por edad; el link viejo ya se había compartido
      {
        source: "/eventos/taller-hermanos",
        destination: "/eventos/taller-hermanos-8-a-13",
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
