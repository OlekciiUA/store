
import addToLocalStorage from '../../../mainFunctions/addToLocalStorage';
import './BuyBtnProduct.scss';

const BuyBtnProduct = ({ quantity, product }) => {
    let productArr = { ...product, quantity }

    return (
        <button
            className='buy__Btn'
            onClick={() => addToLocalStorage('cart', productArr)}
        >
            Buy Now
        </button>
    )
}

export default BuyBtnProduct;