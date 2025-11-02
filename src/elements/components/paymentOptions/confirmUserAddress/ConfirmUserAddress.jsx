import { useEffect, useState, useMemo, memo } from "react";
import UserMainProfile from "../../user/userMainProfile/UserMainProfile";
import UserMainAddress from "../../user/userMainProfile/userMainAddress/UserMainAddress";

const ConfirmUserAddress = memo(({ user, setUser, setSaveCard, setDisabledMainBtn,
    //  saveCardProfile, 
    // setCardAddress
 }) => {
    const [disabled, setDisabled] = useState({ address: false, profile: false });

    useEffect(() => {
        setDisabledMainBtn(prev => ({
            ...prev,
            address: disabled.address || disabled.profile,
        }));
    }, [disabled, setDisabledMainBtn]);

    const profileBoxShadow = useMemo(
        () => ({
            marginBottom: '40px',
            padding: '10px',
            boxShadow: disabled.profile
                ? '0 0 5px rgba(255, 204, 1, 0.745)'
                : '0 4px 10px rgba(0, 0, 0, 0.1)',
        }),
        [disabled.profile]
    );

    const addressBoxShadow = useMemo(
        () => ({
            padding: '10px',
            boxShadow: disabled.address
                ? '0 0 5px rgba(255, 204, 1, 0.745)'
                : '0 4px 10px rgba(0, 0, 0, 0.1)',
        }),
        [disabled.address]
    );

    return (
        <div>
            <div style={profileBoxShadow}>
                <h3>Your profile</h3>
                <UserMainProfile
                    user={user}
                    setUser={setUser}
                    // saveCard={saveCardProfile}
                    setSaveCard={setSaveCard}
                    setDisabled={setDisabled}
                />
            </div>
            <div style={addressBoxShadow}>
                <h3>Your address</h3>
                <UserMainAddress
                    user={user}
                    setUser={setUser}
                    // saveCard={setCardAddress}
                    setSaveCard={setSaveCard}
                    setDisabled={setDisabled}
                />
            </div>
        </div>
    );
});

export default ConfirmUserAddress;
