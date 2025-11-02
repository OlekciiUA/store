import { useState } from "react";
import { useElementSize } from "../../../../hooks/useElementSize";
import Filter from "../../filterProducts/filer/Filter";
import SortProducts from "../../filterProducts/sort/SortProducts";


const FilterSortProducts = ({ slug, setSortProducts, setFilterTags }) => {
    const [filterSortDivWidth, size] = useElementSize();
    const [baseSort, setBaseSort] = useState(true);

    return (
        <div style={{ display: 'flex', justifyContent: 'space-between',marginBottom:'25px' }} ref={filterSortDivWidth}>
            <Filter slug={slug} setFilterTags={setFilterTags} size={size} setBaseSort={setBaseSort}/>
            <SortProducts slug={slug} setSortProducts={setSortProducts} baseSort={baseSort} />
        </div>
    )
}

export default FilterSortProducts;