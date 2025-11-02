import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useLazyGetSortProductsByIdQuery } from "../store/slices/productsApi/ProductsApi";

export const useFetchAllIds = (arrCategoriesProducts, minDiscountPercentage) => {
    const [categoriesProductsData, setCategoriesProductsData] = useState(null);
    const [triggerId] = useLazyGetSortProductsByIdQuery();
    const location = useLocation();

    useEffect(() => {
        if (!arrCategoriesProducts || arrCategoriesProducts.length === 0) return;

        
        let retries = 0;

        const fetchAllIds = async () => {
            try {
                const allData = await Promise.all(
                    arrCategoriesProducts.map((category) =>
                        triggerId(category)
                            .unwrap()
                            .then((res) => ({
                                category,
                                ids: res.products
                                    .filter((p) => p.discountPercentage >= minDiscountPercentage)
                                    .map((p) => p.id),
                                total: res.products.filter(
                                    (p) => p.discountPercentage >= minDiscountPercentage
                                ).length,
                            }))
                    )
                );

                setCategoriesProductsData(allData);
            } catch (err) {
                console.error("Loading Error:", err);
                if (retries < 5) {
                    retries++;
                    setTimeout(fetchAllIds, 3000);
                }
            }
        };

        fetchAllIds();
    }, [arrCategoriesProducts, triggerId, location.key, minDiscountPercentage]);

    return categoriesProductsData;
};
