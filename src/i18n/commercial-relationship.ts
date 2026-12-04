import { legalConfig } from '../data/legal';

export const commercialRelationship = {
  en: {
    operator: `All Yacht Service is a separate yacht surveying and technical-support business operated by ${legalConfig.legalOperatorName}, a company registered in Latvia.`,
    role: 'Aleksandrs Tolkacovs also serves as Chief Operating Officer of Premium Yachts Spain.',
    conflict:
      'Relevant commercial relationships and potential conflicts of interest are disclosed before accepting an assignment.',
  },
  es: {
    operator: `All Yacht Service es una actividad separada de inspección de yates y asistencia técnica, gestionada por ${legalConfig.legalOperatorName}, sociedad registrada en Letonia.`,
    role: 'Aleksandrs Tolkacovs también es Director de Operaciones de Premium Yachts Spain.',
    conflict:
      'Las relaciones comerciales pertinentes y los posibles conflictos de interés se comunican antes de aceptar un encargo.',
  },
  ru: {
    operator: `All Yacht Service — отдельное предприятие по сюрвейерскому осмотру яхт и технической поддержке, которым управляет зарегистрированная в Латвии компания ${legalConfig.legalOperatorName}.`,
    role: 'Aleksandrs Tolkacovs также занимает должность операционного директора Premium Yachts Spain.',
    conflict:
      'О существенных коммерческих связях и возможных конфликтах интересов сообщают до принятия задания.',
  },
} as const;
