import { Link } from "react-router-dom";
import { useElementSize } from "../../../../../../../../hooks/useElementSize";


const NavGroupedCategoryLink = ({ categoriesLength, name, openIndex, index, toggleList, categories }) => {

    const [setRef, size] = useElementSize();

    return (
        <div
            className="nav__Div__Grouped__Category__Name"
            ref={setRef}
        >
            {categoriesLength !== 1 ?
                <div>
                    <p>
                        <Link
                            to={`SortCategories`}
                            state={{ categories, group: name }}
                        >
                            {name}
                        </Link>
                    </p>
                </div> :
                <div>
                    <p>
                        <Link
                            to={`/ProductsNav/${categories[0].name}`}
                        >
                            {name}
                        </Link>
                    </p>
                </div>
            }
            {
                categoriesLength !== 1 &&
                <div style={{ height: '90%' }}>
                    <img
                        src="../../../../../../../src/img/icons/arrowTop.svg"
                        alt="error"
                        style={{
                            transform: openIndex === index ? "rotate(90deg)" : "rotate(0deg)",
                            height: size.height * 0.8,
                            width: size.height * 0.8,
                        }}

                        className="nav__Img__Arrow"
                        onClick={() => toggleList(index)}
                    />
                </div>
            }
        </div >
    )
}

export default NavGroupedCategoryLink;

