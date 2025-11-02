import './SmallNavMainSection.scss';
import { useEffect, useState } from 'react';
import { useGetCategoriesProductsQuery } from '../../../../../../store/slices/productsApi/ProductsApi';
import SmallNavSection from './smallNavSection/SmallNavSection';
import { NavigationSkeleton } from '../../../../skeleton/Skeletons';

const SmallNavMainSection = () => {

    const [homePageCategory, setHomePageCategory] = useState([]);


    const { data } = useGetCategoriesProductsQuery();

    useEffect(() => {
        if (data)
            setHomePageCategory(data)
    }, [data]);

    return (
        <div>
            {homePageCategory.length > 0 ? <SmallNavSection homePageCategory={homePageCategory} />:<NavigationSkeleton/>}
        </div>
    )
}

export default SmallNavMainSection;