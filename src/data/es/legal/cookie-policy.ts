import type { SpanishPolicyPage } from './types';

export const spanishCookiePolicy = {
  title: 'Política de cookies y almacenamiento | All Yacht Service',
  description:
    'Conozca las cookies, el almacenamiento y el control de consentimiento de Google Analytics utilizados por All Yacht Service.',
  heading: 'Política de cookies y almacenamiento del navegador',
  intro:
    'Esta política describe el almacenamiento del navegador, la seguridad y la analítica opcional del sitio web de All Yacht Service.',
  pathname: '/es/cookie-policy',
  routeId: 'cookiePolicy',
  toc: [
    { id: 'controller', label: 'Responsable del tratamiento' },
    {
      id: 'definitions',
      label: 'Qué son las cookies y el almacenamiento del navegador',
    },
    { id: 'technologies', label: 'Tecnologías utilizadas' },
    { id: 'calculator-storage', label: 'sessionStorage de las calculadoras' },
    { id: 'turnstile-storage', label: 'Turnstile' },
    { id: 'analytics-marketing', label: 'Analítica y marketing' },
    { id: 'managing-storage', label: 'Gestión del almacenamiento' },
    { id: 'changes', label: 'Cambios en esta política' },
  ],
} as const satisfies SpanishPolicyPage;
