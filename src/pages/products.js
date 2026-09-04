import React from "react";

//MUIU
import{Box,
       Paper,
       Typography,
       Table,
       TableBody,
       TableCell,
       TableContainer,
       TableHead,
       TableRow 
    } from "@mui/material";

//CSS
import { textBlue } from "../assets/styleSheet";



const Products = () =>{

function createRow(val1,val2,val3,val4) {
  return { val1,val2,val3,val4 };
}

    const val1= [
        createRow("Rice","Sugar","Flour","Wheat"),
        createRow("Garlic","Pinto beans", "Green cofee beans","Roasted cofee"),
        createRow("Ground cofee","Dry milk","Condensed milk","Onion"),
        createRow("Tomato paste","Frozen poultry & meat","Maize","Corn"),
        createRow("Coco beans","Palm oil","Pasta","Sugar cane"),
        createRow("Pepper","Fruits","Banana"," "),
    ];

    const val2 = [
        createRow("Skin lotion","Cosmetic","Hair products","Used clothing"),
        createRow("shoes","New & used computers","Cement","Fertilizer"),
        createRow("Petroleum products","Crude oil","Power strg fluid","Marble products"),
        createRow("Diamond & Gold","Solar-energy equipments","Batteries","Inverters")
    ];

    const val3 = [
        createRow("Medical supplies","Baby-care","Store supplies","Health care"),
        createRow("Toys","Laundry accessories","Disposables","Outdoor"),
        createRow("Household","Kitchenware","Cleaning supplies","Bathroom supplies "),
        createRow("Stationaty","Party"),
    ];

    const val4 = [
        createRow("Agricultural","Mining","Construction","Sanitation"),
        createRow("Medical","Education","Water purification","Recreation"),
    ];
    
    return(
        <Box sx={{
        width:"97%",
        marginTop:"1%",
        marginBottom:"1%"
       }}>
        <Paper elevation={1} sx={{padding: '2%'}}>

            <Typography align="center" variant="h6"><b>Products and Services</b></Typography><br/>
            <Typography>
                As a global Corporation, TWIDCORP provides world-class consulting services in facilitating
                 and promoting, sustained transfer of investment capital and community development inputs to 
                 developing nations specifically the Caribbean, Africa and South America. We assist least and 
                 developing countries to introduce their high quality products to global and international market 
                 in order to raise the necessary funds to sustains their local projects.
            </Typography><br/>
            <Typography>
                TWIDCORP has major partners around the world and can deliver products and services 
                to customers anywhere. TWIDCORP's products and services aim to satisfy a dual objective: 
                strengthening the society while providing profits for all.
            </Typography><br/><br/><br/>
             <Typography align="center" style={textBlue}><b>Available products</b></Typography><br/>

             <Box sx={{
               display:"flex",
               flexDirection:"column",
               alignItems:"center",
            }}>

                <Table sx={{width:"80%"}}>
                    <TableHead>
                        <TableRow>
                            <TableCell align="center" colSpan={4}><b>Human Consumption</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                      {
                        val1.map((val)=> (
                            <TableRow key={val.val1}>
                                <TableCell>{val.val1}</TableCell>
                                <TableCell>{val.val2}</TableCell>
                                <TableCell>{val.val3}</TableCell>
                                <TableCell>{val.val4}</TableCell>
                            </TableRow>
                        ))
                      }
                    </TableBody>
                </Table>

                <Table sx={{width:"80%"}}>
                    <TableHead>
                        <TableRow>
                            <TableCell align="center" colSpan={4}><b>Non-Human Consumption</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                      {
                        val2.map((val)=> (
                            <TableRow key={val.val1}>
                                <TableCell>{val.val1}</TableCell>
                                <TableCell>{val.val2}</TableCell>
                                <TableCell>{val.val3}</TableCell>
                                <TableCell>{val.val4}</TableCell>
                            </TableRow>
                        ))
                      }
                    </TableBody>
                </Table>

                <Table sx={{width:"80%"}}>
                    <TableHead>
                        <TableRow>
                            <TableCell align="center" colSpan={4}><b>Supplies</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                      {
                        val3.map((val)=> (
                            <TableRow key={val.val1}>
                                <TableCell>{val.val1}</TableCell>
                                <TableCell>{val.val2}</TableCell>
                                <TableCell>{val.val3}</TableCell>
                                <TableCell>{val.val4}</TableCell>
                            </TableRow>
                        ))
                      }
                    </TableBody>
                </Table>

                <Table sx={{width:"80%"}}>
                    <TableHead>
                        <TableRow>
                            <TableCell align="center" colSpan={4}><b>Equipments</b></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                      {
                        val4.map((val)=> (
                            <TableRow key={val.val1}>
                                <TableCell>{val.val1}</TableCell>
                                <TableCell>{val.val2}</TableCell>
                                <TableCell>{val.val3}</TableCell>
                                <TableCell>{val.val4}</TableCell>
                            </TableRow>
                        ))
                      }
                    </TableBody>
                </Table>

                
            </Box> <br/><br/><br/>

            <Typography align="center" style={textBlue}><b>Available services</b></Typography><br/>

            <Box 
            sx={{
               display:"flex",
               flexDirection:"column",
               alignItems:"center",
            }}> 

             <Table sx={{width:"80%"}}>
                <TableBody>
                    <TableRow>
                        <TableCell align="center">International Investment Opportunites</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell align="center">Joint Ventures</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell align="center">Business Opportunities</TableCell>
                    </TableRow>
                </TableBody>
               </Table>
            </Box>
            <br/>
           
                
        </Paper>

        </Box>
    );
};
export default Products;