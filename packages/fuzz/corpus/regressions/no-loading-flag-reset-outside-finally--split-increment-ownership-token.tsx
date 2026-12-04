// rule: no-loading-flag-reset-outside-finally
// weakness: alias-guard
// source: latest-request token read after a separate increment
// verdict: pass

import { useRef, useState } from "react";

declare function loadPreview(id: string): Promise<string>;

export const usePreview = (id: string) => {
  const [pending, setPending] = useState(false);
  const counterRef = useRef(0);

  const start = async () => {
    counterRef.current += 1;
    const seq = counterRef.current;
    setPending(true);
    try {
      await loadPreview(id);
    } finally {
      if (seq === counterRef.current) setPending(false);
    }
  };

  return { pending, start };
};
