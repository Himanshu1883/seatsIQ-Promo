export const LEAD_INTEREST_EVENT = "seatsiq:lead-interest";

export function emit(name: string, detail: string) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

