
import { useState, useEffect } from "react";
import { filterStockProduct } from "../mainFunctions/filterStockProduct";

const LIMIT = 12;

export function useProductsByAvailability(trigger, availabilityStatus, maxItems = 24) {
  const [skip, setSkip] = useState(0);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const load = async () => {
      if (items.length >= maxItems) return;
      if (total && skip >= total) return;

      const res = await trigger({
        limit: LIMIT,
        skip,
        order: "desc",
      }).unwrap();

      if (res?.total && !total) setTotal(res.total);

      const filtered = filterStockProduct(res.products, availabilityStatus);

      if (items.length === 0 && filtered.length === 0) {
        setSkip((prev) => prev + LIMIT);
        return;
      }

      if (filtered.length > 0) {
        setItems((prev) => [...prev, ...filtered]);
        setSkip((prev) => prev + LIMIT);
      }
    };

    load();
  }, [skip, total, items.length, trigger, availabilityStatus, maxItems]);

  return { items, total };
}
