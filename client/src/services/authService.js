
import { apiRequest } from './api';

// Đăng ký tài khoản
export const registerUser = (userData) => {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  });
};

// Đăng nhập
export const loginUser = (email, password) => {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
};

// Lấy thông tin tài khoản đang đăng nhập
export const getCurrentUser = () => {
  return apiRequest('/auth/me');
};

// Đăng xuất
export const logoutUser = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
