import react from "@vitejs/plugin-react"; import tw from "@tailwindcss/vite"; import path from "path";
export default { root: "preview", base: "./", plugins: [react(), tw()], resolve: { alias: { "@": path.resolve("src") } },
  define: { "process.env.NODE_ENV": '"production"' },
  build: { outDir: "../dist-preview", emptyOutDir: true, assetsInlineLimit: 1e8, cssCodeSplit: false, modulePreload: false, rollupOptions: { output: { codeSplitting: false } } } };
