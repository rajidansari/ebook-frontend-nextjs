import Image from "next/image";
import React from "react";

function HeroSection() {
    return (
        <div className="w-full padding-main mt-5  ">
            <div className="rounded overflow-hidden shadow-xl relative">
                <Image
                    src={"/assets/images/paperbg.jpeg"}
                    height={0}
                    width={0}
                    sizes="0"
                    alt="Hero-Image"
                    className="h-66 w-full"
                />
                <Image
                    src={"/assets/images/book.png"}
                    height={0}
                    width={300}
                    alt="Book"
                    className="absolute top-12 right-8"
                />
                <div className="absolute top-2/5 left-8">
                    <h2 className="text-gray-800 text-xl font-['Montserrat'] font-semibold">
                        “Every <span className="text-[#0d68d8]">story</span>{" "}
                        deserves a space
                    </h2>
                    <h2 className="text-gray-800 text-xl font-['Montserrat'] font-semibold relative left-27">
                        — find yours on{" "}
                        <span className="text-orange-600">eShelf</span>.”
                    </h2>
                </div>
            </div>
        </div>
    );
}

export default HeroSection;
