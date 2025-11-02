import { useForm } from "react-hook-form";
import { TextField, Box } from "@mui/material";
import { ErrorMessage } from "@hookform/error-message";



const InputCreate = ({ arrOfInputs, btnValue, btnClassname, variant, someFunction }) => {

    const { register, formState: { errors }, handleSubmit } = useForm({
        criteriaMode: "all"
    });
    const onSubmit = data => console.log(data);

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>

            <div className="input__Value">
                {arrOfInputs.map(input => (
                    <div key={input.id}>
                        <label>{input.label}</label>
                        <TextField
                            // required={input.required}
                            variant={variant}
                            label={input.title}
                            margin="normal"
                            {...register('multipleErrorInput', {
                                required: "This is required.",
                                pattern: {
                                    value: input.value,
                                    message: input.message,
                                },
                                maxLength: {
                                    value: 10,
                                    message: "This input exceed maxLength."
                                }
                            })}

                        // error={!!errors.error}
                        // helperText={errors.error?.message}

                        />

                        <ErrorMessage
                            errors={errors}
                            name="multipleErrorInput"
                            render={({ messages }) =>
                                messages &&
                                Object.entries(messages).map(([type, message]) => (
                                    <p key={type}>{message}</p>
                                ))
                            }
                        />
                    </div>

                ))}
            </div>

            <div className={btnClassname}>
                <button type="submit" onClick={someFunction}>
                    {btnValue}
                </button>
            </div>
        </Box >
    );
}

export default InputCreate;