import React, { useEffect, useState } from "react";
import { getBooks, deleteBook } from "../api";
import { Link } from "react-router-dom";
import "./Books.css"; 

const Bookks = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      const res = await getBooks();
      setBooks(res.data);
    } catch (err) {
      console.log("Error loading books:", err);
    }
  };

  const handleDelete = async (id) => {
    await deleteBook(id);
    loadBooks();
  };

  return (
    <div className="container">
      <h1 className="title">📚 Books List</h1>

      {books.length === 0 ? (
        <p className="no-data">No books found</p>
      ) : (
        <table className="book-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Author</th>
              <th>Description</th>
              <th>Price</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {books.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.description}</td>
                <td>₹{b.price}</td>
                <td>{b.published_date}</td>

                <td className="actions">
                  <Link to={`/books/${b.id}/update`}>
                    <button className="edit-btn">Edit</button>
                  </Link>
                  <button
                    onClick={() => handleDelete(b.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Bookks;
