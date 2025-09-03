"use client";
import {
  Box,
  Button,
  Container,
  Divider,
  FormHelperText,
  Grid,
  Input,
  Paper,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import ExpenseTable from "./ExpenseTable";
import ReusableButton from "@/Assets/ReusableButton";
import { useState } from "react";

export default function AddExpense() {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    date: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    amount: "",
    date: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };
  const validate = () => {
    let newErrors = {};
    let isValid = true;
    if (!formData.name.trim()) {
      newErrors.name = "Name is Required";
      isValid = false;
    }

    if (formData.amount === "") {
      newErrors.amount = "Amount is Required";
      isValid = false;
    } else if (isNaN(formData.amount)) {
      newErrors.amount = "Amount must be a number and nor be negative";
      isValid = false;
    } else if (Number(formData.amount) < 0) {
      newErrors.amount = "Amount can't be negative ";
      isValid = false;
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
      isValid = false;
    }
  };
  const handleSubmit = () => {
    if(validate()){
        console.log("form SubMitted Successfully")
        alert("FOrm Submitted Successfully")
    }
  };

  return (
    <>
      <Container maxWidth="xl">
        <Paper
          elevation={0}
          sx={{ borderRadius: "20px", boxShadow: 2, p: 2, my: 4 }}
        >
          <Box
            sx={{
              my: 4,
              ".heading": {
                fontWeight: 700,
                fontSize: "35px",
                textAlign: "center",
                fontFamily: "cursive",
                color: "purple",
              },
              ".divider": {
                height: "4px",
                bgcolor: "purple",
                borderRadius: "20px",
                mt: 1,
              },
              ".inputfield": {
                border: "2px solid grey",
                width: "100%",
                borderRadius: "20px",
                px: 2,
                py: 0.5,
              },
              ".inputheadline": {
                fontSize: "20px",
                fontWeight: 600,
                textAlign: "center",
              },
            }}
          >
            <Box>
              <Typography variant="h4" component={"h4"} className="heading">
                Add Your Expense{" "}
              </Typography>
              <Divider className="divider" />
            </Box>

            <Box sx={{ my: 4 }}>
              <Box>
                <Typography
                  variant="p"
                  component={"p"}
                  className="inputheadline"
                >
                  Please fill all the details correctly to add your expense{" "}
                </Typography>
              </Box>
              <Box my={4} >
                <Grid container spacing={4}>
                  <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                    <Input
                      name="name"
                      disableUnderline="true"
                      className="inputfield"
                      placeholder="Expense name"
                      value={formData?.name}
                      onChange={handleChange}
                    />

                    {errors.name && (
                      <FormHelperText>{errors.name}</FormHelperText>
                    )}
                  </Grid>
                  <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                    <Input
                      name="date"
                      disableUnderline="true"
                      className="inputfield"
                      placeholder="Date"
                      value={formData?.date}
                      onChange={handleChange}
                    />
                    {errors.date && (
                      <FormHelperText>{errors.date}</FormHelperText>
                    )}
                  </Grid>
                  <Grid size={{ xs: 12, md: 12, lg: 12 }}>
                    <Input
                      disableUnderline="true"
                      className="inputfield"
                      placeholder="Expense Amount"
                      value={formData?.amount}
                      onChange={handleChange}
                      name="amount"
                    />
                    {errors.amount && (
                      <FormHelperText>{errors.amount}</FormHelperText>
                    )}
                  </Grid>
                </Grid>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "end",
                  alignItems: "center",
                  my: 4,
                }}
              >
<ReusableButton onClick={handleSubmit} Name={"Add Expense "}/>              </Box>
            </Box>
          </Box>
        </Paper>
      </Container>
    </>
  );
}
