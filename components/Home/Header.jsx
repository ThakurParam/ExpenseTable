import { Avatar, Box, Container, Typography } from "@mui/material";
import Link from "next/link";

export default function Header() {
  const menuArray = [
    { name: "Home", link: "/" },
    { name: "Expense", link: "/" },
    { name: "Add Expense", link: "/addexpense" },
  ];
  return (
    <>
      <Box
        sx={{
          Header: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "3px solid grey",
            position: "static",
            borderRadius: "20px",
            px: 3,
            py: 1,
            my: 3,
          },
          ".menuBox": {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "20px",
            ".menuitems": {
              border: "2px solid lightgrey",
              borderRadius: "20px",
              px: 2,
              py: 0.5,
              color: "black",
              "&:hover": {
                cursor: "pointer",
              },
              // fontFamily:"Montserrat"
            },
          },
        }}
      >
        <Container maxWidth="lg">
          <Box component={"header"} className="Header">
            <Typography variant="h5" component={"logo"} className="logo">
              Param
            </Typography>
            <Box className="menuBox">
              {" "}
              {menuArray.map((item, index) => (
              <Link href={item?.link}>  <Typography
                  variant="p"
                  component={"menu"}
                  className="menuitems"
                  key={index}
                >
                  {item?.name}
                </Typography></Link>
              ))}
            </Box>
            <Avatar />
          </Box>
        </Container>
      </Box>
    </>
  );
}
