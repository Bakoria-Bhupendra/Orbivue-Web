import { Button } from "@chakra-ui/react"
import { RiLoginCircleFill } from "react-icons/ri"

const loginNavButton = () => {
  return (
    <Button colorPalette="blue" variant="solid">
        <RiLoginCircleFill /> Login
      </Button>
  )
}

export default loginNavButton;