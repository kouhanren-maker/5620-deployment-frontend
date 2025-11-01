import { useMutation } from '@tanstack/react-query'
import { http, setToken } from '../api/http'
import { useAuthStore } from '../store/authStore'

export const useAuth = () => {
  const { user, isAuthenticated, login, logout, updateUser } = useAuthStore()
  

  const loginMutation = useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const response = await http.post('/login/', {
        email: credentials.email,
        password: credentials.password,
      })
      return response.data
    },
    onSuccess: (data) => {
      const role: string = String(data?.user?.role || '').toLowerCase()
      const mappedUser = {
        id: data.user.id,
        email: data.user.email,
        username: data.user.username ?? (data.user.email?.split?.('@')?.[0] ?? ''),
        userType: (role === 'merchant' ? 'merchant' : 'customer') as 'merchant' | 'customer',
      }
      setToken(data.token)
      login(mappedUser, data.token)
    },
  })

  const logoutMutation = useMutation({
    mutationFn: async () => {
      // Local-only logout since backend logout endpoint is not available
    },
    onSuccess: () => {
      setToken(null)
      logout()
    },
  })

  return {
    user,
    isAuthenticated,
    isLoading: false,
    error: undefined,
    login: loginMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    updateUser,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
  }
}
