import { sortCategories } from "../../../../../../../mainFunctions/sortCategories";
import "./HomePageCategory.scss";
import { useElementSize } from "../../../../../../../hooks/useElementSize";
import { Link } from "react-router-dom";
import scrollToTop from "../../../../../../../mainFunctions/scrollToTop";
import ProductCardWithSkeleton from "../../../../../productCardWithSkeleton/ProductCardWithSkeleton";

const HomePageCategory = ({ homePageCategory }) => {
    const [setRef, size] = useElementSize();

    const groupedCategories =
        homePageCategory && homePageCategory.length > 0
            ? sortCategories(homePageCategory)
            : [];

    if (groupedCategories.length === 0) return <div>Loading...</div>;

    return (
        <div className="small__Category" ref={setRef}>
            {groupedCategories.map(({ type, img, categories, name }) => {
                if (!categories || categories.length === 0) return null;

                const linkProps =
                    categories.length === 1
                        ? { to: `/ProductsNav/${categories[0].slug}`, state: { category: categories[0] } }
                        : { to: "SortCategories", state: { categories, group: type } };

                return (
                    <div
                        key={type}
                        className="card__Categories"
                        style={{
                            minWidth: size.width / 5,
                            maxWidth: size.width / 5,
                            minHeight: size.width / 5,
                            maxHeight: size.width / 5,
                        }}
                    >
                        <Link {...linkProps} onClick={scrollToTop}>

                            <ProductCardWithSkeleton img={`../../../../../../src/img/icons/${img}`} name={name} />
                            <h3>{name}</h3>
                        </Link>
                    </div>
                );
            })}
        </div>
    );
};

export default HomePageCategory;
