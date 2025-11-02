import { useCallback } from "react";
import { useLazyGetSingleProductQuery } from "../../../../../../store/slices/productsApi/ProductsApi";
import { getRandomId } from "../../../../../../mainFunctions/getRandomId";
import { useRandomProducts } from "../../../../../../hooks/useRandomProducts";
import ProductsListCards from '../../../../carousel/productsListCards/ProductsListCards'

const numberOfItemsInOffsetDiv = 5;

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

  return <ProductsListCards
    productForCarousel={productForCarousel}
    numberOfItemsInOffsetDiv={numberOfItemsInOffsetDiv}
  />;
};

export default ProductsList;
