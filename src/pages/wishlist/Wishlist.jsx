import './Wishlist.scss'

import RedRectangle from '../../elements/components/redRectangle/RedRectangle';
import SkeletonProducts from '../../elements/components/skeleton/SkeletonProducts';


const Wishlist = () => {

    const quantity_Of_Desired_Goods = 2;



    return (
        <div className="wishlist container">
            <div className='title__Wishlist'>
                <h2 className='title__Wishlist'>wishlist({quantity_Of_Desired_Goods})</h2>
                <button className='btn__white'>Move All To Bag</button>

            </div>
            <SkeletonProducts />

            <div className='title__Wishlist'>
                <div className='red__Rectangle__Flex'>
                    <RedRectangle />
                    <h2 className='title__Wishlist'>Just For You</h2>
                </div>

                <button className='btn__white'>See All</button>

            </div>

            <SkeletonProducts />

        </div>

    )
}

export default Wishlist;