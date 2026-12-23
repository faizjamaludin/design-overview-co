import { docPages } from '@/config/navigation'

/** Every component page, in sidebar order (A to Z). */
export const allComponents = docPages.filter((page) => page.section.id === 'components')
