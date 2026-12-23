/* eslint-disable @typescript-eslint/no-unused-vars */
// Sample stand-in for the docs previews. Not the ConstructOS service: no network calls, made-up records.
const wait = () => new Promise((resolve) => setTimeout(resolve, 200))
const reply = async <T>(data: T) => {
  await wait()
  return { data: { success: true, data } }
}

export const projectsService = {
  getAll: (_params: { pageSize: number }) =>
    reply([
      { id: 'p1', projectName: 'Sample Tower A', projectCode: 'PRJ-2026-0001', clientName: 'Sample Holdings' },
      { id: 'p2', projectName: 'Sample Warehouse', projectCode: 'PRJ-2026-0002', clientName: 'Demo Logistics' },
      { id: 'p3', projectName: 'Sample School Block', projectCode: 'PRJ-2026-0003' },
    ]),
  create: (_data: unknown) => reply({ id: crypto.randomUUID() }),
}

export const profilesService = {
  create: (_data: unknown) => reply({ id: crypto.randomUUID() }),
}

const states = ['Johor', 'Kuala Lumpur', 'Penang', 'Perak', 'Selangor'].map((name) => ({ name }))
const byPrefix: Record<string, string> = { '10': 'Penang', '30': 'Perak', '40': 'Selangor', '50': 'Kuala Lumpur', '80': 'Johor' }

export const lookupsService = {
  getMalaysiaStates: (postcode?: string) => reply({ state: postcode ? (byPrefix[postcode.slice(0, 2)] ?? null) : null, states }),
}
