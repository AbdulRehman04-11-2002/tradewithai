import { User } from '@/interfaces/interface';
import { UserRole } from '@/interfaces/enum';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'john.smith@tredora.io',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    profile: {
      id: '1',
      fullName: 'John Smith',
      role: 'ADMIN',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      userId: '1'
    }
  },
  {
    id: '2',
    email: 'sarah.johnson@tredora.io',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    profile: {
      id: '2',
      fullName: 'Sarah Johnson',
      role: 'USER',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      userId: '2'
    }
  },
  {
    id: '3',
    email: 'michael.chen@tredora.io',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    profile: {
      id: '3',
      fullName: 'Michael Chen',
      role: 'USER',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      userId: '3'
    }
  },
  {
    id: '4',
    email: 'emily.davis@tredora.io',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    profile: {
      id: '4',
      fullName: 'Emily Davis',
      role: 'ADMIN',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      userId: '4'
    }
  },
  {
    id: '5',
    email: 'david.wilson@tredora.io',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    profile: {
      id: '5',
      fullName: 'David Wilson',
      role: 'USER',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      userId: '5'
    }
  },
  {
    id: '6',
    email: 'lisa.anderson@tredora.io',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    profile: {
      id: '6',
      fullName: 'Lisa Anderson',
      role: 'USER',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      userId: '6'
    }
  }
];
