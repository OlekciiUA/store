import { useEffect } from "react";

export const useFilterItems = ({ itemsLength, loadMore,  skipForLoad, filterTagsLength,  total, isFetching }) => {

    // console.log('itemsLength = ' + itemsLength);
    // console.log('skipForLoad = ' + skipForLoad);
    // console.log(Math.abs(skipForLoad - itemsLength));
    // console.log(limit);

    // const [trigger, result] = lazyQuery();
    // const { data, isFetching } = result;
    const limit = 12;

    useEffect(() => {
        if (filterTagsLength === 0) return;
        console.log(1);

        // console.log('itemsLength % limit = ' + (itemsLength % limit));
        // console.log('(skipForLoad + limit) = ' + (skipForLoad + limit));
        // console.log(Math.abs(skipForLoad - itemsLength));
        if (Math.abs(skipForLoad - itemsLength) < limit && (skipForLoad + limit) < total) loadMore(Math.abs(skipForLoad - itemsLength));
        // if (itemsLength % limit !== 0 && (skipForLoad + limit) < total) {
        //     // console.log(1);

        //     loadMore();
        // }

    }, [itemsLength, skipForLoad, filterTagsLength, total, isFetching, limit, loadMore]);


    // if (filterTagsLength === 0) return;

    // if (itemsLength % limit !== 0 && (skipForLoad + limit) < total) {
    //     loadMore();
    // }
}