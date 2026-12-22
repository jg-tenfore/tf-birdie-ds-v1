import { DocsPage, useOf } from "@storybook/addon-docs/blocks";

import { DsDocsPage } from "./ds-docs-page";

/**
 * Storybook's autodocs page (`parameters.docs.page`), the same switch as tf-birdie-ds-v2's.
 *
 * Design System entries get the Design System template — summary, at a glance, in Birdie, live,
 * anatomy, rules, decisions, engineering — so every style and component reads the same way, and a
 * new one gets the template by being filed under `Design System/` with the `autodocs` tag.
 * Everything else keeps Storybook's own page.
 */
export function AutoDocsPage() {
    const of = useOf("meta");
    return of.type === "meta" && of.preparedMeta.title.startsWith("Design System/") ? <DsDocsPage /> : <DocsPage />;
}
