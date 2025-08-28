import { Route, Routes } from "react-router-dom"

import Home from "../Pages/Home"
import Contact from "../Pages/Contact"
import About from "../Pages/About"
import User from "../Pages/User"
import Login from "../Pages/Login"

export default function AllRoutes() {
    return (
        <div style={{ display: "flex", justifyContent: "center" }}>
            <Routes>
                <Route path={"/"} element={<Home />} />
                <Route path={"/about"} element={<About />} />
                <Route path={"/contact"} element={<Contact />} />
                <Route path={"/login"} element={<Login />} />
                <Route path={"/user"} element={<User />} />
            </Routes>
        </div>
    )
}