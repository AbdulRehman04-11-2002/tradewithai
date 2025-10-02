import { User } from '@/interfaces/interface';
import { UserRole } from '@/interfaces/enum';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Smith',
    username: 'john.smith',
    email: 'john.smith@tredora.io',
    password: 'password123',
    role: UserRole.ADMIN,
    status: 'Active',
    accessToken: 'token123',
    refreshToken: 'refresh123'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    username: 'sarah.johnson',
    email: 'sarah.johnson@tredora.io',
    password: 'password123',
    role: UserRole.USER,
    status: 'Active',
    accessToken: 'token456',
    refreshToken: 'refresh456'
  },
  {
    id: '3',
    name: 'Michael Chen',
    username: 'michael.chen',
    email: 'michael.chen@tredora.io',
    password: 'password123',
    role: UserRole.USER,
    status: 'Active',
    accessToken: 'token789',
    refreshToken: 'refresh789'
  },
  {
    id: '4',
    name: 'Emily Davis',
    username: 'emily.davis',
    email: 'emily.davis@tredora.io',
    password: 'password123',
    role: UserRole.ADMIN,
    status: 'Active',
    accessToken: 'token101',
    refreshToken: 'refresh101'
  },
  {
    id: '5',
    name: 'David Wilson',
    username: 'david.wilson',
    email: 'david.wilson@tredora.io',
    password: 'password123',
    role: UserRole.USER,
    status: 'Active',
    accessToken: 'token202',
    refreshToken: 'refresh202'
  },
  {
    id: '6',
    name: 'Lisa Anderson',
    username: 'lisa.anderson',
    email: 'lisa.anderson@tredora.io',
    password: 'password123',
    role: UserRole.USER,
    status: 'Active',
    accessToken: 'token303',
    refreshToken: 'refresh303'
  }
];
