import '@testing-library/jest-dom';
import React from 'react';

// Mock React Icons
jest.mock('react-icons/io5', () => ({
  IoCloseOutline: () => React.createElement('div', { 'data-testid': 'close-icon' }, 'Close'),
  IoShieldCheckmarkOutline: () => React.createElement('div', { 'data-testid': 'shield-icon' }, 'Shield'),
}));

jest.mock('react-icons/gi', () => ({
  GiSandsOfTime: () => React.createElement('div', { 'data-testid': 'sands-icon' }, 'Sands'),
}));

jest.mock('react-icons/fa6', () => ({
  FaCheck: () => React.createElement('div', { 'data-testid': 'check-icon' }, 'Check'),
  FaRegCirclePlay: () => React.createElement('div', { 'data-testid': 'circle-play-icon' }, 'Circle Play'),
}));

jest.mock('react-icons/fa', () => ({
  FaFileAlt: () => React.createElement('div', { 'data-testid': 'file-icon' }, 'File'),
  FaUniversity: () => React.createElement('div', { 'data-testid': 'university-icon' }, 'University'),
  FaCopy: () => React.createElement('div', { 'data-testid': 'copy-icon' }, 'Copy'),
  FaRecycle: () => React.createElement('div', { 'data-testid': 'recycle-icon' }, 'Recycle'),
  FaPlay: () => React.createElement('div', { 'data-testid': 'play-icon' }, 'Play'),
}));

// Mock Next.js router
jest.mock('next/router', () => ({
  useRouter() {
    return {
      route: '/',
      pathname: '/',
      query: {},
      asPath: '/',
      push: jest.fn(),
      pop: jest.fn(),
      reload: jest.fn(),
      back: jest.fn(),
      prefetch: jest.fn().mockResolvedValue(undefined),
      beforePopState: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
        emit: jest.fn(),
      },
      isFallback: false,
    };
  },
}));

// Mock Next.js navigation
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
    };
  },
  useSearchParams() {
    return new URLSearchParams();
  },
  usePathname() {
    return '/';
  },
}));

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    const { src, alt, ...rest } = props;
    return { type: 'img', props: { src, alt, ...rest } };
  },
}));

// Mock Next.js Link component
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => 
    React.createElement('a', { href, ...props }, children),
}));

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock IntersectionObserver
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock ResizeObserver
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock scrollIntoView
Element.prototype.scrollIntoView = jest.fn();

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});