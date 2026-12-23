import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist', 'src/components/{ui,shared,access-levels}', 'src/hooks/{useFieldDraft,useOnlineStatus,draftScope}.ts', 'src/lib/{errors,onlyoffice,url}.ts', 'src/components/{layout/{Topbar,Sidebar,MobileNavDrawer}.tsx,crm/**}']) /* copied from constructos-fe, kept unchanged */,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
])
