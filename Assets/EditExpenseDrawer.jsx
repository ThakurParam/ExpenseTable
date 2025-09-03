import { Box, Divider, Drawer, Grid, Input, Typography } from "@mui/material"
import { useState } from "react"
import ReusableButton from "./ReusableButton"
import { Close } from "@mui/icons-material"

export default function EditExpenseDrawer({open,onClose}){
    const handleEdit=()=>{
        alert("updated successfully")
    }
    return(
        <>
        <Drawer open={open} anchor="right" sx={{width:'30%'}}>
<Box sx={{
    p:1
}}>
    <Close onClick={onClose} sx={{cursor:'pointer'}}/>
</Box>
            <Box
          sx={{
            my: 4,
            p:2,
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
              Edit Your Expense{" "}
            </Typography>
            <Divider className="divider" />
          </Box>

          <Box sx={{ my: 4 }}>
          
              <Box >
                <Typography
                  variant="p"
                  component={"p"}
                  className="inputheadline"
                >
                  Please edit all the details correctly to add your expense{" "}
                </Typography>
              </Box>
              <Box my={4}>
                <Grid container spacing={4}>
                  <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                    <Input
                      disableUnderline="true"
                      className="inputfield"
                      placeholder="Expense name"
                      type="text"
                    //   value={""}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6, lg: 6 }}>
                    <Input
                      disableUnderline="true"
                      className="inputfield"
                      placeholder="Date"
                    //   value={""}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 12, lg: 12 }}>
                    <Input
                      disableUnderline="true"
                      className="inputfield"
                      placeholder="Expense Amount"
                    //   value={""}
                    />
                  </Grid>
                </Grid>
                </Box>

                <Box sx={{display:'flex',justifyContent:"end",alignItems:"center",my:4}}>
                    <ReusableButton Name={"Edit Expense"}onClick={handleEdit} />
              </Box>
          </Box>
        </Box>
        </Drawer>
        </>

       
    )
}