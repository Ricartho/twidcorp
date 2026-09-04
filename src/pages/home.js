import React from "react";

//MUIU
import{Box,Paper,Typography } from "@mui/material";

//CSS
import { textBlue } from "../assets/styleSheet";


const Home = () => {
   

    return(
       <Box sx={{
        width:"97%",
        marginTop:"1%",
         marginBottom:"1%"
       }}>
         <Paper elevation={1} sx={{
            padding:"2%"
         }}>
            <Typography>
                Founded since September of 1996 and registered as a Delaware S-Corporation, Third World Investment & Development Corporation (TWIDCORP) 
                is an organic and natural food transformation and trade company with the primary aims of transformation of raw organic and natural produce
                so that the middle class and low income individuals have access to healthy natural and/or organic food. TWIDCORP is also involved in the 
                trading of other strategic products. Our focus is the Caribbean regions especially the Republic of Haiti and a few developing countries in Africa 
                where most of the population do not have access to healthy food. To achieve this objective, TWIDCORP works closely with the Haitian Diaspora, 
                Company Agro-Industrial Met Fey Vet, and the owners of very large lands in Haiti to grow organic and/or natural crops so that the company has
                quick access to the raw food products to be later transformed to fina; edible products and animal feeds.
            </Typography>
            <Typography>
                The Company plan is to adding every year more high quality and profitable healthy food products because our infrastructure is strong enough to 
                support their worldwide trade and distributions. Within the next few years we will be planting corn on at least 5,000 hectares of land in Haiti 
                for an expected yield of 30,000 tons of corn and 20,000 tons of cassava within 2 years after fully funded. This effort will not only help 
                alliviate hunger in Haiti but also will generate subtential returns on investments for our private investors.
            </Typography>
            <Typography>The Haitian proverb says " An nou investi nan Mayi, ak manyiok". </Typography> <br/>

            <Typography align="center" variant="h6"><b>OUR GLOBAL MISSION</b></Typography> <br/>

            <Typography>"Leadership in the transformation, production and distribution of organic and natural fresh food including very high quality arabica coffee
                        beans and finished ground coffee from Haiti." 
             </Typography><br/>
             <Typography>
                This statement of the company's mission puts TWIDCORP squarely in the middle of a constantly evolving transformation, production, trading, and distribution 
                of organic and natural food industry. To learn more about TWIDCORP see our company Profile.
             </Typography>
             <Typography>
                To fulfill its mission, The CORPORATION embraces a set of basic values that could be used as the basis for conducting business.
            </Typography><br/>
            <Typography style={textBlue}>Customer Satisfaction</Typography>
            <Typography>We value our customers and our goal is to satisfy their needs and exceed their expectations.</Typography><br/>
            <Typography style={textBlue}>Quality and Process Excellence</Typography>
            <Typography>We are committed to providing products and services of the highest quality to our customers.</Typography><br/>
            <Typography style={textBlue}>Stockholder Value</Typography>
            <Typography> 
                We conduct our business activities with an emphasis on consistently enhancing long-term stockholder value through growth in profits, 
                increased market share and entry into new markets.
            </Typography><br/>
            <Typography style={textBlue}>Our People</Typography>
            <Typography>
                 We share our success with our people, encourage and reward teamwork and productivity, and provide opportunity for personal growth.
            </Typography><br/>
            <Typography style={textBlue}>Integrity</Typography>
            <Typography>
                 We conduct our business activities and manage our people with integrity and fairness.
            </Typography><br/>
            <Typography>
                Our mission describes what TWIDCORP aspires to provide. The values set forth a code of corporate behavior. Together, the mission and 
                values guide us as we continue to provide the best products and services to our business partners and customers around the world.
            </Typography>
            
         </Paper>
       </Box>
    );
};
export default Home;