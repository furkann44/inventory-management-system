import React, {useEffect, useState} from 'react';
import api from '../api';
import { Card, CardContent, TextField, Button, List, ListItem, Typography } from '@mui/material';

export default function Raws(){
  const [raws, setRaws] = useState([]);
  const [name, setName] = useState('');
  useEffect(()=>{ api.get('/api/raws').then(r=>setRaws(r.data)); },[]);
  const add = async ()=>{ const res = await api.post('/api/raws', {name, quantity:100.0, unit:'kg'}); setRaws([...raws, res.data]); setName(''); };
  return (<Card><CardContent>
    <Typography variant="h6">Hammadde</Typography>
    <div style={{display:'flex', gap:8}}><TextField value={name} onChange={e=>setName(e.target.value)} label="Hammadde"/><Button variant="contained" onClick={add}>Ekle</Button></div>
    <List>{raws.map(r=> <ListItem key={r.id}>{r.name} — {r.quantity} {r.unit}</ListItem>)}</List>
  </CardContent></Card>);
}
