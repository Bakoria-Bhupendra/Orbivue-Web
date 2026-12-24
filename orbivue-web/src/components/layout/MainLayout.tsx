import { Outlet } from "react-router-dom"
import Footer from "./Footer"
import NavBar from "./NavBar"
import { Grid, GridItem } from "@chakra-ui/react"


const MainLayout = () => {
  return (
    <Grid templateAreas={{ 
      base: `"nav" "main" "footer"`, 
      lg: `"nav nav" "main main" "footer footer"`
    }} >
      <GridItem area="nav" bg='blue' >NavBar</GridItem>
      <GridItem area="main" bg='green' >Main Content</GridItem>
      <GridItem area="footer" bg='black' ><Footer /></GridItem>
    </Grid>
  )
}

export default MainLayout