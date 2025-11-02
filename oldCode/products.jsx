import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useInfiniteScroll } from "../../../hooks/useInfiniteScroll";
import scrollToTop from "../../../mainFunctions/scrollToTop";
import { useLazyGetSortProductsQuery } from "../../../store/slices/productsApi/ProductsApi";
import SortProducts from "../filterProducts/sort/SortProducts";
import ProductsCards from "../productsCards/ProductsCards";
import Filter from "../filterProducts/filer/Filter";
import { useElementSize } from "../../../hooks/useElementSize";
import { AnimatePresence } from "framer-motion";


const Products = ({ slug, startSortProducts }) => {
    const [endReached, setEndReached] = useState(false);
    const [allProducts, setAllProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [sortProducts, setSortProducts] = useState(startSortProducts);
    const [filterTagsArr, setFilterTagsArr] = useState([]);
    const [filterSortDivWidth, size] = useElementSize();

    const [trigger, { data: products, isFetching }] = useLazyGetSortProductsQuery();

    useEffect(() => {
        if (sortProducts.slug !== startSortProducts.slug) {
            setAllProducts([]);
            setFilterTagsArr([]);
            scrollToTop();
            setSortProducts(prev => ({
                ...prev,
                slug: slug,
                skip: 0,
            }));
        }
        setEndReached(false);
        trigger(sortProducts, true);
    }, [slug, sortProducts, startSortProducts, trigger]);

    const loadMore = useCallback(() => {
        if (!isFetching && !endReached && (sortProducts.skip + 15) < products?.total) {
            setSortProducts(prev => ({ ...prev, skip: sortProducts.skip + 15 }));
            trigger(sortProducts, false);
            return sortProducts;
        }
    }, [endReached, isFetching, products?.total, sortProducts, trigger]);

    useInfiniteScroll(loadMore, isFetching);

    console.log(sortProducts);
    

    useEffect(() => {
        if (products?.products.length) {
            if (products?.products.length === 0) setEndReached(true);
            else setAllProducts((prev) => [...prev, ...products.products]);
        }
    }, [products?.products]);

    useEffect(() => {
        if (filterTagsArr.length === 0) {
            setFilteredProducts(allProducts);
        } else {
            const filtered = allProducts.filter(product =>
                filterTagsArr.every(tag => product.tags.includes(tag))
            );
            setFilteredProducts(filtered);

            if (filtered.length === 0 && !isFetching && !endReached && allProducts.length < products?.total) {
                const newSkip = sortProducts.skip + 15;
                setSortProducts(prev => ({ ...prev, skip: newSkip }));
                trigger({ ...sortProducts, skip: newSkip }, false);
            }
        }
    }, [filterTagsArr, allProducts, isFetching, endReached, products?.total, sortProducts, trigger]);

    console.log(filterTagsArr);

    return (
        <div className='products'>
            <div style={{ display: 'flex', justifyContent: `space-between` }} ref={filterSortDivWidth}>
                <Filter slug={slug} setFilterTagsArr={setFilterTagsArr} filterTagsArr={filterTagsArr} size={size} />
                <SortProducts
                    slug={slug}
                    setSortProducts={setSortProducts}
                    setAllProducts={setAllProducts}
                />
            </div>

            <div className='main__Products__Cards' >
                <ProductsCards products={filteredProducts} skip={sortProducts.skip} />
                {allProducts.length === products?.total && <p style={{ textAlign: "center", margin: '50px 0' }}>There are no more products</p>}
            </div>
        </div >
    )
}