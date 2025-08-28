import React, { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Select, InputLabel, FormControl } from '@mui/material';
import FullCalendar from '@fullcalendar/react';
import { EventContentArg } from '@fullcalendar/core';
import interactionPlugin, { DateClickArg } from '@fullcalendar/interaction';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import { useRooms } from './RoomContext';

const BookingManagement: React.FC = () => {
  const { rooms } = useRooms(); // Lấy danh sách phòng học từ context
  const initialEvents = [
    { title: "Phòng A101", start: "2025-07-17T10:00:00", end: "2025-07-17T12:00:00" },
  ];
  const [events, setEvents] = useState(initialEvents);
  const [open, setOpen] = useState(false);
  const [newBooking, setNewBooking] = useState({
    title: '',
    start: '',
    end: '',
    selectedDate: ''
  });

  // Xử lý khi click vào một ngày trên lịch
  const handleDateClick = (arg: DateClickArg) => {
    const selectedDate = arg.dateStr; // Lấy ngày được chọn (YYYY-MM-DD)
    setNewBooking({ title: '', start: '', end: '', selectedDate });
    setOpen(true);
  };

  // Xử lý hiển thị nội dung sự kiện
  const eventContent = (arg: EventContentArg) => {
  const start = arg.event.start?.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  }) ?? '';

  const end = arg.event.end?.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  }) ?? '';

  return (
    <div>
      {arg.event.title}
      {start && end && ` – ${start} – ${end}`}
    </div>
  );
};

  // Xử lý thêm đặt phòng mới
  const handleAddBooking = () => {
    if (newBooking.title && newBooking.start && newBooking.end) {
      const startDateTime = `${newBooking.selectedDate}T${newBooking.start}`;
      const endDateTime = `${newBooking.selectedDate}T${newBooking.end}`;
      setEvents([...events, { title: newBooking.title, start: startDateTime, end: endDateTime }]);
      setOpen(false);
      setNewBooking({ title: '', start: '', end: '', selectedDate: '' });
    }
  };

  return (
    <div className="p-5 ml-64">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        height={600}
        events={events}
        eventContent={eventContent}
        dateClick={handleDateClick}
      />
      <Button variant="contained" color="primary" style={{ marginTop: 16 }} onClick={() => setOpen(true)}>Đặt Phòng</Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Đặt Phòng</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="normal">
            <InputLabel>Phòng học</InputLabel>
            <Select
              value={newBooking.title}
              onChange={e => setNewBooking({ ...newBooking, title: e.target.value })}
            >
              {rooms.map(room => (
                <MenuItem key={room.id} value={room.code}>
                  {room.code} - {room.type} (Sức chứa: {room.capacity})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Ngày"
            fullWidth
            margin="normal"
            value={newBooking.selectedDate}
            disabled
          />
          <TextField
            label="Thời gian bắt đầu"
            fullWidth
            margin="normal"
            type="time"
            value={newBooking.start}
            onChange={e => setNewBooking({ ...newBooking, start: e.target.value })}
          />
          <TextField
            label="Thời gian kết thúc"
            fullWidth
            margin="normal"
            type="time"
            value={newBooking.end}
            onChange={e => setNewBooking({ ...newBooking, end: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Hủy</Button>
          <Button onClick={handleAddBooking} color="primary" disabled={!newBooking.title || !newBooking.start || !newBooking.end}>
            Lưu
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default BookingManagement;