import React, { useState } from "react";
import { createBook } from "../api.js";
import { useNavigate } from "react-router-dom";
import "./Create.css";

const CreateBook = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    price: "",
    published_date: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createBook(form);
      alert("Book created successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error:", error.response);
      alert("Failed to create book");
    }
  };

  return (
    <div className="create-container">
      <div className="create-card">
        <h1>Add New Book</h1>

        <form onSubmit={handleSubmit}>

          <input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            name="author"
            placeholder="Author"
            value={form.author}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          ></textarea>

          <input
            name="price"
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            name="published_date"
            type="date"
            value={form.published_date}
            onChange={handleChange}
            required
          />

          <button type="submit">Create Book</button>
        </form>
      </div>
    </div>
  );
};

export default CreateBook;
