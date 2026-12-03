import { useEffect } from "react";
import { siteInfo } from "../data/siteInfo";

// Sets the browser tab title, e.g. "Oxford Crest | Lustré"
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${siteInfo.storeName}`
      : `${siteInfo.storeName} | Shoes, clothing, perfume and watches`;
  }, [title]);
}
