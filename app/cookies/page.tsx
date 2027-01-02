
import Image from "next/image";
import Link from "next/link";

export default function CookiesPage() {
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
            Política de Cookies
          </h1>

          <p className="text-gray-300">
            Entenda como utilizamos cookies e tecnologias de navegação.
          </p>

        </div>
      </section>

      {/* CONTEÚDO DA POLÍTICA */}
      <article className="max-w-4xl mx-auto px-6 py-12 text-gray-700 leading-relaxed">

        <p className="text-sm text-gray-500 mb-8">
          Última atualização: dezembro de 2026.
        </p>

        <div className="space-y-8">

          {/* 1. O QUE SÃO COOKIES */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              1. O que são cookies?
            </h2>

            <p>
              Cookies são pequenos arquivos ou identificadores armazenados
              no navegador do visitante. Eles permitem que um site reconheça
              determinadas informações de navegação e ofereça funcionalidades
              adequadas.
            </p>
          </section>

          {/* 2. COMO UTILIZAMOS COOKIES */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              2. Como utilizamos cookies?
            </h2>

            <h3 className="font-bold text-gray-800 mt-4 mb-2">
              Cookies estritamente necessários
            </h3>

            <p>
              São utilizados para funcionalidades essenciais do site,
              como segurança, navegação e funcionamento de recursos
              solicitados pelo visitante.
            </p>

            <h3 className="font-bold text-gray-800 mt-5 mb-2">
              Cookies de análise e estatística
            </h3>

            <p>
              São utilizados para compreender como os visitantes navegam
              pelo site. O Google Analytics 4 permite obter informações
              estatísticas sobre acessos, páginas visitadas e interações.
              Esses recursos devem respeitar as preferências de consentimento
              do visitante.
            </p>
          </section>

          {/* 3. GOOGLE ANALYTICS */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              3. Google Analytics 4
            </h2>

            <p>
              Nosso site utiliza o Google Analytics 4, serviço de análise
              disponibilizado pelo Google.
            </p>

            <p className="mt-3">
              A ferramenta permite compreender o comportamento geral dos
              visitantes e identificar oportunidades de melhoria na experiência
              de navegação.
            </p>

            <p className="mt-3">
              As informações podem incluir dados técnicos de navegação,
              páginas acessadas, interações, informações sobre dispositivos
              e localização aproximada.
            </p>

            <p className="mt-3">
              Mais informações sobre o tratamento de dados pelo Google:{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 hover:underline"
              >
                Política de Privacidade do Google
              </a>.
            </p>
          </section>

          {/* 4. CONTROLE DOS COOKIES */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              4. Como controlar os cookies?
            </h2>

            <p>
              O visitante poderá escolher entre as opções disponibilizadas
              pelo site:
            </p>

            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>Aceitar os cookies de análise;</li>
              <li>Recusar os cookies não essenciais;</li>
              <li>Personalizar suas preferências.</li>
            </ul>

            <p className="mt-3">
              A escolha poderá ser alterada posteriormente por meio da opção
              de configurações de privacidade disponibilizada no site.
            </p>
          </section>

          {/* 5. ARMAZENAMENTO */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              5. Armazenamento das preferências
            </h2>

            <p>
              As preferências de consentimento poderão ser armazenadas no
              navegador para que o visitante não precise realizar uma nova
              escolha a cada acesso.
            </p>

            <p className="mt-3">
              A exclusão dos dados de navegação pelo próprio navegador poderá
              exigir uma nova seleção das preferências.
            </p>
          </section>

          {/* 6. ATUALIZAÇÕES */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              6. Atualizações
            </h2>

            <p>
              Esta política poderá ser atualizada sempre que houver alterações
              nas tecnologias utilizadas ou nas práticas de coleta de informações.
            </p>
          </section>

          {/* 7. CONTATO */}
          <section>
            <h2 className="text-xl font-bold text-[#111827] mb-3">
              7. Contato
            </h2>

            <p>
              Para dúvidas relacionadas à utilização de cookies e privacidade:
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
