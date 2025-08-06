import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";
import { z } from "zod";

const todoSchema = z.object({
  title: z.string().min(3, "Title is too short"),
});


export default function AddTodo() {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      todoSchema.parse({ title });
      await axios.post("http://localhost:3000/todos", { title, completed: true });
      navigate("/");
    } catch (err) {
      setError(err.errors?.[0]?.message || "Invalid input");
    }
  };

  return (
    <>
      <h2>Add Todo</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Enter todo title"
        />
        <button className="btn btn-primary">Add</button>
      </form>
    </>
  );
}
