
import { useProductsByAvailability } from "../../../../../../hooks/useProductsByAvailability";
import { useLazyGetSortProductsByAvailabilityStatusQuery } from "../../../../../../store/slices/productsApi/ProductsApi";
import ProductsListCards from "../../../../carousel/productsListCards/ProductsListCards";
import { CarouselSkeletonWithCards } from "../../../../skeleton/Skeletons";

const HurryUpToBuy = () => {
    const [trigger] = useLazyGetSortProductsByAvailabilityStatusQuery();
    const { items } = useProductsByAvailability(trigger, "Low Stock", 24);

    return (
        <div style={{ marginBottom: "50px" }}>
            <div style={{ marginTop: "15px", padding: "0 15px" }}>
                {items.length > 0 ? <ProductsListCards productForCarousel={items} numberOfItemsInOffsetDiv={4} /> : <CarouselSkeletonWithCards items={5} />}
            </div>
        </div>
    );
};

export default HurryUpToBuy;

