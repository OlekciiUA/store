import { useEffect, useState } from "react";
import { useLazyGetSortProductsByIdQuery } from "../store/slices/productsApi/ProductsApi";

export const useCategoryImages = (slugCategories) => {
  const [fetchCategory] = useLazyGetSortProductsByIdQuery();
  const [arrImgCategories, setArrImgCategories] = useState([]);

  useEffect(() => {
    if (!slugCategories || slugCategories.length === 0) return;

    const fetchImages = async () => {
      try {
        const results = await Promise.all(
          slugCategories.map(async (slug) => {
            const res = await fetchCategory(slug).unwrap();

            if (res.products && res.products.length > 0) {
              return {
                img: res.products[0].thumbnail, 
                category: slug,                  
              };
            }

            return { img: null, category: slug };
          })
        );

        setArrImgCategories(results);
      } catch (err) {
        console.error("Ошибка загрузки категорий:", err);
      }
    };

    fetchImages();
  }, [slugCategories, fetchCategory]);

  return arrImgCategories;
};
