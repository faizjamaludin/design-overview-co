/* eslint-disable @typescript-eslint/no-unused-vars */
// Sample stand-in for the docs previews. Not the ConstructOS service: no network calls, made-up records.
export interface EditorConfig {
  documentServerUrl: string
  config: Record<string, unknown>
  token: string
}

export const documentsService = {
  editorConfig: async (_id: string, _mode: 'view' | 'edit'): Promise<{ data: unknown }> => {
    throw new Error('No document server in the docs')
  },
}
