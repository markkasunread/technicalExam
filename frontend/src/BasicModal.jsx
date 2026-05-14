import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import axios from "axios";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

export default function BasicModal({
  open,
  handleClose,
  selectedRow,
  authorsDropdown,
}) {
  const [books, setBooks] = useState({
    author_id: "",
    title: "",
    description: "",
    published_date: "",
  });
  const handleChage = (e) => {
    const { name, value } = e.target;
    setBooks({
      ...books,
      [name]: value,
    });
  };

  useEffect(() => {
    if (open) {
      setBooks({
        author_id: selectedRow.author_id,
        title: selectedRow.title,
        description: selectedRow.description,
        published_date: selectedRow.published_date,
      });
    }
  }, [open]);

  const updateBooks = async () => {
    const res = await axios.post("http://127.0.0.1:8000/api/update-books", {
      id:selectedRow.id,
      books
    });
     window.location.reload();
  };

//   useEffect(()=>{
//     updateBooks()
//   },[])
  console.log("selected row", selectedRow);
  
  return (
    <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="bg-gray-50 mx-auto w-100 p-10 flex flex-col gap-2">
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
              value={books.title}
            />

            <label htmlFor="">Description</label>
            <input
              type="text"
              className="p-2 border"
              name="description"
              onChange={handleChage}
              value={books.description}
            />

            <label htmlFor="">Title</label>
            <input
              type="date"
              className="p-2 border"
              name="published_date"
              onChange={handleChage}
              value={books.published_date}
            />

            <button className="p-2 border bg-blue-400" onClick={updateBooks}>
              Update
            </button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
