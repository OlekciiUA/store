import { useClonedItems } from "../../../../hooks/useClonedItems";
import AddToCarousel from "./addToCarousel/AddToCarousel";
import { useMemo } from "react";

const ProductsListCards = ({ productForCarousel = [], numberOfItemsInOffsetDiv = 1 }) => {

    const mainItems = useMemo(() => {
        return productForCarousel.map((elem) => ({
            id: elem.id,
            discountPercentage: elem.discountPercentage,
            thumbnail: elem.thumbnail,
            title: elem.title,
            price: elem.price,
            rating: elem.rating,
        }));
    }, [productForCarousel]);

    const items = useClonedItems(mainItems, numberOfItemsInOffsetDiv);
    const mainItemsLength = mainItems.length;

    return (
        <>
            {items.length > 0 && <AddToCarousel
                items={items}
                mainItemsLength={mainItemsLength}
                mainItems={mainItems}
                numberOfItemsInOffsetDiv={numberOfItemsInOffsetDiv}
            />}
        </>
    );
};

export default ProductsListCards;