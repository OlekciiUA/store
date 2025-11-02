import { Link } from "react-router-dom";
import scrollToTop from "../../../mainFunctions/scrollToTop";


const EmptyBasket = () => {

    return (
        <div>
            <div
                className="empty__Basket"
            >
                <h2>Unfortunately Your Basket Is Empty</h2>
            </div>

            <button>
                <Link to={`/ProductsNav`} onClick={scrollToTop}>
                    Go To Shop
                </Link>
            </button>

        </div>
    )
}

export default EmptyBasket;