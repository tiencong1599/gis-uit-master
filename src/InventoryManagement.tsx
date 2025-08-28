import React, { useState } from 'react';
import {
  TextField, Button, Table, TableBody, TableCell, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';

interface InventoryItem {
  id: number;
  code: string;
  type: string;
  quantity: number;
  location: string;
}

const InventoryManagement: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>([
    { id: 1, code: 'I001', type: 'Bóng đèn', quantity: 10, location: 'Kho A' },
  ]);

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<InventoryItem, 'id'>>({
    code: '', type: '', quantity: 0, location: ''
  });

  const openAdd = () => {
    setEditingId(null);
    setForm({ code: '', type: '', quantity: 0, location: '' });
    setOpen(true);
  };
  const openEdit = (item: InventoryItem) => {
    setEditingId(item.id);
    setForm({ code: item.code, type: item.type, quantity: item.quantity, location: item.location });
    setOpen(true);
  };

  const save = () => {
    const parsedQty = Number(form.quantity);
    if (editingId === null) {
      setItems([...items, { id: items.length + 1, ...form, quantity: parsedQty }]);
    } else {
      setItems(items.map(i => (i.id === editingId ? { ...i, ...form, quantity: parsedQty } : i)));
    }
    setOpen(false);
  };

  const remove = (id: number) => setItems(items.filter(i => i.id !== id));

  return (
    <div className="p-5 ml-64">
      <Button variant="contained" color="primary" onClick={openAdd}>Thêm Vật tư</Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Mã</TableCell>
            <TableCell>Loại</TableCell>
            <TableCell>Số lượng</TableCell>
            <TableCell>Vị trí</TableCell>
            <TableCell>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map(i => (
            <TableRow key={i.id}>
              <TableCell>{i.code}</TableCell>
              <TableCell>{i.type}</TableCell>
              <TableCell>{i.quantity}</TableCell>
              <TableCell>{i.location}</TableCell>
              <TableCell>
                <Button onClick={() => openEdit(i)}>Sửa</Button>
                <Button color="secondary" onClick={() => remove(i.id)}>Xóa</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{editingId ? 'Cập nhật Vật tư' : 'Thêm Vật tư'}</DialogTitle>
        <DialogContent>
          <TextField label="Mã" fullWidth margin="normal"
                     value={form.code}
                     onChange={e => setForm({ ...form, code: e.target.value })} />
          <TextField label="Loại" fullWidth margin="normal"
                     value={form.type}
                     onChange={e => setForm({ ...form, type: e.target.value })} />
          <TextField label="Số lượng" type="number" fullWidth margin="normal"
                     value={form.quantity}
                     onChange={e => setForm({ ...form, quantity: Number(e.target.value) })} />
          <TextField label="Vị trí" fullWidth margin="normal"
                     value={form.location}
                     onChange={e => setForm({ ...form, location: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Hủy</Button>
          <Button onClick={save} color="primary">Lưu</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default InventoryManagement;
