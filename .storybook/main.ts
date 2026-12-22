import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import type { StorybookConfig } from "@storybook/react-vite";
import remarkGfm from "remark-gfm";

const here = dirname(fileURLToPath(import.meta.url));

const config: StorybookConfig = {
    stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],

    addons: [
        {
            name: "@storybook/addon-docs",
            // MDX has no table support without GFM, so the Introduction page's two
            // tables were rendering as raw pipe-delimited text.
            options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
        },
        "@storybook/addon-a11y",
        "@storybook/addon-themes",
    ],

    framework: "@storybook/react-vite",

    // Served at stable URLs in both dev and the static build, so stories and the
    // Pages landing page reference one path. Resolve with `assetUrl()` /
    // `storeImage()` — never hard-code, since production sits under a subpath.
    staticDirs: [
        { from: "../logos", to: "/logos" },
        // Real product photography for the Pro Shop and Quick Order tiles.
        { from: "../store/images", to: "/store-images" },
        // Profile photos for the attached-customer chip on the mobile screens.
        { from: "../avatars", to: "/avatars" },
        // The sidebar's TenFore logo, `legacy-redirects.js` (old ids from before
        // the Dec 22 regroup → their new pages, loaded by manager-head.html and
        // preview-head.html), and `docs/`: the docs pages' art and screenshots,
        // served at `/docs` so MDX can use relative `docs/x.webp` URLs that hold
        // locally and under the Pages base. Same layout as tf-birdie-ds-v2.
        "./static",
    ],

    // The autodocs tab reads "Overview", not "Docs" (matches tf-birdie-ds-v2).
    docs: { defaultName: "Overview" },

    // Storybook's onboarding checklist and "what's new" toasts push the docs
    // down the sidebar; this Storybook is for reviewing Birdie.
    core: { disableWhatsNewNotifications: true },
    features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false },

    viteFinal: async (viteConfig, { configType }) => {
        // Agent worktrees (.claude/) and the assembled site (dist/) would
        // otherwise be watched, and every agent save reloads the docs.
        viteConfig.server = {
            ...viteConfig.server,
            watch: { ...viteConfig.server?.watch, ignored: ["**/.claude/**", "**/dist/**"] },
        };
        viteConfig.resolve = {
            ...viteConfig.resolve,
            alias: { ...viteConfig.resolve?.alias, "@": resolve(here, "../src") },
        };

        // On GitHub Pages the Storybook lives under a repo subpath, beneath a
        // landing page at the root. Dev stays at "/".
        if (configType === "PRODUCTION") {
            viteConfig.base = "/tf-birdie-ds-v1/storybook/";
        }

        return viteConfig;
    },
};

export default config;
