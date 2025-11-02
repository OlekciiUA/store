import './SortCategories.scss';
import { Link, useLocation } from "react-router-dom";
import { useFetchAllIds } from '../../../../hooks/useFetchAllIds';
import { useMemo } from 'react';
import TheBestDealsOfMiniCategories from './theBestDealsOfMiniCategories/TheBestDealsOfMiniCategories';
import { useCategoryImages } from '../../../../hooks/useCategoryImages';
import ProductCardWithSkeleton from "../../productCardWithSkeleton/ProductCardWithSkeleton";

const SortCategories = () => {
    const location = useLocation();
    const { categories = [] } = location.state || {};

    const slugCategories = useMemo(
        () => categories.map((category) => category.slug),
        [categories]
    );

    const dataCategories = useFetchAllIds(slugCategories, 0);
    const arrImgCategories = useCategoryImages(slugCategories);

    return (
        <section
            style={{
                background: 'rgb(255, 243, 224)',
            }}
        >
            <div className="container ">
               <div className='all__Sections'>
                 {arrImgCategories && arrImgCategories.length > 0 && <div>
                    {arrImgCategories.map((el, index) => (
                        <Link key={index} to={`/ProductsNav/${el.category}`} >

                            <div className='sort__Categories'>
                                <ProductCardWithSkeleton img={el.img} name={el.category.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase())} />
                                <h3>{el.category.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase())}</h3>
                            </div>
                        </Link>
                    ))}
                </div>}

                <div style={{
                    marginTop: '50px'
                }}>
                    <TheBestDealsOfMiniCategories dataCategories={dataCategories} />
                </div>
               </div>
            </div>

        </section>
    );
};

export default SortCategories;
