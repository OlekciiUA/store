import { useEffect, useRef, useState } from "react";

export function useScrollSections(containerRef, sectionsCount, options = {}) {
    const { threshold = 0.3, hideOnScrollUp = true } = options;

    const [visibleSections, setVisibleSections] = useState([0]);
    const visibleRef = useRef(new Set([0]));
    const lastScrollY = useRef(typeof window !== "undefined" ? window.scrollY : 0);
    const scrollDirection = useRef("down");
    const rafId = useRef(null);

    useEffect(() => {
        const getNodes = () =>
            containerRef?.current ? Array.from(containerRef.current.querySelectorAll("section")) : [];

        const updateVisibility = () => {
            const nodes = getNodes();
            if (nodes.length === 0) return;

            const windowHeight = window.innerHeight || 1;
            const activationLine = windowHeight * (1 - threshold);
            let changed = false;

            nodes.forEach((node, idx) => {
                if (idx === 0) {
                    if (!visibleRef.current.has(0)) {
                        visibleRef.current.add(0);
                        changed = true;
                    }
                    return;
                }

                const prevNode = nodes[idx - 1];
                const prevBottom = prevNode ? prevNode.getBoundingClientRect().bottom : Infinity;

                const isLast = idx === sectionsCount - 1 || idx === nodes.length - 1;

                if (scrollDirection.current === "down" && (prevBottom <= activationLine || isLast)) {
                    if (!visibleRef.current.has(idx)) {
                        visibleRef.current.add(idx);
                        changed = true;
                    }
                    return;
                }

                if (hideOnScrollUp && scrollDirection.current === "up") {
                    const rectTop = node.getBoundingClientRect().top;
                    if (rectTop > windowHeight && visibleRef.current.has(idx)) {
                        visibleRef.current.delete(idx);
                        changed = true;
                    }
                }
            });

            if (changed) {
                setVisibleSections(Array.from(visibleRef.current).sort((a, b) => a - b));
            }
        };

        const onScroll = () => {
            const currentY = window.scrollY;
            if (currentY > lastScrollY.current) scrollDirection.current = "down";
            else if (currentY < lastScrollY.current) scrollDirection.current = "up";
            lastScrollY.current = currentY;

            if (rafId.current == null) {
                rafId.current = requestAnimationFrame(() => {
                    updateVisibility();
                    rafId.current = null;
                });
            }
        };

        onScroll();

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (rafId.current) cancelAnimationFrame(rafId.current);
        };
    }, [containerRef, sectionsCount, threshold, hideOnScrollUp]);

    return visibleSections;
}
