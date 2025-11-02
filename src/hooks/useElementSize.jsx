import { useState, useCallback, useRef, useEffect } from "react";

export function useElementSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const observerRef = useRef(null);

  const updateSize = useCallback((node) => {
    if (node) {
      observerRef.current = new ResizeObserver(([entry]) => {        
        const { width, height } = entry.contentRect;
        setSize({ width, height });
      });
      observerRef.current.observe(node);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  return [updateSize, size];
}