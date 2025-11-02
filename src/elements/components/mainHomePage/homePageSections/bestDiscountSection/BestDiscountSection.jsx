import ProductRelatedItem from "../../../productRelatedItem/productRelatedItem";
import BestDiscount from "./bestDiscount/BestDiscount";


const BestDiscountSection = () => {

    return (
        <>
            <ProductRelatedItem title={'Best discount for you'} />
            <BestDiscount />
        </>
    )
}

export default BestDiscountSection;