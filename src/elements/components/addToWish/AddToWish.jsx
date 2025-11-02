import addToLocalStorage from '../../../mainFunctions/addToLocalStorage';
import './AddToWish.scss'

const AddToWish = ({ product }) => {

    return (
        <div className="add__To__Wish__List" onClick={() => addToLocalStorage('toWish', product)}>
            <img src='../../../../src/img/icons/addToWishListSVG.svg' alt="error" />
        </div>
    )
}

export default AddToWish;