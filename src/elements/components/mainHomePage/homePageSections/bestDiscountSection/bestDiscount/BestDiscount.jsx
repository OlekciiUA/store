import { useEffect, useState } from 'react';
import './BestDiscount.scss';
import { useGetSortProductsByDiscountQuery } from '../../../../../../store/slices/productsApi/ProductsApi';
import { CarouselSkeletonWithCards } from '../../../../skeleton/Skeletons';
import ProductsListCards from '../../../../carousel/productsListCards/ProductsListCards';

const LIMIT__Data = 30

const BestDiscount = () => {
    const [homePageCategory, setHomePageCategory] = useState([]);

    const { data: products } = useGetSortProductsByDiscountQuery(LIMIT__Data);

    useEffect(() => {
        if (products?.products) setHomePageCategory(products?.products);
    }, [products]);
   

    return (
        <div>
            <div style={{ marginTop: "15px", padding: "0 15px" }}>
                {homePageCategory.length > 0 ? <ProductsListCards productForCarousel={homePageCategory} numberOfItemsInOffsetDiv={4} /> : <CarouselSkeletonWithCards items={5} />}
            </div>

        </div>
    )
}

export default BestDiscount;