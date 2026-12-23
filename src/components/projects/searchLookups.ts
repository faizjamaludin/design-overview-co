// Sample stand-in for the docs previews. Not the ConstructOS service: no network calls, made-up records.
const clients = [
  { id: 'c1', label: 'Sample Holdings', sublabel: 'Aina · 012-000 0001' },
  { id: 'c2', label: 'Demo Logistics', sublabel: 'Kumar · 012-000 0002' },
  { id: 'c3', label: 'Example Development', sublabel: 'Wei · 012-000 0003' },
]

export async function searchClientProfiles(query: string): Promise<{ id: string; label: string; sublabel?: string }[]> {
  const q = query.toLowerCase()
  return clients.filter((c) => c.label.toLowerCase().includes(q))
}
