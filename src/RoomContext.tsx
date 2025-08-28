import React, { createContext, useContext, useState } from 'react';

// Định nghĩa kiểu dữ liệu cho phòng học
interface Room {
  id: number;
  code: string;
  type: string;
  capacity: number;
  location: string;
}

// Định nghĩa kiểu dữ liệu cho context
interface RoomContextType {
  rooms: Room[];
  setRooms: React.Dispatch<React.SetStateAction<Room[]>>;
}

// Tạo context
const RoomContext = createContext<RoomContextType | undefined>(undefined);

// Hook để sử dụng context
export const useRooms = () => {
  const context = useContext(RoomContext);
  if (!context) {
    throw new Error('useRooms must be used within a RoomProvider');
  }
  return context;
};

// Provider để wrap ứng dụng
export const RoomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialRooms: Room[] = [
    { id: 1, code: 'A101', type: 'Phòng học', capacity: 50, location: 'Tầng 3, khu A' },
    { id: 2, code: 'B201', type: 'Phòng thí nghiệm', capacity: 30, location: 'Tầng 2, khu B' },
  ];

  const [rooms, setRooms] = useState<Room[]>(initialRooms);

  return (
    <RoomContext.Provider value={{ rooms, setRooms }}>
      {children}
    </RoomContext.Provider>
  );
};