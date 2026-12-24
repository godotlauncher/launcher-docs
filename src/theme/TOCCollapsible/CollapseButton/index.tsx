import React, { type ReactNode } from "react";
import CollapseButton from "@theme-original/TOCCollapsible/CollapseButton";
import type { Props } from "@theme/TOCCollapsible/CollapseButton";

/** Expose the native outline state to assistive technology and the platform shortcuts. */
export default function CollapseButtonWrapper(props: Props): ReactNode {
  return <CollapseButton {...props} aria-expanded={!props.collapsed} />;
}
