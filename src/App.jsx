import { Routes, Route } from "react-router-dom";
import './App.css';

import Login from "./routes/Login.jsx";
import Menu from './routes/Menu.jsx';
import Register from "./routes/Register.jsx";

import { AuthProvider } from "./contexts/useAuth.jsx";
import PrivateRoute from "./components/private_route.jsx";

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>

          <Route path="/" element={
            <PrivateRoute>
              <Menu />
            </PrivateRoute>
          } />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;