
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const GA_MEASUREMENT_ID = "G-59BVXJNFW6";
const STORAGE_KEY = "somdoalto_cookie_consent_v1";

type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  updatedAt: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: unknown[]) => void;
  }
}

export default function CookieConsent() {
  const pathname = usePathname();

  const [initialized, setInitialized] = useState(false);
  const [preferences, setPreferences] =
    useState<CookiePreferences | null>(null);

  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  const analyticsConfigured = useRef(false);
  const lastPageTracked = useRef("");

  // Recupera as preferências salvas no navegador.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved) as CookiePreferences;

        if (
          parsed.necessary === true &&
          typeof parsed.analytics === "boolean"
        ) {
          setPreferences(parsed);
          setAnalyticsEnabled(parsed.analytics);
        } else {
          setShowBanner(true);
        }
      } else {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }

    setInitialized(true);
  }, []);

  // Escuta o botão de configurações do rodapé.
  useEffect(() => {
    function abrirConfiguracoes() {
      setShowSettings(true);
    }

    window.addEventListener(
      "abrir-configuracoes-cookies",
      abrirConfiguracoes
    );

    return () => {
      window.removeEventListener(
        "abrir-configuracoes-cookies",
        abrirConfiguracoes
      );
    };
  }, []);

  // Configuração do Google Analytics e controle de consentimento.
  useEffect(() => {
    if (!initialized) return;

    // Sem autorização, não inicia o Google Analytics.
    if (!preferences?.analytics) {
      if (window.gtag) {
        window.gtag("consent", "update", {
          analytics_storage: "denied",
        });
      }

      lastPageTracked.current = "";
      return;
    }

    // Inicializa a fila de eventos do Google.
    window.dataLayer = window.dataLayer || [];

    if (!window.gtag) {
      window.gtag = (...args: unknown[]) => {
        window.dataLayer?.push(args);
      };
    }

    // Configura o consentimento antes da coleta.
    if (!analyticsConfigured.current) {
      window.gtag("consent", "default", {
        analytics_storage: "denied",
      });
    }

    window.gtag("consent", "update", {
      analytics_storage: "granted",
    });

    // Configura o GA4 apenas uma vez.
    if (!analyticsConfigured.current) {
      window.gtag("js", new Date());

      window.gtag("config", GA_MEASUREMENT_ID, {
        send_page_view: false,
      });

      analyticsConfigured.current = true;
    }

    // Carrega o script externo apenas uma vez.
    if (!document.getElementById("google-analytics-script")) {
      const script = document.createElement("script");

      script.id = "google-analytics-script";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

      document.head.appendChild(script);
    }

    // Registra a visualização da página atual.
    const currentPage = window.location.pathname + window.location.search;

    if (lastPageTracked.current !== currentPage) {
      window.gtag("event", "page_view", {
        page_path: currentPage,
        page_location: window.location.href,
        page_title: document.title,
      });

      lastPageTracked.current = currentPage;
    }
  }, [initialized, preferences, pathname]);

  // Salva a escolha do visitante.
  const salvarPreferencias = useCallback((analytics: boolean) => {
    const novaPreferencia: CookiePreferences = {
      necessary: true,
      analytics,
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(novaPreferencia)
      );
    } catch {
      // A preferência permanece válida durante a sessão atual.
    }

    setPreferences(novaPreferencia);
    setAnalyticsEnabled(analytics);
    setShowBanner(false);
    setShowSettings(false);
  }, []);

  if (!initialized) return null;

  return (
    <>
      {/* AVISO INICIAL */}
      {showBanner && !showSettings && (
        <div className="fixed bottom-0 left-0 right-0 z-[9998] p-4">
          <div className="max-w-5xl mx-auto bg-white border border-gray-200 shadow-2xl rounded-2xl p-5 md:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center gap-5">
              <div className="flex-1">
                <h2 className="text-lg font-bold text-[#111827] mb-2">
                  Sua privacidade é importante
                </h2>

                <p className="text-sm text-gray-600 leading-relaxed">
                  Utilizamos cookies necessários para o funcionamento
                  do site e, com sua autorização, cookies de análise
                  para compreender como os visitantes navegam.
                  Você pode aceitar, recusar ou personalizar sua escolha.
                </p>

                <a
                  href="/cookies"
                  className="inline-block mt-2 text-sm text-orange-600 font-semibold hover:underline"
                >
                  Saiba mais sobre nossa Política de Cookies
                </a>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => salvarPreferencias(true)}
                  className="px-5 py-3 rounded-lg bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition"
                >
                  Aceitar todos
                </button>

                <button
                  type="button"
                  onClick={() => salvarPreferencias(false)}
                  className="px-5 py-3 rounded-lg border border-gray-300 text-gray-700 text-sm font-semibold hover:bg-gray-100 transition"
                >
                  Recusar opcionais
                </button>

                <button
                  type="button"
                  onClick={() => setShowSettings(true)}
                  className="px-5 py-3 rounded-lg text-[#111827] text-sm font-semibold hover:bg-gray-100 transition"
                >
                  Personalizar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIGURAÇÕES */}
      {showSettings && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowSettings(false);
            }
          }}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
          >
            <div className="bg-[#111827] px-6 py-5 flex items-center justify-between">
              <div>
                <p className="text-orange-500 text-xs font-bold tracking-widest mb-1">
                  PROJETO SOM DO ALTO
                </p>

                <h2
                  id="cookie-settings-title"
                  className="text-xl font-bold text-white"
                >
                  Configurações de Cookies
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowSettings(false)}
                aria-label="Fechar configurações"
                className="text-white text-2xl hover:text-orange-400 transition"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                Escolha quais cookies você permite utilizar durante
                sua navegação. Os cookies necessários permanecem
                ativos para garantir o funcionamento do site.
              </p>

              <div className="border border-gray-200 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-[#111827]">
                      Cookies necessários
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      Essenciais para o funcionamento e a segurança.
                    </p>
                  </div>

                  <span className="text-xs font-bold text-green-700 bg-green-100 px-3 py-2 rounded-full whitespace-nowrap">
                    Sempre ativos
                  </span>
                </div>
              </div>

              <div className="border border-gray-200 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-[#111827]">
                      Cookies de análise
                    </h3>

                    <p className="text-xs text-gray-500 mt-1">
                      Google Analytics 4: estatísticas de acesso,
                      páginas visitadas e utilização do site.
                    </p>
                  </div>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={analyticsEnabled}
                      onChange={(event) =>
                        setAnalyticsEnabled(event.target.checked)
                      }
                      className="sr-only peer"
                    />

                    <span className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-orange-600 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-transform peer-checked:after:translate-x-5" />
                  </label>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => salvarPreferencias(false)}
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold text-sm hover:bg-gray-100 transition"
                >
                  Recusar opcionais
                </button>

                <button
                  type="button"
                  onClick={() =>
                    salvarPreferencias(analyticsEnabled)
                  }
                  className="flex-1 px-4 py-3 rounded-lg bg-orange-600 text-white font-semibold text-sm hover:bg-orange-700 transition"
                >
                  Salvar preferências
                </button>
              </div>

              <p className="text-xs text-gray-400 mt-5 text-center">
                Você poderá alterar sua escolha a qualquer momento
                pelo rodapé do site.
              </p>

              <a
                href="/privacidade"
                className="block text-center text-sm text-orange-600 hover:underline mt-3"
              >
                Consulte nossa Política de Privacidade
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
