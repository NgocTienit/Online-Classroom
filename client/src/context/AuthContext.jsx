
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import {
  loginUser,
  registerUser,
  getCurrentUser,
  logoutUser
} from '../services/authService';

const AuthContext = createContext(null);

// Chuẩn hóa dữ liệu trả về từ API
const getPayload = (response) => {
  return response?.data?.data || response?.data || response;
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Kiểm tra trạng thái đăng nhập khi mở website
  useEffect(() => {
    const checkLogin = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await getCurrentUser();
        const payload = getPayload(response);

        const userData = payload?.user || payload;

        if (!userData?._id && !userData?.id) {
          throw new Error('Không lấy được thông tin tài khoản.');
        }

        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
      } catch (error) {
        logoutUser();
        localStorage.removeItem('user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkLogin();
  }, []);

  // Đăng nhập
  const login = async (email, password) => {
    const response = await loginUser(email, password);
    const payload = getPayload(response);

    const token = payload?.token;
    const userData = payload?.user;

    if (!token) {
      throw new Error('Máy chủ không trả về token đăng nhập.');
    }

    if (!userData) {
      throw new Error('Máy chủ không trả về thông tin tài khoản.');
    }

    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));

    // Cập nhật trạng thái đăng nhập của React
    setUser(userData);

    return userData;
  };

  // Đăng ký
  const register = async (userData) => {
    return await registerUser(userData);
  };

  // Đăng xuất
  const logout = () => {
    logoutUser();
    localStorage.removeItem('user');
    setUser(null);
  };

  // Cập nhật thông tin tài khoản
  const updateUser = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateUser,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const AuthProviderExport = AuthProvider;
export { AuthProvider };

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth phải được sử dụng bên trong AuthProvider'
    );
  }

  return context;
};
