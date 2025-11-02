const filterDataItems = (itemsArr, filterArr) => {

    if (!filterArr.length) return itemsArr;

    const newFilterArr = itemsArr.filter(item => filterArr.every(tag => item.tags.includes(tag)));
    return newFilterArr;
}

export default filterDataItems;