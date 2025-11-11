import React, {useEffect, useState} from 'react';
import api from '../api';
import { Card, CardContent, Button, Typography } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';

export default function Reports(){
  const [summary, setSummary] = useState({products:[], raws:[]});
  useEffect(()=>{ api.get('/api/reports/summary').then(r=>setSummary(r.data)); },[]);

  const downloadPdf = ()=>{
    const doc = new jsPDF();
    doc.text('Stok Özeti', 10, 10);
    let y = 20;
    summary.products.forEach(p=>{ doc.text(`${p.name}: ${p.quantity} ${p.unit}`, 10, y); y += 6; });
    summary.raws.forEach(r=>{ doc.text(`${r.name}: ${r.quantity} ${r.unit}`, 10, y); y += 6; });
    doc.save('stock_summary.pdf');
  };

  const downloadExcel = ()=>{
    const rows = [];
    summary.products.forEach(p=> rows.push({Type:'Product', Name:p.name, Quantity:p.quantity, Unit:p.unit}));
    summary.raws.forEach(r=> rows.push({Type:'Raw', Name:r.name, Quantity:r.quantity, Unit:r.unit}));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Summary');
    XLSX.writeFile(wb, 'stock_summary.xlsx');
  };

  const chartData = summary.products.map(p=> ({name:p.name, qty:p.quantity})).concat(summary.raws.map(r=> ({name:r.name, qty:r.quantity})));
  return (<Card><CardContent>
    <Typography variant="h6">Raporlar</Typography>
    <div style={{height:300}}>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData}><XAxis dataKey="name"/><YAxis/><Tooltip/><Legend/><Bar dataKey="qty"/></BarChart>
      </ResponsiveContainer>
    </div>
    <div style={{marginTop:12}}>
      <Button variant="outlined" onClick={downloadPdf} sx={{mr:2}}>PDF İndir</Button>
      <Button variant="outlined" onClick={downloadExcel}>Excel İndir</Button>
    </div>
  </CardContent></Card>);
}
