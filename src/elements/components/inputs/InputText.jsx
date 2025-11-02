import { Controller } from "react-hook-form";
import { TextField } from "@mui/material";

const InputText = ({ control, name, label = "Text", rules = {}, errors }) => {
    return (
        <Controller
            name={name}
            control={control}
            rules={{
                required: "Field is required",
                minLength: { value: 2, message: "Minimum 2 characters" },
                ...rules
            }}
            render={({ field }) => (
                <TextField
                    {...field}
                    label={label}
                    type="text"
                    variant="outlined"
                    InputLabelProps={{ shrink: true }}
                    error={!!errors?.[name]}
                    helperText={errors?.[name]?.message}
                />
            )}
        />
    );
};

export default InputText;
