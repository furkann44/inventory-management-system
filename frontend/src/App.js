import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Raws from './pages/Raws';
import Produce from './pages/Produce';
import Reports from './pages/Reports';
import Login from './pages/Login';
import Users from './pages/Users';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';

function PrivateRoute({children}){
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
}

export default function App(){
  const logout = ()=>{ localStorage.removeItem('token'); window.location='/login'; };
  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{flexGrow:1}}>Stok Yönetim</Typography>
          <Button color="inherit" component={Link} to="/">Ürünler</Button>
          <Button color="inherit" component={Link} to="/categories">Kategoriler</Button>
          <Button color="inherit" component={Link} to="/raws">Hammadde</Button>
          <Button color="inherit" component={Link} to="/produce">Üretim</Button>
          <Button color="inherit" component={Link} to="/reports">Rapor</Button>
          <Button color="inherit" onClick={logout}>Çıkış</Button>
        </Toolbar>
      </AppBar>
      <div style={{padding:20}}>
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/" element={<PrivateRoute><Products/></PrivateRoute>} />
          <Route path="/categories" element={<PrivateRoute><Categories/></PrivateRoute>} />
          <Route path="/raws" element={<PrivateRoute><Raws/></PrivateRoute>} />
          <Route path="/produce" element={<PrivateRoute><Produce/></PrivateRoute>} />
          <Route path="/reports" element={<PrivateRoute><Reports/></PrivateRoute>} />
          <Route path="/users" element={<PrivateRoute><Users/></PrivateRoute>} />
        </Routes>
      </div>
    </Router>
  );
}
