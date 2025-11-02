
import { useProductsByAvailability } from "../../../../../../hooks/useProductsByAvailability";
import { useLazyGetSortProductsByAvailabilityStatusQuery } from "../../../../../../store/slices/productsApi/ProductsApi";
import ProductsListCards from "../../../../carousel/productsListCards/ProductsListCards";
import { CarouselSkeletonWithCards } from "../../../../skeleton/Skeletons";

const OutOfStock = () => {

    const [trigger] = useLazyGetSortProductsByAvailabilityStatusQuery();

    const { items } = useProductsByAvailability(trigger, "Out of Stock", 24);
  
    return (

         <div style={{ marginTop: "15px", padding: "0 15px" }}>
                {items.length > 0 ? <ProductsListCards productForCarousel={items} numberOfItemsInOffsetDiv={4} /> : <CarouselSkeletonWithCards items={5} />}
            </div>

    )
}

export default OutOfStock;