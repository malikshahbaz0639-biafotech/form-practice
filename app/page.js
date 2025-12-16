"use client";

import { useState } from "react";
import {
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
  });

  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Name validation: alphabets only
    if (name === "name" && /[^a-zA-Z ]/.test(value)) return;

    setForm({ ...form, [name]: value });
  };

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.password || !form.address) {
      alert("Please fill all fields.");
      return;
    }

    if (!isValidEmail(form.email)) {
      alert("Enter a valid email address.");
      return;
    }

    if (form.password.length < 8) {
      alert("Password must be at least 8 characters.");
      return;
    }

    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = form;
      setData(updated);
      setEditIndex(null);
    } else {
      setData([...data, form]);
    }

    setForm({
      name: "",
      email: "",
      password: "",
      address: "",
    });
  };

  const handleEdit = (index) => {
    setForm(data[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updated = data.filter((_, i) => i !== index);
    setData(updated);
  };

  return (
    <Box
      sx={{
        padding: "40px",
        maxWidth: "900px",
        margin: "auto",
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
        textAlign="center"
        sx={{ color: "#1976d2" }}
      >
        STUDENT FORM
      </Typography>

      {/* FORM CARD */}
      <Card
        elevation={4}
        sx={{
          borderRadius: "16px",
          padding: "20px",
          marginBottom: "40px",
          background: "#fdfdfd",
        }}
      >
        <CardContent>
          <Typography variant="h6" fontWeight="600" mb={2}>
            Enter User Details
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                variant="outlined"
                sx={{ borderRadius: "10px" }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={form.email}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Address"
                name="address"
                value={form.address}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  padding: "10px",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
                onClick={handleSubmit}
              >
                {editIndex !== null ? "Update Record" : "Submit"}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* TABLE */}
      <Typography variant="h6" fontWeight="600" mb={2}>
        Submitted Records
      </Typography>

      <TableContainer component={Paper} elevation={3} sx={{ borderRadius: "12px" }}>
        <Table>
          <TableHead sx={{ background: "#e3f2fd" }}>
            <TableRow>
              {["Name", "Email", "Password", "Address", "Action"].map((heading) => (
                <TableCell key={heading} sx={{ fontWeight: "bold" }}>
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((item, index) => (
              <TableRow
                key={index}
                sx={{
                  "&:hover": { backgroundColor: "#f5faff" },
                  transition: "0.2s",
                }}
              >
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.email}</TableCell>
                <TableCell>{item.password}</TableCell>
                <TableCell>{item.address}</TableCell>

                <TableCell>
                  <IconButton onClick={() => handleEdit(index)}>
                    <EditIcon color="primary" />
                  </IconButton>

                  <IconButton onClick={() => handleDelete(index)}>
                    <DeleteIcon color="error" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
