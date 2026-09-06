import React from "react";

//MUI stuff
import { AppBar,Toolbar,Typography} from '@mui/material';



const Footer = () => {

    //  const currentYear = new Date().getFullYear();
    return(

      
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
        
    );
};
export default Footer;