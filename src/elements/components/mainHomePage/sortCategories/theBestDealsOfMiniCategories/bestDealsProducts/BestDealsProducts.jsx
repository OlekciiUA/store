import { useCallback } from 'react';
import { useRandomProducts } from '../../../../../../hooks/useRandomProducts';
import { useLazyGetSingleProductQuery } from '../../../../../../store/slices/productsApi/ProductsApi';
import './BestDealsProducts.scss';
import BestDealsProductsCarousel from './bestDealsProductsCarousel/bestDealsProductsCarousel';

const BestDealsProducts = ({ categoriesProductsData }) => {
    const [triggerProduct] = useLazyGetSingleProductQuery();

    const getRandomIds = useCallback((categories) => {
        if (!categories || categories.length === 0) return [];

        const totalProducts = categories.reduce((sum, c) => sum + c.total, 0);

        const targetCount = Math.floor(Math.random() * (20 - 9 + 1)) + 9;

        let resultIds = [];

        categories.forEach((category) => {
            if (!category.ids || category.ids.length === 0) return;

            const weight = category.total / totalProducts;

            let count = Math.round(weight * targetCount);
            if (count < 1) count = 1;
            if (count > category.total) count = category.total;

            const shuffled = [...category.ids].sort(() => 0.5 - Math.random());
            resultIds.push(...shuffled.slice(0, count));
        });

        return resultIds.sort(() => 0.5 - Math.random()).slice(0, 20);
    }, []);

    const productForCarousel = useRandomProducts(
        categoriesProductsData,
        triggerProduct,
        getRandomIds
    );

    return (
        <div>
            <BestDealsProductsCarousel productForCarousel={productForCarousel} />
        </div>
    )
}

export default BestDealsProducts;