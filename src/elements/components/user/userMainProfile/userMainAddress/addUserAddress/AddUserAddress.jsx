import { useForm } from "react-hook-form";
import { Box } from "@mui/material";
import UniversalInput from "../../../../inputs/UniversalInput";
import { handleFormSubmit } from "../../../../../../mainFunctions/handleFormSubmit";
import BtnConfirmNewUserData from "../../../../paymentOptions/btnConfirmUser/BtnConfirmNewUserData";
import { useState } from "react";
import InputCheckBox from "../../../../inputs/inputCheckBox/InputCheckBox";

const AddUserAddress = ({
    user,
    setSaveCard,
    setNewUserDataProfile,
    setIsChanging,
}) => {
    const {
        control,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm({
        mode: "onChange",
        defaultValues: {
            country: user.address.country || "",
            postalCode: user.address.postalCode || "",
            stateCode: user.address.stateCode || "",
            state: user.address.state || "",
            city: user.address.city || "",
            address: user.address.address || "",
        },
    });

    const [inputSaveData, setInputSaveData] = useState(true);

    const hasErrors = Object.keys(errors).length > 0;

    return (
        <Box>
            <Box className="user__Data__Basket">
                <UniversalInput
                    control={control}
                    name="country"
                    label="Country"
                    placeholder="Enter country"
                    rules={{
                        required: { value: true, message: "Country is required" },
                    }}
                    errors={errors}
                    message="Country is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="postalCode"
                    label="Postal code"
                    placeholder="Enter postal code"
                    rules={{
                        pattern: {
                            value: /^[0-9]{4,10}$/,
                            message: "Enter a valid postal code",
                        },
                    }}
                    errors={errors}
                    message="Postal code is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="stateCode"
                    label="State code"
                    placeholder="Enter state code"
                    rules={{
                        maxLength: {
                            value: 3,
                            message: "State code should be max 3 letters",
                        },
                        pattern: {
                            value: /^[A-Za-z]+$/,
                            message: "Use only letters",
                        },
                    }}
                    errors={errors}
                    message="State code is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="state"
                    label="State"
                    placeholder="Enter state"
                    rules={{
                        minLength: { value: 2, message: "Too short" },
                    }}
                    errors={errors}
                    message="State is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="city"
                    label="City"
                    placeholder="Enter city"
                    rules={{
                        minLength: { value: 2, message: "Too short" },
                    }}
                    errors={errors}
                    message="City is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="address"
                    label="Your address"
                    placeholder="Enter address"
                    rules={{
                        minLength: { value: 5, message: "Too short" },
                    }}
                    errors={errors}
                    message="Address is required"
                    autoIcon
                />
            </Box>

            <InputCheckBox setInputSaveData={setInputSaveData} text='Save your new address?' inputSaveData={inputSaveData} />

            <BtnConfirmNewUserData
                onConfirm={handleSubmit((data) =>
                    handleFormSubmit(
                        data,
                        user,
                        setNewUserDataProfile,
                        setIsChanging,
                        "address",
                        inputSaveData,
                        setSaveCard
                    )
                )}
                onCancel={() => setIsChanging(true)}
                disabled={!isValid || hasErrors}
            />
        </Box>
    );
};

export default AddUserAddress;
