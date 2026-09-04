import React from "react";

//MUI stuff
import { AppBar,Toolbar,Box,Typography} from '@mui/material';
import Button from '@mui/material/Button';


const Footer = () => {

     const currentYear = new Date().getFullYear();
    return(

        // <Box sx={{ 
        //     flexGrow: 1,
        //     minWidth:"100%", 
        //     position:"fixed",
        //     bottom:0
        // }}>
             <AppBar position="static" sx={{
                        backgroundColor : "rgb(250,250,250)",
                        color:"rgb(0,0,0)",
             }}>
                <Toolbar>
                     <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                               &copy;2020 Third World Investment & Development Corporation,inc . All rights reserved.
                    </Typography>
                </Toolbar>
             </AppBar>
        // </Box>
    );
};
export default Footer;