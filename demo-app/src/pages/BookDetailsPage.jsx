import { useParams, Link } from "react-router-dom";
import sampleBooks from "../data/sampleBooks";

export default function BookDetailsPage() {
  const { id } = useParams();
  const book = sampleBooks.find((b) => b.id === id);

  if (!book)
    return (
      <div className="book-details">
        <p>Book not found.</p>
        <Link to="/">Back to catalog</Link>
      </div>
    );

  return (
    <div className="book-details">
      <h2>{book.title}</h2>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre}</p>
      <p><strong>Format:</strong> {book.format}</p>
      <p><strong>Status:</strong> {book.status}</p>
      <p>{book.description}</p>
      <Link to="/">← Back to catalog</Link>
    </div>
  );
}
