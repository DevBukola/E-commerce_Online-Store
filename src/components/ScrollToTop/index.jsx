import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// React Router changes the page without reloading, so the scroll position stays
// where it was. This puts the reader back at the top whenever the page changes.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
