import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
// import Home from "./pages/Home";
// import AddTodo from "./pages/Addtodo";
// import Edittodo from "./pages/Edittodo";
import Addtodo from "./pages/Addtodos"
import Home from "./pages/Home"
import Edittodo from "./pages/Edittodo"

function App() {
  return (
    
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<Addtodo />} />
          <Route path="/edit/:id" element={<Edittodo />} />
        </Routes>
      </Layout>
    
  );
}

export default App;
