import { useFetchAllIds } from "../../../../../hooks/useFetchAllIds";
import ProductsList from "./productsList/ProductsList";


const CarouselCards = ({ arrCategoriesProducts }) => {
  const categoriesProductsData = useFetchAllIds(arrCategoriesProducts, 10);

  if (!categoriesProductsData) return null;  

  return (
    <div style={{ marginTop: "15px", padding: "0 15px" }}>
      <ProductsList arrCategoriesProducts={categoriesProductsData} />
    </div>
  );
};

export default CarouselCards;
