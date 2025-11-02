import { useEffect, useState } from 'react';
import ProductRelatedItem from '../../../productRelatedItem/productRelatedItem';
import './TheBestDealsOfMiniCategories.scss'
import { useFetchAllIds } from '../../../../../hooks/useFetchAllIds';
import BestDealsProducts from './bestDealsProducts/BestDealsProducts';

const TheBestDealsOfMiniCategories = ({ dataCategories }) => {

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        if (dataCategories) {
            dataCategories.forEach(element => {
                setCategories(prev => [...prev, element.category]);
            });
        }
    }, [dataCategories])



    const categoriesProductsData = useFetchAllIds(categories, 10);

    if (!categoriesProductsData) return null;

    return (
        <div >
            <ProductRelatedItem title="The best deals for you" />
            <div style={{ marginTop: "15px", padding: "0 15px" }}>
                {categoriesProductsData && <BestDealsProducts categoriesProductsData={categoriesProductsData} />}
            </div>
        </div>
    )
}

export default TheBestDealsOfMiniCategories;