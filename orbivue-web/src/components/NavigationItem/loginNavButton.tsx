import { Button } from "@chakra-ui/react"
import { RiLoginCircleFill } from "react-icons/ri"

const loginNavButton = () => {
  return (
    <Button bg="#1656bd" color="white" variant="solid" _hover={{ bg: "#E8F0FC", color: "#1656bd" }}>
        <RiLoginCircleFill /> Sign In
      </Button>
  )
}

export default loginNavButton;