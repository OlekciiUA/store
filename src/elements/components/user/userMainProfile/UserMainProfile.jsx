import { useEffect, useState } from "react";
import UserProfile from "./userProfile/UserProfile";
import AddUserProfile from "./addUserProfile/AddUserProfile";
import { AnimatePresence, motion } from "framer-motion";
import { paymentVariants } from "../../../motionLibraryVariants/paymentVariants";

const UserMainProfile = ({ user, setUser, setSaveCard, setDisabled }) => {
    const [changeUserProfile, setChangeUserProfile] = useState(true);

    useEffect(() => {
        setDisabled(prev => ({
            ...prev,
            profile: !changeUserProfile,
        }));

    }, [changeUserProfile, setDisabled]);

    return (
        <div
        >
            <AnimatePresence mode="wait">
                {changeUserProfile ?
                    <motion.div
                        key="view"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={paymentVariants}
                    >
                        <UserProfile
                            user={user}
                            setIsChanging={setChangeUserProfile}
                        />
                    </motion.div>
                    :
                    <motion.div
                        key="edit"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={paymentVariants}
                    >
                        <AddUserProfile
                            user={user}
                            setIsChanging={setChangeUserProfile}
                            setNewUserDataProfile={setUser}
                            // saveCard={saveCard}
                            setSaveCard={setSaveCard}
                        />
                    </motion.div>
                }
            </AnimatePresence>
        </div>
    )
}

export default UserMainProfile;