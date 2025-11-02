import scrollToTop from '../../../mainFunctions/scrollToTop';
import { motion } from "framer-motion";
import './PageUp.scss'
import { useEffect, useRef, useState } from 'react';

const PageUp = () => {

    const [isVisible, setIsVisible] = useState(false);
    const [hasScrolled, setHasScrolled] = useState(false);
    const [canScroll, setCanScroll] = useState(false);
    const scrollTimeoutRef = useRef(null);
    
    useEffect(() => {
        const checkScroll = () => {
            const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            setCanScroll(scrollableHeight > 100);
        };

        checkScroll();
        window.addEventListener("resize", checkScroll);

        const handleScroll = () => {
            if (!canScroll) return;

            if (!hasScrolled) setHasScrolled(true);

            setIsVisible(false); 
            if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

            scrollTimeoutRef.current = setTimeout(() => {
                if (window.scrollY > 200) {
                    setIsVisible(true);
                }
            }, 400);
        };

        window.addEventListener("scroll", handleScroll);
        return () => {
            if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", checkScroll);
        };
    }, [canScroll, hasScrolled]);

    if (!canScroll) return null;

    return (
        <motion.div
            className='arrow__Up__Page'
            onClick={() => scrollToTop()}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible && hasScrolled ? 1 : 0, y: isVisible && hasScrolled ? 0 : 20 }}
            transition={{ duration: 0.4 }}
        >
            <img src='../../../../src/img/icons/arrow__Up__Page.png' alt="error" />
        </motion.div>
    )
}

export default PageUp;