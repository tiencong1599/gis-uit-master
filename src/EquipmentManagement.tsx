import React, { useState } from 'react';
import {
  TextField, Button, Table, TableBody, TableCell, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';

interface Equipment {
  id: number;
  code: string;
  type: string;
  location: string;
  installationDate: string;
}

const EquipmentManagement: React.FC = () => {
  const [equipments, setEquipments] = useState<Equipment[]>([
    { id: 1, code: 'E001', type: 'Máy chiếu', location: 'Phòng A101', installationDate: '2020-01-01' }
  ]);

  /* ---------- state cho Dialog ---------- */
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<Equipment, 'id'>>({
    code: '', type: '', location: '', installationDate: ''
  });

  /* ---------- mở dialog thêm / sửa ---------- */
  const openAdd = () => {
    setEditingId(null);
    setForm({ code: '', type: '', location: '', installationDate: '' });
    setOpen(true);
  };

  const openEdit = (eq: Equipment) => {
    setEditingId(eq.id);
    setForm({ code: eq.code, type: eq.type, location: eq.location, installationDate: eq.installationDate });
    setOpen(true);
  };

  /* ---------- lưu (thêm hoặc cập nhật) ---------- */
  const save = () => {
    if (editingId === null) {
      // thêm mới
      setEquipments([...equipments, { id: equipments.length + 1, ...form }]);
    } else {
      // cập nhật
      setEquipments(
        equipments.map(e => (e.id === editingId ? { ...e, ...form } : e))
      );
    }
    setOpen(false);
  };

  /* ---------- xoá ---------- */
  const remove = (id: number) =>
    setEquipments(equipments.filter(e => e.id !== id));

  /* ---------- render ---------- */
  return (
    <div className="p-5 ml-64">
      <Button variant="contained" color="primary" onClick={openAdd}>
        Thêm Thiết bị
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Mã</TableCell>
            <TableCell>Loại</TableCell>
            <TableCell>Vị trí</TableCell>
            <TableCell>Ngày lắp</TableCell>
            <TableCell>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {equipments.map(eq => (
            <TableRow key={eq.id}>
              <TableCell>{eq.code}</TableCell>
              <TableCell>{eq.type}</TableCell>
              <TableCell>{eq.location}</TableCell>
              <TableCell>{eq.installationDate}</TableCell>
              <TableCell>
                <Button onClick={() => openEdit(eq)}>Sửa</Button>
                <Button color="secondary" onClick={() => remove(eq.id)}>Xóa</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{editingId ? 'Cập nhật Thiết bị' : 'Thêm Thiết bị'}</DialogTitle>
        <DialogContent>
          <TextField label="Mã"       fullWidth margin="normal" value={form.code}
                     onChange={e => setForm({ ...form, code: e.target.value })} />
          <TextField label="Loại"     fullWidth margin="normal" value={form.type}
                     onChange={e => setForm({ ...form, type: e.target.value })} />
          <TextField label="Vị trí"   fullWidth margin="normal" value={form.location}
                     onChange={e => setForm({ ...form, location: e.target.value })} />
          <TextField label="Ngày lắp" type="date" fullWidth margin="normal"
                     value={form.installationDate}
                     onChange={e => setForm({ ...form, installationDate: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Hủy</Button>
          <Button onClick={save} color="primary">Lưu</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default EquipmentManagement;
