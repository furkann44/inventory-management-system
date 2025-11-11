import React, {useState} from 'react';
import api from '../api';
import { TextField, Button, Card, CardContent, Typography } from '@mui/material';

export default function Login(){
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const submit = async ()=>{
    try {
      const res = await api.post('/api/auth/login', {username, password});
      localStorage.setItem('token', res.data.token);
      window.location = '/';
    } catch (e) { alert('Giriş başarısız'); }
  };
  return (<Card sx={{maxWidth:400, margin:'40px auto'}}><CardContent>
    <Typography variant="h6">Giriş</Typography>
    <TextField label="Kullanıcı" fullWidth margin="normal" value={username} onChange={e=>setUsername(e.target.value)} />
    <TextField label="Şifre" fullWidth type="password" margin="normal" value={password} onChange={e=>setPassword(e.target.value)} />
    <Button variant="contained" fullWidth onClick={submit}>Giriş</Button>
  </CardContent></Card>);
}
