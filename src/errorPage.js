import React from "react";
import {Box,Alert} from "@mui/material";
import {useRouteError,isRouteErrorResponse} from "react-router-dom";

function ErrorPage(){

    const error = useRouteError();

    const errorVal = () => {
       if(isRouteErrorResponse(error)){

        if(error.status === 400){
            return <div>Error 400 - Bad request.</div>;
        }
        if(error.status === 404){
            return <div>Error 404 - Not Found.</div>;
        }
       }
        return <div>FATAL ERROR  - Something went wrong, make sure the server is up and running.</div>;
    };
   return(
     
        <Box sx={{
            position:'relative',
            width:'70%',
            margin:'auto',
            padding:'2%',
            marginBottom:'6%',
        }}>
           <Alert variant="outlined" severity="error">
            {errorVal()}
           </Alert>
        </Box>
      
    );
}
export default ErrorPage;