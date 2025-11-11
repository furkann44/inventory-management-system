import React, {useEffect, useState} from 'react';
import api from '../api';
import { Card, CardContent, TextField, Button, List, ListItem, Typography } from '@mui/material';

export default function Products(){
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  useEffect(()=>{ api.get('/api/products').then(r=>setProducts(r.data)); },[]);
  const add = async ()=>{
    const res = await api.post('/api/products', {name, quantity:0.0, unit:'pcs'});
    setProducts([...products, res.data]); setName('');
  };
  return (<Card><CardContent>
    <Typography variant="h6">Ürünler</Typography>
    <div style={{display:'flex', gap:8}}><TextField value={name} onChange={e=>setName(e.target.value)} label="Yeni ürün"/><Button variant="contained" onClick={add}>Ekle</Button></div>
    <List>{products.map(p=> <ListItem key={p.id}>{p.name} — {p.quantity} {p.unit}</ListItem>)}</List>
  </CardContent></Card>);
}
