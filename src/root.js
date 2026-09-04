import React from 'react';
import { Outlet } from "react-router-dom";

//MUIU
import{Box } from "@mui/material";


//components
import Header from './shared/header';
import Footer from './shared/footer';


function Root(){
    return(
        <Box
         sx={{
            backgroundColor:"rgb(245,245,245)",
            color: "rgb(0,0,0)",
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            height:"auto",
            alignItems: "center",
            justifyContent:"space-between",
            overflowX: "hidden",
          }}
         >  
            <Header />
            <Outlet />
            <Footer />
        </Box>
    );
}
export default Root;