import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Button,
  CircularProgress,
} from "@mui/material";
import { ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { selectSortedProducts } from "../store/slices/productsSlice";
import { logout } from "../store/slices/authSlice";

function PreviewPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { loading } = useSelector((state) => state.products);
  const products = useSelector(selectSortedProducts);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  if (loading) {
    return (
      <Box sx={{ 
        minHeight: "100vh", 
        width: "100vw",
        bgcolor: "rgba(68, 178, 111, 1)", 
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}>
        <CircularProgress size={60} sx={{ color: "white" }} />
      </Box>
    );
  }

  return (
    <Box sx={{ 
      minHeight: "100vh", 
      width: "100vw",
      bgcolor: "rgba(68, 178, 111, 1)", 
      p: 0,
      margin: 0,
      position: "fixed",
      top: 0,
      left: 0,
      overflow: "auto"
    }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3, p: 3 }}>
        <img src="/Rozetka_idFpdXYM2v_1.svg" alt="Rozetka" style={{ width: 120, height: 120 }} />
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/products")}
            sx={{ bgcolor: "white", color: "#41B549", "&:hover": { bgcolor: "#f5f5f5" } }}
          >
            Back to Products
          </Button>
          <Button
            variant="outlined"
            onClick={handleLogout}
            sx={{ 
              borderColor: "white", 
              color: "white", 
              "&:hover": { 
                borderColor: "#f5f5f5", 
                bgcolor: "rgba(255,255,255,0.1)" 
              } 
            }}
          >
            Logout
          </Button>
        </Box>
      </Box>

      <Typography variant="h3" sx={{ color: "white", textAlign: "center", mb: 4, fontWeight: 700 }}>
        Product Preview
      </Typography>

      <Grid container spacing={3} sx={{ maxWidth: 1200, mx: "auto" }}>
        {products.map((product) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
            <Card sx={{ 
              width: "273px", 
              height: "376px", 
              display: "flex", 
              flexDirection: "column",
              mx: "auto"
            }}>
              <CardMedia
                component="img"
                height="200"
                image={product.photo}
                alt={product.name}
                sx={{ objectFit: "cover" }}
              />
              <CardContent sx={{ flexGrow: 1, p: 2 }}>
                <Typography gutterBottom variant="h6" component="h2" sx={{ mb: 1 }}>
                  {product.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Quantity: {product.quantity}
                </Typography>
                <Typography variant="h6" color="primary" sx={{ fontWeight: 700, mb: 1 }}>
                  ₴{product.price.toLocaleString()}
                </Typography>
                {product.description && (
                  <Typography variant="body2" color="text.secondary" sx={{ 
                    mt: 1, 
                    fontSize: "14px",
                    lineHeight: 1.4,
                    maxHeight: "60px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical"
                  }}>
                    {product.description}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default PreviewPage;