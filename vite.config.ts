import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
    plugins: [
        // React
        react(),
        // Tailwind CSS
        tailwindcss(),
    ],
    staged: {
        "*": "vp check --fix",
    },
    fmt: {
        tabWidth: 4,
        printWidth: 120,
    },
    lint: {
        jsPlugins: [
            {
                name: "vite-plus",
                specifier: "vite-plus/oxlint-plugin",
            },
        ],
        rules: {
            "vite-plus/prefer-vite-plus-imports": "error",
        },
        options: {
            typeAware: true,
            typeCheck: true,
        },
    },
    root: resolve(__dirname, "src"),
    build: {
        outDir: "../dist",
        emptyOutDir: true,
        // rolldownOptions: {
        //     input: {
        //         main: "src/index.html",
        //     },
        // },
    },
});
