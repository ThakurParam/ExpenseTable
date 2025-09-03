import { Box, Button, Dialog, Typography } from "@mui/material";

export default function DeleteModal({open,name,onClose}){

    const handleDeleteData=()=>{
        console.log("data deleted")
        alert("deleted")
    }
    return(
        <>
        <Dialog open={open}  >

<Box sx={{
    p:4,

    ".btn-yes":{
        borderRadius:"20px",
        textTransform:'none',
        textDecoration:'none',
        color:'white',
        bgcolor:"red",
        fontWeight:600
    },
    ".btn-no":{
        borderRadius:"20px",
        textTransform:'none',
        textDecoration:'none',
        color:'white',
        bgcolor:"green",
        fontWeight:600
    },
    ".linetext":{
        fontWeight:600,
        fontSize:'20px',
        textAlign:"center"
    }
}}>

    <Typography variant="p" component={"p"} className="linetext">Are you surely want to delete `${name}` expense from the Data?</Typography>

    <Box sx={{display:'flex',justifyContent:'center',alignItems:'center',gap:5 ,my:3}}>
        <Button className="btn-yes" onClick={handleDeleteData}>Yes</Button>
        <Button className="btn-no" onClick={onClose} >No</Button>
    </Box>
</Box>
        </Dialog>
        </>
    )
}