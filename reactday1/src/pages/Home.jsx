import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

export default function Home() {
  const [todos, setTodos] = useState([]);
 console.log(todos);
 
  useEffect(() => {
    axios.get("http://localhost:3000/todos").then(res => setTodos(res.data));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3000/todos/${id}`).then(() =>
      setTodos(prev => prev.filter(todo => todo.id !== id))
    );
  };
  console.log(todos);
  
  return (
    <>
      <h2>Todo List</h2>
      <ul className="list-group">
        {todos.map(todo => (
          <li key={todo.id} className="list-group-item d-flex justify-content-between">
            <span>{todo.title}</span>
            <div>
              <Link to={`/edit/${todo.id}`} className="btn btn-sm btn-warning me-2">Edit</Link>
              <button className="btn btn-sm btn-danger" onClick={() => handleDelete(todo.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
