const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.com" },
      { protocol: "https", hostname: "i.ibb.com" },
      { protocol: "https", hostname: "**" }
    ],
  },
};

export default nextConfig;
