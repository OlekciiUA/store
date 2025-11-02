import AllProducts from "./allProducts/AllProducts";

const MainAllProducts = () => {

    const startSortProducts = {
        sortBy: 'id',
        order: 'asc',
    }

    return (
        <div>
            <AllProducts
                startSortProducts={startSortProducts}
                slug={''}
                filterTags={[]}
            />
        </div>
    )
}

export default MainAllProducts;