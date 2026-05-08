import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '../src/store/auth';

describe('Auth Store', () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  it('should initialize with no token and user', () => {
    const state = useAuthStore.getState();
    expect(state.token).toBeNull();
    expect(state.user).toBeNull();
  });

  it('should set auth state', () => {
    const token = 'fake-token';
    const user = { id: '1', email: 'test@example.com', name: 'Test User' };

    useAuthStore.getState().setAuth(token, user);

    expect(useAuthStore.getState().token).toBe(token);
    expect(useAuthStore.getState().user).toEqual(user);
  });

  it('should clear state on logout', () => {
    useAuthStore.getState().setAuth('token', { id: '1', email: 'a@b.com', name: 'N' });
    useAuthStore.getState().logout();

    expect(useAuthStore.getState().token).toBeNull();
    expect(useAuthStore.getState().user).toBeNull();
  });
});
