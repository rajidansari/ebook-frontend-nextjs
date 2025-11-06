import React from "react";
import Book from "@/app/(home)/components/bookTypes";
import Image from "next/image";

const SingleBookPage = async ({ params }: {params: {bookId: string}}) => {
    const { bookId } = await params;

	let book: Book|null = null;

    try {
        const response = await fetch(
            `${process.env.SERVER_BASE_URI}/api/books/${bookId}`
        );

        if (!response.ok) {
            throw new Error("Book not found");
        }

        const data = await response.json();
		book = data.book;
    } catch (err: any) {
        throw new Error("Book not found");
    }

	if(!book) {
		throw new Error("Book not found");
	}
	console.log("booook:", book)

    return (
        <div className="w-full padding-main">
            <div className="w-full min-h-28 flex justify-between p-4">
                <div className="w-1/2 flex flex-col gap-5">
					<div>
					<h1 className="text-xl font-semibold">{book.title}</h1>
					<p className="font-medium text-sm mt-2">by {book.auther.fullname}</p>
				</div>
				<div>
					<p>
						{book.description}
					</p>
				</div>
				</div>
                <div className="w-1/2 flex items-center justify-start">
                    <Image
                        src={book.coverImage}
                        height={0}
                        width={0}
                        alt={book.title}
						className="h-auto w-auto object-contain"
                    />
                </div>
            </div>
        </div>
    );
};

export default SingleBookPage;
