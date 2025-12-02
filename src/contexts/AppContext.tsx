import React, { createContext, useContext, useState, ReactNode } from 'react';

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'member' | 'admin';
  avatar?: string;
  qrToken: string;
  subscriptionId?: string;
  createdAt: string;
}

export interface Subscription {
  id: string;
  memberId: string;
  planId: string;
  status: 'active' | 'inactive' | 'pending' | 'cancelled';
  startDate: string;
  endDate: string;
  autoRenew: boolean;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  currency: string;
  interval: 'monthly' | 'quarterly' | 'annual';
  features: string[];
}

export interface CheckInLog {
  id: string;
  memberId: string;
  memberName: string;
  action: 'in' | 'out';
  timestamp: string;
  location: string;
}

export interface Class {
  id: string;
  title: string;
  trainerId: string;
  trainerName: string;
  time: string;
  date: string;
  maxSlots: number;
  bookedSlots: number;
  description: string;
}

export interface Trainer {
  id: string;
  name: string;
  avatar: string;
  specialty: string;
  bio: string;
  rating: number;
}

export interface Booking {
  id: string;
  memberId: string;
  classId: string;
  className: string;
  timeslot: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  priority: 'low' | 'medium' | 'high';
}

export interface WorkoutLog {
  id: string;
  memberId: string;
  date: string;
  exercise: string;
  sets: number;
  reps: number;
  weight: number;
}

// Mock Data
const mockPlans: Plan[] = [
  {
    id: '1',
    name: 'Basic',
    price: 2999,
    currency: 'USD',
    interval: 'monthly',
    features: ['Access to gym floor', 'Locker access', 'Basic equipment', 'Mobile app access']
  },
  {
    id: '2',
    name: 'Premium',
    price: 4999,
    currency: 'USD',
    interval: 'monthly',
    features: ['All Basic features', 'Group classes', 'Sauna & steam room', '1 PT session/month', 'Nutrition guide']
  },
  {
    id: '3',
    name: 'Elite',
    price: 7999,
    currency: 'USD',
    interval: 'monthly',
    features: ['All Premium features', 'Unlimited PT sessions', 'Custom meal plans', '24/7 access', 'Guest passes']
  }
];

const mockTrainers: Trainer[] = [
  {
    id: '1',
    name: 'Marcus Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
    specialty: 'Strength Training',
    bio: 'Certified strength coach with 10+ years experience',
    rating: 4.9
  },
  {
    id: '2',
    name: 'Sarah Chen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    specialty: 'HIIT & Cardio',
    bio: 'High-intensity specialist and marathon runner',
    rating: 4.8
  },
  {
    id: '3',
    name: 'David Martinez',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    specialty: 'Yoga & Flexibility',
    bio: 'Yoga instructor and mobility expert',
    rating: 4.7
  }
];

const mockClasses: Class[] = [
  {
    id: '1',
    title: 'Morning Strength',
    trainerId: '1',
    trainerName: 'Marcus Johnson',
    time: '06:00',
    date: '2025-12-01',
    maxSlots: 15,
    bookedSlots: 12,
    description: 'Build strength and power with compound lifts'
  },
  {
    id: '2',
    title: 'HIIT Blast',
    trainerId: '2',
    trainerName: 'Sarah Chen',
    time: '18:00',
    date: '2025-12-01',
    maxSlots: 20,
    bookedSlots: 18,
    description: 'High-intensity cardio to burn maximum calories'
  },
  {
    id: '3',
    title: 'Yoga Flow',
    trainerId: '3',
    trainerName: 'David Martinez',
    time: '10:00',
    date: '2025-12-01',
    maxSlots: 12,
    bookedSlots: 8,
    description: 'Gentle flow for flexibility and relaxation'
  }
];

// Context
interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  plans: Plan[];
  trainers: Trainer[];
  classes: Class[];
  checkInLogs: CheckInLog[];
  checkinLogs: CheckInLog[]; // alias
  subscriptions: Subscription[];
  announcements: Announcement[];
  bookings: Booking[];
  workoutLogs: WorkoutLog[];
  members: User[];
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: any) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  
  const [members] = useState<User[]>([
    { id: 'member1', name: 'John Doe', email: 'john@example.com', phone: '+1234567890', role: 'member', qrToken: 'QR-ABC123', createdAt: '2025-01-15' },
    { id: 'member2', name: 'Jane Smith', email: 'jane@example.com', phone: '+1234567891', role: 'member', qrToken: 'QR-DEF456', createdAt: '2025-02-20' },
    { id: 'admin1', name: 'Admin User', email: 'admin@forgegym.com', phone: '+1234567892', role: 'admin', qrToken: 'QR-ADM001', createdAt: '2024-06-01' },
    { id: 'member3', name: 'Mike Johnson', email: 'mike@example.com', phone: '+1234567893', role: 'member', qrToken: 'QR-GHI789', createdAt: '2025-03-10' },
    { id: 'member4', name: 'Sarah Williams', email: 'sarah@example.com', phone: '+1234567894', role: 'member', qrToken: 'QR-JKL012', createdAt: '2025-04-05' },
  ]);

  const [checkInLogs] = useState<CheckInLog[]>([
    { id: '1', memberId: 'member1', memberName: 'John Doe', action: 'in', timestamp: new Date().toISOString(), location: 'Main Entrance' },
    { id: '2', memberId: 'member2', memberName: 'Jane Smith', action: 'in', timestamp: new Date(Date.now() - 3600000).toISOString(), location: 'Main Entrance' },
    { id: '3', memberId: 'member1', memberName: 'John Doe', action: 'out', timestamp: new Date(Date.now() - 7200000).toISOString(), location: 'Main Entrance' },
    { id: '4', memberId: 'member3', memberName: 'Mike Johnson', action: 'in', timestamp: new Date(Date.now() - 10800000).toISOString(), location: 'Side Entrance' },
    { id: '5', memberId: 'member4', memberName: 'Sarah Williams', action: 'in', timestamp: new Date(Date.now() - 14400000).toISOString(), location: 'Main Entrance' },
  ]);

  const [subscriptions] = useState<Subscription[]>([
    {
      id: 'sub1',
      memberId: 'member1',
      planId: '2',
      status: 'active',
      startDate: '2025-11-01',
      endDate: '2025-12-01',
      autoRenew: true
    }
  ]);

  const [announcements] = useState<Announcement[]>([
    {
      id: '1',
      title: 'New Equipment Arriving Soon!',
      message: 'We are excited to announce new cardio equipment arriving next week.',
      createdAt: new Date().toISOString(),
      priority: 'high'
    }
  ]);

  const [bookings] = useState<Booking[]>([
    {
      id: 'book1',
      memberId: 'member1',
      classId: '1',
      className: 'Morning Strength',
      timeslot: '2025-12-01 06:00',
      status: 'confirmed'
    }
  ]);

  const [workoutLogs] = useState<WorkoutLog[]>([
    {
      id: 'log1',
      memberId: 'member1',
      date: new Date().toISOString(),
      exercise: 'Bench Press',
      sets: 3,
      reps: 10,
      weight: 135
    }
  ]);

  const login = async (email: string, password: string) => {
    // Mock login
    const mockUser: User = {
      id: 'member1',
      name: 'John Doe',
      email: email,
      phone: '+1234567890',
      role: email.includes('admin') ? 'admin' : 'member',
      qrToken: 'QR-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      subscriptionId: 'sub1',
      createdAt: new Date().toISOString()
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const register = async (data: any) => {
    const mockUser: User = {
      id: 'member' + Math.random().toString(36).substr(2, 9),
      name: data.name,
      email: data.email,
      phone: data.phone || '',
      role: 'member',
      qrToken: 'QR-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      createdAt: new Date().toISOString()
    };
    setUser(mockUser);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        plans: mockPlans,
        trainers: mockTrainers,
        classes: mockClasses,
        checkInLogs,
        checkinLogs: checkInLogs,
        subscriptions,
        announcements,
        bookings,
        workoutLogs,
        members,
        login,
        logout,
        register
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};