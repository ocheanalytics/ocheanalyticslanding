export type AverageRange = "0-40" | "40-50" | "50-60" | "60-70" | "70+";

export type Experience =
  | "Casual Player"
  | "League Player"
  | "Tournament Player";

export interface BetaSignup {
  id: string;
  name: string;
  email: string;
  country: string;
  averageRange: AverageRange;
  experience: Experience;
  comments: string;
  submittedAt: string;
}

export interface BetaSignupFormData {
  name: string;
  email: string;
  country: string;
  averageRange: AverageRange;
  experience: Experience;
  comments: string;
}
