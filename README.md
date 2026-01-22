# React + TypeScript + Vite

Este modelo fornece uma configuração mínima para fazer o React funcionar no Vite com HMR e algumas regras do ESLint.

Atualmente, dois plugins oficiais estão disponíveis:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) usa [Babel](https://babeljs.io/) (ou [oxc](https://oxc.rs) quando usado no [rolldown-vite](https://vite.dev/guide/rolldown)) para atualização rápida.
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) usa [SWC](https://swc.rs/) para atualização rápida.

## React Compiler

O React Compiler não está habilitado neste modelo devido ao seu impacto no desempenho de desenvolvimento e compilação. Para adicioná-lo, consulte [esta documentação](https://react.dev/learn/react-compiler/installation).

## Expandindo a configuração do ESLint

Se você estiver desenvolvendo um aplicativo de produção, recomendamos atualizar a configuração para habilitar regras de lint com reconhecimento de tipos:

```js
export default defineConfig([

globalIgnores(['dist']),

{
files: ['**/*.{ts,tsx}'],

extends: [

// Outras configurações...

// Remova tseslint.configs.recommended e substitua por isto
tseslint.configs.recommendedTypeChecked,

// Como alternativa, use isto para regras mais rigorosas
tseslint.configs.strictTypeChecked,

// Opcionalmente, adicione isto para regras estilísticas

tseslint.configs.stylisticTypeChecked,

// Outras configurações...

],

languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],

tsconfigRootDir: import.meta.dirname,

},
// outras opções...

},
},
])
```

Você também pode instalar [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) e [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) para regras de lint específicas do React:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([

globalIgnores(['dist']),

{
files: ['**/*.{ts,tsx}'],

extends: [

// Outras configurações...

// Habilitar regras de lint para React

reactX.configs['recommended-typescript'],

// Habilitar regras de lint para React DOM

reactDom.configs.recommended,

],

languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],

tsconfigRootDir: import.meta.dirname,

},

// outras opções...

},
},
])
```