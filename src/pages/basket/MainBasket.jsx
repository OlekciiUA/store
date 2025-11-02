import { useEffect, useState } from "react";
import { SkeletonBasket } from "../../elements/components/skeleton/Skeletons";
import { useCartUserQuery } from "../../store/slices/cartsApi/cartsApi";
import Basket from "../../elements/components/basket/Basket";
import { useLazyGetSingleProductQuery } from "../../store/slices/productsApi/ProductsApi";
import PageUp from "../../elements/components/pageUp/PageUp";

const MainBasket = () => {
    const [basketProducts, setBasketProduct] = useState([]);
    const [cartId, setCartId] = useState(0);

    const userId = 142;

    const { data: carts, isLoading } = useCartUserQuery(userId);
    const [triggerProduct] = useLazyGetSingleProductQuery();

    useEffect(() => {
        const loadProducts = async () => {
            if (!carts) return;


            if (carts.carts?.length !== 0) {

                const idCart = carts.carts.map(id => id.id);

                const cache = new Map();
                const productPromises = [];

                carts.carts.forEach((cart) => {
                    cart.products.forEach((el) => {
                        if (cache.has(el.id)) {
                            const cachedProduct = cache.get(el.id);
                            productPromises.push(
                                Promise.resolve({ ...cachedProduct, quantity: el.quantity })
                            );
                            return;
                        }

                        const productPromise = triggerProduct(el.id)
                            .unwrap()
                            .then((product) => {
                                cache.set(el.id, product);
                                return { ...product, quantity: el.quantity };
                            })
                            .catch((err) => {
                                console.error("Error of loading product:", el.id, err);
                                return null;
                            });

                        productPromises.push(productPromise);
                    });
                });

                const results = await Promise.all(productPromises);
                const validProducts = results.filter(Boolean);

                setCartId(idCart[0]);
                setBasketProduct(validProducts);
                return;
            }

            const localCart = localStorage.getItem("cart");
            if (localCart) {
                setBasketProduct(JSON.parse(localCart));
            }
        };

        loadProducts();
    }, [carts, triggerProduct]);

    return (

        <div style={{ position: 'relative' }}
        >
            <div className="container">
                {isLoading ? (
                    <SkeletonBasket />
                ) : (
                    basketProducts.length > 0 &&
                    <Basket
                        basketProducts={basketProducts}
                        id={cartId}
                        setBasketProduct={setBasketProduct}
                        userId={userId}
                    />
                )}

            </div>
            <div style={{ position: ' sticky', right: '2%', bottom: '20px', marginBottom: '20px' }} className="btn__Up_Arrow">
                <PageUp />
            </div>
        </div>
    );
};

export default MainBasket;
