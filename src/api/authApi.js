import axiosClient from './axiosClient';

const authApi = {
  login: async (username, password, rememberMe = false) => {
    const response = await axiosClient.post('/auth/login', {
      username,
      password,
      rememberMe,
    });
    return response.data; // This is the Bearer token string
  },

  signUp: async (userName, email, password, confirmPassword, fullName) => {
    const response = await axiosClient.post('/users/sign-up', {
      userName,
      email,
      password,
      confirmPassword,
      fullName,
    });
    return response.data;
  },

  test: async () => {
    const response = await axiosClient.get('/test');
    return response.data;
  },

  logout: async () => {
    const response = await axiosClient.post('/auth/logout');
    return response.data;
  },
};

export default authApi;
