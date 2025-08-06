import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { z } from "zod";

const todoSchema = z.object({
  title: z.string().min(3),
});


export default function Edittodo() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3000/todos/${id}`).then(res => setTitle(res.data.title));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      todoSchema.parse({ title });
      await axios.put(`http://localhost:3000/todos/${id}`, { title, completed: true});
      navigate("/");
    } catch (err) {
      setError(err.errors?.[0]?.message || "Invalid input");
    }
  };

  return (
    <>
      <h2>Edit Todo</h2>
      {error && <div className=" alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <button className="btn btn-success">Save</button>
      </form>
    </>
  );
}
