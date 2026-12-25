export interface LocalAccount {
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

const ACCOUNT_KEY = 'mission_khaki_account';
const SESSION_KEY = 'mission_khaki_session';

async function hashPassword(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export function getLocalAccount(): LocalAccount | null {
  try {
    const raw = localStorage.getItem(ACCOUNT_KEY);
    return raw ? JSON.parse(raw) as LocalAccount : null;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  const account = getLocalAccount();
  return Boolean(account && localStorage.getItem(SESSION_KEY) === account.email);
}

export async function createLocalAccount(name: string, email: string, password: string): Promise<LocalAccount> {
  const account: LocalAccount = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
  localStorage.setItem(SESSION_KEY, account.email);
  return account;
}

export async function signIn(email: string, password: string): Promise<LocalAccount | null> {
  const account = getLocalAccount();
  if (!account) return null;
  if (account.email !== email.trim().toLowerCase()) return null;
  if (account.passwordHash !== await hashPassword(password)) return null;
  localStorage.setItem(SESSION_KEY, account.email);
  return account;
}

export function signOut(): void {
  localStorage.removeItem(SESSION_KEY);
}
