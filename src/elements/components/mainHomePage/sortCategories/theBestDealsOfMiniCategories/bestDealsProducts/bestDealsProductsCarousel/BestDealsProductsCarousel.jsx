
import ProductsListCards from "../../../../../carousel/productsListCards/ProductsListCards";
import { CarouselSkeletonWithCards } from "../../../../../skeleton/Skeletons";
import './BestDealsProductsCarousel.scss';

const BestDealsProductsCarousel = ({ productForCarousel }) => {

    return (
        <>
            <div style={{ marginTop: "15px", padding: "0 15px" }}
            className="best__Deals__Products__Carousel"
            >
                {productForCarousel.length > 0 ? <ProductsListCards productForCarousel={productForCarousel} numberOfItemsInOffsetDiv={6} /> : <CarouselSkeletonWithCards items={5} />}
            </div>
        </>
    )
}

export default BestDealsProductsCarousel;