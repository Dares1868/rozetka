import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Form, Field } from "react-final-form";
import { TextField, Button, IconButton, InputAdornment, Box, Typography, CircularProgress } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { loginSuccess } from "../store/slices/authSlice";

function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);

  const validate = (values) => {
    const errors = {};
    
    if (!values.login) {
      errors.login = "Введіть логін";
    }
    
    if (!values.password) {
      errors.password = "Введіть пароль";
    } else {
      if (values.password.length < 6) {
        errors.password = "Пароль має містити мінімум 6 символів";
      } else if (!/[A-Z]/.test(values.password)) {
        errors.password = "Пароль має містити хоча б одну велику літеру";
      } else if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(values.password)) {
        errors.password = "Пароль має містити хоча б один спеціальний символ";
      }
    }
    
    return errors;
  };

  const onSubmit = (values) => {
  
    const token = `token_${Date.now()}`;
    dispatch(loginSuccess({
      token,
      login: values.login
    }));
    
    navigate("/products");
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      render={({ handleSubmit }) => (
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            width: "400px",
            height: "470px",
            bgcolor: "white",
            boxShadow: 0,
            p: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mb: 4 }}>
            <img src="/rozetka-logo.svg" alt="Rozetka" style={{ width: 240, height: 40 }} />
          </Box>
          
          <Field name="login">
            {({ input, meta }) => (
              <TextField
                {...input}
                placeholder="User Name"
                variant="filled"
                fullWidth
                error={meta.touched && meta.error}
                helperText={meta.touched && meta.error}
                InputProps={{
                  disableUnderline: true,
                  sx: {
                    bgcolor: "#EDEDED",
                    borderRadius: 1,
                    color: "#41B549",
                    fontWeight: 400,
                    fontSize: "18px",
                    mt: "46px",
                    "&::placeholder": { color: "#41B549", opacity: 1 },
                  },
                }}
                sx={{
                  mb: "46px",
                  input: { color: "#41B549" },
                }}
              />
            )}
          </Field>

          <Field name="password">
            {({ input, meta }) => (
              <TextField
                {...input}
                placeholder="Password"
                variant="filled"
                fullWidth
                type={showPassword ? "text" : "password"}
                error={meta.touched && meta.error}
                helperText={meta.touched && meta.error}
                InputProps={{
                  disableUnderline: true,
                  sx: {
                    bgcolor: "#EDEDED",
                    borderRadius: 1,
                    color: "#41B549",
                    mb: "40px",
                    fontWeight: 400,
                    fontSize: "18px",
                    "&::placeholder": { color: "#41B549", opacity: 1 },
                  },
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(s => !s)} edge="end" tabIndex={-1}>
                        {showPassword ? <VisibilityOff sx={{ color: "#41B549" }} /> : <Visibility sx={{ color: "#41B549" }} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 3,
                  input: { color: "#41B549" },
                }}
              />
            )}
          </Field>

          {error && (
            <Typography color="error" variant="body2" align="center" sx={{ mb: 2 }}>
              {error}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{
              bgcolor: "#41B549",
              color: "white",
              fontWeight: 277,
              height: 56,
              mt: "20px",
              textTransform: "none",
              fontSize: "23px",
              "&:hover": { bgcolor: "#3a9e42" },
              "&:disabled": { bgcolor: "#ccc" },
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Login"}
          </Button>
        </Box>
      )}
    />
  );
}

export default LoginForm;