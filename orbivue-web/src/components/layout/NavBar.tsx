import { HStack, Image } from "@chakra-ui/react";
import GooeyNav from "../MenuItem/GooeyNav";
import LoginNavButton from "../Button/loginNavButton";


const NavBar = () => {
  return (
    <HStack justifyContent="space-between" alignItems="center" px={10} bg="gray.800"
            className="relative z-50 grid h-24 w-full
                        grid-cols-[1fr_auto_1fr] items-center
                        bg-zinc-900 px-6">
      {/*logo*/} 
      <div className="flex-shrink-0">
        <Image
          boxSize="60px"
          src="../../public/Images/OrbivueLogo.png"
          alt="Orbivue Logo"
        />
      </div>

      {/*Center Navigation*/} 
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <GooeyNav />
      </div>
      <LoginNavButton />
    </HStack>
  );
};
export default NavBar;
