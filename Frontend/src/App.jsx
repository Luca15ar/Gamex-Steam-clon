import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth, ProtectedRoute, AdminRoute } from './AuthContext.jsx';
import Login from './views/Login.jsx';
import Register from './views/Registro.jsx';
import Catalogo from './views/store/Catalogo.jsx';
import Carrito from './views/store/Carrito.jsx';
import Dashboard from './views/dashboard/Index.jsx';
import Get from './views/dashboard/Get.jsx';
import GetById from './views/dashboard/GetById.jsx';
import Post from './views/dashboard/Post.jsx';
import Put from './views/dashboard/Put.jsx';
import Delete from './views/dashboard/Delete.jsx';

function App() 
{
  return (
    <>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={
              <ProtectedRoute>
                <Catalogo />
              </ProtectedRoute>
            } 
          />
          <Route path="/carrito" element={
              <ProtectedRoute>
                <Carrito />
              </ProtectedRoute>
            } 
          />
          <Route path="/dashboard" element={
              <AdminRoute>
                <Dashboard />
              </AdminRoute>
            }
          >
              <Route path="get" element={<Get />} />
              <Route path="getbyid" element={<GetById />} />
              <Route path="post" element={<Post />} />
              <Route path="put" element={<Put />} />
              <Route path="delete" element={<Delete />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </>
  )
}

export default App