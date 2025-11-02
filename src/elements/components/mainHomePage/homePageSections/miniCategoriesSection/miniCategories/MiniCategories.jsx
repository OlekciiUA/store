import { useEffect, useState } from 'react';
import HomePageCategory from './homePageCategory/HomePageCategory';
import { useGetCategoriesProductsQuery } from '../../../../../../store/slices/productsApi/ProductsApi';
import { CarouselSkeletonWithCards } from "../../../../skeleton/Skeletons";

const MiniCategories = () => {

    const [homePageCategory, setHomePageCategory] = useState([]);

    const { data } = useGetCategoriesProductsQuery();

    useEffect(() => {
        if (data)
            setHomePageCategory(data)
    }, [data]);

    return (
        <>
            <h2>Browse By Category</h2>
            {homePageCategory.length > 0 ? <HomePageCategory homePageCategory={homePageCategory} /> : <CarouselSkeletonWithCards items={5} />}
        </>
    )
}

export default MiniCategories;



