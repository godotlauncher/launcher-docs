import React, { createContext, type ReactNode } from "react";
import {
  isActiveSidebarItem,
  useVisibleSidebarItems,
} from "@docusaurus/plugin-content-docs/client";
import DocSidebarItems from "@theme-original/DocSidebarItems";
import type { Props } from "@theme/DocSidebarItems";

export const MatchingCategories = createContext<readonly number[]>([]);

/** Some guides are linked from more than one group in the same menu. */
export default function DocSidebarItemsWrapper(props: Props): ReactNode {
  const items = useVisibleSidebarItems(props.items, props.activePath);
  const matches = items.flatMap((item, index) =>
    item.type === "category" && isActiveSidebarItem(item, props.activePath)
      ? [index]
      : [],
  );

  return (
    <MatchingCategories.Provider value={matches}>
      <DocSidebarItems {...props} />
    </MatchingCategories.Provider>
  );
}
