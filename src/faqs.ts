/**
 * Perguntas frequentes da LP: a mesma lista alimenta a seção da página (`components/FAQ.tsx`)
 * e o schema FAQPage que o pré-render põe no HTML (`faqSchema`). Mudou aqui, muda nos dois.
 */
import { PLANOS_DUPLA, PLANOS_VIP, type Plan } from './planos';
import { PAGE_LANGUAGE } from './variant';

const precos = (planos: Plan[]) => planos.map((p) => `${p.price} ${p.period} (${p.frequency})`).join(' ou ');

export type Faq = { question: string; answer: string };

/** Perguntas que só aparecem nas páginas de idioma, antes das gerais. */
const languageFaqs: Record<'ingles' | 'frances', Faq[]> = {
  ingles: [
    {
      question: 'Estudei inglês por anos e ainda não consigo falar. O curso serve para mim?',
      answer:
        'Serve, e é justamente para esse perfil. As aulas são ao vivo e focadas em conversação desde a primeira aula, com conteúdo adaptado ao que você já sabe e ao que trava a sua fala.',
    },
    {
      question: 'Já tenho uma base de inglês. Vou ter que começar do básico?',
      answer:
        'Não. A coordenação pedagógica avalia o seu nível e os seus objetivos para indicar o professor e o ponto de partida certos. Como o conteúdo é personalizado, você não perde tempo revendo o que já domina.',
    },
  ],
  frances: [
    {
      question: 'Nunca estudei francês. Consigo acompanhar?',
      answer:
        'Consegue. As aulas são individuais ou em dupla, então o ritmo é o seu e o professor acompanha cada passo, do zero às primeiras conversas.',
    },
    {
      question: 'Francês é difícil para quem fala português?',
      answer:
        'Menos do que parece. Por ser uma língua latina, o francês tem muito vocabulário parecido com o português, o que ajuda bastante no começo. A pronúncia pede prática, e por isso as aulas focam em conversação desde o início.',
    },
    {
      question: 'Já tenho uma base de francês. Vou ter que começar do básico?',
      answer:
        'Não. A coordenação pedagógica avalia o seu nível e os seus objetivos para indicar o professor e o ponto de partida certos. Como o conteúdo é personalizado, você não perde tempo revendo o que já domina.',
    },
  ],
};

const generalFaqs: Faq[] = [
  {
    question: 'O curso é gravado?',
    answer:
      'Não. As aulas são em tempo real. Você também recebe acesso às gravações das aulas ao vivo para revisar quando quiser.',
  },
  {
    question: 'As aulas são em grupo ou individuais?',
    answer:
      'Oferecemos duas modalidades: o Plano VIP, com aulas individuais e atenção exclusiva do professor, e o Plano Dupla, com aulas para duas pessoas. Ambas são ao vivo, online e focadas no desenvolvimento da comunicação.',
  },
  {
    question: 'Quanto custa a mensalidade?',
    answer: `No Plano VIP (aulas individuais): ${precos(PLANOS_VIP)}. No Plano Dupla: ${precos(PLANOS_DUPLA)}. Material didático e certificado estão incluídos. Para estudar inglês e francês juntos, o Plano Inglês + Francês tem orçamento sob medida.`,
  },
  {
    question: 'Métodos de pagamento?',
    answer: 'PIX ou boleto.',
  },
  {
    question: 'O curso tem certificado?',
    answer:
      'Sim! Oferecemos certificado físico e digital ao final do período contratado. Ele serve para comprovação de horas para empresas, universidades e concursos.',
  },
  {
    question: 'Posso fazer as aulas pelo celular?',
    answer: 'Sim, você pode fazer pelo computador, notebook, tablet ou celular, desde que tenha acesso à internet.',
  },
  {
    question: 'Os professores são nativos?',
    answer:
      'Temos professores brasileiros fluentes e super competentes. A coordenação pedagógica avalia o perfil do aluno para indicar o melhor professor.',
  },
  {
    question: 'Em quanto tempo consigo falar?',
    answer: 'Depende da frequência e dedicação, mas boa parte dos alunos destrava a fala entre 2 e 4 anos de curso.',
  },
  {
    question: 'Posso estudar com um amigo ou familiar?',
    answer:
      'Sim! O Plano Dupla é uma ótima opção para amigos, casais ou familiares que desejam aprender juntos. É importante considerar a compatibilidade de níveis e objetivos para aproveitar melhor as aulas.',
  },
];

export const faqs: Faq[] = PAGE_LANGUAGE ? [...languageFaqs[PAGE_LANGUAGE], ...generalFaqs] : generalFaqs;

/** JSON-LD FAQPage com as perguntas da página atual (o Google exige o mesmo texto da página). */
export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}
