import type { BetaSignup, BetaSignupFormData } from "../types/betaSignup";

const STORAGE_KEY = "oche-beta-signups";

export function getBetaSignups(): BetaSignup[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as BetaSignup[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBetaSignup(data: BetaSignupFormData): BetaSignup {
  const signups = getBetaSignups();
  const newSignup: BetaSignup = {
    ...data,
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
  };

  // TODO: Integrate Supabase here.
  // Replace localStorage persistence with a Supabase insert, e.g.:
  // const { error } = await supabase.from('beta_signups').insert(newSignup)
  // Handle error/success and remove localStorage fallback once live.

  signups.push(newSignup);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(signups));
  return newSignup;
}
