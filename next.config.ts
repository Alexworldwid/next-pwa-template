import type { NextConfig } from "next";
import withPWAInit from "next-pwa";


const withPwa = withPWAInit({
  dest: "public",
  disable: (process.env.NODE_ENV ?? "development") === "development"
})

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
};

export default withPwa(nextConfig);
