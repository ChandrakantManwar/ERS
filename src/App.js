import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Form from "./components/Form";
import UserData from "./components/UserData";
import Delete from "./components/Delete";
import Login from "./components/Login";
import Ncards from "./components/Ncards";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="auth/login" element={<Login />} />
        <Route path="/getAllUsers" element={<UserData />} />
        <Route path="/nCards" element={<Ncards />} />
        <Route path="/delete" element={<Delete />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
