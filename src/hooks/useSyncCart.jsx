import { useEffect } from "react";

export const useSyncCart = ({
    id,
    product,
    quantity,
    updateUserCart,
    setProducts,
    delay = 3000, 
}) => {
    useEffect(() => {
        if (!product?.id) return;

        const timer = setTimeout(() => {
            if (id) {
                updateUserCart({
                    cartId: id,
                    products: [{ id: product.id, quantity }],
                    merge: true,
                }).unwrap();

                console.log(`✅ Product updated: ${product.title}, quantity → ${quantity}`);
            } else {
                const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

                const updatedCart = storedCart.map((item) =>
                    item.id === product.id ? { ...item, quantity } : item
                );

                const productExists = storedCart.some((item) => item.id === product.id);
                const finalCart = productExists
                    ? updatedCart
                    : [...storedCart, { ...product, quantity }];

                localStorage.setItem("cart", JSON.stringify(finalCart));
                setProducts(finalCart);

                console.log(`LocalStorage updated: ${product.title}, quantity → ${quantity}`);
            }
        }, delay);

        return () => clearTimeout(timer);
    }, [id, product?.id, quantity, updateUserCart, product, setProducts, delay]);
};
