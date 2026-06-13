export type UserRole = 'admin' | 'agent' | 'customer';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  agentId?: string;
  customerId?: string;
};

export const MOCK_USERS: AuthUser[] = [
  { id: 'U1', name: 'Kofi Mensah',  email: 'admin@xyz.com',    role: 'admin' },
  { id: 'U2', name: 'Ama Owusu',    email: 'agent@xyz.com',    role: 'agent',    agentId: 'A1' },
  { id: 'U3', name: 'Kwame Asante', email: 'customer@xyz.com', role: 'customer', customerId: 'C1' },
];

export function mockLogin(email: string, _password: string): AuthUser | null {
  const user = MOCK_USERS.find(
    u => u.email.toLowerCase() === email.trim().toLowerCase()
  );
  if (!user) return null;
  if (typeof window !== 'undefined') {
    localStorage.setItem('xyz_user', JSON.stringify(user));
  }
  return user;
}

export function getCurrentUser(): AuthUser | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem('xyz_user');
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function logout(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('xyz_user');
  }
}

export function getRedirectPath(role: UserRole): string {
  switch (role) {
    case 'admin':    return '/admin/dashboard';
    case 'agent':    return '/agent/dashboard';
    case 'customer': return '/customer/dashboard';
  }
}
