import { useEffect, useState } from "react";
import UserAddress from "./userAddress/UserAddress";
import AddUserAddress from "./addUserAddress/AddUserAddress";
import { paymentVariants } from "../../../../motionLibraryVariants/paymentVariants";
import { AnimatePresence, motion } from "framer-motion";


const UserMainAddress = ({ user, setUser, 
    // saveCard, 
    setSaveCard, setDisabled }) => {

    const [changeUserAddress, setChangeUserAddress] = useState(true);

    useEffect(() => {
        setDisabled(prev => ({
            ...prev,
            address: !changeUserAddress,
        }));

    }, [changeUserAddress, setDisabled]);

    return (
        <div>
            <AnimatePresence mode="wait">
                {changeUserAddress ?
                    <motion.div
                        key="view"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={paymentVariants}
                    >
                        <UserAddress user={user} setIsChanging={setChangeUserAddress} />
                    </motion.div>
                    :
                    <motion.div
                        key="edit"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={paymentVariants}
                    >
                        <AddUserAddress
                            user={user}
                            setIsChanging={setChangeUserAddress}
                            setSaveCard={setSaveCard}
                            // saveCard={saveCard}
                            setNewUserDataProfile={setUser}
                        />
                    </motion.div>
                }
            </AnimatePresence >
        </div>
    )
}

export default UserMainAddress;