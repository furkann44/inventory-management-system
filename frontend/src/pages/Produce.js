import React, {useEffect, useState} from 'react';
import api from '../api';
import { Card, CardContent, Select, MenuItem, TextField, Button, Typography } from '@mui/material';

export default function Produce(){
  const [products, setProducts] = useState([]);
  const [raws, setRaws] = useState([]);
  const [prodId, setProdId] = useState('');
  const [qty, setQty] = useState(1);
  useEffect(()=>{ api.get('/api/products').then(r=>setProducts(r.data)); api.get('/api/raws').then(r=>setRaws(r.data)); },[]);
  const produce = async ()=>{
    const rawUsage = {};
    if (raws[0]) rawUsage[raws[0].id] = qty;
    await api.post(`/api/produce?productId=${prodId}&qty=${qty}`, rawUsage);
    alert('Üretim kaydı eklendi'); window.location.reload();
  };
  return (<Card><CardContent>
    <Typography variant="h6">Üretim</Typography>
    <div style={{display:'flex', gap:8, alignItems:'center'}}>
      <Select value={prodId} onChange={e=>setProdId(e.target.value)} displayEmpty sx={{minWidth:200}}>
        <MenuItem value="">Ürün seç</MenuItem>
        {products.map(p=> <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
      </Select>
      <TextField type="number" value={qty} onChange={e=>setQty(Number(e.target.value))} sx={{width:100}} />
      <Button variant="contained" onClick={produce}>Üret</Button>
    </div>
    <div style={{marginTop:16}}>
      <Typography variant="subtitle1">Hammaddeler</Typography>
      {raws.map(r=> <div key={r.id}>{r.name} — {r.quantity} {r.unit}</div>)}
    </div>
  </CardContent></Card>);
}
