import { useEffect, useState } from 'react';
import OurProducts from './ourProducts/OurProducts';
import { useGetProductsQuery } from '../../../../../../store/slices/productsApi/ProductsApi';

const MainOurProducts = () => {
    const [total, setTotal] = useState(0);
    const [skip, setSkip] = useState(0);

    const { data } = useGetProductsQuery({ limit: 1, skip: 0 });

    useEffect(() => {
        if (data?.total) {
            setTotal(data.total);
            setSkip(Math.floor(Math.random() * (data.total - 12 + 1)));
        }
    }, [data?.total]);

    useEffect(() => {
        if (!total) return;

        const interval = setInterval(() => {
            setSkip(Math.floor(Math.random() * (total - 12 + 1)));
        }, 150000);

        return () => clearInterval(interval);
    }, [total]);

    return <OurProducts skip={skip} />;
};

export default MainOurProducts;
