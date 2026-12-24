import { Button, Icon } from "@chakra-ui/react"
import { IoLocationSharp } from "react-icons/io5";
import { IoIosMail } from "react-icons/io";
import { MdWifiCalling3 } from "react-icons/md";
import { LuCalendarClock } from "react-icons/lu";

const Contact = () => {
  return (
    
    <div className="flex flex-col items-start gap-3">
      <div className="font-semibold text-sm mb-2">
        CONTACT US
      </div>

      <Button variant="plain" >
        <IoLocationSharp /> Aliganj, Lucknow, Uttar Pradesh 
        & Indore, Madhya Pradesh
      </Button>
      <Button variant="plain" >
        <IoIosMail /> info@orbivueglobal.in
      </Button> 
      <Button variant="plain" >
        <MdWifiCalling3 /> +91-9916916379
      </Button>
      <Button variant="plain" >
        <LuCalendarClock /> Mon-Sat 10:00 AM - 6:00 PM
      </Button>
      <div></div>
    </div>
  )
}

export default Contact