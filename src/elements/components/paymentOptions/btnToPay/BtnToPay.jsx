// import { useState } from "react";
// import { useCartUserQuery, useClearUserCartMutation } from "../../../../store/slices/cartsApi/cartsApi";
// import { useUpdateUserMutation } from "../../../../store/slices/usersApi/usersApi";

// const BtnToPay = ({ saveCard, oldUser, user, disabled, idCart }) => {

//     const [clearUserCart] = useClearUserCartMutation();

//     const [userUpdate] = useUpdateUserMutation();

//     const bank = user.bank; //отправка данных карты на сервер банка для оплаты и жидаем ответ

//     // const userWithChangeForStor = {}//данные для отправки на сервер магазина если произошли какието изменения

//     // user  отправка на сервер магазина если оплата прошло или указанно что за наличку

//     const userWithChangeForStor = (() => {
//         const updatedUser = { ...oldUser };

//         Object.keys(saveCard).forEach((key) => {
//             const value = saveCard[key];

//             if (typeof value === "object" && Object.keys(value).length > 1) {
//                 if (oldUser[key] && typeof oldUser[key] === "object") {
//                     updatedUser[key] = {
//                         ...oldUser[key],
//                         ...value,
//                     };
//                 }
//                 else {
//                     Object.assign(updatedUser, value);
//                 }
//             }
//         });

//         return updatedUser;
//     })();

//     console.log(userWithChangeForStor);


//     return (
//         <div>
//             <button
//                 // onClick={handelFetch}
//                 style={{
//                     backgroundColor: disabled.address || disabled.creditCart ? "#aaa" : "",
//                     cursor: disabled.address || disabled.creditCart ? "not-allowed" : "pointer",

//                 }}
//                 disabled={disabled.address || disabled.creditCart}
//             >
//                 "Confirm"
//             </button>
//         </div>
//     );
// };

// export default BtnToPay;


import { useMemo } from "react";
import { useClearUserCartMutation } from "../../../../store/slices/cartsApi/cartsApi";
import { useUpdateUserMutation } from "../../../../store/slices/usersApi/usersApi";

const BtnToPay = ({ saveCard, oldUser, user, disabled, idCart }) => {
    const [clearUserCart] = useClearUserCartMutation();
    const [userUpdate] = useUpdateUserMutation();

    const bank = user.bank; // данные карты для "банковской" симуляции

    // ✅ useMemo — пересчитывается только при изменении oldUser или saveCard
    const userWithChangeForStor = useMemo(() => {
        const updatedUser = { ...oldUser };

        Object.keys(saveCard).forEach((key) => {
            const value = saveCard[key];

            if (typeof value === "object" && Object.keys(value).length > 1) {
                if (oldUser[key] && typeof oldUser[key] === "object") {
                    updatedUser[key] = {
                        ...oldUser[key],
                        ...value,
                    };
                } else {
                    Object.assign(updatedUser, value);
                }
            }
        });
console.log(1);

        return updatedUser;
    }, [oldUser, saveCard]);

    console.log("🔄 BtnToPay render:", userWithChangeForStor);

    return (
        <div>
            <button
                style={{
                    backgroundColor:
                        disabled.address || disabled.creditCart ? "#aaa" : "",
                    cursor:
                        disabled.address || disabled.creditCart
                            ? "not-allowed"
                            : "pointer",
                }}
                disabled={disabled.address || disabled.creditCart}
            >
                Confirm
            </button>
        </div>
    );
};

// ✅ Мемоизация без кастомных сравнений
export default BtnToPay;
