import { useEffect, useRef, useState } from "react";

export function useLazyLoadSection(direction = "left") {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false); 

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true); 
          setIsVisible(true); 
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  const style = {
    opacity: isVisible ? 1 : 0,
    transform:
      isVisible
        ? "translateX(0)"
        : direction === "left"
        ? "translateX(-500px)"
        : "translateX(500px)",
    transition: "all 0.5s ease-out"
  };

  return [ref, style, shouldRender];
}
