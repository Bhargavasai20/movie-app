const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        pathname: "/t/p/**",
      },
    ],
  },
 
 // experimental: {
   // allowedDevOrigins: ["http://192.168.4.155:3000", "http://localhost:3000"],
 // },
};

export default nextConfig;
