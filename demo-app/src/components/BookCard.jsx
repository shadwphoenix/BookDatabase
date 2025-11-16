import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>By {book.author}</p>
      <p>Status: {book.status}</p>
      <Link to={`/book/${book.id}`} className="details-link">
        View Details
      </Link>
    </div>
  );
}
