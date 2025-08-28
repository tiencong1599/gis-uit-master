// RoomManagement.tsx
import React, { useState } from 'react';
import {
  TextField, Button, Table, TableBody, TableCell, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import { useRooms } from './RoomContext';

const RoomManagement: React.FC = () => {
  const { rooms, setRooms } = useRooms();

  // ────────────────────────────────────────────────────────────
  // Thêm 2 state mới: roomBeingEdited & isEditMode
  // ────────────────────────────────────────────────────────────
  const [roomBeingEdited, setRoomBeingEdited] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [newRoom, setNewRoom] = useState({
    code: '',
    type: '',
    capacity: '',
    location: ''
  });

  /* --------------------- Thêm / Cập nhật -------------------- */
  const handleSaveRoom = () => {
    if (roomBeingEdited === null) {
      // Thêm mới
      setRooms([
        ...rooms,
        { id: rooms.length + 1, ...newRoom, capacity: parseInt(newRoom.capacity) }
      ]);
    } else {
      // Cập nhật
      setRooms(
        rooms.map(r =>
          r.id === roomBeingEdited
            ? { ...r, ...newRoom, capacity: parseInt(newRoom.capacity) }
            : r
        )
      );
    }
    handleCloseDialog();
  };

  /* ------------------------ Mở dialog ----------------------- */
  const handleAddClick = () => {
    setRoomBeingEdited(null);                // Chế độ thêm
    setNewRoom({ code: '', type: '', capacity: '', location: '' });
    setOpen(true);
  };

  const handleEditClick = (roomId: number) => {
    const room = rooms.find(r => r.id === roomId)!;
    setRoomBeingEdited(roomId);              // Chế độ sửa
    setNewRoom({
      code: room.code,
      type: room.type,
      capacity: room.capacity.toString(),
      location: room.location
    });
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setNewRoom({ code: '', type: '', capacity: '', location: '' });
    setRoomBeingEdited(null);
  };

  return (
    <div className="p-5 ml-64">
      <TextField
        label="Tìm kiếm phòng học"
        variant="outlined"
        style={{ marginBottom: 16, width: '100%' }}
      />
      <Button
        variant="contained"
        color="primary"
        style={{ marginBottom: 16 }}
        onClick={handleAddClick}
      >
        Thêm Phòng học
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Mã phòng</TableCell>
            <TableCell>Loại phòng</TableCell>
            <TableCell>Sức chứa</TableCell>
            <TableCell>Vị trí</TableCell>
            <TableCell>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rooms.map(room => (
            <TableRow key={room.id}>
              <TableCell>{room.code}</TableCell>
              <TableCell>{room.type}</TableCell>
              <TableCell>{room.capacity}</TableCell>
              <TableCell>{room.location}</TableCell>
              <TableCell>
                <Button color="primary" onClick={() => handleEditClick(room.id)}>
                  Sửa
                </Button>
                <Button
                  color="secondary"
                  onClick={() => setRooms(rooms.filter(r => r.id !== room.id))}
                >
                  Xóa
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* ───────────── Dialog Thêm / Sửa ───────────── */}
      <Dialog open={open} onClose={handleCloseDialog}>
        <DialogTitle>{roomBeingEdited === null ? 'Thêm Phòng học' : 'Cập nhật Phòng học'}</DialogTitle>
        <DialogContent>
          <TextField
            label="Mã phòng"
            fullWidth
            margin="normal"
            value={newRoom.code}
            onChange={e => setNewRoom({ ...newRoom, code: e.target.value })}
          />
          <TextField
            label="Loại phòng"
            fullWidth
            margin="normal"
            value={newRoom.type}
            onChange={e => setNewRoom({ ...newRoom, type: e.target.value })}
          />
          <TextField
            label="Sức chứa"
            fullWidth
            margin="normal"
            value={newRoom.capacity}
            onChange={e => setNewRoom({ ...newRoom, capacity: e.target.value })}
          />
          <TextField
            label="Vị trí"
            fullWidth
            margin="normal"
            value={newRoom.location}
            onChange={e => setNewRoom({ ...newRoom, location: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Hủy</Button>
          <Button onClick={handleSaveRoom} color="primary">
            {roomBeingEdited === null ? 'Lưu' : 'Cập nhật'}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default RoomManagement;
