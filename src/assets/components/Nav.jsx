import { Link, NavLink } from "react-router-dom"

export default function Nav() {
   
   const Links = [
        { path: "/", title: "Home" },
        { path: "/about", title: "About" },
        { path: "/contact", title: "Contact" },
        { path: "/login", title: "Login" },
        { path: "/user", title: "User" },



    ]
    const ActiveStyle = { textDecoratoin: "none", color: "red" };

    const InActiveStyle = { textDecoratoin: "none", color: "blue" };
   
   
    return (
        // <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center" }}>
        //     <Link to={"/"}>Home</Link>
        //     <Link to={"/about"}>About</Link>
        //     <Link to={"/contact"}>Contact</Link>
        //     <Link to={"/login"}>Login</Link>
        //     <Link to={"/user"}>User</Link>

        // </div>

        Links.map(({ path, title }) => (
    <NavLink
        style={({ isActive }) => (isActive ? ActiveStyle : InActiveStyle)}
        to={path}
        key={path} // Optional but recommended for lists
    >
        {title}
    </NavLink>
))


    )

    

}