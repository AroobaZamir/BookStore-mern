import React, { useState, useEffect } from "react";
import axios from "axios";
import BackButton from "../components/BackButton.jsx";
import { useNavigate, useParams } from "react-router-dom";
import Spinner from "../components/Spinner.jsx";

const EditBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishYear, setPublishYear] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5555/books/${id}`)
      .then((res) => {
        setAuthor(res.data.data.author);
        setTitle(res.data.data.title);
        setPublishYear(res.data.data.publishedYear);
        setLoading(false);
      })
      .catch((err) => {
        alert("Error occured, please check console");
        console.log(err);
        setLoading(false);
      });
  }, [id]);
  const handleEditBook = () => {
    const data = {
      title,
      author,
      publishedYear: Number(publishYear),
    };
    setLoading(true);
    axios
      .put(`http://localhost:5555/books/${id}`, data)
      .then(() => {
        setLoading(false);
        alert("Book updated successfully");
        navigate("/");
      })
      .catch((err) => {
        setLoading(false);
        alert("Error in updating book, please check console");
        console.log(err);
      });
  };

  return (
    <div className="p-4">
      <BackButton />
      <h1 className="text-3xl my-4">Edit Book</h1>
      {loading ? (
        <Spinner />
      ) : (
        <div className="flex flex-col border-2 border-sky-400 rounded-xl w-[600px] p-4 mx-auto">
          <div className="my-4">
            <label className="text-xl mr-4 text-gray-500">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border-2 border-gray-500 px-4 w-full"
            />
          </div>

          <div className="my-4">
            <label className="text-xl mr-4 text-gray-500">Author</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="border-2 border-gray-500 px-4 w-full"
            />
          </div>
          <div className="my-4">
            <label className="text-xl mr-4 text-gray-500">Publish Year</label>
            <input
              type="text"
              value={publishYear}
              onChange={(e) => setPublishYear(e.target.value)}
              className="border-2 border-gray-500 px-4 w-full"
            />
          </div>
          <button className="p-2 bg-sky-300 m-8 " onClick={handleEditBook}>
            Save
          </button>
        </div>
      )}
    </div>
  );
};

export default EditBook;
