import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { updateBook, getBooks } from "../api";
import "./Update.css";     

const BookUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    description: "",
    price: "",
    published_date: "",
  });

  useEffect(() => {
    loadBook();
  }, []);

  const loadBook = async () => {
    const res = await getBooks();
    const book = res.data.find((b) => b.id == id);

    if (book) {
      const formattedDate = book.published_date
        ? book.published_date.split("T")[0]
        : book.published_date;

      setBookData({ ...book, published_date: formattedDate });
    }
  };

  const handleChange = (e) => {
    setBookData({ ...bookData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateBook(id, bookData);
    navigate("/");
  };

  return (
    <form className="update-container" onSubmit={handleSubmit}>
      <h1>Update Book</h1>

      <input
        type="text"
        name="title"
        value={bookData.title}
        onChange={handleChange}
        placeholder="Title"
      />

      <input
        type="text"
        name="author"
        value={bookData.author}
        onChange={handleChange}
        placeholder="Author"
      />

      <input
        type="text"
        name="description"
        value={bookData.description}
        onChange={handleChange}
        placeholder="Description"
      />

      <input
        type="number"
        name="price"
        value={bookData.price}
        onChange={handleChange}
        placeholder="Price"
      />

      <input
        type="date"
        name="published_date"
        value={bookData.published_date}
        onChange={handleChange}
      />

      <button type="submit" className="update-btn">Update</button>
    </form>
  );
};

export default BookUpdate;
