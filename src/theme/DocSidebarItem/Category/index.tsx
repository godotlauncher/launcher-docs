import React, { useContext, useState, type ReactNode } from "react";
import { useDocSidebarItemsExpandedState } from "@docusaurus/plugin-content-docs/client";
import Category from "@theme-original/DocSidebarItem/Category";
import type { Props } from "@theme/DocSidebarItem/Category";
import { MatchingCategories } from "../../DocSidebarItems";

/**
 * Give category links that act as buttons the same Space shortcut as native buttons.
 * @param event Keyboard input on the category link.
 */
function handleCategoryKeyDown(event: React.KeyboardEvent<HTMLAnchorElement>) {
  if (event.key !== " " || event.currentTarget.getAttribute("role") !== "button") return;
  event.preventDefault();
  if (!event.repeat) event.currentTarget.click();
}

/**
 * Expand only the selected group when a guide appears in multiple categories.
 * @param props The category and its position in the sidebar.
 */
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
  const categoryProps = { ...props, onKeyDown: handleCategoryKeyDown };

  return (
    <Category
      {...categoryProps}
      item={{ ...props.item, collapsed: true }}
      activePath={duplicate ? "" : props.activePath}
    />
  );
}
