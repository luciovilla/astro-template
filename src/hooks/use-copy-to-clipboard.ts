import { useCallback, useEffect, useState } from "react";

export function useCopyToClipboard(): [
  boolean,
  (text: string) => Promise<boolean>,
] {
  const [isCopied, setIsCopied] = useState(false);

  const copyText = useCallback(async (text: string) => {
    if (!navigator?.clipboard) {
      console.warn("Clipboard not supported");
      return false;
    }

    // Try to save to clipboard then save it in the state if worked
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      return true;
    } catch (error) {
      console.error("Copy failed", error);
      setIsCopied(false);
      return false;
    }
  }, []);

  useEffect(() => {
    if (isCopied) {
      const timer = setTimeout(() => {
        setIsCopied(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [isCopied]);

  return [isCopied, copyText];
}
