"use client";
import DeleteModal from "@/Assets/DeleteModal";
import EditExpenseDrawer from "@/Assets/EditExpenseDrawer";
import { Delete, Edit } from "@mui/icons-material";
import {
  Box,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useState } from "react";

export default function ExpenseTable({ data }) {
  const [open, setOpen] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  const handleOpenDrawer = () => {
    setOpen(true);
  };
  const handleDeleteModal = () => {
    setOpenDialog(true);
  };

  return (
    <>
      <Container
        maxWidth="xl"
        sx={{
          my: 5,
          ".headerCell": {
            fontWeight: 600,
            fontSize: "17px",
          },
          ".bodyCell": {
            fontWeight: 600,
            fontSize: "16px",
            fontFamily: "fantasy",
          },
        }}
      >
        <Box>
          <Paper
            elevation={0}
            sx={{
              borderRadius: "20px",
              boxShadow: 3,
              px: 2,
              pt: 1,
            }}
          >
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell className="headerCell">Name</TableCell>
                    <TableCell className="headerCell">Amount</TableCell>
                    <TableCell className="headerCell">Date</TableCell>
                    <TableCell className="headerCell">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableCell className="bodyCell"> Param</TableCell>
                  <TableCell className="bodyCell"> Param</TableCell>
                  <TableCell className="bodyCell"> Param</TableCell>
                  <TableCell className="bodyCell">
                    {" "}
                    <Box sx={{ gap: 2 }}>
                      <Edit
                        sx={{ cursor: "pointer" }}
                        onClick={handleOpenDrawer}
                      />
                      <Delete
                        sx={{ cursor: "pointer" }}
                        onClick={handleDeleteModal}
                      />
                    </Box>
                  </TableCell>
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      </Container>
      <EditExpenseDrawer open={open} onClose={() => setOpen(false)} />
      <DeleteModal open={openDialog} onClose={() => setOpenDialog(false)} />
    </>
  );
}
