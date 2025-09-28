// next.config.mjs
import MonacoWebpackPlugin from "monaco-editor-webpack-plugin";

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    // Set global object for workers
    config.output.globalObject = "self";

    // Only add plugin on client-side
    if (!isServer) {
      config.plugins.push(
        new MonacoWebpackPlugin({
          languages: [
            "json",
            "markdown",
            "css",
            "typescript",
            "javascript",
            "html",
            "python",
            "cpp",
            "java",
          ],
          filename: "static/[name].worker.js",
        }),
      );
    }

    return config;
  },
};

export default nextConfig;
