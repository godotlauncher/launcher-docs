import React, { useContext, useState, type ReactNode } from "react";
import { useDocSidebarItemsExpandedState } from "@docusaurus/plugin-content-docs/client";
import Category from "@theme-original/DocSidebarItem/Category";
import type { Props } from "@theme/DocSidebarItem/Category";
import { MatchingCategories } from "../../DocSidebarItems";

export default function CategoryWrapper(props: Props): ReactNode {
  const matches = useContext(MatchingCategories);
  const { expandedItem } = useDocSidebarItemsExpandedState();
  // Remember the chosen group so closing it won't reopen a different one.
  const [lastMatch, setLastMatch] = useState<number>();
  const selected = matches.find((index) => index === expandedItem);
  if (selected !== undefined && selected !== lastMatch) {
    setLastMatch(selected);
  }
  const active = matches.find((index) => index === lastMatch) ?? matches[0];
  const duplicate = matches.includes(props.index) && props.index !== active;

  return (
    <Category
      {...props}
      item={{ ...props.item, collapsed: true }}
      activePath={duplicate ? "" : props.activePath}
    />
  );
}
