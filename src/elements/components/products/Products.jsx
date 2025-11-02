import { memo, useEffect, useState } from "react";
import { useLazyGetSortProductsQuery } from "../../../store/slices/productsApi/ProductsApi";
import ProductsCards from "../productsCards/ProductsCards";
import { useInfiniteData } from "../../../hooks/useInfiniteData";
import FilterSortProducts from "./filterSortProducts/FilterSortProducts";
import scrollToTop from "../../../mainFunctions/scrollToTop";
import { useInfiniteDataFilter } from "../../../hooks/useInfiniteDataFilter";

const Products = memo(function Products({ startSortProducts, slug }) {
  const [sortProducts, setSortProducts] = useState(startSortProducts);
  const [filterTags, setFilterTags] = useState([]);
  // const [skip, setSkip] = useState(0);

  const {
    items,
    dataTotal,
    isFetching,
    endReached,
    skip,
  } = useInfiniteData(useLazyGetSortProductsQuery, sortProducts, 'products', slug, filterTags);

  const {
    itemsFilter,
    dataTotalFilter,
    isFetchingFilter,
    endReachedFilter,
    skipFilter,
  } = useInfiniteDataFilter(useLazyGetSortProductsQuery, sortProducts, 'products', slug, filterTags);


  useEffect(() => {
    scrollToTop();
    setFilterTags([]);
    setSortProducts(startSortProducts);
  }, [slug, startSortProducts]);

  return (

    <div className='products'>
      <FilterSortProducts slug={slug} setSortProducts={setSortProducts} setFilterTags={setFilterTags} />



      <div className='main__Products__Cards'>
        {filterTags.length === 0 ?
          <ProductsCards products={items} skip={skip} />
          :
          <ProductsCards products={itemsFilter} skip={skipFilter} />}

        {/* <ProductsCards products={items} skip={skip} /> */}
        {endReached && (
          <p style={{ textAlign: "center", margin: '50px 0' }}>
            {filterTags.length >= 0 && items.length === 0 ? 'Unfortunately, the product you requested was not found.' : 'There are no more products.'}
          </p>
        )}
      </div>
    </div>

  );
});
export default Products;