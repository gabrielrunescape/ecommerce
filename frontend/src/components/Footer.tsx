import { assets } from "../assets/assets.ts";
import { NavLink } from "react-router-dom";

const Footer = () => {
    let links = [
        {page: "Home", href: "/"},
        {page: "Collection", href: "/collection"},
        {page: "About", href: "/about"},
        {page: "Contact", href: "/contact"},
    ]

    return (
        <div>
            <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-10 my-10 mt-40 text-sm">
                <div>
                    <img src={assets.logo} className="mb-5 w-32" alt="logo" />
                    <p className="w-full md:w-2/3 text-gray-600">
                        Disclaimer CFS Group Pty Ltd does not make any warranty as to the accuracy, completeness or
                        reliability of the information or accept any liability arising in any way from any omissions or
                        errors. The information should not be regarded as advice or relied upon by you or any other
                        person and we recommend that you seek professional advice before making any purchase decisions.
                        CFS Finance - Australian Credit Representative Number 535129
                    </p>
                </div>

                <div>
                    <p className="text-xl font-medium mb-5">e-Commerce</p>
                    <ul className="flex flex-col gap-1 text-gray-600">
                        {links.map((link, index) => (
                            <NavLink key={index} to={link.href}>{link.page}</NavLink>
                        ))}
                    </ul>
                </div>

                <div>
                    <p className="uppercase text-xl font-medium mb-5">Get in touch</p>
                    <ul className="flex flex-col gap-1 text-gray-600">
                        <li>+351 123 456 789</li>
                        <li>email@email.com.pt</li>
                    </ul>
                </div>

                <div>
                    <hr />
                    <p className="py-5 text-sm text-center">Copyright Ideativa Consultora 2026(c) - All Rights Reserved </p>
                </div>
            </div>
        </div>
    );
};

export default Footer;