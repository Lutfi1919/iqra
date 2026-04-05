import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { FiHome } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function NavbarComp() {
    return (
        <Navbar fluid className="px-5 rounded-b-md md:px-24! md:py-4 md:rounded-b-lg md:shadow-xl! sticky top-0 z-11" style={{ backgroundColor: "#0D5466" }}>
            <NavbarBrand>
                <span className="self-center whitespace-nowrap text-2xl font-semibold dark:text-white font-avenue">Iqra</span>
            </NavbarBrand>
            <NavbarToggle />
            <NavbarCollapse>
                <Link to={"/"}>
                    <NavbarLink className="flex font-philosopher">
                        <FiHome className="me-1 mt-0.5"/>Beranda
                    </NavbarLink>
                </Link>
            </NavbarCollapse>
        </Navbar>
    )
}