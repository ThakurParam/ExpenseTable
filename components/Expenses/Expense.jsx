import { Box, Divider, Typography } from "@mui/material";
import ExpenseTable from "./ExpenseTable";

export default function Expense(){
    return(
        <>
         <Box
        sx={{ 
            my:4,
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
        }}
      >
        <Box>
          <Typography variant="h4" component={"h4"} className="heading">
            Expense Table
          </Typography>
          <Divider className="divider" />
          <ExpenseTable/>
        </Box>
      </Box>
        
        
        </>
    )
}