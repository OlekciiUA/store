import { useForm } from "react-hook-form";
import { Box, InputBase } from "@mui/material";
import BtnConfirmNewUserData from "../../paymentOptions/btnConfirmUser/BtnConfirmNewUserData";
import { formatCardNumber } from "../../../../mainFunctions/formatCardNumber";
import { handleFormSubmit } from "../../../../mainFunctions/handleFormSubmit";
import UniversalInput from "../../inputs/UniversalInput";
import { useState } from "react";
import InputCheckBox from "../../inputs/inputCheckBox/InputCheckBox";

const AddUserCreditCart = ({
    user,
    setIsChanging,
    setNewUserDataCreditCart,
    setSaveCard,
}) => {

    const [inputSaveData, setInputSaveData] = useState(true);

    const formatCardType = (value) => value.replace(/[^a-zA-Z\s]/g, "");
    const formattedUserCardNumber = formatCardNumber(user.cardNumber || "");

    const {
        control,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm({
        mode: "onChange",
        defaultValues: {
            cardNumber: formattedUserCardNumber,
            cardExpire: user.cardExpire || "",
            cardType: user.cardType || "",
        },
    });

    const hasErrors = Object.keys(errors).length > 0;

    return (
        <Box >

            <Box className="user__Data__Basket">
                <UniversalInput
                    control={control}
                    name="cardNumber"
                    label="Card number"
                    placeholder="XXXX XXXX XXXX XXXX"
                    rules={{
                        pattern: {
                            value: /^(\d{4}\s){3}\d{4}$/,
                            message: "Card number must be in XXXX XXXX XXXX XXXX format",
                        },
                    }}
                    errors={errors}
                    formatValue={formatCardNumber}
                    message="Card number is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="cardExpire"
                    label="Card expire"
                    placeholder="MM/YY"
                    rules={{
                        pattern: {
                            value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                            message: "Enter a valid MM/YY format",
                        },
                    }}
                    errors={errors}
                    message="Card expire date is required"
                    autoIcon
                />

                <UniversalInput
                    control={control}
                    name="cardType"
                    label="Card type"
                    placeholder="Visa / MasterCard / Mir"
                    rules={{
                        minLength: {
                            value: 3,
                            message: "Card type must be at least 3 characters",
                        },
                        pattern: {
                            value: /^[A-Za-z\s]+$/,
                            message: "Card type can only contain letters",
                        },
                    }}
                    errors={errors}
                    formatValue={formatCardType}
                    message="Card type is required"
                    autoIcon
                />
            </Box>

            <InputCheckBox
                setInputSaveData={setInputSaveData}
                text='Save your new credit card?'
                inputSaveData={inputSaveData} />

            <BtnConfirmNewUserData
                onConfirm={handleSubmit((data) =>
                    handleFormSubmit(
                        data,
                        user,
                        setNewUserDataCreditCart,
                        setIsChanging,
                        "bank",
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

export default AddUserCreditCart;
