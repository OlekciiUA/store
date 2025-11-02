import { useRef, useCallback } from "react";

export const useAnimationUnlock = (setIsAnimating, duration = 300) => {
    const timeoutRef = useRef(null);
    const isRunningRef = useRef(false);
    
    const startUnlock = useCallback(() => {
        clearTimeout(timeoutRef.current);
        isRunningRef.current = true;
        timeoutRef.current = setTimeout(() => {
            setIsAnimating(false);
            isRunningRef.current = false;
        }, duration);
    }, [duration, setIsAnimating]);

    const stopUnlock = useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
            isRunningRef.current = false;
        }
    }, []);

    const resetUnlock = useCallback(() => {
        stopUnlock();
        startUnlock();
    }, [stopUnlock, startUnlock]);

    const isRunning = useCallback(() => isRunningRef.current, []);

    return { startUnlock, stopUnlock, resetUnlock, isRunning };
};
