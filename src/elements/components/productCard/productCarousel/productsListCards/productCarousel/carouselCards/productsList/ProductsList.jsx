import { useCallback } from "react";
import { useLazyGetSingleProductQuery } from "../../../../../store/slices/productsApi/ProductsApi";
import ProductsListCards from "../../../../../../FORDELL/productsListCards/ProductsListCards";
import { useRandomProducts } from "../../../../../hooks/useRandomProducts";
import { getRandomId } from "../../../../../mainFunctions/getRandomId";

const ProductsList = ({ arrCategoriesProducts }) => {
  const [triggerProduct] = useLazyGetSingleProductQuery();

  const getRandomIds = useCallback(
    (categories) => {
      return categories.map((categoryIds) => {
        const randomId = categoryIds.ids[getRandomId(categoryIds.total)];
        return randomId;
      });
    },
    []
  );

  const productForCarousel = useRandomProducts(
    arrCategoriesProducts,
    triggerProduct,
    getRandomIds
  );

  return <ProductsListCards productForCarousel={productForCarousel} numberOfItemsInOffsetDiv={7}/>;
};

export default ProductsList;
