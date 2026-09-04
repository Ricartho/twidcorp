import React from "react";

//MUIU
import{Box,Paper,Typography } from "@mui/material";

const Contact = () =>{

    return(
        <Box  sx={{
        width:"97%",
        marginTop:"1%",
        marginBottom:"1%"
        
       }}>
            <Paper elevation={1} sx={{padding: '2%'}}>
                <Typography align="center" variant="h6"><b>How to contact us</b></Typography><br/>
                <Typography>If you are a current investor and you would like to be on our distribution list, 
                    please contact us at info@twidcorp.com or call us at (434) 436-0444 or (443) 538-0025 .
                </Typography><br/>
                <Typography>Current Investors and Members can click on TWIDCORP Financial Projection to see our Business 
                    Plan and/or our Financial Projections. Our Investors can request to be enrolled in our WhatsApp Investos's 
                    Group or request to receive future yearly reports, proxy statements, proxy voting and more.
                </Typography><br/>
                <Typography>Our Investors may obtain, without charge, a copy of TWIDCORP financial statements 
                    upon request to info@twidcorp.com
                </Typography> <br/><br/>
                <Typography><b>Corporate Headquater</b></Typography>
                <Typography><b>TWIDCORP, Inc.</b></Typography>
                <Typography>10440 Little Patuxent Parkway Suite #300   </Typography>
                <Typography>Columbia, MD 21044  </Typography>
                <Typography>Tel: (434) 436-0444 or (443) 583-0025 </Typography>
                <Typography>email: info@twidcorp.com </Typography>
            </Paper>

        </Box>
    );
};

export default Contact;