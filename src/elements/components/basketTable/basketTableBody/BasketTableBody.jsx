import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import QuantityOfGood from "../../quantityOfGood/QuantityOfGood";
import RemoveProductBtn from "../../removeProductBtn/RemoveProductBtn";
import { Link } from "react-router-dom";
import { useUpdateCartMutation } from "../../../../store/slices/cartsApi/cartsApi";
import { useSyncCart } from "../../../../hooks/useSyncCart";

const BasketTableBody = ({ product, index, setProductsPrice, id, setProducts }) => {
    const [showRemoveBtn, setShowRemoveBtn] = useState(null);
    const [quantity, setQuantity] = useState(0);
    const [updateUserCart] = useUpdateCartMutation();

    useEffect(() => {
        if (!product) return;

        if (product.minimumOrderQuantity > product.quantity) setQuantity(product.minimumOrderQuantity);
        else if (product.stock < product.quantity) setQuantity(product.stock);
        else setQuantity(product.quantity);
    }, [product]);

    useEffect(() => {
        if (!product) return;

        setProductsPrice((prev) => {
            if (!Array.isArray(prev)) return prev;
            const updated = [...prev];
            if (updated[index]) {
                updated[index] = { ...updated[index], quantity };
            }
            return updated;
        });
    }, [quantity, index, setProductsPrice, product]);

    useSyncCart({
        id,
        product,
        quantity,
        updateUserCart,
        setProducts,
        delay: 10000,
    });

    const effectivePrice =
        product?.discountPercentage >= 10
            ? product.price - (product.price / 100) * product.discountPercentage
            : product?.price ?? 0;

    if (!product) return null;

    return (
        <tr>
            <td className="basket__Table__Body__Td__Title">
                <div
                    className="basket__Table__Body__Div__Img"
                    onMouseEnter={() => setShowRemoveBtn(product.id)}
                    onMouseLeave={() => setShowRemoveBtn(null)}
                >
                    <Link to={`/${product.id}`}>
                        <img
                            src={product.thumbnail}
                            alt={product.title}
                            className="basket__Table__Body__Td__Img__Product"
                        />
                    </Link>

                    <AnimatePresence>
                        {showRemoveBtn === product.id && (
                            <motion.div
                                className="remove__Btn__Wrapper"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                                <RemoveProductBtn
                                    productId={product.id}
                                    name={product.title}
                                    id={id}
                                    setProducts={setProducts}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <Link to={`/${product.id}`}>
                    <p>{product.title}</p>
                </Link>
            </td>

            <td>
                {product.discountPercentage >= 10 ? (
                    <div>
                        <p style={{ textDecoration: "line-through", color: "gray", margin: "10px 0" }}>
                            {product.price} $
                        </p>
                        <p style={{ color: "red", margin: "0 10px" }}>
                            {effectivePrice.toFixed(2)} $
                        </p>
                    </div>
                ) : (
                    <p>{product.price} $</p>
                )}
            </td>

            <td>
                <QuantityOfGood
                    quantity={quantity}
                    setQuantity={setQuantity}
                    stock={product.stock}
                    minimumOrderQuantity={product.minimumOrderQuantity}
                />
            </td>

            <td>{(effectivePrice * quantity).toFixed(2)} $</td>
        </tr>
    );
};

export default BasketTableBody;
