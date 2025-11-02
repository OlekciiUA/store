import { motion, AnimatePresence } from "framer-motion";
import './CheckboxConfirmUser.scss';
import { paymentVariants } from "../../../motionLibraryVariants/paymentVariants";

const CheckboxConfirmUser = ({ userChange, text }) => {

    return (
        <div style={{ position: 'relative', minHeight: '40px' }}>
            <AnimatePresence mode="wait">
                {userChange ? (
                    <motion.p
                        key="text"
                        variants={paymentVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ duration: 0.4 }}
                        className="checkbox__text"
                    />
                ) : (
                    <motion.div
                        key="checkbox"
                        variants={paymentVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ duration: 0.4 }}
                        className="checkbox__Confirm__User"
                    >
                        <input type="checkbox" />
                        <p>{text}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CheckboxConfirmUser;
