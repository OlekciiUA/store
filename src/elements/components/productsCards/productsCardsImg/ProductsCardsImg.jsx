import { useState } from 'react';
import './ProductsCardsImg.scss';
import { Link } from 'react-router-dom';
import AddToCart from '../../addToCart/AddToCart';
import { AnimatePresence, motion } from 'framer-motion';
import ProductCardWithSkeleton from '../../productCardWithSkeleton/ProductCardWithSkeleton';

const ProductsCardsImg = ({ product, handleClick,  }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="div__Img"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`product/${product.id}`} onClick={handleClick}>

        <ProductCardWithSkeleton img={product.thumbnail} name={product.title} />

      </Link>

      <AnimatePresence>
        {hovered && (
          <motion.div
            key="addToCart"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
          >
            <AddToCart product={product} hovered={hovered} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductsCardsImg;
