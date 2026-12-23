// Sample stand-in for the layout previews. Not the ConstructOS code.
const state = {
  user: { name: 'Aina Rahman', role: 'Admin', email: 'aina@example.com', avatarUrl: undefined as string | undefined },
  clearAuth: () => {},
}
export const useAuthStore = () => state
