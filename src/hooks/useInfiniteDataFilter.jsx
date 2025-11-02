import { useCallback, useEffect, useMemo, useState } from "react";
import { addUniqueItems } from "../mainFunctions/addUniqueItems";
import { useInfiniteScroll } from "./useInfiniteScroll";
import filterDataItems from "../mainFunctions/filterDataItems";

export const useInfiniteDataFilter = (
    lazyQuery,
    sortProducts,
    typeItems,
    slug,
    filterTags,
) => {
    const [itemsFilter, setItemsFilter] = useState([]);
    const [endReachedFilter, setEndReachedFilter] = useState(false);
    const [dataTotalFilter, setDataTotalFilter] = useState(0);
    const [trigger, result] = lazyQuery();
    const { data, isFetching } = result;
    const [skipFilter, setSkipFilter] = useState(0);


    const [limitFilter, setLimitFilter] = useState(12)
    // const mainLimit = 12;

    useEffect(() => {
        if (Array.isArray(filterTags) && filterTags.length === 0) return;
        setItemsFilter([]);
        setDataTotalFilter(0);
        setSkipFilter(0);
        setEndReachedFilter(false);

        trigger({
            limit: 12,
            slug,
            skip: 0,
            sortBy: sortProducts.sortBy,
            order: sortProducts.order,
        });
    }, [filterTags, slug, sortProducts, trigger]);


    const loadMore = useCallback((customLimit) => {
        if (Array.isArray(filterTags) && filterTags.length === 0) return;
        if (isFetching || endReachedFilter) return;

        if (skipFilter >= dataTotalFilter) {
            setEndReachedFilter(true);
            return;
        }

        let d = limitFilter;
        if (customLimit) d = customLimit;
        else d = 12;

        const newSkip = skipFilter + data[typeItems].length;
        trigger({
            limit: d,
            slug,
            skip: newSkip,
            sortBy: sortProducts.sortBy,
            order: sortProducts.order,
        }, false);

        setSkipFilter(newSkip);
        setLimitFilter(d);
    }, [data, dataTotalFilter, endReachedFilter, filterTags, isFetching, limitFilter, skipFilter, slug, sortProducts, trigger, typeItems]);

    useEffect(() => {
        if (!data || !Array.isArray(data[typeItems]) || data[typeItems].length === 0) return;

        setDataTotalFilter(data.total || 0);

        const filtered = filterDataItems(data[typeItems], filterTags);

        setItemsFilter(prev => {
            const newArr = addUniqueItems(prev, filtered);

            if (newArr.length % 12 !== 0 && newArr.length < dataTotalFilter) {
                let missing = 0;
                if (newArr.length < 12) missing = 12 - newArr.length;
                else missing = newArr.length - limitFilter;

                loadMore(missing);
            }

            return newArr;
        });

    }, [data, typeItems, filterTags, slug, skipFilter, dataTotalFilter, loadMore, limitFilter]);

    useInfiniteScroll(loadMore, isFetching, itemsFilter.length, dataTotalFilter, endReachedFilter);

    // console.log( itemsFilter);


    return useMemo(() => ({
        itemsFilter,
        dataTotalFilter,
        endReachedFilter,
        skipFilter,
    }), [dataTotalFilter, endReachedFilter, itemsFilter, skipFilter]);
}



// import { useCallback, useEffect, useMemo, useState } from "react";
// import { addUniqueItems } from "../mainFunctions/addUniqueItems";
// import { useInfiniteScroll } from "./useInfiniteScroll";
// import filterDataItems from "../mainFunctions/filterDataItems";

// export const useInfiniteDataFilter = (
//     lazyQuery,
//     sortProducts,
//     typeItems,
//     slug,
//     filterTags,
// ) => {
//     const [itemsFilter, setItemsFilter] = useState([]);
//     const [endReachedFilter, setEndReachedFilter] = useState(false);
//     const [dataTotalFilter, setDataTotalFilter] = useState(0);
//     const [trigger, result] = lazyQuery();
//     const { data, isFetching } = result;
//     const [skipFilter, setSkipFilter] = useState(0);
//     const [limitFilter, setLimitFilter] = useState(12);

//     useEffect(() => {
//         if (Array.isArray(filterTags) && filterTags.length === 0) return;

//         setItemsFilter([]);
//         setDataTotalFilter(0);
//         setSkipFilter(0);
//         setEndReachedFilter(false);

//         trigger({
//             limit: 12,
//             slug,
//             skip: 0,
//             sortBy: sortProducts.sortBy,
//             order: sortProducts.order,
//         });
//     }, [filterTags, slug, sortProducts, trigger]);

//     const loadMore = useCallback((customLimit) => {
//         if (Array.isArray(filterTags) && filterTags.length === 0) return;
//         if (isFetching || endReachedFilter) return;

//         if (skipFilter >= dataTotalFilter) {
//             setEndReachedFilter(true);
//             return;
//         }

//         const d = customLimit || 12;
//         const newSkip = skipFilter + (data?.[typeItems]?.length || 0);

//         trigger({
//             limit: d,
//             slug,
//             skip: newSkip,
//             sortBy: sortProducts.sortBy,
//             order: sortProducts.order,
//         });

//         setSkipFilter(newSkip);
//         setLimitFilter(d);
//     }, [data, dataTotalFilter, endReachedFilter, filterTags, isFetching, limitFilter, skipFilter, slug, sortProducts, trigger, typeItems]);

//     useEffect(() => {
//         if (!data || !Array.isArray(data[typeItems]) || data[typeItems].length === 0) return;

//         setDataTotalFilter(data.total || 0);

//         const filtered = filterDataItems(data[typeItems], filterTags);

//         setItemsFilter(prev => {
//             const newArr = addUniqueItems(prev, filtered);

//             // если получили не кратно 12 и ещё есть данные → дозагружаем
//             if (newArr.length % 12 !== 0 && newArr.length < dataTotalFilter) {
//                 let missing = 0;
//                 if (newArr.length < 12) missing = 12 - newArr.length;
//                 else missing = newArr.length - limitFilter;

//                 loadMore(missing);
//             }

//             return newArr;
//         });

//     }, [data, typeItems, filterTags, slug, skipFilter, dataTotalFilter, loadMore, limitFilter]);

//     useInfiniteScroll(loadMore, isFetching, itemsFilter.length, dataTotalFilter, endReachedFilter);

//     // === ВОТ ТУТ фильтрация для наружу ===
//     const exportedItems = useMemo(() => {
//         const len = itemsFilter.length;

//         if (
//             len === 0 ||
//             (len % 12 !== 0 && len < dataTotalFilter)
//         ) {
//             return []; // не отдаем, пока не добрали пачку
//         }

//         return itemsFilter;
//     }, [itemsFilter, dataTotalFilter]);

//     return {
//         itemsFilter: exportedItems,
//         dataTotalFilter,
//         endReachedFilter,
//         skipFilter,
//     };
// };
