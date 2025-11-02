import { motion, AnimatePresence } from "framer-motion";
import './BtnConfirmUser.scss';
import { paymentVariants } from "../../../motionLibraryVariants/paymentVariants";

const BtnConfirmUser = ({
    isChanging,
    setIsChanging,
    field,
    setDisabled,
    labels = { change: 'Change', confirm: 'Confirm', cancel: 'Cancel' },
    disabledBtnInput,
    onConfirm, // ✅ получаем функцию из родителя
}) => {

    // console.log(disabledBtnInput);

    const handleClick = (e) => {


        const text = e.target.textContent;

        if (text === labels.confirm) {

            // при Confirm вызываем переданную функцию
            if (typeof onConfirm === "function") onConfirm();

            setDisabled(prev => ({
                ...prev,
                [field]: false,
            }));
        } else if (text === `${labels.change} ${field}` || text === labels.change) {
            setDisabled(prev => ({
                ...prev,
                [field]: true,
            }));
        }

        setIsChanging(!isChanging);
    };

    return (
        <div style={{ position: "relative", minHeight: "50px" }}>
            <AnimatePresence mode="wait">
                {isChanging ? (
                    <motion.div
                        key="change"
                        className="main__Div__Btn__Confirm__User"
                        variants={paymentVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ duration: 0.3 }}
                    >
                        <button onClick={handleClick}>
                            {`${labels.change} ${field}`}
                        </button>
                    </motion.div>
                )
                    :
                    (
                        <motion.div
                            key="confirm"
                            className="main__Div__Btn__Confirm__User"
                            variants={paymentVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            transition={{ duration: 0.3 }}
                        >
                            <button onClick={() => setIsChanging(false)}>
                                {labels.cancel}
                            </button>
                            <button
                                onClick={(e) => {
                                    handleClick(e);
                                    console.log(1);
                                    handleClick()
                                }}

                                style={{
                                    backgroundColor: !disabledBtnInput ? "#aaa" : "",
                                    cursor: !disabledBtnInput ? "not-allowed" : "pointer",
                                }}

                                disabled={!disabledBtnInput}
                            >
                                {labels.confirm}
                            </button>
                        </motion.div>
                    )
                }
            </AnimatePresence>
        </div>
    );
};

export default BtnConfirmUser;
