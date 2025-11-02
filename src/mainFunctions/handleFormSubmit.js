export const handleFormSubmit = (
    data,
    user,
    setUserData,
    setIsChanging,
    nestedKey,
    inputSaveData,
    setSaveCard
) => {
    const formattedData = { ...data };

    if (formattedData.cardNumber) {
        formattedData.cardNumber = formattedData.cardNumber.replace(/\s/g, "");
    }

    const key = nestedKey || "profile";
    const prevData = user[key] || {};

    const changedFields = Object.keys(formattedData).reduce((acc, k) => {
        if (formattedData[k] !== prevData[k]) {
            acc[k] = formattedData[k];
        }
        return acc;
    }, {});

    if (Object.keys(changedFields).length > 0) {

        setUserData((prev) => {
            if (nestedKey) {
                return {
                    ...prev,
                    [nestedKey]: {
                        ...prev[nestedKey],
                        ...changedFields,
                    },
                };
            } else {
                return {
                    ...prev,
                    ...changedFields,
                };
            }
        });

        setSaveCard((prev) => {
            const prevValue = prev[key] || {};

            if (inputSaveData) {
                const newValue = {
                    ...prevValue,
                    ...changedFields,
                    confirm: true,
                };

                if (JSON.stringify(prevValue) === JSON.stringify(newValue)) return prev;
                return {
                    ...prev,
                    [key]: newValue,
                };
            }

            const newValue = { confirm: false };

            if (JSON.stringify(prevValue) === JSON.stringify(newValue)) return prev;

            return {
                ...prev,
                [key]: newValue,
            };
        });

    }

    if (setIsChanging) setIsChanging(true);

    return changedFields;
};
