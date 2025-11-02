import RedRectangle from '../redRectangle/RedRectangle';
import './ProductRelatedItem.scss'

const ProductRelatedItem = ({title}) => {

    return (
        <div className='related__Item'>
            <div className="red__Rectangle__Flex">
                <RedRectangle />
                <h3>{title}</h3>
            </div>            
        </div>
    )
}

export default ProductRelatedItem;