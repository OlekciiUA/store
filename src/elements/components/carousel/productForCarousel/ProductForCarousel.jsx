import { Rating } from "@mui/material";
import scrollToTop from "../../../../mainFunctions/scrollToTop";
import DiscountIndex from "../../productsCards/AddNewCard/discountIndex/DiscountIndex";
import ProductsCardsImg from "../../productsCards/productsCardsImg/ProductsCardsImg";

import './ProductForCarousel.scss';


const ProductForCarousel = ({ product }) => {

    const priceWithDiscount = (product.price - product.price / product.discountPercentage).toFixed(2);

    return (
        <div className="main__Card__Carousel">
            <DiscountIndex discount={product.discountPercentage} />
            <ProductsCardsImg product={product} handleClick={scrollToTop} />
            <div className="main__Data__Product">
                <h3>{product.title}</h3>
                <div>
                    <div className="rating__Carousel__Cards">
                        <Rating name="half-rating-read"
                            value={product.rating ?? 0}
                            precision={0.5} readOnly />
                        <p>
                            {product.rating}
                        </p>
                    </div>
                    <div className="main__Price">
                        <p className="discount">
                            {priceWithDiscount} $
                        </p>

                        <p className="price">
                            {product.price} $
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductForCarousel;