import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { ROUTES } from '@/shared/config/routes';
import { useAuthStore } from '../model/auth.store';

export function LogoutButton() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate(ROUTES.LOGIN);
  }

  return (
    <Button variant="ghost" size="sm" onClick={handleLogout}>
      <LogOut size={16} />
      Chiqish
    </Button>
  );
}
