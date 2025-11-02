import { useCallback, useEffect, useMemo, useState } from "react";
import { useInfiniteScroll } from "./useInfiniteScroll";

export const useInfiniteData = (
    lazyQuery,
    sortProducts,
    typeItems,
    slug,
    filterTags,
) => {
    const [items, setItems] = useState([]);
    const [endReached, setEndReached] = useState(false);
    const [dataTotal, setDataTotal] = useState(0);
    const [skip, setSkip] = useState(0);
    const [trigger, result] = lazyQuery();
    const { data, isFetching } = result;
    const limit = 12;

    useEffect(() => {
        if (filterTags.length > 0) return;

        setItems([]);
        setDataTotal(0);
        setSkip(0);
        setEndReached(false);

        trigger({
            limit,
            slug,
            skip: 0,
            sortBy: sortProducts.sortBy,
            order: sortProducts.order,
        });
    }, [filterTags, slug, sortProducts, trigger]);

    const loadMore = useCallback(() => {
        if (filterTags.length > 0) return;
        if (isFetching || endReached) return;

        if (skip >= dataTotal) {
            setEndReached(true);
            return;
        }

        const newSkip = skip + limit;

        trigger({
            limit,
            slug,
            skip: newSkip,
            sortBy: sortProducts.sortBy,
            order: sortProducts.order,
        });

        setSkip(newSkip);
    }, [filterTags, isFetching, endReached, skip, dataTotal, trigger, slug, sortProducts]);

    useEffect(() => {
        if (!data || !Array.isArray(data[typeItems]) || data[typeItems].length === 0) return;

        setDataTotal(data.total || 0);
        setItems(prev => {
            const existingIds = new Set(prev.map(i => i.id));
            const newItems = data[typeItems].filter(i => !existingIds.has(i.id));
            return [...prev, ...newItems];
        });
    }, [data, typeItems]);

    useInfiniteScroll(loadMore, isFetching, items.length, dataTotal, endReached);

    console.log(data)

    return useMemo(() => ({
        items,
        dataTotal,
        endReached,
        skip
    }), [items, dataTotal, endReached, skip]);
};
