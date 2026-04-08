import { useState, useEffect, useCallback, useMemo } from 'react';

import UserNavbar from '../components/Navbar';

import axiosInstance from '../lib/axios';
import toast from 'react-hot-toast';
import Sidebar from '../components/Sidebar';

// Move constants outside component to prevent recreation

export default function Workspace() {


  // Memoize all functions to prevent recreation on every render
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
    </div>
  );
}