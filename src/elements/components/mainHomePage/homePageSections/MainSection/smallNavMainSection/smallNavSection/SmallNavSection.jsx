import { useState, useRef } from "react";
import { sortCategories } from "../../../../../../../mainFunctions/sortCategories";
import { useClickOutside } from "../../../../../../../hooks/useClickOutside";
import './SmallNavSection.scss'
import NavGroupedCategoryLink from "./navGroupedCategoryLink/NavGroupedCategoryLink";
import NavCategoryLink from "./navCategoryLink/NavCategoryLink";
import { useElementSize } from '../../../../../../../hooks/useElementSize';

const SmallNavSection = ({ homePageCategory }) => {
  const groupedCategories =
    homePageCategory && homePageCategory.length > 0
      ? sortCategories(homePageCategory)
      : [];

  const [openIndex, setOpenIndex] = useState(null);
  const containerRef = useRef(null);

  const toggleList = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  useClickOutside(containerRef, () => setOpenIndex(null));

  const [refSizeMainLi, size] = useElementSize();

  return (
    <ul ref={containerRef}
      className="nav__Main__Ul">
      {groupedCategories.map((groupedCategory, index) => (
        <li key={index}
          ref={refSizeMainLi}
          className="nav__Grouped__Category__Name nav__Btn"
        >
          <NavGroupedCategoryLink
            categoriesLength={groupedCategory.categories.length}
            name={groupedCategory.name}
            openIndex={openIndex}
            index={index}
            toggleList={toggleList}
            categories={groupedCategory.categories}
          />

          {groupedCategory.categories.length !== 1 &&
            <NavCategoryLink
              openIndex={openIndex}
              index={index}
              categories={groupedCategory.categories}
              liHeight={size}
            />
          }
        </li>
      ))}
    </ul>
  );
};

export default SmallNavSection;

