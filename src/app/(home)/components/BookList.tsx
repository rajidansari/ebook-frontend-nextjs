import React from "react";
import Book from "./bookTypes";
import Image from "next/image";
import Link from "next/link";

function BookList({ books }: { books: Book[] }) {
    return (
        <div className="mt-5 grid grid-cols-2 gap-y-12 row-auto padding-main ">
            {books.map((book) => (
                <div
                    key={book._id}
                    className="min-h-fit w-88 flex border border-[#EDC28A] py-2 px-3 rounded shadow-xl"
                >
                    <div className="w-fit flex items-center justify-center">
                        <Image
                            src={book.coverImage}
                            height={0}
                            width={0}
                            alt={book.title}
                            draggable={false}
                            className="h-fit w-fit object-contain"
                        />
                    </div>
                    <div className="ml-5 text-wrap flex flex-col gap-4 font-[Montserrat]">
                        <div>
                            <p className="font-semibold"> {book.title} </p>
                            <p className="font-mono text-xs mt-1">
                                by {book.auther.fullname}{" "}
                            </p>
                        </div>
                        <div>
                            <Link
                                href={`book/${book._id}`}
                                className="py-1 px-3 border border-[#EDC28A] rounded text-xs cursor-pointer text-[#ea9b33] font-semibold hover:bg-[#ea9b33] hover:text-white transition-all duration-300"
                            >
                                Read more
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default BookList;
