import addToLocalStorage from '../../../mainFunctions/addToLocalStorage';
import './AddToCart.scss'
import Cart from '../../../img/icons/cart';
import { motion } from 'framer-motion';

const AddToCart = ({ product }) => {
    
    return (
        <motion.div
            className='cart'
            initial={{ y: "100%", opacity: 0, x: 0 }}
            animate={{ y: 0, opacity: 1, x: '-50%' }}
            exit={{ y: "100%", opacity: 0, x: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}

            onClick={() => addToLocalStorage('cart', product)}
        >
            <div className="add__To__Cart" >
                <Cart />
                <p>Add To Cart</p>
            </div>
        </motion.div>
    )
}

export default AddToCart;