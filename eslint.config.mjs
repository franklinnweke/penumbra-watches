import nextConfig from 'eslint-config-next';

const config = [
  {
    ignores: ['node_modules/**', '.next/**'],
  },
  ...nextConfig,
  {
    rules: {
      '@next/next/no-img-element': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react/no-unescaped-entities': 'off',
      'react-hooks/static-components': 'off',
    },
  },
];

export default config;
