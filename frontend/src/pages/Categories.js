import React, {useEffect, useState} from 'react';
import api from '../api';
import { Card, CardContent, TextField, Button, List, ListItem, Typography } from '@mui/material';

export default function Categories(){
  const [cats, setCats] = useState([]);
  const [name, setName] = useState('');
  useEffect(()=>{ api.get('/api/categories').then(r=>setCats(r.data)); },[]);
  const add = async ()=>{ const res = await api.post('/api/categories', {name}); setCats([...cats, res.data]); setName(''); };
  return (<Card><CardContent>
    <Typography variant="h6">Kategoriler</Typography>
    <div style={{display:'flex', gap:8}}><TextField value={name} onChange={e=>setName(e.target.value)} label="Kategori"/><Button variant="contained" onClick={add}>Ekle</Button></div>
    <List>{cats.map(c=> <ListItem key={c.id}>{c.name}</ListItem>)}</List>
  </CardContent></Card>);
}
