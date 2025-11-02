import './ProductCarousel.scss'
import { useGetCategoriesProductsListQuery } from '../../../store/slices/productsApi/ProductsApi';
import CarouselCards from './carouselCards/carouselCards';

const ProductCarousel = () => {
    const { data: products, isLoading } = useGetCategoriesProductsListQuery();

    if (isLoading) return null;

    if (!products?.length) return null;

    return (
        <div>
            <CarouselCards arrCategoriesProducts={products} />
        </div>
    );
};

export default ProductCarousel;
