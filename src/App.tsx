import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Switch, Link } from 'react-router-dom';
import { 
  AppBar, Toolbar, Typography, IconButton, Grid, Paper, Button, 
  Table, TableBody, TableCell, TableHead, TableRow, TextField, Dialog, DialogTitle, DialogContent, DialogActions 
} from '@mui/material';
import { 
  Dashboard as DashboardIcon, MeetingRoom, Event, Devices, Build, 
  Security, Inventory, ThreeDRotation, Report, AccountCircle 
} from '@mui/icons-material';
import * as THREE from 'three';
import { RoomProvider } from './RoomContext';
import RoomManagement from './RoomManagement';
import BookingManagement from './BookingManagement';
import EquipmentManagement from './EquipmentManagement';
import MaintenanceManagement from './MaintenanceManagement';
import InventoryManagement from './InventoryManagement';

const Sidebar: React.FC = () => (
  <div className="w-64 bg-gray-100 h-screen fixed">
    <nav>
      <ul className="list-none p-0">
        <li className="p-2"><Link to="/" className="flex items-center"><DashboardIcon /> Dashboard</Link></li>
        <li className="p-2"><Link to="/rooms" className="flex items-center"><MeetingRoom /> Quản lý Phòng học</Link></li>
        <li className="p-2"><Link to="/bookings" className="flex items-center"><Event /> Đặt Phòng</Link></li>
        <li className="p-2"><Link to="/equipment" className="flex items-center"><Devices /> Quản lý Thiết bị</Link></li>
        <li className="p-2"><Link to="/maintenance" className="flex items-center"><Build /> Quản lý Bảo trì</Link></li>
        <li className="p-2"><Link to="/security" className="flex items-center"><Security /> Quản lý An ninh</Link></li>
        <li className="p-2"><Link to="/inventory" className="flex items-center"><Inventory /> Quản lý Kho vật tư</Link></li>
        <li className="p-2"><Link to="/3d-model" className="flex items-center"><ThreeDRotation /> Mô hình 3D</Link></li>
        <li className="p-2"><Link to="/reports" className="flex items-center"><Report /> Báo cáo và Tra cứu</Link></li>
      </ul>
    </nav>
  </div>
);

const TopBar: React.FC = () => (
  <AppBar position="static" style={{ backgroundColor: '#1976d2' }}>
    <Toolbar>
      <Typography variant="h6" style={{ flexGrow: 1 }}>
        Hệ thống Quản lý Tòa nhà UIT
      </Typography>
      <IconButton color="inherit">
        <AccountCircle />
      </IconButton>
    </Toolbar>
  </AppBar>
);

const Dashboard: React.FC = () => (
  <div className="p-5 ml-64">
    <Grid container spacing={3}>
      {[
        { title: "Đặt phòng hôm nay", value: 5 },
        { title: "Yêu cầu bảo trì đang chờ", value: 2 },
        { title: "Cảnh báo tồn kho thấp", value: 3 },
        { title: "Sự cố an ninh gần đây", value: 1 }
      ].map((item, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
          <Paper style={{ padding: 16 }}>
            <Typography variant="h6">{item.title}</Typography>
            <Typography variant="h4">{item.value}</Typography>
            <Button variant="contained" color="primary" style={{ marginTop: 8 }}>Xem thêm</Button>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </div>
);

const SecurityManagement: React.FC = () => {
  const initialIncidents = [
    { id: 1, type: 'Truy cập trái phép', location: 'Hành lang tầng 4', date: '2025-07-17' },
  ];
  const [incidents, setIncidents] = useState(initialIncidents);
  const [open, setOpen] = useState(false);
  const [newIncident, setNewIncident] = useState({ type: '', location: '', date: '' });

  const handleAddIncident = () => {
    setIncidents([...incidents, { id: incidents.length + 1, ...newIncident }]);
    setOpen(false);
    setNewIncident({ type: '', location: '', date: '' });
  };

  return (
    <div className="p-5 ml-64">
      <TextField label="Tìm kiếm sự cố" variant="outlined" style={{ marginBottom: 16, width: '100%' }} />
      <Button variant="contained" color="primary" style={{ marginBottom: 16 }} onClick={() => setOpen(true)}>Ghi nhận Sự cố</Button>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Loại sự cố</TableCell>
            <TableCell>Vị trí</TableCell>
            <TableCell>Ngày</TableCell>
            <TableCell>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {incidents.map(incident => (
            <TableRow key={incident.id}>
              <TableCell>{incident.type}</TableCell>
              <TableCell>{incident.location}</TableCell>
              <TableCell>{incident.date}</TableCell>
              <TableCell>
                <Button color="primary">Sửa</Button>
                <Button color="secondary" onClick={() => setIncidents(incidents.filter(i => i.id !== incident.id))}>Xóa</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Ghi nhận Sự cố An ninh</DialogTitle>
        <DialogContent>
          <TextField label="Loại sự cố" fullWidth margin="normal" value={newIncident.type} onChange={e => setNewIncident({ ...newIncident, type: e.target.value })} />
          <TextField label="Vị trí" fullWidth margin="normal" value={newIncident.location} onChange={e => setNewIncident({ ...newIncident, location: e.target.value })} />
          <TextField label="Ngày" fullWidth margin="normal" type="date" value={newIncident.date} onChange={e => setNewIncident({ ...newIncident, date: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Hủy</Button>
          <Button onClick={handleAddIncident} color="primary">Lưu</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

const ThreeDModel: React.FC = () => {
  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / (window.innerHeight - 64), 0.1, 1000);
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth - 256, window.innerHeight - 64);
    const container = document.getElementById('three-container');
    if (container) container.appendChild(renderer.domElement);

    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    const roomGeometry = new THREE.BoxGeometry(2, 2, 2);
    const roomMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const room = new THREE.Mesh(roomGeometry, roomMaterial);
    room.position.set(3, 0, 0);
    scene.add(room);

    camera.position.z = 5;

    const animate = () => {
      requestAnimationFrame(animate);
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      if (container && container.firstChild) container.removeChild(container.firstChild);
    };
  }, []);
  return <div id="three-container" style={{ marginLeft: 256, height: 'calc(100vh - 64px)' }} />;
};

const ReportManagement: React.FC = () => {
  const reports = [
    { id: 1, type: 'Sử dụng phòng học', period: 'Tháng 7/2025', value: '10 lượt' },
  ];
  return (
    <div className="p-5 ml-64">
      <TextField label="Tìm kiếm báo cáo" variant="outlined" style={{ marginBottom: 16, width: '100%' }} />
      <Button variant="contained" color="primary" style={{ marginBottom: 16 }}>Tạo Báo cáo</Button>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Loại báo cáo</TableCell>
            <TableCell>Thời kỳ</TableCell>
            <TableCell>Giá trị</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {reports.map(report => (
            <TableRow key={report.id}>
              <TableCell>{report.type}</TableCell>
              <TableCell>{report.period}</TableCell>
              <TableCell>{report.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

const App: React.FC = () => (
  <BrowserRouter>
    <RoomProvider>
      <div className="flex">
        <Sidebar />
        <div style={{ flexGrow: 1 }}>
          <TopBar />
          <Switch>
            <Route exact path="/" component={Dashboard} />
            <Route path="/rooms" component={RoomManagement} />
            <Route path="/bookings" component={BookingManagement} />
            <Route path="/equipment" component={EquipmentManagement} />
            <Route path="/maintenance" component={MaintenanceManagement} />
            <Route path="/security" component={SecurityManagement} />
            <Route path="/inventory" component={InventoryManagement} />
            <Route path="/3d-model" component={ThreeDModel} />
            <Route path="/reports" component={ReportManagement} />
          </Switch>
        </div>
      </div>
    </RoomProvider>
  </BrowserRouter>
);

export default App;