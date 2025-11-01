import React from "react";
import Book from "./bookTypes";

function BookList({ books }: {books: Book[]}) {


    return (
        <div>
            {books.map((book) => (
                <p key={book._id}>{book.title}</p>
            ))}
        </div>
    );
}

export default BookList;
