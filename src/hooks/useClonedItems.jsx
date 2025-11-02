import { useState, useEffect } from "react";

export const useClonedItems = (mainItems = [], cloneCount = 1) => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (mainItems && mainItems.length > 0) {
      const prepared = mainItems.map((elem) => ({
        id: elem.id,
        discountPercentage: elem.discountPercentage,
        thumbnail: elem.thumbnail,
        title: elem.title,
        price: elem.price,
        rating: elem.rating,
        img:elem.img
      }));

      const cloneWithNewIds = (arr, cloneCount) => {
        if (arr.length === 0) return arr;

        const prefix = [
          {
            ...arr[arr.length - 1],
            id: arr.length,
          },
        ];

        let suffix = [];
        let i = 0;
        while (suffix.length < cloneCount) {
          const el = arr[i % arr.length];
          suffix.push({
            ...el,
            id: arr.length + prefix.length + suffix.length,
          });
          i++;
        }

        return [...prefix, ...arr, ...suffix];
      };

      const finalItems = cloneWithNewIds(prepared, cloneCount);

      setItems(finalItems);
    }
  }, [mainItems, cloneCount]);

  return items;
};
