export const METRICA_ID = 114796524

declare global {
  interface Window {
    ym?: (counterId: number, action: string, ...args: unknown[]) => void
  }
}

export function reachGoal(goal: string) {
  window.ym?.(METRICA_ID, 'reachGoal', goal)
}
