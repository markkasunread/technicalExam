import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import axios from "axios";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import BasicModal from "./BasicModal";

function App() {
  const [selectedRow, setSelectedRow] = useState([]);
  const [open, setOpen] = useState(false);
  const handleOpen = (row) => {
    setOpen(true);
    setSelectedRow(row);
  };
  const handleClose = () => setOpen(false);

  const [booksApi, setBooksApi] = useState([]);

  const [authorInput, setAuthorInput] = useState({
    name: "",
    country: "",
  });

  const [books, setBooks] = useState({
    author_id: "",
    title: "",
    description: "",
    published_date: "",
  });

  const [authorsDropdown, setAuthorsDropdown] = useState([]);

  const fetchAuthors = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/get-authors");

    setAuthorsDropdown(res.data.authors);
  };

  const fetchBooks = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/get-books");

    setBooksApi(res.data.books);
  };

  const saveBooks = async () => {
    const res = await axios.post("http://127.0.0.1:8000/api/create-books", {
      books,
    });
    window.location.reload();
  };

  const saveAuthor = async () => {
    const res = await axios.post("http://127.0.0.1:8000/api/create-authors", {
      authors: authorInput,
    });
     window.location.reload();
  };

  const deleteBooks = async (row) => {
    const res = await axios.post("http://127.0.0.1:8000/api/delete-books", {
      id: row.id,
    });
    window.location.reload();
  };

  useEffect(() => {
    fetchAuthors();
    fetchBooks();
  }, []);

  const handleChage = (e) => {
    const { name, value } = e.target;
    setBooks({
      ...books,
      [name]: value,
    });
  };

  const handleChageAuthor = (e) => {
    const { name, value } = e.target;
    setAuthorInput({
      ...authorInput,
      [name]: value,
    });
  };

  return (
    <>
       <div className="bg-gray-100 mx-auto w-100 p-10 flex flex-col gap-2 shadow-2xl mb-2">
        <h2>Input author</h2>
        <label htmlFor="">Author Name</label>
        <input
          type="text"
          className="p-2 border"
          name="name"
          onChange={handleChageAuthor}
        />

        <label htmlFor="">Country</label>
        <input
          type="text"
          className="p-2 border"
          name="country"
          onChange={handleChageAuthor}
        />
         <button className="p-2 border bg-blue-400" onClick={saveAuthor}>
          Add
        </button>
      </div>

      <div className="bg-gray-50 mx-auto w-100 p-10 flex flex-col gap-2 shadow-2xl">
        <h2>Input Books</h2>
        <label htmlFor="">Author</label>
        <select
          name="author_id"
          id=""
          value={books.author_id}
          className="p-2 border"
          onChange={handleChage}
        >
          <option value="" disabled>
            select author
          </option>
          {authorsDropdown.map((a) => (
            <option name="author_id" value={a.id} key={a.id}>
              {a.name}
            </option>
          ))}
        </select>

        <label htmlFor="">Title</label>
        <input
          type="text"
          className="p-2 border"
          name="title"
          onChange={handleChage}
        />

        <label htmlFor="">Description</label>
        <input
          type="text"
          className="p-2 border"
          name="description"
          onChange={handleChage}
        />

        <label htmlFor="">Title</label>
        <input
          type="date"
          className="p-2 border"
          name="published_date"
          onChange={handleChage}
        />

        <button className="p-2 border bg-blue-400" onClick={saveBooks}>
          Add
        </button>
      </div>

      <div className="bg-gray-50 mx-auto w-250 p-10 flex flex-col gap-2">
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell align="right">Author</TableCell>
                <TableCell align="right">Country</TableCell>
                <TableCell align="right">Title</TableCell>
                <TableCell align="right">Description</TableCell>
                <TableCell align="right">Published Date</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {booksApi.map((row) => (
                <TableRow
                  key={row.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="right">{row.name}</TableCell>
                  <TableCell align="right">{row.country}</TableCell>
                  <TableCell align="right">{row.title}</TableCell>
                  <TableCell align="right">{row.description}</TableCell>
                  <TableCell align="right">{row.published_date}</TableCell>
                  <TableCell align="right">
                    <button
                      className="p-2 border bg-red-400 mr-2"
                      onClick={() => deleteBooks(row)}
                    >
                      Delete
                    </button>

                    <button
                      className="p-2 border bg-blue-400"
                      onClick={() => handleOpen(row)}
                    >
                      Edit
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </div>

      <BasicModal
        open={open}
        handleClose={handleClose}
        selectedRow={selectedRow}
        authorsDropdown={authorsDropdown}
      />
    </>
  );
}

export default App;
