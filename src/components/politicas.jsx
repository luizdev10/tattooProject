import { Link } from "react-router-dom";
import { usePagina } from "../hooks/usePagina";

export default function Politicas() {
  usePagina("Política de Privacidade | Pedro Menezes & Bruna Tattoo");

  return (
    <main className="page">
      <div className="wrap page-narrow">
        <div className="page-back">
          <Link to="/" className="link">&larr; Voltar para o início</Link>
        </div>

        <div className="page-head">
          <h1>Política de Privacidade</h1>
          <span className="page-rule" aria-hidden="true" />
        </div>

        <div className="legal">
          <p className="legal-intro">
            A sua privacidade é importante para nós. É política deste site respeitar a sua privacidade em relação a qualquer informação que possamos coletar.
          </p>

          <section>
            <h2>1. Coleta de Informações</h2>
            <p>Solicitamos informações pessoais (como nome, ideia da tatuagem, tamanho aproximado e local do corpo) apenas quando realmente precisamos delas para fornecer um atendimento personalizado e orçamento referente aos nossos serviços de tatuagem.</p>
          </section>

          <section>
            <h2>2. Uso dos Dados</h2>
            <p>Os dados inseridos nos formulários deste site não são armazenados em banco de dados externo ou vendidos a terceiros. Eles servem exclusivamente para gerar uma mensagem direta direcionada ao nosso atendimento via WhatsApp.</p>
          </section>

          <section>
            <h2>3. Compartilhamento e Retenção</h2>
            <p>Não compartilhamos dados de identificação pessoal publicamente ou com terceiros. A retenção das informações fornecidas ocorre apenas dentro do histórico de conversa do próprio aplicativo WhatsApp, onde o atendimento será conduzido.</p>
          </section>

          <section>
            <h2>4. Seus Direitos (LGPD)</h2>
            <p>Você tem o direito de solicitar a exclusão de qualquer dado ou histórico de conversa a qualquer momento, diretamente pelo nosso canal de atendimento.</p>
          </section>

          <section>
            <h2>5. Contato</h2>
            <p>Se você tiver alguma dúvida sobre como lidamos com dados do usuário e informações pessoais, entre em contato conosco através do nosso WhatsApp oficial fornecido no site.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
