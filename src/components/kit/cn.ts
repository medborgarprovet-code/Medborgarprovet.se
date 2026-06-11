export type ClassValue = string | false | null | undefined;

/** Minimal class-name joiner for NativeWind (later classes win on conflicts). */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(' ');
}
