import { Code } from "../../../docs-kit/docs-kit";
import type { DsDoc } from "../types";

/**
 * Logos: the TenFore wordmark and square mark, their colourways, and where each goes. The
 * reference sheet is src/stories/foundations/logos.stories.tsx (export Marks).
 */
const doc: DsDoc = {
    art: "ds-logos",
    artNote: "Banner: a crest drawn on its construction circles, with its clear-space margin and its smallest size.",
    summary: (
        <>
            Two TenFore marks in three colourways each, in <Code>/logos</Code>. The <strong>square mark</strong> is the workhorse: the
            drawer header, the launcher icon, the favicon. The <strong>wordmark</strong> goes where there is room and the brand needs
            naming: the login screen and printed receipts. Always load them with <Code>assetUrl()</Code>, never a hard-coded path.
        </>
    ),
    status: "core",
    statusNote: <>Shared by both themes. The replica&rsquo;s drawer header uses the white square mark.</>,
    useFor: [
        <>
            The square mark (<Code>tf-square-*.svg</Code>): the drawer header, launcher, favicon, anywhere under about 120px wide.
        </>,
        <>
            The wordmark (<Code>tf-logo*.svg</Code>): login, receipts, the register close-out summary.
        </>,
        "White on dark or brand grounds (the sign-in brand panel); black for single-colour print.",
    ],
    dontUseFor: [
        "The app bar. The course name does that job in less height.",
        "Recolouring, stretching or outlining a mark. Use one of the six files as they are.",
        "Another company's logo. The store images folder holds third-party brand logos; keep them off Birdie screens.",
    ],
    inBirdie: [
        {
            label: "The drawer, as shipped",
            caption: <>The white square mark at the top of the drawer&rsquo;s dark identity block.</>,
            shot: "prototypes-tablet-global-nav-navigation-drawer--open",
            storyId: "prototypes-tablet-global-nav-navigation-drawer--open",
        },
        {
            label: "Sign in, tablet proposal",
            caption: <>The white wordmark at the top of the green brand panel, 168px wide (auth-layout.tsx).</>,
            shot: "prototypes-tablet-sign-in-log-in--default",
            storyId: "prototypes-tablet-sign-in-log-in--default",
        },
    ],
    tokens: [
        { token: <Code>logos/tf-square-color.svg</Code>, value: "square, colour", role: "Default square mark on light grounds." },
        { token: <Code>logos/tf-square-white.svg</Code>, value: "square, white", role: "Dark and brand grounds: the drawer header." },
        { token: <Code>logos/tf-square-black.svg</Code>, value: "square, black", role: "Single-colour print." },
        { token: <Code>logos/tf-logo.svg</Code>, value: "wordmark, colour", role: "Login, light grounds." },
        { token: <Code>logos/tf-logo-white.svg</Code>, value: "wordmark, white", role: "Dark mode, photo overlays." },
        { token: <Code>logos/tf-logo-black.svg</Code>, value: "wordmark, black", role: "Receipts, faxed reports." },
    ],
    decisions: [
        {
            decision: "No logo in the app bar.",
            why: "Height is the scarce resource; the course name and the square mark in the drawer do the job (logos.stories.tsx; CLAUDE.md rule 2).",
        },
        {
            decision: "assetUrl() for every logo.",
            why: "The deployed Storybook lives under a repo subpath, so /logos/x.svg works locally and breaks on Pages (CLAUDE.md, Static assets).",
        },
    ],
    dos: ["Pick the colourway for the ground it sits on.", "Leave clear space around the mark."],
    donts: ["Hard-code /logos/… paths.", "Put the wordmark where it would be under 120px wide."],
    a11y: [
        <>
            A logo next to the product name is decorative: give it an empty <Code>alt</Code>. Alone, its alt is TenFore.
        </>,
    ],
    engineering: {
        import: 'import { assetUrl } from "@/utils/asset-url";',
        snippet: `<img src={assetUrl("logos/tf-square-color.svg")} alt="" width={40} height={40} />`,
    },
    related: [
        { name: "Icons", id: "design-system-styles-icons" },
        { name: "Images", id: "design-system-styles-images" },
    ],
};

export default doc;
