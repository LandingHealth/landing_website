"use client";

import { useEffect } from "react";

// A URL hash never reaches the server, so next.config redirects can't forward this old Product anchor.
export default function MovedSections() {
  useEffect(() => {
    if (window.location.hash === "#security") window.location.replace("/security");
  }, []);
  return null;
}
