/**
 * Parts shared by the dated pages under Reviews: a thumbnail grid of a review's screens, and a
 * linked thumbnail. Everything else on those pages is the docs kit (`../docs-kit/docs-kit`).
 * Screens are the captures in `.storybook/static/docs/screens/<story-id>.webp`
 * (`node scripts/capture-screens.mjs --prefix reviews- --missing`).
 */
import type { ReactNode } from "react";

import { DOC, Eyebrow, Grid, ScreenThumb, linkProps, screen } from "../docs-kit/docs-kit";
import type { FrameKind } from "../docs-kit/docs-kit";

export interface Shot {
    /** The story id: the thumbnail is its capture, and a click opens it. */
    id: string;
    title: ReactNode;
    /** A line under the title. */
    caption?: ReactNode;
    /** A small eyebrow over the title ("Option A", "Today"). */
    eyebrow?: ReactNode;
    /** A green badge on the thumbnail ("Chosen"). */
    badge?: ReactNode;
    frame?: FrameKind;
}

/** A screenshot that opens its story. */
export const LinkedThumb = ({ id, badge, frame, peek }: { id: string; badge?: ReactNode; frame?: FrameKind; peek?: number }) => (
    <a {...linkProps({ to: id })} className="bd-card-link" aria-label="Open the story">
        <ScreenThumb src={screen(id)} badge={badge} frame={frame} peek={peek} />
    </a>
);

/** A review's screens, as a grid of linked thumbnails with a title and a line each. */
export const ShotGrid = ({ shots, cols = 3 }: { shots: Shot[]; cols?: 2 | 3 | 4 }) => (
    <Grid cols={cols}>
        {shots.map((s) => (
            <figure key={s.id} style={{ margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <LinkedThumb id={s.id} badge={s.badge} frame={s.frame} />
                <figcaption style={{ display: "flex", flexDirection: "column", gap: 2, padding: "0 4px" }}>
                    {s.eyebrow && <Eyebrow>{s.eyebrow}</Eyebrow>}
                    <a {...linkProps({ to: s.id })} className="bd-card-link">
                        <span className="bd-card-title" style={{ fontSize: 14, lineHeight: "20px", fontWeight: 600, color: DOC.ink }}>
                            {s.title}
                        </span>
                    </a>
                    {s.caption && <span style={{ fontSize: 13, lineHeight: "19px", color: DOC.body }}>{s.caption}</span>}
                </figcaption>
            </figure>
        ))}
    </Grid>
);
