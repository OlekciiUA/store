import ProductRelatedItem from "../../../productRelatedItem/productRelatedItem";
import OutOfStock from "./outOfStock/OutOfStock";


const OutOfStockSection = () => {

    return (
        <>
            <ProductRelatedItem title={'Featured'} />
            <OutOfStock />
        </>
    )
}

export default OutOfStockSection;