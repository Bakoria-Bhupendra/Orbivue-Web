import { NavLink } from "react-router-dom";



const OurMenu = () => {
  return (
    <div className="flex flex-col items-start gap-3" >
      <div className="font-semibold text-sm mb-2">
        QUICK LINKS
      </div>

      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </div>
  )
}

export default OurMenu;
