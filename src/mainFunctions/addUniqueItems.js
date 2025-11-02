
export const addUniqueItems = (prevItems, newItems) => {
    const existingIds = new Set(prevItems.map(item => item.id));
    const filteredNewItems = newItems.filter(item => !existingIds.has(item.id));
    if (filteredNewItems.length === 0) return prevItems;

    return [...prevItems, ...filteredNewItems];
};