import { useState, useMemo, useRef, useCallback, useEffect } from "react";

export const useCarouselControls = ({
    step,
    mainProductLength,
    timeOut = true,
    delay = 3000,
}) => {
    const [offset, setOffset] = useState(0);
    const [transitionDuration, setTransitionDuration] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const isAnimatingRef = useRef(isAnimating);
    useEffect(() => { isAnimatingRef.current = isAnimating; }, [isAnimating]);

    const timerRef = useRef(null);

    const clearTimer = useCallback(() => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    const goRight = useCallback(() => {
        if (isAnimatingRef.current) return;
        setIsAnimating(true);
        isAnimatingRef.current = true;
        setTransitionDuration(300);
        setOffset((prev) => prev - step);
    }, [step]);

    const goLeft = useCallback(() => {
        if (isAnimatingRef.current) return;
        setIsAnimating(true);
        isAnimatingRef.current = true;
        setTransitionDuration(300);
        setOffset((prev) => prev + step);
    }, [step]);

    const startTimer = useCallback(() => {
        if (!timeOut) return;
        clearTimer();
        timerRef.current = setTimeout(() => {
            goRight();
        }, delay);
    }, [timeOut, clearTimer, goRight, delay]);

    const handleLeft = useCallback(() => {
        clearTimer();
        goLeft();
    }, [clearTimer, goLeft]);

    const handleRight = useCallback(() => {
        clearTimer();
        goRight();
    }, [clearTimer, goRight]);

    const handleSelectIndex = useCallback((index) => {
        clearTimer();
        if (isAnimatingRef.current) return;
        setIsAnimating(true);
        isAnimatingRef.current = true;
        setTransitionDuration(300);
        setOffset(-(index + 1) * step);
    }, [clearTimer, step]);

    const handleTransitionEnd = useCallback(() => {
        const pos = Math.round(-offset / step);

        if (pos === 0) {
            setTransitionDuration(0);
            setOffset(-(mainProductLength * step));
        } else if (pos === mainProductLength + 1) {
            setTransitionDuration(0);
            setOffset(-step);
        }

        setIsAnimating(false);
        isAnimatingRef.current = false;

        startTimer();
    }, [offset, step, mainProductLength, startTimer]);

    useEffect(() => {
        if (timeOut) startTimer();
        return () => clearTimer();
    }, [timeOut, startTimer, clearTimer]);

    const currentIndex = useMemo(() => {
        const pos = Math.round(-offset / step);
        if (pos === 0) return mainProductLength - 1;
        if (pos === mainProductLength + 1) return 0;
        return pos - 1;
    }, [offset, step, mainProductLength]);

    const pauseTimer = useCallback(() => {
        clearTimer();
    }, [clearTimer]);

    const resumeTimer = useCallback(() => {
        if (timeOut) startTimer();
    }, [timeOut, startTimer]);

    return {
        offset,
        transitionDuration,
        currentIndex,
        handleLeft,
        handleRight,
        handleSelectIndex,
        handleTransitionEnd,
        pauseTimer,
        resumeTimer,
    };
};
