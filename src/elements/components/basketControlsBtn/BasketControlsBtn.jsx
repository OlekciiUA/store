// import { Link } from 'react-router-dom';
// import './BasketControlsBtn.scss';
// import scrollToTop from '../../../mainFunctions/scrollToTop';
// import { useState } from 'react';
// import ModalConfirmDelete from '../../modalsWindows/modalConfirmDelete/ModalConfirmDelete';
// import { useClearUserCartMutation } from '../../../store/slices/cartsApi/cartsApi';


// const BasketControlsBtn = ({ setProducts, id }) => {

//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [selectedProduct, setSelectedProduct] = useState(null);

//     const [clearUserCart] = useClearUserCartMutation();

//     const confirmDelete = async () => {
//         if (selectedProduct) {
//             setProducts(products => products.filter((p) => p.id !== selectedProduct.id));
//         } else {
//             setProducts([]);

//             if (id) {
//                 try {
//                     await clearUserCart(id).unwrap();
//                 } catch (err) {
//                     console.error('Error emptying recycle bin:', err);
//                 }
//             } else {
//                 localStorage.removeItem('cart');
//             }
//         }

//         setIsModalOpen(false);
//         setSelectedProduct(null);
//     };

//     return (
//         <div className="cart__Btn">
//             <button>
//                 <Link to={`/ProductsNav`} onClick={scrollToTop}>
//                     Return To Shop
//                 </Link>
//             </button>

//             <button onClick={() => setIsModalOpen(true)}>
//                 Clear Cart
//             </button>

//             <ModalConfirmDelete
//                 isOpen={isModalOpen}
//                 onClose={() => setIsModalOpen(false)}
//                 onConfirm={confirmDelete}
//             />
//         </div >
//     );
// };

// export default BasketControlsBtn;


import { Link } from 'react-router-dom';
import './BasketControlsBtn.scss';
import scrollToTop from '../../../mainFunctions/scrollToTop';
import { useState } from 'react';
import ModalConfirmDelete from '../../modalsWindows/modalConfirmDelete/ModalConfirmDelete';
import { useClearUserCartMutation } from '../../../store/slices/cartsApi/cartsApi';
import { handleDeleteAction } from '../../../mainFunctions/handleDeleteAction';

const BasketControlsBtn = ({ setProducts, id }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [clearUserCart] = useClearUserCartMutation();

    const confirmDelete = async () => {
        await handleDeleteAction({
            id,
            selectedProduct,
            setProducts,
            clearUserCart,
        });

        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    return (
        <div className="cart__Btn">
            <button>
                <Link to={`/ProductsNav`} onClick={scrollToTop}>
                    Return To Shop
                </Link>
            </button>

            <button onClick={() => setIsModalOpen(true)}>
                Clear Cart
            </button>

            <ModalConfirmDelete
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={confirmDelete}
            />
        </div>
    );
};

export default BasketControlsBtn;
