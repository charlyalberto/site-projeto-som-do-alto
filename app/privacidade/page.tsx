
import Image from "next/image";
import Link from "next/link";

export default function PrivacidadePage() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* CABEÇALHO PADRÃO DO SITE */}
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-20 flex items-center justify-between">

            {/* LOGO */}
            <Link
              href="/"
              aria-label="Voltar para o site do Projeto Som do Alto"
              className="flex items-center"
            >
              <Image
                src="/images/logo.png"
                alt="Projeto Som do Alto"
                width={170}
                height={70}
                priority
                className="w-[150px] md:w-[170px] h-auto"
              />
            </Link>

            {/* BOTÃO VOLTAR */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-700 transition-all duration-200 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
            >
              <span className="text-lg" aria-hidden="true">
                ←
              </span>
              <span>Voltar ao site</span>
            </Link>

          </div>
        </div>
      </header>

      {/* CABEÇALHO DA POLÍTICA */}
      <section className="bg-[#111827] text-white py-16 px-6">
        <div className="max-w-4xl mx-auto">

          <p className="text-orange-500 font-bold tracking-widest text-sm mb-3">
            PROJETO SOM DO ALTO
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Política de Privacidade
          </h1>

          <p className="text-gray-300">
            Transparência e responsabilidade no tratamento de dados pessoais.
          </p>

        </div>
      </section>

      {/* CONTEÚDO DA POLÍTICA */}
      <article className="max-w-4xl mx-auto px-6 py-12 text-gray-700 leading-relaxed">

        <p className="text-sm text-gray-500 mb-8">
          Última atualização: dezembro de 2026.
        </p>

        <div className="space-y-8">

          {/* 1. QUEM SOMOS */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              1. Quem somos
            </h2>

            <p>
              O Projeto Sociomusical Som do Alto é uma iniciativa da
              Associação Sociomusical Helena Pereira (ADHEPE), dedicada
              à formação musical, inclusão social e desenvolvimento humano
              de crianças e adolescentes.
            </p>

            <p className="mt-3">
              <strong>Responsável:</strong> Associação Sociomusical Helena Pereira
              (ADHEPE).
              <br />
              <strong>CNPJ:</strong> 50.972.946/0001-98.
              <br />
              <strong>E-mail:</strong>{" "}
              <a
                href="mailto:projeto.adhepe@gmail.com"
                className="text-orange-600 hover:underline"
              >
                projeto.adhepe@gmail.com
              </a>
              <br />
              <strong>Localização:</strong> Recife – Pernambuco.
            </p>
          </section>

          {/* 2. DADOS COLETADOS */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              2. Quais dados coletamos
            </h2>

            <p>
              Podemos coletar informações fornecidas por alunos,
              responsáveis e interessados nas atividades do projeto,
              incluindo:
            </p>

            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>Nome completo;</li>
              <li>CPF e data de nascimento, quando solicitados;</li>
              <li>Endereço e informações de contato;</li>
              <li>E-mail e telefone;</li>
              <li>Dados dos pais ou responsáveis legais;</li>
              <li>Informações necessárias à inscrição e participação nas atividades;</li>
              <li>Documentos solicitados para comprovação cadastral;</li>
              <li>Fotografias e vídeos relacionados às atividades do projeto.</li>
            </ul>

            <p className="mt-3">
              Também poderão ser coletadas informações técnicas de navegação,
              como páginas visitadas, tipo de dispositivo, navegador e
              interações com o site, conforme as preferências de privacidade
              do visitante.
            </p>
          </section>

          {/* 3. FINALIDADE DOS DADOS */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              3. Para que utilizamos os dados
            </h2>

            <ul className="list-disc pl-6 space-y-2">
              <li>Realizar inscrições e recadastramentos;</li>
              <li>Organizar turmas, aulas, ensaios e apresentações;</li>
              <li>Manter contato com alunos e responsáveis;</li>
              <li>Administrar as atividades institucionais;</li>
              <li>Organizar documentos e registros administrativos;</li>
              <li>Divulgar eventos e atividades, mediante autorização aplicável;</li>
              <li>Compreender a utilização do site e melhorar os serviços;</li>
              <li>Cumprir obrigações legais e regulatórias.</li>
            </ul>
          </section>

          {/* 4. CRIANÇAS E ADOLESCENTES */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              4. Dados de crianças e adolescentes
            </h2>

            <p>
              O Projeto Som do Alto atende principalmente crianças e adolescentes.
              O tratamento de dados pessoais desse público observará o princípio
              do melhor interesse, conforme a Lei Geral de Proteção de Dados
              Pessoais (Lei nº 13.709/2018).
            </p>

            <p className="mt-3">
              Quando necessário, serão solicitadas as autorizações dos pais
              ou responsáveis legais, respeitando as exigências aplicáveis
              a cada finalidade de tratamento.
            </p>
          </section>

          {/* 5. FOTOGRAFIAS E VÍDEOS */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              5. Fotografias e vídeos
            </h2>

            <p>
              O projeto realiza registros fotográficos e audiovisuais de aulas,
              ensaios, apresentações e eventos.
            </p>

            <p className="mt-3">
              A utilização desses registros para divulgação institucional,
              redes sociais, site e materiais de comunicação dependerá da
              autorização específica aplicável, especialmente quando envolver
              crianças e adolescentes.
            </p>

            <p className="mt-3">
              A autorização para uso de imagem é independente de outras
              finalidades de tratamento de dados pessoais.
            </p>
          </section>

          {/* 6. ARMAZENAMENTO */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              6. Onde armazenamos as informações
            </h2>

            <p>
              As informações poderão ser armazenadas em ferramentas digitais
              utilizadas na administração do projeto, incluindo:
            </p>

            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>
                Google Sheets, para organização de informações cadastrais
                e administrativas;
              </li>
              <li>
                Google Drive, para armazenamento de documentos, fotografias
                e outros arquivos;
              </li>
              <li>
                Serviços tecnológicos de hospedagem e funcionamento do site.
              </li>
            </ul>

            <p className="mt-3">
              São adotadas medidas de segurança compatíveis com os recursos
              e as necessidades da organização para proteger essas informações.
            </p>
          </section>

          {/* 7. COMPARTILHAMENTO */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              7. Compartilhamento de informações
            </h2>

            <p>
              Os dados poderão ser compartilhados com prestadores de serviços
              tecnológicos necessários à operação do projeto, como serviços
              de armazenamento, hospedagem e análise de navegação.
            </p>

            <p className="mt-3">
              Também poderão ser compartilhados quando houver obrigação legal
              ou determinação de autoridade competente. Não comercializamos
              dados pessoais.
            </p>
          </section>

          {/* 8. COOKIES */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              8. Cookies e ferramentas de análise
            </h2>

            <p>
              Nosso site poderá utilizar cookies e tecnologias semelhantes
              para seu funcionamento e, conforme as preferências de consentimento
              aplicáveis, para análise de navegação.
            </p>

            <p className="mt-3">
              Utilizamos o Google Analytics 4 para obter informações estatísticas
              sobre visitas, páginas acessadas, dispositivos e interações.
              Consulte nossa{" "}
              <Link
                href="/cookies"
                className="text-orange-600 hover:underline font-semibold"
              >
                Política de Cookies
              </Link>.
            </p>
          </section>

          {/* 9. PRAZO DE ARMAZENAMENTO */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              9. Por quanto tempo guardamos os dados
            </h2>

            <p>
              Os dados serão armazenados pelo período necessário ao cumprimento
              das finalidades para as quais foram coletados, observadas as
              obrigações legais, regulatórias e administrativas e a necessidade
              de preservação de registros institucionais.
            </p>

            <p className="mt-3">
              Quando não forem mais necessários e não houver fundamento legal
              para sua manutenção, poderão ser eliminados ou anonimizados,
              conforme aplicável.
            </p>
          </section>

          {/* 10. DIREITOS DOS TITULARES */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              10. Direitos dos titulares
            </h2>

            <p>
              Nos termos da LGPD, os titulares podem solicitar,
              conforme as condições legais aplicáveis:
            </p>

            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>Confirmação da existência de tratamento;</li>
              <li>Acesso aos dados pessoais;</li>
              <li>Correção de informações incompletas ou desatualizadas;</li>
              <li>Anonimização, bloqueio ou eliminação de dados nas hipóteses legais;</li>
              <li>Informações sobre compartilhamento;</li>
              <li>Revogação do consentimento, quando essa for a base legal utilizada.</li>
            </ul>

            <p className="mt-3">
              As solicitações poderão ser encaminhadas ao contato institucional
              informado nesta política.
            </p>
          </section>

          {/* 11. SEGURANÇA */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              11. Segurança das informações
            </h2>

            <p>
              A ADHEPE adota medidas técnicas e administrativas destinadas
              a proteger os dados pessoais tratados em suas atividades.
              Nenhum sistema eletrônico é completamente livre de riscos.
              Eventuais incidentes serão tratados conforme as exigências
              da legislação aplicável.
            </p>
          </section>

          {/* 12. ALTERAÇÕES */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              12. Alterações nesta política
            </h2>

            <p>
              Esta política poderá ser atualizada para refletir mudanças
              nas atividades do projeto, nos serviços utilizados ou na
              legislação aplicável. A versão atualizada será disponibilizada
              nesta página.
            </p>
          </section>

          {/* 13. CONTATO */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              13. Contato
            </h2>

            <p>
              Para dúvidas ou solicitações relacionadas à privacidade e
              proteção de dados pessoais, entre em contato:
            </p>

            <p className="mt-3">
              <strong>
                Associação Sociomusical Helena Pereira (ADHEPE)
              </strong>
              <br />

              E-mail:{" "}
              <a
                href="mailto:projeto.adhepe@gmail.com"
                className="text-orange-600 hover:underline"
              >
                projeto.adhepe@gmail.com
              </a>

              <br />
              Recife – Pernambuco.
            </p>
          </section>

        </div>
      </article>

    </main>
  );
}
