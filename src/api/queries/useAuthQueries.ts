import { useMutation } from "@tanstack/react-query";
import axiosClient from '../axiosClient'
import type { ISignup } from '../../types/signup';

const useAuthQueries = () => {
  const initialToken = async () => {
    const response = await axiosClient.get('/Antiforgery/token')
    return response.data
  }

  const useLogin = () => {
    return useMutation({
      mutationFn: async (credentials: { phone?: string; email?: string; password: string }) => {
        const response = await axiosClient.post('/Users/Login', credentials, {
          headers: {
            'Content-Type': 'application/json'
          }
        });
        return response.data;
      }
    });
  }

  const register = async (user: ISignup) => {
    const response = await axiosClient.post('/Users/Register', user)
    return response.data
  }

  const logout = async () => {
    const response = await axiosClient.post('/Users/Logout')
    return response.data
  }

  return { initialToken, useLogin, register, logout }
}

export default useAuthQueries