import { useForm } from "react-hook-form";
import { Box} from "@mui/material";
import UniversalInput from "../../../inputs/UniversalInput";
import { handleFormSubmit } from "../../../../../mainFunctions/handleFormSubmit";
import BtnConfirmNewUserData from "../../../paymentOptions/btnConfirmUser/BtnConfirmNewUserData";
import { useState } from "react";
import InputCheckBox from "../../../inputs/inputCheckBox/InputCheckBox";

const AddUserProfile = ({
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
            phone: user.phone || "",
            firstName: user.firstName || "",
            lastName: user.lastName || "",
            maidenName: user.maidenName || "",
            email: user.email || "",
        },
    });

    const [inputSaveData, setInputSaveData] = useState(true);

    const hasErrors = Object.keys(errors).length > 0;

    return (
        <Box>
            <Box className="user__Data__Basket">
                <UniversalInput
                    control={control}
                    name="phone"
                    label="Phone"
                    placeholder="Enter phone number"
                    rules={{
                        pattern: {
                            value: /^[\d\s()+-]+$/,
                            message: "Enter a valid phone number",
                        },
                    }}
                    errors={errors}
                    message="Phone is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="firstName"
                    label="First name"
                    placeholder="Enter your first name"
                    rules={{
                        minLength: { value: 2, message: "Too short" },
                    }}
                    errors={errors}
                    message="First name is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="lastName"
                    label="Last name"
                    placeholder="Enter your last name"
                    rules={{
                        minLength: { value: 2, message: "Too short" },
                    }}
                    errors={errors}
                    message="Last name is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="maidenName"
                    label="Maiden name"
                    placeholder="Enter maiden name"
                    rules={{
                        minLength: { value: 2, message: "Too short" },
                    }}
                    errors={errors}
                    message="Maiden name is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="email"
                    label="E-mail"
                    placeholder="Enter email"
                    rules={{
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Enter a valid email address",
                        },
                    }}
                    errors={errors}
                    message="Email is required"
                    autoIcon
                />
            </Box>

            <InputCheckBox setInputSaveData={setInputSaveData} text='Save your new profile?' inputSaveData={inputSaveData} />

            <BtnConfirmNewUserData
                onConfirm={handleSubmit((data) =>
                    handleFormSubmit(
                        data,
                        user,
                        setNewUserDataProfile,
                        setIsChanging,
                        '',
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

export default AddUserProfile;
