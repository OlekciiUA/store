import { NavLink, Outlet } from "react-router-dom";
import { useGetCategoriesProductsQuery } from "../../../store/slices/productsApi/ProductsApi";
import './ProductsNav.scss'
import PageUp from "../../../elements/components/pageUp/PageUp";
import scrollToTop from "../../../mainFunctions/scrollToTop";
import { NavigationSkeleton } from "../../../elements/components/skeleton/Skeletons";

const ProductsNav = () => {
    const { data: productsCategories, isLoading } = useGetCategoriesProductsQuery();
    if (isLoading) return <div className="container section__Product"><NavigationSkeleton /></div>

    return (
        <div style={{ position: 'relative' }} >
            <section className="container section__Product" >
                <div className="section__Product__Nav">
                    <ul>
                        {productsCategories?.map(({ slug, name }) => (
                            <li key={slug} className=" btn__white nav__List__Item">
                                <NavLink
                                    to={`/ProductsNav/${slug}`}
                                    onClick={scrollToTop}
                                >{name}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
                <Outlet />

            </section>
            <div style={{ position: ' sticky', right: '2%', bottom: '20px' }} className="btn__Up_Arrow">
                <PageUp />
            </div>
        </div>
    )
}

export default ProductsNav;






















// import { useState } from 'react';
// import './ProductsNav.scss'
// import { useGetSortProductsQuery } from '../../../store/slices/productsApi/ProductsApi';

// const ProductsNav = ({ setSort }) => {

//     const [typeSortProduct, setTypeSortProduct] = useState('groceries');
//     const { data: productsSort, isError, isLoading } = useGetSortProductsQuery(typeSortProduct);


//     const d = (type) => {
//         // setTypeSortProduct(productsSort)
//         setTypeSortProduct(type);
//         setSort(true);
//         window.scrollTo({
//             top: 100,
//             left: 100,
//             behavior: "smooth",
//         });
//     }

//     if (isLoading) return <h1>Loading...</h1>
//     if (isError) return <h1>Error</h1>

//     return (
//         <ul className="side__Bar">
//             <li onClick={() => {
//                 setSort(false);
//             }}>All products</li>
//             <li onClick={() => d('groceries')}>groceries</li>
//             <li onClick={() => d('sports-accessories')}>sports accessories</li>
//             <li onClick={() => d('vehicle')}>vehicle</li>
//             <ul>
//                 <p>For home</p>
//                 <li onClick={() => d('furniture')}>furniture</li>
//                 <li onClick={() => d('home-decoration')}>home decoration</li>
//                 <li onClick={() => d('kitchen-accessories')}>kitchen accessories</li>
//             </ul>
//             <ul>
//                 <p>vehicle</p>
//                 <li onClick={() => d('motorcycle')}>motorcycle</li>
//             </ul>
//             <ul>
//                 <p>Electroniks</p>
//                 <li onClick={() => d('laptops')}>laptops</li>
//                 <li onClick={() => d('tablets')}>tablets</li>
//                 <li onClick={() => d('smartphones')}>smartphones</li>
//                 <li onClick={() => d('mobile-accessories')}>mobile accessories</li>
//             </ul>
//             <ul>
//                 <p>beauty and health</p>
//                 <li onClick={() => d('beauty')}>beauty</li>
//                 <li onClick={() => d('skin-care')}>skin care</li>
//                 <li onClick={() => d('fragrances')}>fragrances</li>
//             </ul>
//             <ul>
//                 <p>Clothing, shoes and jewelry</p>
//                 <li onClick={() => d('sunglasses')}>sunglasses</li>
//                 <ul>
//                     <p>men</p>
//                     <li onClick={() => d('mens-shirts')}>shirts</li>
//                     <li onClick={() => d('mens-shoes')}>shoes</li>
//                     <li onClick={() => d('mens-watches')}>watches</li>
//                 </ul>
//                 <ul>
//                     <p>women</p>
//                     <li onClick={() => d('womens-bags')}>bags</li>
//                     <li onClick={() => d('womens-dresses')}>dresses</li>
//                     <li onClick={() => d('tops')}>tops</li>
//                     <li onClick={() => d('womens-jewellery')}>jewellery</li>
//                     <li onClick={() => d('womens-shoes')}>shoes</li>
//                     <li onClick={() => d('womens-watches')}>watches</li>
//                 </ul>
//             </ul>
//         </ul>
//     )
// }

// export default ProductsNav;





// const ProductsNav = () => {


//     return (
//         <div className="d">
//             <nav>
//                 <ul className="side__Bar">
//                     <li><Link to='allProducts'>All products</Link></li>
//                     <li><Link to='groceries'>groceries</Link></li>
//                     <li><Link to='sportsAccessories'>sports accessories</Link></li>
//                     <ul>
//                         <p>For home</p>
//                         <li><Link to='furniture' >furniture</Link></li>
//                         <li><Link to='homeDecoration' >home decoration</Link></li>
//                         <li><Link to='kitchenAccessories' >kitchen accessories</Link></li>
//                     </ul>
//                     <ul>
//                         <p>vehicle</p>
//                         <li><Link to='motorcycle' >motorcycle</Link></li>
//                         <li><Link to='vehicle' >car</Link></li>
//                     </ul>
//                     <ul>
//                         <p>Electroniks</p>
//                         <li><Link to='laptops' >laptops</Link></li>
//                         <li><Link to='tablets' >tablets</Link></li>
//                         <li><Link to='smartphones' >smartphones</Link></li>
//                         <li><Link to='mobileAccessories' >mobile accessories</Link></li>
//                     </ul>
//                     <ul>
//                         <p>beauty and health</p>
//                         <li><Link to='beauty' >beauty</Link></li>
//                         <li><Link to='skinCare' >skin care</Link></li>
//                         <li><Link to='fragrances' >fragrances</Link></li>
//                     </ul>
//                     <ul>
//                         <p>Clothing, shoes and jewelry</p>
//                         <li><Link to='sunglasses' >sunglasses</Link></li>
//                         <ul>
//                             <p>men</p>
//                             <li><Link to='menShirts' >shirts</Link></li>
//                             <li><Link to='menShoes' >shoes</Link></li>
//                             <li><Link to='menWatches' >watches</Link></li>
//                         </ul>
//                         <ul>
//                             <p>women</p>
//                             <li><Link to='womenBags' >bags</Link></li>
//                             <li><Link to='womenDresses' >dresses</Link></li>D
//                             <li><Link to='womenTops' >tops</Link></li>
//                             <li><Link to='womenJewellery' >jewellery</Link></li>
//                             <li><Link to='womenShoes' >shoes</Link></li>
//                             <li><Link to='womenBags' >watches</Link></li>
//                         </ul>
//                     </ul>
//                 </ul>
//             </nav>
//             <Outlet/>
//         </div>
//     )
// }

// export default ProductsNav;

