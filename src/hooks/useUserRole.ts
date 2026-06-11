import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';

export type AppRole = 'admin' | 'moderator' | 'user';

export const useUserRole = () => {
  const { user } = useAuth();
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [isBanned, setIsBanned] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      if (!user) {
        if (!cancelled) {
          setRoles([]);
          setIsBanned(false);
          setLoading(false);
        }
        return;
      }
      setLoading(true);
      const [{ data: roleRows }, { data: banRow }] = await Promise.all([
        supabase.from('user_roles').select('role').eq('user_id', user.id),
        supabase
          .from('user_bans')
          .select('user_id')
          .eq('user_id', user.id)
          .maybeSingle(),
      ]);
      if (cancelled) return;
      setRoles((roleRows ?? []).map((r) => r.role as AppRole));
      setIsBanned(!!banRow);
      setLoading(false);
    };
    fetchData();
    return () => {
      cancelled = true;
    };
  }, [user]);

  return {
    roles,
    isAdmin: roles.includes('admin'),
    isModerator: roles.includes('moderator') || roles.includes('admin'),
    isBanned,
    loading,
  };
};
