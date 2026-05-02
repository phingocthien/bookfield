import BookCard from "@/components/BookCard";
import LibraryHero from "@/components/LibraryHero";
import { sampleBooks } from "@/lib/constants";

const page = () => {
  return (
    <main className="book-page-container">
      <LibraryHero />
      <div className="mt-12">
        <div className="library-books-grid">
          {sampleBooks.map((book) => (
            <BookCard
              key={book._id}
              title={book.title}
              author={book.author}
              slug={book.slug}
              coverURL={book.coverURL}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default page;
