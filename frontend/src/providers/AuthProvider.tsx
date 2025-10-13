/* eslint-disable @typescript-eslint/no-unused-vars */
import api from '@/lib/axios';
import { useAuth } from '@clerk/clerk-react';
import { useEffect, useId, useState } from 'react';
import { Loader } from 'lucide-react';
import { useAuthStore } from '@/stores/useAuthStore';
import { useChatStore } from '@/stores/useChatStore';

const updateApiToken = (token: string | null) => {
  if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  else delete api.defaults.headers.common['Authorization'];
};
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { getToken, userId } = useAuth();
  const { checkAdminStatus } = useAuthStore();

  const [loading, setLoading] = useState(true);
  const { initSocket, disconnectSocket } = useChatStore();

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = await getToken();
        updateApiToken(token);

        if (token) {
          await checkAdminStatus();
          // init socket

          if (userId) initSocket(userId);
        }
      } catch (error) {
        updateApiToken(null);
        console.log('Error in auth provider');
      } finally {
        setLoading(false);
      }
    };
    initAuth();

    // clean up
    return () => disconnectSocket();
  }, [checkAdminStatus, disconnectSocket, getToken, initSocket, userId]);

  if (loading)
    return (
      <div className='h-screen w-full flex items-center justify-center'>
        <Loader className='size-8 text-emerald-500 animate-spin' />
      </div>
    );

  return <div>{children}</div>;
};

export default AuthProvider;
