import { useGetCategoriesProductsListQuery } from '../../../../store/slices/productsApi/ProductsApi';
import { CarouselSkeletonWithCards } from '../../skeleton/Skeletons';
import CarouselCards from './carouselCards/CarouselCards';
import './ProductCarousel.scss'

const ProductCarousel = () => {
    const { data: products, isLoading } = useGetCategoriesProductsListQuery();

    if (isLoading) return null;

    if (!products?.length) return null;

    return (
             <div style={{ marginTop: "15px", padding: "0 15px" }}>
                {products.length > 0 ?  <CarouselCards arrCategoriesProducts={products} /> : <CarouselSkeletonWithCards items={5} />}
            </div>
    );
};

export default ProductCarousel;
