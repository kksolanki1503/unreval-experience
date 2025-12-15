import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";

import Logo from "../../../public/static/img/drawer/logo.svg";
import Image from "next/image";
import { IconButton } from "@mui/material";

import CloseIcon from "@mui/icons-material/Close"; // Ensure you've imported this icon
export default function TemporaryDrawer({ open, toggleDrawer }) {
  const DrawerList = (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100vw",
        pt: 2,
        textAlign: "center",
        position: "relative",
        backgroundColor: "#f5f5dc",
        height: "100vh",
        // border: "2px solid red",
      }}
      role="presentation"
      onClick={toggleDrawer(false)}
    >
      <IconButton
        sx={{
          position: "absolute",
          top: 10,
          right: 10,
          color: "red",
        }}
        onClick={toggleDrawer(false)}
      >
        <CloseIcon />
      </IconButton>

      <div
        style={{
          width: "clamp(150px, 42vw, 200px)", // Dynamically adjust size using clamp
        }}
      >
        <Image
          src={Logo}
          alt="logo"
          layout="responsive" // Ensures it respects the parent width
          width={100} // These values are percentages for "layout"
          height={50}
        />
      </div>

      <Divider sx={{ mt: 2, mx: 4 }} />

      <List
        sx={{
          // border: "2px solid red",
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {["Destinations", "Blog", "PACKAGES", "About UNRAVEL"].map(
          (text, index) => (
            <ListItem key={text} disablePadding>
              <ListItemButton>
                <ListItemText
                  primary={text}
                  sx={{
                    "& .MuiTypography-root": {
                      textAlign: "center",
                      fontSize: "clamp(35px, 10vw, 40px) !important",
                      textTransform: "uppercase",
                      fontWeight: "bold",
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          )
        )}
      </List>
    </Box>
  );

  return (
    <div>
      <Drawer
        open={open}
        onClose={toggleDrawer(false)}
        className="z-[9999999999999999999999]"
      >
        {DrawerList}
      </Drawer>
    </div>
  );
}
