import React from "react";
import { Link,useNavigate } from 'react-router-dom';

//MUI stuff
import { AppBar,Toolbar,Box,Typography} from '@mui/material';
import Button from '@mui/material/Button';




const Header = () => {

    const navigate = useNavigate();

    return(
  
      <AppBar position="static" sx={{
                                      backgroundColor : "rgb(250,250,250)",
                                      color:"rgb(0,0,0)",
                                     }}>
        <Toolbar sx={{
          display: "flex",
          flexDirection:"row",
          justifyContent:"space-between"
        }}>
          <Box>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                TwidCorp
              </Typography>
          </Box>
         
          <Box>
              <Button color="inherit" href="/">Corporate</Button>
              <Button color="inherit" href="/profile">Company Profile</Button>
              <Button color="inherit" href="/products">Products & Services</Button>
              <Button color="inherit" href="/contact">Contact</Button>
          </Box>
          
        </Toolbar>

      </AppBar>
  
    );
};

export default Header;