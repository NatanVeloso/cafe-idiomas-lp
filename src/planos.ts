/**
 * Preços dos planos: a mesma fonte para os cartões de "Cursos e Planos" (`components/Courses.tsx`)
 * e para a resposta "Quanto custa a mensalidade?" do FAQ (`faqs.ts`). Mudou o preço, muda aqui.
 */
export type Plan = { frequency: string; price: string; period: string };

export const PLANOS_DUPLA: Plan[] = [
  { frequency: '1x por semana', price: 'R$ 320', period: 'por pessoa/mês' },
  { frequency: '2x por semana', price: 'R$ 580', period: 'por pessoa/mês' },
];

export const PLANOS_VIP: Plan[] = [
  { frequency: '1x por semana', price: 'R$ 455', period: 'por mês' },
  { frequency: '2x por semana', price: 'R$ 860', period: 'por mês' },
];
