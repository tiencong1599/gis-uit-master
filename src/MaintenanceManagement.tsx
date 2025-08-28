import React, { useState } from 'react';
import {
  TextField, Button, Table, TableBody, TableCell, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';

interface MaintenanceRequest {
  id: number;
  equipment: string;
  issue: string;
  location: string;
  date: string;
}

const MaintenanceManagement: React.FC = () => {
  const [requests, setRequests] = useState<MaintenanceRequest[]>([
    { id: 1, equipment: 'E001', issue: 'Hỏng đèn', location: 'Phòng A101', date: '2025-07-17' },
  ]);

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Omit<MaintenanceRequest, 'id'>>({
    equipment: '', issue: '', location: '', date: ''
  });

  /* ───── mở dialog ───── */
  const openAdd = () => {
    setEditingId(null);
    setForm({ equipment: '', issue: '', location: '', date: '' });
    setOpen(true);
  };
  const openEdit = (r: MaintenanceRequest) => {
    setEditingId(r.id);
    setForm({ equipment: r.equipment, issue: r.issue, location: r.location, date: r.date });
    setOpen(true);
  };

  /* ───── lưu ───── */
  const save = () => {
    if (editingId === null) {
      setRequests([...requests, { id: requests.length + 1, ...form }]);
    } else {
      setRequests(requests.map(r => (r.id === editingId ? { ...r, ...form } : r)));
    }
    setOpen(false);
  };

  /* ───── xoá ───── */
  const remove = (id: number) => setRequests(requests.filter(r => r.id !== id));

  return (
    <div className="p-5 ml-64">
      <Button variant="contained" color="primary" onClick={openAdd}>Lập Phiếu Yêu cầu</Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Thiết bị</TableCell>
            <TableCell>Sự cố</TableCell>
            <TableCell>Vị trí</TableCell>
            <TableCell>Ngày</TableCell>
            <TableCell>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {requests.map(r => (
            <TableRow key={r.id}>
              <TableCell>{r.equipment}</TableCell>
              <TableCell>{r.issue}</TableCell>
              <TableCell>{r.location}</TableCell>
              <TableCell>{r.date}</TableCell>
              <TableCell>
                <Button onClick={() => openEdit(r)}>Sửa</Button>
                <Button color="secondary" onClick={() => remove(r.id)}>Xóa</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{editingId ? 'Cập nhật Phiếu Bảo trì' : 'Lập Phiếu Bảo trì'}</DialogTitle>
        <DialogContent>
          <TextField label="Thiết bị" fullWidth margin="normal"
                     value={form.equipment}
                     onChange={e => setForm({ ...form, equipment: e.target.value })} />
          <TextField label="Sự cố" fullWidth margin="normal"
                     value={form.issue}
                     onChange={e => setForm({ ...form, issue: e.target.value })} />
          <TextField label="Vị trí" fullWidth margin="normal"
                     value={form.location}
                     onChange={e => setForm({ ...form, location: e.target.value })} />
          <TextField label="Ngày" type="date" fullWidth margin="normal"
                     value={form.date}
                     onChange={e => setForm({ ...form, date: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Hủy</Button>
          <Button onClick={save} color="primary">Lưu</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default MaintenanceManagement;
