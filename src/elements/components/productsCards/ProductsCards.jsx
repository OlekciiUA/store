import './ProductsCards.scss';
import AddNewCard from './AddNewCard/AddNewCard';
import { memo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';


const ProductsCards = ({ products, skip }) => {    

    return (
        <div className="cards" >

            <AnimatePresence>
                {products.map((product, index) => (
                    < motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: (index - skip) * 0.3 }}
                    >
                        <AddNewCard product={product} index={index} skip={skip} />
                    </motion.div>
                ))}
            </AnimatePresence >
        </div >
    )
}

export default memo(ProductsCards);