import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as PreviewIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
} from "@mui/icons-material";
import { useState } from "react";
import { 
  addProduct, 
  updateProduct, 
  deleteProduct, 
  setSortBy, 
  setSortOrder,
  selectSortedProducts 
} from "../store/slices/productsSlice";
import { logout } from "../store/slices/authSlice";

function ProductsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { loading, sortBy, sortOrder } = useSelector((state) => state.products);
  const products = useSelector(selectSortedProducts);
  
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState({
    category: "",
    name: "",
    quantity: "",
    price: "",
    photo: "",
    description: "",
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleAddProduct = () => {
    dispatch(addProduct(formData));
    setOpenAddModal(false);
    setFormData({ category: "", name: "", quantity: "", price: "", photo: "", description: "" });
  };

  const handleEditProduct = () => {
    dispatch(updateProduct({ id: selectedProduct.id, ...formData }));
    setOpenEditModal(false);
    setSelectedProduct(null);
    setFormData({ category: "", name: "", quantity: "", price: "", photo: "", description: "" });
  };

  const handleDeleteProduct = () => {
    dispatch(deleteProduct(selectedProduct.id));
    setOpenDeleteModal(false);
    setSelectedProduct(null);
  };

  const openEditModalHandler = (product) => {
    setSelectedProduct(product);
    setFormData({
      category: product.category,
      name: product.name,
      quantity: product.quantity.toString(),
      price: product.price.toString(),
      photo: product.photo,
      description: product.description,
    });
    setOpenEditModal(true);
  };

  const openDeleteModalHandler = (product) => {
    setSelectedProduct(product);
    setOpenDeleteModal(true);
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      dispatch(setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'));
    } else {
      dispatch(setSortBy(field));
      dispatch(setSortOrder('asc'));
    }
  };

  const SortIcon = ({ field }) => {
    if (sortBy !== field) return null;
    return sortOrder === 'asc' ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />;
  };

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
            startIcon={<AddIcon />}
            onClick={() => setOpenAddModal(true)}
            sx={{ bgcolor: "white", color: "#41B549", "&:hover": { bgcolor: "#f5f5f5" } }}
          >
            Add product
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
        Products
      </Typography>

      <TableContainer component={Paper} sx={{ maxWidth: 1200, mx: "auto" }}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#4CAF50" }}>
              <TableCell sx={{ color: "white", fontWeight: 700, cursor: "pointer" }} onClick={() => handleSort('id')}>
                ID <SortIcon field="id" />
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 700, cursor: "pointer" }} onClick={() => handleSort('category')}>
                Category <SortIcon field="category" />
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 700, cursor: "pointer" }} onClick={() => handleSort('name')}>
                Name <SortIcon field="name" />
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 700, cursor: "pointer" }} onClick={() => handleSort('quantity')}>
                Quantity <SortIcon field="quantity" />
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 700, cursor: "pointer" }} onClick={() => handleSort('price')}>
                Price (UAH) <SortIcon field="price" />
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 700 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>{product.id}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.quantity}</TableCell>
                <TableCell>{product.price.toLocaleString()}</TableCell>
                <TableCell>
                  <IconButton onClick={() => navigate("/preview")} sx={{ color: "#41B549" }}>
                    <PreviewIcon />
                  </IconButton>
                  <IconButton onClick={() => openEditModalHandler(product)} sx={{ color: "#FF9800" }}>
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => openDeleteModalHandler(product)} sx={{ color: "#F44336" }}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openAddModal} onClose={() => setOpenAddModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add product</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Quantity"
            type="number"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Photo URL"
            value={formData.photo}
            onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={6}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            margin="normal"
            placeholder="Enter detailed description of the product..."
            sx={{ 
              '& .MuiInputBase-root': {
                minHeight: '120px'
              }
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAddModal(false)}>Cancel</Button>
          <Button onClick={handleAddProduct} variant="contained" sx={{ bgcolor: "#41B549" }}>
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openEditModal} onClose={() => setOpenEditModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit product</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Quantity"
            type="number"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Photo URL"
            value={formData.photo}
            onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={6}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            margin="normal"
            placeholder="Enter detailed description of the product..."
            sx={{ 
              '& .MuiInputBase-root': {
                minHeight: '120px'
              }
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEditModal(false)}>Cancel</Button>
          <Button onClick={handleEditProduct} variant="contained" sx={{ bgcolor: "#41B549" }}>
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openDeleteModal} onClose={() => setOpenDeleteModal(false)}>
        <DialogTitle>Delete product</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this product?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteModal(false)}>Cancel</Button>
          <Button onClick={handleDeleteProduct} variant="contained" sx={{ bgcolor: "#F44336" }}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default ProductsPage;