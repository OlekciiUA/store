import { useEffect, useState } from "react";
import { useLazyGetProductsQuery } from "../../../../../../../store/slices/productsApi/ProductsApi";
import ProductsCards from "../../../../../productsCards/ProductsCards";
import { Link } from "react-router-dom";
import scrollToTop from "../../../../../../../mainFunctions/scrollToTop";


const OurProducts = ({ skip }) => {
    const [ourProducts, setOurProducts] = useState([]);

    const [trigger, { data: products }] = useLazyGetProductsQuery();

    useEffect(() => {
        trigger({
            limit: 12,
            skip,
        });
    }, [skip, trigger]);

    useEffect(() => {
        if (products?.products) setOurProducts(products?.products);
    }, [products?.products])

    return (
        <div>
            <h2>Some of our products</h2>

            <ProductsCards products={ourProducts} skip={0} />

            <Link to='/ProductsNav/'>
                <button onClick={scrollToTop}>View All Products</button>
            </Link>
        </div>
    )
}

export default OurProducts;