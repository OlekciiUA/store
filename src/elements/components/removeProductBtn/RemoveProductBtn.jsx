// import { useState } from 'react';
// import ModalConfirmDelete from '../../modalsWindows/modalConfirmDelete/ModalConfirmDelete';
// import './RemoveProductBtn.scss';
// import { useUpdateCartMutation } from '../../../store/slices/cartsApi/cartsApi';

// const RemoveProductBtn = ({ productId, name, id, setProducts }) => {
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [selectedProduct, setSelectedProduct] = useState(null);

//     const [updateUserCart] = useUpdateCartMutation();

//     const confirmDeleteProduct = async () => {
//         if (!selectedProduct) return;

//         let updatedProducts = [];
//         setProducts((products) => {
//             updatedProducts = products.filter((p) => p.id !== selectedProduct.id);
//             return updatedProducts;
//         });

//         try {
//             if (id) {
//                 console.log(
//                     ` Updating cart ID: ${id} — product removal ${selectedProduct.id} (${selectedProduct.name})`
//                 );

//                 const response = await updateUserCart({
//                     cartId: id,
//                     products: updatedProducts.map((p) => ({
//                         id: p.id,
//                         quantity: p.quantity ?? 1,
//                     })),
//                     merge: false,
//                 }).unwrap();

//                 console.log('✅ Cart updated:', response);
//             } else {
//                 localStorage.setItem('cart', JSON.stringify(updatedProducts));
//             }
//         } catch (err) {
//             console.error('❌Error updating cart:', err);
//         }

//         setIsModalOpen(false);
//         setSelectedProduct(null);
//     };

//     return (
//         <div
//             className="remove__Product__Btn"
//             onClick={() => {
//                 setSelectedProduct({ id: productId, name });
//                 setIsModalOpen(true);
//             }}
//         >
//             <img src="../../../../src/img/icons/removeProduct.svg" alt="Remove product" />

//             <ModalConfirmDelete
//                 isOpen={isModalOpen}
//                 onClose={() => setIsModalOpen(false)}
//                 onConfirm={confirmDeleteProduct}
//                 productName={selectedProduct?.name}
//             />
//         </div>
//     );
// };

// export default RemoveProductBtn;



import { useState } from 'react';
import ModalConfirmDelete from '../../modalsWindows/modalConfirmDelete/ModalConfirmDelete';
import './RemoveProductBtn.scss';
import { useUpdateCartMutation } from '../../../store/slices/cartsApi/cartsApi';
import { handleDeleteAction } from '../../../mainFunctions/handleDeleteAction';

const RemoveProductBtn = ({ productId, name, id, setProducts }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [updateUserCart] = useUpdateCartMutation();

    const confirmDeleteProduct = async () => {
        await handleDeleteAction({
            id,
            selectedProduct,
            setProducts,
            updateUserCart,
        });

        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    return (
        <div
            className="remove__Product__Btn"
            onClick={() => {
                setSelectedProduct({ id: productId, name });
                setIsModalOpen(true);
            }}
        >
            <img src="../../../../src/img/icons/removeProduct.svg" alt="Remove product" />

            <ModalConfirmDelete
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={confirmDeleteProduct}
                productName={selectedProduct?.name}
            />
        </div>
    );
};

export default RemoveProductBtn;
