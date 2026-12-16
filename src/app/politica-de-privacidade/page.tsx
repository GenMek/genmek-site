import type { Metadata } from "next";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/ui/CookieConsent";
import { SOCIAL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade e Cookies",
  description: "Como a GenMek trata dados pessoais e usa cookies neste site, conforme a LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
};

const UPDATED = "16 de dezembro de 2026";

const h2 = "mt-10 font-display text-xl font-semibold tracking-tight text-[#0a1440]";
const p = "mt-3 text-[15px] leading-relaxed text-[#33415f]";
const ul = "mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[#33415f]";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#f4f7ff] px-5 py-16 text-[#0a1440] [color-scheme:light] sm:py-24">
      <main className="mx-auto max-w-3xl rounded-3xl border border-[#e1e8f8] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(11,20,80,0.35)] sm:p-12">
        <Link href="/" className="text-sm font-medium text-[#0b0ee8] hover:underline">
          ← Voltar ao site
        </Link>
        <h1 className="mt-6 text-balance font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Política de Privacidade e Cookies
        </h1>
        <p className="mt-3 text-sm text-[#6b7a99]">Última atualização: {UPDATED}</p>

        <p className={p}>
          Esta política explica como a GenMek, de Campo Grande, MS, trata dados pessoais e usa cookies neste site, em
          linha com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a LGPD).
        </p>

        <h2 className={h2}>1. Quem é o responsável</h2>
        <p className={p}>
          A GenMek é a responsável pelo tratamento dos dados descritos aqui. Para qualquer assunto sobre privacidade,
          escreva para{" "}
          <a className="font-semibold text-[#0b0ee8] underline underline-offset-2" href={`mailto:${SOCIAL.email}`}>
            {SOCIAL.email}
          </a>
          .
        </p>

        <h2 className={h2}>2. Quais dados tratamos</h2>
        <ul className={ul}>
          <li>
            <strong>Dados de navegação (só com o seu consentimento):</strong> páginas visitadas, tempo na página,
            cliques nos botões, tipo de dispositivo e navegador, e localização aproximada, coletados pelo Google
            Analytics.
          </li>
          <li>
            <strong>Contagem anônima de visitas (sem cookies):</strong> contamos quantas vezes a página é aberta e
            quantas pessoas diferentes a visitam por dia, para saber se o site está funcionando. Para isso geramos um
            código irreversível a partir do seu IP e do seu navegador, que muda todo dia e serve só para não contar a
            mesma pessoa duas vezes no mesmo dia. O IP em si não é guardado, e não é possível identificar você nem
            acompanhar você de um dia para o outro. Também contamos, no total, quantos cliques o botão de WhatsApp recebe.
          </li>
          <li>
            <strong>Dados técnicos de segurança:</strong> o endereço IP é usado por pouco tempo para limitar excesso de
            requisições ao botão de WhatsApp e proteger o site contra abuso.
          </li>
          <li>
            <strong>Dados que você nos envia no WhatsApp:</strong> ao clicar em um botão de contato, você abre uma
            conversa no WhatsApp. O que você escrever ali (nome, número, informações da sua empresa) é tratado para
            responder ao seu pedido.
          </li>
        </ul>
        <p className={p}>O site não tem formulário de cadastro e não coleta dados sensíveis.</p>

        <h2 className={h2}>3. Para que usamos e em qual base legal</h2>
        <ul className={ul}>
          <li>Entender como a página é usada e melhorar o site: consentimento (art. 7º, I).</li>
          <li>Responder pedidos de diagnóstico e orçamento: execução de procedimentos preliminares a contrato (art. 7º, V) e legítimo interesse (art. 7º, IX).</li>
          <li>Contagem anônima de visitas e segurança contra abuso: legítimo interesse (art. 7º, IX).</li>
        </ul>

        <h2 className={h2}>4. Cookies</h2>
        <p className={p}>Cookies são pequenos arquivos guardados no seu navegador. Usamos duas categorias:</p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-[#e1e8f8]">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-[#eef3ff] text-[#0a1440]">
              <tr>
                <th className="px-4 py-3 font-semibold">Cookie</th>
                <th className="px-4 py-3 font-semibold">Para que serve</th>
                <th className="px-4 py-3 font-semibold">Duração</th>
              </tr>
            </thead>
            <tbody className="text-[#33415f]">
              <tr className="border-t border-[#e1e8f8]">
                <td className="px-4 py-3 align-top font-mono text-xs">_ga, _ga_*</td>
                <td className="px-4 py-3 align-top">Google Analytics: distingue visitantes e mede o uso da página. Só são criados se você aceitar.</td>
                <td className="px-4 py-3 align-top">Até 2 anos</td>
              </tr>
              <tr className="border-t border-[#e1e8f8]">
                <td className="px-4 py-3 align-top font-mono text-xs">genmek:cookie-consent</td>
                <td className="px-4 py-3 align-top">Guarda a sua escolha sobre cookies no seu navegador (não é enviado a nenhum servidor).</td>
                <td className="px-4 py-3 align-top">Até você limpar os dados do navegador</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={p}>
          Se você recusar, nenhum cookie de análise é criado e o site funciona normalmente. Você pode mudar de ideia a
          qualquer momento:
        </p>
        <p className="mt-3">
          <CookieSettingsButton className="rounded-full bg-[#0b0ee8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2a3cf5]" />
        </p>
        <p className={p}>
          Também é possível bloquear ou apagar cookies pelas configurações do seu navegador.
        </p>

        <h2 className={h2}>5. Com quem compartilhamos</h2>
        <ul className={ul}>
          <li>Google (Google Analytics), apenas se você aceitar os cookies de análise.</li>
          <li>WhatsApp/Meta, quando você escolhe falar conosco por lá.</li>
          <li>Provedores de hospedagem e infraestrutura que mantêm o site no ar.</li>
        </ul>
        <p className={p}>
          Alguns desses provedores ficam em outros países, o que caracteriza transferência internacional de dados, feita
          com as garantias previstas na LGPD. Não vendemos dados pessoais.
        </p>

        <h2 className={h2}>6. Por quanto tempo guardamos</h2>
        <p className={p}>
          Dados de análise ficam pelo prazo definido na configuração do Google Analytics. Conversas de WhatsApp ficam
          pelo tempo necessário para atender você e cumprir obrigações legais. O IP usado na limitação de requisições é
          descartado em segundos.
        </p>

        <h2 className={h2}>7. Seus direitos</h2>
        <p className={p}>Pela LGPD, você pode pedir, a qualquer momento:</p>
        <ul className={ul}>
          <li>confirmação de que tratamos seus dados e acesso a eles;</li>
          <li>correção de dados incompletos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados desnecessários;</li>
          <li>portabilidade;</li>
          <li>informação sobre com quem compartilhamos;</li>
          <li>revogação do consentimento, sem prejuízo do que já foi tratado.</li>
        </ul>
        <p className={p}>
          Envie o pedido para {SOCIAL.email}. Você também pode reclamar à Autoridade Nacional de Proteção de Dados
          (ANPD).
        </p>

        <h2 className={h2}>8. Mudanças nesta política</h2>
        <p className={p}>
          Podemos atualizar este texto. A data no topo mostra a última revisão. Quando a mudança for relevante, pediremos
          o seu consentimento de novo.
        </p>
      </main>
    </div>
  );
}
