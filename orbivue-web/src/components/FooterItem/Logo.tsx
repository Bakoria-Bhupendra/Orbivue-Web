

import { Image, VStack } from "@chakra-ui/react"
import { LuDivide } from "react-icons/lu"

const Logo = () => {
  return (
    <div className="flex flex-col items-start gap-3">
      <Image src="../../public/Images/orbivue_logo.png" alt="Orbivue Logo" boxSize="60px" />
      <div>Your trusted partner for digital transformation and marketplace success across the globe.</div>
    </div>
  )
}

export default Logo