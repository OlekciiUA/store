// import { useLazyLoadSection } from "../hooks/useLazyLoadSection";

// const LazySection = ({ children, direction }) => {
//   const [ref, style, shouldRender] = useLazyLoadSection(direction);

//   return (
//     <section ref={ref} style={style}>
//       {shouldRender && children}
//     </section>
//   );
// };

// export default LazySection;


import { useState, useEffect, useRef } from "react";

const LazySection = ({ children, direction = "left", shouldLoad = true, onLoaded }) => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!shouldLoad) return;

    const node = sectionRef.current;
    if (!node) return;

    // небольшой таймаут чтобы анимация не срабатывала мгновенно
    const timeout = setTimeout(() => setVisible(true), 500);

    return () => clearTimeout(timeout);
  }, [shouldLoad]);

  // вызываем onLoaded после завершения CSS-анимации
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || !onLoaded) return;

    const handleTransitionEnd = (e) => {
      if (e.propertyName === "transform") { // отслеживаем окончание анимации
        onLoaded();
      }
    };

    node.addEventListener("transitionend", handleTransitionEnd);

    return () => node.removeEventListener("transitionend", handleTransitionEnd);
  }, [visible, onLoaded]);

  return (
    <div
      ref={sectionRef}
      className={`lazy__Section ${direction} ${visible ? "visible" : ""}`}
    >
      {children}
    </div>
  );
};

export default LazySection;
