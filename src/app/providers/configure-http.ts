import { configureHttpAuth } from '@/shared/api/http';
import { useAuthStore } from '@/features/auth';
import { authApi } from '@/features/auth';

// Called once at app startup — wires token management into the HTTP client
configureHttpAuth({
  getToken: () => useAuthStore.getState().accessToken,

  refreshTokens: async () => {
    const { refreshToken, setTokens, logout } = useAuthStore.getState();
    if (!refreshToken) {
      logout();
      return null;
    }
    try {
      const tokens = await authApi.refresh(refreshToken);
      setTokens(tokens.accessToken, tokens.refreshToken);
      return tokens.accessToken;
    } catch {
      logout();
      return null;
    }
  },

  onLogout: () => useAuthStore.getState().logout(),
});
