import React from "react";
import logo from "../../public/assets/images/book-icon.png";
import Image from "next/image";
import Link from "next/link";

function Navbar() {
    return (
        <nav className="w-full padding-main border-b-gray-300 border-b">
            <div className="flex items-center justify-between py-4 ">
                <div className="flex gap-3 text-orange-600 font-semibold font-['Montserrat']">
                    <Image src={logo} height={30} width={30} alt="logo" />
					<Link href={"/"}>eShelf</Link>
                </div>
                <div className="flex gap-3">
                    <button className="py-1 px-3 font-semibold text-gray-800 rounded-md text-[12px] font-mono border-orange-600 outline-none border-[1px]  cursor-pointer hover:bg-orange-100">SignIn</button>
                    <button className="py-2 px-3 font-semibold text-white rounded-md text-[12px] font-mono bg-orange-600 outline-none cursor-pointer hover:bg-orange-700">SignUp</button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
