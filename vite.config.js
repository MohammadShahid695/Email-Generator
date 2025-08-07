import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// vite.config.js
export default {
  server: {
    proxy: {
      "/generate-email": "http://localhost:5000", // Proxy requests to backend server
    },
  },
};
