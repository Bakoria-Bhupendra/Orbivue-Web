
import { HStack, Stack } from "@chakra-ui/react"
import Contact from "../FooterItem/Contact"
import LinkMenu from "../FooterItem/OurMenu"
import Logo from "../FooterItem/Logo"
import { Grid, Box } from "@chakra-ui/react"
import OurServices from "../FooterItem/OurServices"


const Footer = () => {
  return (
      <Stack direction="row" gap="20" h="20" justifyContent="space-between" alignItems="center" padding="20px" >
        <Box >
          <Logo />
        </Box>
        <Box >
          <LinkMenu />
        </Box>
        <Box >
          <OurServices />
        </Box>
        <Box >
          <Contact />
        </Box>
      </Stack>
  )
    
}

export default Footer