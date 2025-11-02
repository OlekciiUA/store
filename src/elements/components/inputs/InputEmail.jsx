import { Controller } from "react-hook-form";
import { TextField } from "@mui/material";

const InputEmail = ({ control, name, label = "Email", rules = {}, errors }) => {
    return (
        <Controller
            name={name}
            control={control}
            rules={{
                required: "Email is required",
                pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email format"
                },
                ...rules
            }}
            render={({ field }) => (
                <TextField
                    {...field}
                    label={label}
                    type="email"
                    variant="outlined"
                    InputLabelProps={{ shrink: true }}
                    error={!!errors?.[name]}
                    helperText={errors?.[name]?.message}
                />
            )}
        />
    );
};

export default InputEmail;
