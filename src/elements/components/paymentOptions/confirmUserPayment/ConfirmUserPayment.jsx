import { useEffect, useState, memo } from "react";
import AddUserCreditCart from "../../user/addUserCreditCart/AddUserCreditCart";
import UserCreditCart from "../../user/userCreditCart/UserCreditCart";
import { AnimatePresence, motion } from "framer-motion";
import { paymentVariants } from "../../../motionLibraryVariants/paymentVariants";

const ConfirmUserPayment = memo(({ user, setDisabled, setUser, setSaveCard, saveCard }) => {
    const [changeUserPayment, setChangeUserPayment] = useState(true);

    useEffect(() => {
        setDisabled(prev => ({
            ...prev,
            creditCart: !changeUserPayment,
        }));
    }, [changeUserPayment, setDisabled]);

    const creditCartData = user.bank;

    return (
        <div>
            <h3>Your payment options</h3>
            <AnimatePresence mode="wait">
                {changeUserPayment ? (
                    <motion.div
                        key="view"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={paymentVariants}
                    >
                        <UserCreditCart
                            user={creditCartData}
                            setIsChanging={setChangeUserPayment}
                        />
                    </motion.div>
                ) : (
                    <motion.div
                        key="edit"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={paymentVariants}
                    >
                        <AddUserCreditCart
                            user={creditCartData}
                            setIsChanging={setChangeUserPayment}
                            setNewUserDataCreditCart={setUser}
                            setSaveCard={setSaveCard}
                            // saveCard={saveCard.confirmUserPayment}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
});

export default ConfirmUserPayment;
