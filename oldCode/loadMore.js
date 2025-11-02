export const loadMoreHandler = ({
    isFetching,
    endReached,
    skip,
    setSkip,
    limit,
    dataTotal,
    trigger,
    slug,
    sortProducts,
    filterTagsLength,
}) => {
    if (isFetching || endReached) return;

    let newLimit = limit;

    if (filterTagsLength) {
        if ((dataTotal - skip) < limit) {
            newLimit = (dataTotal - skip);
        }
    }

    const newSkip = skip + newLimit;

    if (newSkip >= dataTotal) {
        return;
    }

    trigger({
        slug,
        skip: newSkip,
        sortBy: sortProducts.sortBy,
        order: sortProducts.order
    }, false);

    setSkip(newSkip);
};
