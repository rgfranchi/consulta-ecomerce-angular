import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Item de FAQ: pergunta + resposta (resposta pode ter HTML simples). */
interface FaqItem {
  question: string;
  answer: string;
  /** Trecho opcional de lista (ex: variações de preço). */
  bullets?: readonly string[];
  /** Exemplo opcional (ex: cálculo de preço por quilo). */
  example?: readonly string[];
  /** Nota final opcional (ex: "Saiba mais em..."). */
  footnote?: string;
  /** Link opcional exibido após o footnote. */
  footnoteLink?: { label: string; path: string };
  /** E-mail de contato opcional (renderizado como mailto). */
  contactEmail?: string;
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question:
      'Vi um preço no Fareja Precinho, mas quando cliquei na oferta apareceu outro. Por quê?',
    answer:
      'Isso pode acontecer! Monitoramos os preços periodicamente, mas os marketplaces podem alterar os valores a qualquer momento. Entre a nossa última verificação e o seu clique, algumas coisas podem ter mudado:',
    bullets: [
      'Alteração de preço. Os vendedores podem aumentar ou diminuir os valores ao longo do dia.',
      'Mudança de vendedor. Uma mesma ração pode ser comercializada por diferentes vendedores dentro do marketplace, cada um com seu próprio preço.',
      'Promoções e cupons. Ofertas relâmpago, cupons exclusivos e descontos aplicados no carrinho podem alterar o valor final.',
      'Compras recorrentes. Algumas lojas oferecem preços especiais para quem assina a entrega programada de ração.',
      'Frete e localização. O valor do frete pode variar de acordo com o seu CEP e influenciar o custo total da compra.',
      'Embalagens diferentes. Uma mesma ração pode estar disponível em diversos tamanhos. Confira sempre o peso da embalagem selecionada.',
      'Forma de pagamento. Algumas ofertas possuem descontos exclusivos para pagamentos via Pix ou cartões específicos.',
    ],
    footnote:
      'Confira sempre o valor final no marketplace antes de concluir a compra. Caso encontre alguma diferença significativa, avise a gente.',
  },
  {
    question: 'O Fareja Precinho vende rações?',
    answer:
      'Não. Somos um comparador de preços de rações para cães e gatos. Ao clicar em uma oferta, você será direcionado ao marketplace responsável pela venda.',
  },
  {
    question: 'Com que frequência os preços são atualizados?',
    answer:
      'Os preços e a disponibilidade dos produtos são verificados periodicamente. Mesmo assim, podem ocorrer alterações entre uma atualização e outra.',
  },
  {
    question: 'Como o Fareja Precinho ganha dinheiro?',
    answer:
      'Participamos de programas de afiliados do Mercado Livre, Amazon e Shopee. Quando você realiza uma compra pelos nossos links, podemos receber uma pequena comissão, sem nenhum custo adicional para você.',
    footnoteLink: {
      label: 'Saiba mais em Divulgação de Afiliados',
      path: '/institucional/divulgacao-de-afiliados',
    },
  },
  {
    question: 'O que é o preço por quilo e por que ele é importante?',
    answer:
      'O preço por quilo mostra quanto você realmente paga por cada quilo de ração, facilitando a comparação entre embalagens de tamanhos diferentes. Veja um exemplo:',
    example: [
      'Pacote de 3 kg por R$ 90,00 — R$ 30,00/kg',
      'Pacote de 10 kg por R$ 250,00 — R$ 25,00/kg',
      'Pacote de 15 kg por R$ 330,00 — R$ 22,00/kg',
    ],
    footnote:
      'Nesse caso, a embalagem de 15 kg oferece o menor preço por quilo, mesmo tendo o maior valor total.',
  },
  {
    question: 'O preço por quilo inclui o frete?',
    answer:
      'O cálculo considera o preço anunciado da ração dividido pelo peso da embalagem. Como o frete pode variar de acordo com o seu endereço, recomendamos conferir o valor final antes de concluir a compra.',
  },
  {
    question: 'É seguro comprar pelos links do site?',
    answer:
      'Nossos links direcionam você aos marketplaces parceiros, onde a compra e o pagamento são realizados. Recomendamos sempre verificar a reputação do vendedor, as avaliações do produto e as condições de entrega antes de comprar.',
  },
  {
    question: 'Como as ofertas entram no site?',
    answer:
      'Monitoramos ofertas de rações para cães e gatos disponíveis nos marketplaces parceiros e organizamos as informações para facilitar a comparação entre preços, marcas e tamanhos de embalagens.',
  },
  {
    question: 'Não encontrei a ração do meu pet. Posso sugerir?',
    answer:
      'Claro! Estamos sempre buscando ampliar nosso catálogo. Envie o nome da marca, a linha da ração e o tamanho da embalagem para o nosso e-mail.',
    contactEmail: 'farejaprecinho@gmail.com',
  },
  {
    question: 'Encontrei um preço errado ou um link quebrado. O que faço?',
    answer:
      'Avise a gente por e-mail, enviando o link da oferta e uma breve descrição do problema.',
    contactEmail: 'farejaprecinho@gmail.com',
    footnote: 'Sua ajuda mantém nosso catálogo atualizado e nosso faro cada vez mais apurado! 🐾',
  },
];

@Component({
  templateUrl: './faq-page.html',
  styleUrl: './faq-page.css',
  imports: [RouterLink],
})
export class FaqPage {
  readonly items = FAQ_ITEMS;
}
