"use client";

import { useState, useEffect } from "react";

export function useMediaQuery(query: string): boolean {
  const [value, setValue] = useState(false);

  useEffect(() => {
    function check() {
      const media = window.matchMedia(query);
      setValue(media.matches);
    }
    check();
    const media = window.matchMedia(query);
    media.addEventListener("change", check);
    return () => media.removeEventListener("change", check);
  }, [query]);

  return value;
}
