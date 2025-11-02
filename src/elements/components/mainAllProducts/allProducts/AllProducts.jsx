import { useState } from "react";
import ProductsCards from "../../productsCards/ProductsCards";
import { useLazyGetSortProductsQuery } from "../../../../store/slices/productsApi/ProductsApi";
import { useInfiniteData } from "../../../../hooks/useInfiniteData";
import SortProducts from "../../filterProducts/sort/SortProducts";
import { CarouselSkeletonWithCards, ProductCardSkeleton1Line } from "../../skeleton/Skeletons";

const AllProducts = ({ startSortProducts, slug, filterTags }) => {

    const [sortProducts, setSortProducts] = useState(startSortProducts);

    const {
        items,
        dataTotal,
        skip
        // isFetching,
    } = useInfiniteData(useLazyGetSortProductsQuery, sortProducts, 'products', slug, filterTags);

    console.log(items.length);


    return (
        <div >
            {items.length !== 0 ?            
                <div>
                    <SortProducts setSortProducts={setSortProducts} />
                    <ProductsCards products={items} skip={skip} />
                    {items.length === dataTotal && <p style={{ textAlign: "center", margin: '50px 0' }}>There are no more products</p>}
                </div>
                :
                <CarouselSkeletonWithCards items={4} />}
        </div>
    )
}

export default AllProducts;