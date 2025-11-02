// import { useRef } from "react";
// import MainSection from "./MainSection/MainSection";
// import BestDiscountSection from "./bestDiscountSection/BestDiscountSection";
// import HurryUpToBuySection from "./hurryUpToBuySection/HurryUpToBuySection";
// import MiniCategoriesSection from "./miniCategoriesSection/MiniCategoriesSection";
// import OurProductsSection from "./ourProductsSection/OurProductsSection";
// import OutOfStockSection from "./outOfStockSection/OutOfStockSection";
// import ServiceCard from "../../../../pages/about/serviceCard/ServiceCard";

// import "./HomePageSections.scss";
// import { useScrollSections } from "../../../../hooks/useScrollSections";

// const sections = [
//     MainSection,
//     BestDiscountSection,
//     MiniCategoriesSection,
//     HurryUpToBuySection,
//     OutOfStockSection,
//     OurProductsSection,
//     ServiceCard,
// ];

// const backgroundColor = [
//     {
//         color: '#E3F2FD',
//     },
//     {
//         color: '#FFF9C4',
//     },

//     {
//         color: '#FFF3E0',
//     },
//     {
//         color: '#FFFDE7',
//     },

//     {
//         color: '#FFE0B2',
//     },
//     {
//         color: '#E0F2F1',
//     },
//     {
//         color: '#F1F8E9',
//     },
// ]

// const HomePageSections = () => {
//     const containerRef = useRef(null);

//     const visibleSections = useScrollSections(containerRef, sections.length, {
//         threshold: 0.4,
//         hideOnScrollUp: true,
//     });

//     return (
//         <div className="home__Section" ref={containerRef}>

//             {sections.map((Section, idx) => (
//                 <section
//                     key={idx}
//                     data-index={idx}
//                     className={`section__lazy ${visibleSections.includes(idx) ? "section__visible" : "section__hidden"
//                         }`}
//                     style={{
//                         background: `${idx != 0 ? backgroundColor[idx].color : 'white'}`,
//                         padding: '40px 0',
//                     }}
//                 >
//                     <div className={`container ${idx != 0 && 'main__Section__Container'}`}>
//                         <Section />
//                     </div>
//                 </section>
//             ))}
//         </div>
//     );
// };

// export default HomePageSections;


import { useRef } from "react";
import { motion } from "framer-motion";

import MainSection from "./MainSection/MainSection";
import BestDiscountSection from "./bestDiscountSection/BestDiscountSection";
import HurryUpToBuySection from "./hurryUpToBuySection/HurryUpToBuySection";
import MiniCategoriesSection from "./miniCategoriesSection/MiniCategoriesSection";
import OurProductsSection from "./ourProductsSection/OurProductsSection";
import OutOfStockSection from "./outOfStockSection/OutOfStockSection";
import ServiceCard from "../../../../pages/about/serviceCard/ServiceCard";

import "./HomePageSections.scss";
import { useScrollSections } from '../../../../hooks/useScrollSections'

const sections = [
    MainSection,
    BestDiscountSection,
    MiniCategoriesSection,
    HurryUpToBuySection,
    OutOfStockSection,
    OurProductsSection,
    ServiceCard,
];

const backgroundColor = [
    { color: "#E3F2FD" },
    { color: "#FFF9C4" },
    { color: "#FFF3E0" },
    { color: "#FFFDE7" },
    { color: "#FFE0B2" },
    { color: "#E0F2F1" },
    { color: "#F1F8E9" },
];

const variants = {
    hidden: { opacity: 0, y: 80 },
    visible: { opacity: 1, y: 0 },
};

const HomePageSections = () => {
    const containerRef = useRef(null);
    const visibleSections = useScrollSections(containerRef, sections.length);

    return (
        <div className="home__Section" ref={containerRef}>
            {sections.map((Section, idx) => (
                <motion.section
                    key={idx}
                    data-index={idx}
                    initial="hidden"
                    animate={visibleSections.includes(idx) ? "visible" : "hidden"}
                    variants={variants}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{
                        background: `${idx !== 0 ? backgroundColor[idx].color : "white"}`,
                        padding: "40px 0",
                    }}
                >
                    <div className={`container ${idx !== 0 && "main__Section__Container"}`}>
                        <Section />
                    </div>
                </motion.section>
            ))}
        </div>
    );
};

export default HomePageSections;
