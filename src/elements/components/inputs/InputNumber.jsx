import { Controller } from "react-hook-form";
import { TextField } from "@mui/material";

const InputNumber = ({ control, name, label = "Number", rules = {}, errors }) => {
    const handleChange = (value) => value.replace(/[^\d]/g, "");

    return (
        <Controller
            name={name}
            control={control}
            rules={{
                required: "Field is required",
                pattern: {
                    value: /^[0-9]+$/,
                    message: "Only numbers allowed"
                },
                ...rules
            }}
            render={({ field }) => (
                <TextField
                    {...field}
                    label={label}
                    type="text"
                    variant="outlined"
                    InputLabelProps={{ shrink: true }}
                    onChange={(e) => field.onChange(handleChange(e.target.value))}
                    error={!!errors?.[name]}
                    helperText={errors?.[name]?.message}
                />
            )}
        />
    );
};

export default InputNumber;
