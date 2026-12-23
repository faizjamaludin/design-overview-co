/* eslint-disable @typescript-eslint/no-unused-vars */
// Sample stand-in for the docs previews. Not the ConstructOS service: no network calls, made-up records.
export const documentTemplatesService = {
  editorConfig: async (_id: string): Promise<{ data: unknown }> => {
    throw new Error('No document server in the docs')
  },
}
