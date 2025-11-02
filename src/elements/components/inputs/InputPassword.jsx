import { Controller } from "react-hook-form";
import { TextField } from "@mui/material";

const InputPassword = ({ control, name, label = "Password", rules = {}, errors }) => {
    return (
        <Controller
            name={name}
            control={control}
            rules={{
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
                ...rules
            }}
            render={({ field }) => (
                <TextField
                    {...field}
                    label={label}
                    type="password"
                    variant="outlined"
                    InputLabelProps={{ shrink: true }}
                    error={!!errors?.[name]}
                    helperText={errors?.[name]?.message}
                />
            )}
        />
    );
};

export default InputPassword;
