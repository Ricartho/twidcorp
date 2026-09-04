import React from "react";

//MUIU
import{Box,Paper,Typography } from "@mui/material";

//CSS
import { textBlue } from "../assets/styleSheet";


const Profile = () => {

    return(
        <Box sx={{
        width:"97%",
        marginTop:"1%",
         marginBottom:"1%"
       }}>
           <Paper elevation={1} sx={{
            padding: '2%'
           }}>
            <Typography align="center" variant="h6"><b>COMPANY PROFILE</b></Typography><br/>
            <Typography>
                The Company was established in 1996 by late Ousmann Hassann and Alix Saint-Franc, engineer, as a corporation incorporated in the State of Delaware.
                The Corporation activities were commodity and coffee distribution. Now, the company focused in trading, transformation and production of organic 
                food and other strategic products in the Caribbean and Africa.
            </Typography><br/>
            <Typography>
                During the winter of 2003, TWIDCORP owners, Mr. Ousmann Hassan, Mr. Alix Saint-Franc both native of third world nations have decided to re-activate 
                operations. TWIDCORP's management has increased and maintained high level business contact with Governments and business leaders of many third world 
                nations for large quantity of food planting, transformation, production and distribution of large quantity of healthy organic and natural food 
                servicing low income families in the thrid world countries.
            </Typography>
            <Typography align="center"><b>The company is managed by a 5-member Board of Directors:</b></Typography><br/>
            <Typography style={textBlue}>Alix A Saint-Franc - Chariman, President, CEO and Co-Owner</Typography><br/>
            <Typography style={textBlue}>Brigitte Tchetche - Co-Chairman and Co-Owner</Typography><br/>
            <Typography style={textBlue}>James Saint-Franc - Treasurer and Co-Owner</Typography><br/>
             <Typography style={textBlue}>Dinnot Constantine - General Secretary</Typography><br/>
             <Typography style={textBlue}>Jovanie Saint-Franc - Board of Director and Deputy Treasurer</Typography><br/>
           </Paper>
        </Box>
    );
};

export default Profile;