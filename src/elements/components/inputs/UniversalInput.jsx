import { useState } from "react";
import { Controller } from "react-hook-form";
import {
  TextField,
  Box,
  IconButton,
  InputAdornment,
  Pagination,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  CreditCard,
  Email,
  Phone,
} from "@mui/icons-material";
import "./UniversalInput.scss";

const UniversalInput = ({
  control,
  name,
  type = "text",
  label = "Enter value",
  placeholder = "Type here...",
  rules = {},
  errors = {},
  message = "This field is required",
  formatValue,
  showPagination = false,
  totalPages = 1,
  onPageChange = () => {},
  endIcon = null,
  autoIcon = true,
}) => {
  const [page, setPage] = useState(1);
  const [showPassword, setShowPassword] = useState(false);

  const handlePageChange = (_, value) => {
    setPage(value);
    onPageChange(value);
  };

  const error = errors[name];
  const isPassword = type === "password";

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  const getAutoIcon = () => {
    const lowerName = name.toLowerCase();

    if (isPassword) {
      return (
        <IconButton onClick={handleTogglePassword} edge="end">
          {showPassword ? <VisibilityOff /> : <Visibility />}
        </IconButton>
      );
    }

    if (lowerName.includes("email")) return <Email />;
    if (lowerName.includes("card")) return <CreditCard />;
    if (lowerName.includes("phone")) return <Phone />;

    return null;
  };

  const getEndAdornment = () => {
    if (endIcon) {
      return <InputAdornment position="end">{endIcon}</InputAdornment>;
    }
    if (autoIcon) {
      const icon = getAutoIcon();
      return icon ? <InputAdornment position="end">{icon}</InputAdornment> : null;
    }
    return null;
  };

  return (
    <Box className="universal__Input__Wrapper">
      <Controller
        name={name}
        control={control}
        rules={{
          required: { value: true, message },
          ...rules,
        }}
        render={({ field }) => (
          <TextField
            {...field}
            type={isPassword && showPassword ? "text" : type}
            label={label}
            placeholder={placeholder}
            variant="outlined"
            InputLabelProps={{ shrink: true }}
            onChange={(e) =>
              field.onChange(formatValue ? formatValue(e.target.value) : e.target.value)
            }
            error={!!error}
            fullWidth
            InputProps={{
              endAdornment: getEndAdornment(),
            }}
          />
        )}
      />

      <p className={`universal__Input__Error ${error ? "visible" : ""}`}>
        {error?.message || ""}
      </p>

      {showPagination && totalPages > 1 && (
        <Box className="universal__Input__Pagination">
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
};

export default UniversalInput;
