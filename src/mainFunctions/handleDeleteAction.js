export const handleDeleteAction = async ({
    id,
    selectedProduct,
    setProducts,
    updateUserCart,
    clearUserCart,
}) => {
    try {
        let updatedProducts = [];

        if (selectedProduct) {
            setProducts((products) => {
                updatedProducts = products.filter((p) => p.id !== selectedProduct.id);
                return updatedProducts;
            });

            if (id && updateUserCart) {
                console.log(`Removing a product ${selectedProduct.name} from cart ID ${id}`);

                await updateUserCart({
                    cartId: id,
                    products: updatedProducts.map((p) => ({
                        id: p.id,
                        quantity: p.quantity ?? 1,
                    })),
                    merge: false,
                }).unwrap();
            } else {
                localStorage.setItem('cart', JSON.stringify(updatedProducts));
            }
        } else {
            setProducts([]);

            if (id && clearUserCart) {
                console.log(` Clearing the ID Recycle Bin ${id}`);
                await clearUserCart(id).unwrap();
            } else {
                localStorage.removeItem('cart');
            }
        }

        console.log('✅ The cart has been updated successfully.');
    } catch (err) {
        console.error('❌ Error updating cart:', err);
    }
};
