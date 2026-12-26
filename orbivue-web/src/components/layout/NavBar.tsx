import { HStack, Image, Menu } from "@chakra-ui/react";
import LoginNavButton from "../NavigationItem/loginNavButton";
import Logo from "../NavigationItem/Logo";
import ColorMode from "../NavigationItem/ColorMode";
import MainMenu from "../NavigationItem/MenuItem/MainMenu";


const NavBar = () => {
  return (
    <HStack justifyContent="space-between" alignItems="center" p={4}  boxShadow="md">
      <Logo />
      <MainMenu />
      <HStack>
        <ColorMode />
        <LoginNavButton />
      </HStack>
    </HStack>
  );
};
export default NavBar;
