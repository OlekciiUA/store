import { useParams } from 'react-router-dom';
import ProductCard from '../../elements/components/productCard/ProductCard';
import './Product.scss'
import { useGetSingleProductQuery } from '../../store/slices/productsApi/ProductsApi';

import ToPreviousPage from '../../elements/components/toPreviousPage/toPreviousPage';
import CharacteristicReviews from '../../elements/components/productCard/characteristicReviews/CharacteristicReviews';
import ProductRelatedItem from '../../elements/components/productRelatedItem/productRelatedItem';
import ProductCarousel from '../../elements/components/productCard/productCarousel/ProductCarousel';
import { SkeletonProduct } from '../../elements/components/skeleton/Skeletons';

const Product = () => {
    const { id } = useParams();


    const { data: product, isLoading } = useGetSingleProductQuery(id);
    if (isLoading) return <div className="container "><SkeletonProduct /></div>

    return (
        <section className="container main__Product__Container" >
            <ProductCard product={product} />
            <ToPreviousPage />

            <CharacteristicReviews
                characteristic={product.dimensions}
                reviews={product.reviews}
            />

            <ProductRelatedItem title={'Related Items'} />
            <ProductCarousel />
        </section>
    )
}

export default Product;