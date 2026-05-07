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

  it('should set token and user', () => {
    const token = 'test-token';
    const user = { id: '1', email: 'test@example.com', name: 'Test User' };
    
    useAuthStore.getState().setToken(token);
    useAuthStore.getState().setUser(user);
    
    const state = useAuthStore.getState();
    expect(state.token).toBe(token);
    expect(state.user).toEqual(user);
  });

  it('should clear state on logout', () => {
    useAuthStore.getState().setToken('token');
    useAuthStore.getState().logout();
    
    const state = useAuthStore.getState();
    expect(state.token).toBeNull();
    expect(state.user).toBeNull();
  });
});
