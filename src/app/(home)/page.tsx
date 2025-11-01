import HeroSection from "./components/Hero";
import BookList from "./components/BookList";
import Book from "./components/bookTypes";

export default async function Home() {

  const fetchBooks = async () => {
    try {
      const response = await fetch(`${process.env.SERVER_BASE_URI}/api/books`);

      const data = await response.json();
      // console.log(data.books)
      return data.books;
    } catch (error:any) {
      console.log(`error while fetching books :: ${error.message}`);
    }
  }

  const books = await fetchBooks()

  return (
    <main className="">
      <HeroSection />
      <BookList books={books} />
    </main>
  )
}
