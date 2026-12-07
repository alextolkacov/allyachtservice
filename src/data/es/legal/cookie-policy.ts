import type { SpanishPolicyPage } from './types';

export const spanishCookiePolicy = {
  title: 'Política de cookies y almacenamiento | All Yacht Service',
  description:
    'Información sobre las cookies, el almacenamiento y las preferencias de analítica y publicidad de All Yacht Service.',
  heading: 'Política de cookies y almacenamiento del navegador',
  intro:
    'Esta política describe el almacenamiento del navegador, las medidas de seguridad y las preferencias de analítica y publicidad de All Yacht Service.',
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
