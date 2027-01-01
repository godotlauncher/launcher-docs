import React, { type ReactNode } from "react";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import DocItemTOCMobile from "@theme-original/DocItem/TOC/Mobile";
import TOCItems from "@theme/TOCItems";

import styles from "./styles.module.css";

/** Keep the installation guide's platform links in reach when the outline is closed. */
export default function DocItemTOCMobileWrapper(): ReactNode {
  const { metadata, toc } = useDoc();
  if (metadata.id !== "getting-started/installation") {
    return <DocItemTOCMobile />;
  }

  const platforms = toc.filter(({ id }) => ["windows", "macos", "linux"].includes(id));
  return (
    <>
      <DocItemTOCMobile />
      {platforms.length > 0 && (
        <nav className={styles.platforms} aria-label="Installation by platform">
          <TOCItems toc={platforms} className={styles.list} linkClassName={styles.link} />
        </nav>
      )}
    </>
  );
}
