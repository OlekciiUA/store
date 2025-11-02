import { useEffect, useState } from "react";

export const useRandomProducts = (arrCategoriesProducts, triggerProduct, getRandomIds) => {
    const [productForCarousel, setProductForCarousel] = useState([]);

    useEffect(() => {
        let retries = 0;

        const fetchProducts = async () => {
            try {
                const randomIds = getRandomIds(arrCategoriesProducts);

                const products = await Promise.all(
                    randomIds.map((id) => triggerProduct(id).unwrap())
                );

                setProductForCarousel(products);
            } catch (err) {
                console.error("Loading Error:", err);
                if (retries < 5) {
                    retries++;
                    setTimeout(fetchProducts, 3000);
                }
            }
        };

        fetchProducts();

    }, [arrCategoriesProducts, triggerProduct, getRandomIds]);

    return productForCarousel;
};
