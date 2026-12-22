import { Code } from "../../../docs-kit/docs-kit";
import { Contrast } from "../styles-kit";
import type { DsDoc } from "../types";

import { brand, status } from "@/theme/tokens";

const doc: DsDoc = {
    summary: (
        <>
            A photo or initials in a circle. Birdie shows two very different people this way: the <strong>operator</strong> signed in to the
            till, and the <strong>member</strong> being served. They are sized differently on purpose: the operator knows who they are, but
            a member avatar is there to match a face to the person at the counter, and that needs pixels.
        </>
    ),
    statusNote: (
        <>
            No screen imports MUI Avatar yet. The handheld replica shows the attached customer&rsquo;s photo in a circle on its own, on the
            shipping app&rsquo;s theme.
        </>
    ),
    mui: ["Avatar", "AvatarGroup"],
    useFor: [
        <>The operator in the app bar, with the shift-open dot.</>,
        <>Members in lookup results and on their profile, large enough to match a face.</>,
        <>Players on a tee time, in a list row or a chip.</>,
    ],
    dontUseFor: [
        <>Products: use the product photo in a tile or Image List.</>,
        <>An icon for a category or an action: use the icon itself.</>,
        <>Identifying someone with no name beside them: the name always goes next to it.</>,
    ],
    inBirdie: [
        {
            label: "Attached customer, handheld as shipped",
            caption: (
                <>
                    The customer attached to the order sits in a bar above the bottom navigation: their photo in a circle, their name, and
                    the item count. Kept as-is in the replica.
                </>
            ),
            shot: "prototypes-mobile-pro-shop-register-order--items-in-order",
            storyId: "prototypes-mobile-pro-shop-register-order--items-in-order",
            frame: "handheld",
        },
    ],
    anatomy: [
        { part: "Circle", description: "A photo, or initials on a fill when there is no photo." },
        { part: "Initials", description: "Two letters, sized to about 40% of the circle." },
        { part: "Status dot (optional)", description: "A Badge dot at the bottom right: shift open on an operator." },
    ],
    variants: [
        {
            name: "Photo",
            use: "Members with a photo on file; the best way to match a face.",
            avoid: "Stretched or cropped faces; use object-fit cover.",
        },
        { name: "Initials, brand fill", use: "The operator.", avoid: "Members: brand green is for the action to take." },
        { name: "Initials, grey fill", use: "Members with no photo.", avoid: "Colour-coding members by status through the fill." },
    ],
    sizing: [
        { size: "32", height: "32px", use: "Table rows." },
        { size: "40", height: "40px", use: "List items." },
        { size: "48", height: "48px", use: "The operator in the app bar." },
        { size: "56–64", height: "56–64px", use: "Member lookup results." },
        { size: "96", height: "96px", use: "Member profile." },
    ],
    behavior: [
        <>An avatar is not a target on its own. When it opens something, the whole row or the IconButton around it is the target.</>,
        <>When a photo fails to load, fall back to initials.</>,
        <>The operator&rsquo;s dot means the shift is open under that name, not online presence.</>,
    ],
    content: [
        <>Initials from the first and last name: Jordan Ellis is JE.</>,
        <>Always put the name next to the avatar, with one line of detail (membership, number, balance).</>,
    ],
    dos: [
        <>Size member avatars larger than the operator&rsquo;s.</>,
        <>Use a real photo for members whenever there is one.</>,
        <>Use the alt text or the name beside it to say who it is.</>,
    ],
    donts: [
        <>Don&rsquo;t show an avatar with no name beside it.</>,
        <>Don&rsquo;t use member avatars smaller than 56px in lookup results.</>,
        <>Don&rsquo;t put a status in the fill colour.</>,
    ],
    a11y: [
        <>A photo avatar has alt text with the person&rsquo;s name, or is hidden when the name is right beside it.</>,
        <>
            Initials on the operator&rsquo;s brand fill: <Contrast fg="#ffffff" bg={brand[600]} label="DK" />.
        </>,
        <>The shift dot is backed by text: Signed in 9:04 AM.</>,
    ],
    decisions: [
        {
            decision: "Member avatars larger than operator avatars",
            why: "The operator knows who they are; a member avatar exists to match a face to the person at the counter (Avatar story).",
        },
        {
            decision: "The operator's dot means shift open",
            why: "It shows whether this till is open under my name, which matters at close-out when the drawer reconciles to a person (Avatar story, In context).",
        },
    ],
    tokens: [
        { token: <Code>brand[600]</Code>, value: brand[600], role: "operator initials fill" },
        { token: <Code>touchTarget.min</Code>, value: "48", role: "operator avatar size" },
        { token: <Code>status.success.main</Code>, value: status.success.main, role: "shift-open dot" },
    ],
    engineering: {
        import: 'import Avatar from "@mui/material/Avatar";',
        themeOverride: (
            <>
                No override in <Code>src/theme/birdie-theme.ts</Code>. Set the size with <Code>sx</Code> width and height from the table
                above.
            </>
        ),
        snippet: `<Badge variant="dot" color="success" overlap="circular" anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
    <Avatar sx={{ width: 48, height: 48, bgcolor: brand[600] }}>DK</Avatar>
</Badge>`,
    },
    related: [
        { name: "Badge", id: "design-system-components-media-visuals-badge" },
        { name: "List", id: "design-system-components-layout-structure-list" },
        { name: "Chip", id: "design-system-components-feedback-status-chip" },
        { name: "Surfaces", id: "design-system-components-layout-structure-surfaces" },
    ],
};

export default doc;
