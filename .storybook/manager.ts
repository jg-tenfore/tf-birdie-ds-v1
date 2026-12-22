import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

/**
 * Storybook chrome, matching tf-birdie-ds-v2 (and TF Crane): one brand row — the TenFore
 * wordmark, a hairline, then "Birdie V1" over a small uppercase "Design System" — so the TenFore
 * Storybooks read as one family and still say which one this is. It links to Start Here ›
 * Overview.
 *
 * The logo is `static/tenfore-logo.svg`, addressed relatively so it resolves locally and under
 * GitHub Pages' `/tf-birdie-ds-v1/storybook/`. Colors are literal copies of `brand` and `neutral`
 * in `src/theme/tokens.ts`: the manager bundle is built apart from the preview and can't import
 * from `src/`.
 */
addons.setConfig({
    theme: create({
        base: "light",
        brandTitle: `<span style="display:flex;align-items:center;gap:10px;font-family:Roboto,'Helvetica Neue',Arial,sans-serif">
        <img src="tenfore-logo.svg" width="82" height="22" alt="TenFore" style="display:block" />
        <span style="width:1px;height:28px;background:#d0d5dd"></span>
        <span style="display:flex;flex-direction:column;line-height:1.1">
            <span style="font-size:16px;font-weight:700;color:#101828">Birdie V1</span>
            <span style="font-size:10.5px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;color:#667085">Design System</span>
        </span>
    </span>`,
        brandUrl: "./?path=/docs/start-here-overview--overview",
        brandTarget: "_self",

        colorPrimary: "#227c48",
        colorSecondary: "#227c48",

        appBg: "#f9fafb",
        appContentBg: "#ffffff",
        appBorderColor: "#d0d5dd",
        appBorderRadius: 8,

        textColor: "#101828",
        textInverseColor: "#ffffff",
        textMutedColor: "#667085",

        barTextColor: "#344054",
        barSelectedColor: "#227c48",
        barBg: "#ffffff",

        inputBg: "#ffffff",
        inputBorder: "#d0d5dd",
        inputTextColor: "#101828",
        inputBorderRadius: 8,

        fontBase: "Roboto, 'Helvetica Neue', Arial, sans-serif",
    }),
    sidebar: {
        // Roots as headings (Start Here, Prototypes, Design System, Reviews, Archive); the archive
        // is kept rather than featured, so it starts closed.
        showRoots: true,
        collapsedRoots: ["archive"],
    },
});
