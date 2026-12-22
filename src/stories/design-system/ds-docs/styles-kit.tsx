import type { ReactNode } from "react";

import { DOC } from "../../docs-kit/docs-kit";

/**
 * Small inline pieces for the Design System write-ups (`content/*.tsx`) and the Styles stories.
 * Kept out of `content/`, whose every file is read as a page.
 */

/** An inline colour chip with its value: for token tables and running text. */
export const Hex = ({ c, children }: { c: string; children?: ReactNode }) => (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, verticalAlign: "middle" }}>
        <span style={{ width: 14, height: 14, borderRadius: 4, background: c, boxShadow: `inset 0 0 0 1px ${DOC.line}`, flexShrink: 0 }} />
        <code style={{ fontFamily: DOC.mono, fontSize: 12.5 }}>{children ?? c}</code>
    </span>
);

const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex: string) => {
    const h = hex.replace("#", "");
    const full =
        h.length === 3
            ? h
                  .split("")
                  .map((x) => x + x)
                  .join("")
            : h;
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

/** WCAG contrast ratio between two hex colours. */
export const contrastRatio = (fg: string, bg: string) => {
    const [a, b] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
    return (a + 0.05) / (b + 0.05);
};

/**
 * A computed contrast pair: a sample, the ratio, and the WCAG verdict for normal text (4.5:1),
 * large text (3:1) or a non-text boundary (3:1). Never type a ratio by hand; write this.
 */
export const Contrast = ({
    fg,
    bg,
    label = "Aa",
    size = "text",
}: {
    fg: string;
    bg: string;
    label?: string;
    size?: "text" | "large" | "non-text";
}) => {
    const r = contrastRatio(fg, bg);
    const need = size === "text" ? 4.5 : 3;
    const ok = r >= need;
    return (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, verticalAlign: "middle", whiteSpace: "nowrap" }}>
            <span
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minWidth: 30,
                    height: 20,
                    padding: "0 6px",
                    borderRadius: 5,
                    background: bg,
                    color: fg,
                    fontSize: 11.5,
                    fontWeight: 700,
                    boxShadow: `inset 0 0 0 1px ${DOC.line}`,
                }}
            >
                {label}
            </span>
            <code style={{ fontFamily: DOC.mono, fontSize: 12.5 }}>{r.toFixed(2)}:1</code>
            <span style={{ fontSize: 12, fontWeight: 700, color: ok ? DOC.brandText : DOC.roseText }}>{ok ? "passes" : "fails"}</span>
        </span>
    );
};
