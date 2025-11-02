import { Link } from 'react-router-dom';
import './NavCategoryLink.scss';

const NavCategoryLink = ({ openIndex, index, categories, liHeight }) => {

    return (
        <div>
            <ul
                className="nav__Ul"
                style={{
                    transform:
                        openIndex === index ? "translateX(0)" : "translateX(20px)",
                    opacity: openIndex === index ? 1 : 0,
                    pointerEvents: openIndex === index ? "auto" : "none",
                }}
            >
                {categories.map((category, indexOfCategory) => (
                    <li
                        key={indexOfCategory}
                        className="nav__Category__Name nav__Btn"
                        style={{
                            height: `${liHeight.height}px`,
                            width: `${liHeight.width}px`
                        }}
                    >
                        <Link to={`/ProductsNav/${category.slug}`}>
                            {category.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default NavCategoryLink;


