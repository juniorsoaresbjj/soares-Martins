import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  // Middleware for parsing JSON
  app.use(express.json());

  // Health check endpoints for Cloud Run and container readiness
  app.get("/healthz", (req, res) => {
    res.status(200).send("OK");
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API endpoint for legal diagnostic
  app.post("/api/diagnostico", async (req, res) => {
    try {
      const { input } = req.body;
      if (!input) {
        return res.status(400).json({ error: "Input is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("API Key não configurada. Executando diagnóstico local de contingência...");
        const fallbackResult = getLocalDiagnosticFallback(input);
        return res.json(fallbackResult);
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      let response;
      let usedSearch = true;

      // 1. PRIMEIRA TENTATIVA: Com busca do Google (Search Grounding)
      try {
        console.log("Tentando gerar diagnóstico com Busca Google...");
        response = await ai.models.generateContent({
          model: 'gemini-3.5-flash',
          contents: `O usuário descreveu o seguinte problema em seu condomínio ou dúvida jurídica: "${input}". 
          Aja como um especialista em direito condominial e imobiliário da Soares Martins Advogados. 
          Analise a situação de forma aprofundada. Use a ferramenta de pesquisa do Google (Google Search) para encontrar e fundamentar sua resposta nas leis mais recentes e atualizadas, jurisprudências relevantes vigentes no Brasil, artigos do Código Civil (ex: art. 1.348 e seguintes para condomínios) ou regulamentações municipais/estaduais pertinentes.
          Responda estruturado com nível de risco, resumo claro e recomendações práticas.`,
          config: {
            tools: [{ googleSearch: {} }],
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                riskLevel: {
                  type: Type.STRING,
                  description: "Nível de risco jurídico: LOW, MEDIUM, HIGH"
                },
                summary: {
                  type: Type.STRING,
                  description: "Um resumo detalhado e fundamentado legalmente da situação de acordo com as leis encontradas na busca Google."
                },
                recommendations: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Lista de 3 a 5 recomendações práticas e passos jurídicos recomendados."
                }
              },
              required: ["riskLevel", "summary", "recommendations"]
            }
          }
        });
      } catch (searchError) {
        console.warn("Aviso: Busca Google indisponível ou quota excedida. Tentando processamento padrão sem busca.");
        usedSearch = false;
        
        // 2. SEGUNDA TENTATIVA: Sem busca do Google (Evita limite estrito de Grounding)
        try {
          response = await ai.models.generateContent({
            model: 'gemini-3.5-flash',
            contents: `O usuário descreveu o seguinte problema em seu condomínio ou dúvida jurídica: "${input}". 
            Aja como um especialista em direito condominal e imobiliário da Soares Martins Advogados no Rio de Janeiro. 
            Analise a situação de forma técnica e aprofundada. Fundamente sua resposta na legislação brasileira de condomínios (Código Civil art. 1.331 a 1.358, Lei 4.591/64) e jurisprudência aplicável.
            Responda estruturado como JSON com as chaves: riskLevel ("LOW" | "MEDIUM" | "HIGH"), summary (resumo claro e explicativo da lei) e recommendations (lista de 3 a 5 recomendações práticas).`,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  riskLevel: {
                    type: Type.STRING,
                    description: "Nível de risco jurídico: LOW, MEDIUM, HIGH"
                  },
                  summary: {
                    type: Type.STRING,
                    description: "Um resumo técnico e legalmente embasado sobre o problema apresentado."
                  },
                  recommendations: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Lista de 3 a 5 recomendações práticas e passos jurídicos recomendados."
                  }
                },
                required: ["riskLevel", "summary", "recommendations"]
              }
            }
          });
        } catch (apiError) {
          console.warn("Aviso: Serviço da API Gemini indisponível ou instável. Iniciando fallback de contingência local...");
          const fallbackResult = getLocalDiagnosticFallback(input);
          return res.json(fallbackResult);
        }
      }

      const text = response.text || "{}";
      let parsedResult;
      try {
        parsedResult = JSON.parse(text);
      } catch (e) {
        parsedResult = {
          riskLevel: 'MEDIUM',
          summary: "Análise preliminar automatizada Soares Martins: " + text,
          recommendations: [
            "Solicite uma análise detalhada diretamente aos nossos advogados especializados.",
            "Consulte a convenção interna e o regimento de seu condomínio.",
            "Evite adotar medidas drásticas sem a devida consultoria legal prévia."
          ]
        };
      }

      // Extract sources if available
      if (usedSearch) {
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (chunks && chunks.length > 0) {
          const sources: Array<{ title: string; uri: string }> = [];
          const seenUris = new Set<string>();
          
          for (const chunk of chunks) {
            if (chunk.web && chunk.web.uri && chunk.web.title) {
              if (!seenUris.has(chunk.web.uri)) {
                seenUris.add(chunk.web.uri);
                sources.push({
                  title: chunk.web.title,
                  uri: chunk.web.uri
                });
              }
            }
          }
          
          if (sources.length > 0) {
            parsedResult.sources = sources;
          }
        }
      }

      return res.json(parsedResult);
    } catch (err) {
      console.warn("Aviso: Falha de processamento geral. Acionando fallback absoluto...");
      const fallbackResult = getLocalDiagnosticFallback(req?.body?.input || "");
      return res.json(fallbackResult);
    }
  });

  // Helper local para diagnóstico de contingência inteligente (Garante funcionamento mesmo offline ou sem quota)
  function getLocalDiagnosticFallback(input: string) {
    const textNormalized = input.toLowerCase();
    
    // Categorias de maior relevância condominial
    if (textNormalized.includes("barulho") || textNormalized.includes("sossego") || textNormalized.includes("som") || textNormalized.includes("gritaria") || textNormalized.includes("vizinho")) {
      return {
        riskLevel: 'MEDIUM',
        summary: "Análise de Sossego e Perturbação (Código Civil Art. 1.336, IV e Lei de Contravenções Penais Art. 42). O direito ao sossego nas unidades residenciais é protegido por lei. O condômino tem o dever de utilizar as partes comuns de maneira a não perturbar o sossego dos demais ocupantes, sob pena de advertências ou multas estipuladas no regulamento interno e na convenção.",
        recommendations: [
          "Registre todas as perturbações formalmente no Livro de Ocorrências (físico ou digital) do condomínio com datas e horários exatos.",
          "Comunique o síndico por escrito ou e-mail, solicitando que a administração aplique as sanções previstas na convenção do condomínio.",
          "Se o barulho persistir sem atuação do condomínio, reuna provas (testemunhas, medição de decibéis por app, vídeos) para fundamentar uma notificação extrajudicial ou ação de obrigação de não fazer.",
          "Em casos extremos de perturbação tardia do trabalho ou repouso, acione as autoridades policiais por infração ao art. 42 do Decreto-Lei nº 3.688/41 (Lei das Contravenções Penais)."
        ],
        sources: [
          { title: "Artigo 1.336 do Código Civil Brasileiro - Direitos e Deveres do Condômino", uri: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" },
          { title: "Artigo 42 do Decreto-Lei nº 3.688/1941 - Lei das Contravenções Penais", uri: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3688.htm" }
        ]
      };
    }

    if (textNormalized.includes("vazamento") || textNormalized.includes("infiltra") || textNormalized.includes("água") || textNormalized.includes("vazar") || textNormalized.includes("teto") || textNormalized.includes("chuva")) {
      return {
        riskLevel: 'HIGH',
        summary: "Análise de Infiltração e Danos Estruturais (Responsabilidade Civil - Código Civil Art. 1.331 e Art. 927). Em infiltrações prediais, é essencial diagnosticar a causa do vazamento. Se a origem do vazamento está na prumada principal (coluna geral), a responsabilidade pelas obras de reparação é integral do condomínio. Se a origem for ramificação horizontal exclusiva de uma unidade autônoma superior, o proprietário do imóvel de cima responde civilmente pelos danos causados.",
        recommendations: [
          "Solicite imediatamente uma vistoria técnica de um encanador ou profissional especializado para emitir um laudo indicando a origem física da infiltração.",
          "Comunique formalmente o condomínio por meio de e-mail e livro de ocorrências para resguardar seus direitos em caso de danos nas tubulações comuns.",
          "Envie uma notificação extrajudicial por escrito com prazo razoável de reparo ao proprietário vizinho caso a origem seja privativa.",
          "Guarde todos os recibos, fotos dos danos materiais e orçamentos detalhados para instruir eventual pedido de indenização ou reembolso judicial das despesas emergenciais."
        ],
        sources: [
          { title: "Código Civil - Da Responsabilidade Civil (Artigos 927 e 186)", uri: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" },
          { title: "Artigo 1.331 do Código Civil - Divisão de Propriedade em Edificações", uri: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" }
        ]
      };
    }

    if (textNormalized.includes("assembleia") || textNormalized.includes("votação") || textNormalized.includes("votar") || textNormalized.includes("quórum") || textNormalized.includes("ata") || textNormalized.includes("reunião")) {
      return {
        riskLevel: 'MEDIUM',
        summary: "Análise de Regularidade de Assembleias de Condomínio (Código Civil Art. 1.350 a 1.355). Todas as deliberações em assembleia só têm validade legal se todos os condôminos forem regularmente convocados. Além disso, certas votações (alteração de convenção, regimento interno, destituição do síndico, realização de obras úteis ou voluptuárias) exigem quóruns estritos previstos no Código Civil ou na própria convenção sob pena de nulidade.",
        recommendations: [
          "Verifique se o edital de convocação foi enviado com antecedência legal mínima para todas as unidades sem exceção.",
          "Examine a convenção condominial para checar os quóruns obrigatórios para a aprovação do tema específico discutido na reunião.",
          "Exija o registro em ata detalhada de todas as presenças, impugnações declaradas em plenário e a exata proporção de frações ideais na votação.",
          "Havendo irregularidades procedimentais graves na convocação ou votação, consulte assessoria jurídica para ingressar com ação de anulação de assembleia no prazo decadencial."
        ],
        sources: [
          { title: "Artigos 1.350 a 1.355 do Código Civil - Convocação, Quóruns e Deliberações", uri: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" }
        ]
      };
    }

    if (textNormalized.includes("inadimplemento") || textNormalized.includes("atraso") || textNormalized.includes("dívida") || textNormalized.includes("condomínio") || textNormalized.includes("taxa") || textNormalized.includes("pagar")) {
      return {
        riskLevel: 'HIGH',
        summary: "Cobrança de Cotas Condominiais e Inadimplência (Código Civil Art. 1.336, I e Código de Processo Civil Art. 784, X). A cota condominial é uma obrigação 'propter rem' e, conforme o novo CPC, as despesas ordinárias e extraordinárias constituem título executivo extrajudicial. Isso permite que a cobrança judicial seja feita por meio de Execução direta, agilizando imensamente o recebimento e autorizando medidas rápidas como a penhora do próprio imóvel devedor.",
        recommendations: [
          "Consulte o regimento interno para aplicação imediata de multa de 2% e juros de mora estipulados sobre a parcela em atraso.",
          "Busque inicialmente uma composição amigável enviando notificações de cobrança extrajudicial para celebração de termo de acordo formal.",
          "Caso o atraso ultrapasse o limite razoável tolerado, ingresse prontamente com a Ação de Execução de Título Extrajudicial para recuperação célere do saldo devedor.",
          "Garanta que a ata de aprovação da previsão orçamentária que fixou a cota condominial esteja devidamente lavrada e guardada, pois ela é peça essencial para a execução."
        ],
        sources: [
          { title: "Artigo 784, Inciso X do Código de Processo Civil (Títulos Executivos)", uri: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm" },
          { title: "Direito de Contribuir - Código Civil Artigo 1.336, Inciso I", uri: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" }
        ]
      };
    }

    if (textNormalized.includes("animal") || textNormalized.includes("pet") || textNormalized.includes("gato") || textNormalized.includes("cachorro") || textNormalized.includes("cão")) {
      return {
        riskLevel: 'LOW',
        summary: "Direito de Permanência de Animais em Condomínios (Jurisprudência Pacífica do STJ). A proibição absoluta e abstrata de permanência de animais de estimação em convenções ou regimentos é considerada abusiva pela jurisprudência do Superior Tribunal de Justiça (STJ). O condomínio só pode restringir ou punir a presença de pets se houver perturbação comprovada do sossego, segurança ou à higiene coletiva dos moradores.",
        recommendations: [
          "Verifique as cláusulas do regimento sobre o transporte e trânsito dos animais em elevadores (ex: exigência de guia ou colo) e áreas comuns.",
          "Mantenha sempre os registros de vacinação atualizados e zele pela conduta pacífica do animal para blindar-se de queixas infundadas.",
          "Se for notificado de proibição arbitrária unicamente pela existência do animal, envie uma contra-notificação invocando a tese fixada pelo STJ.",
          "Lembre-se que o direito ao pet cessa se houver latido contínuo que retire comprovadamente o sossego alheio ou represente real ameaça de ataque."
        ],
        sources: [
          { title: "Acórdão do Recurso Especial (REsp) 1783074 - Decisão do STJ sobre pets em condomínio", uri: "https://processo.stj.jus.br/processo/pesquisa/" }
        ]
      };
    }

    if (textNormalized.includes("obra") || textNormalized.includes("reforma") || textNormalized.includes("construção") || textNormalized.includes("pedreiro") || textNormalized.includes("barulho de obra")) {
      return {
        riskLevel: 'MEDIUM',
        summary: "Diretrizes de Obras e Reformas em Unidades Autônomas (ABNT NBR 16.280 e Código Civil Art. 1.336, II). Toda reforma interna que possa impactar a segurança estrutural ou as prumadas de água e gás do edifício precisa cumprir os requisitos da norma técnica ABNT NBR 16.280. O morador é obrigado a entregar um plano detalhado de obra assinado por engenheiro ou arquiteto habilitado junto com a respectiva ART/RRT.",
        recommendations: [
          "Solicite imediatamente ao condômino a apresentação da ART (Anotação de Responsabilidade Técnica) e o cronograma da obra antes que ela inicie.",
          "O síndico tem o poder e o dever legal de embargar ou paralisar administrativamente obras que coloquem em risco evidente a estabilidade do prédio.",
          "Observe rigidamente os horários e dias úteis definidos pelo Regimento Interno para ruídos de obras e movimentação de materiais e caçambas.",
          "Fiscalize se os entulhos resultantes estão sendo retirados adequadamente pelo proprietário, proibindo o descarte em lixeiras normais do condomínio."
        ],
        sources: [
          { title: "ABNT NBR 16.280 - Reforma em edificações — Sistema de gestão de reformas", uri: "https://www.abnt.org.br/" },
          { title: "Dever de não alterar a fachada ou partes estruturais - CC Artigo 1.336, II", uri: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" }
        ]
      };
    }

    // Diagnóstico Padrão Geral para outros assuntos de Direito Condominial
    return {
      riskLevel: 'MEDIUM',
      summary: "Diagnóstico Preliminar de Direito de Condomínios e Imobiliário. A convivência em condomínio edilício e a gestão condominial envolvem uma teia de regulamentos dispostos no Código Civil Brasileiro (Artigos 1.331 a 1.358-A), na Lei de Condomínios (Lei Federal nº 4.591/1964) e nas normas internas (Convenção e Regimento Interno). Casos de conflitos de vizinhança, responsabilidade civil do síndico ou de condôminos requerem análise individual detalhada das provas.",
      recommendations: [
        "Consulte e estude minuciosamente a Convenção do Condomínio e o Regimento Interno aplicáveis ao seu edifício.",
        "Registre sempre as ocorrências, problemas ou irregularidades de forma formal e documentada (e-mails, livros, fotos).",
        "Busque canais internos de diálogo amigável promovidos pela administração ou síndico antes de judicializar a contenda.",
        "Marque uma reunião direta com a nossa banca de advogados especialistas para fundamentar as medidas ideais ao seu caso real."
      ],
      sources: [
        { title: "Código Civil Brasileiro - Seção de Condomínio Edilício (Artigo 1.331 e seguintes)", uri: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" },
        { title: "Lei nº 4.591 de 16 de Dezembro de 1964 - Dispõe sobre condomínios e incorporações", uri: "https://www.planalto.gov.br/ccivil_03/leis/L4591.htm" }
      ]
    };
  }

  // Permanent 301 redirect for legacy judicial auctions URL (exact match, preserves query string)
  app.get(/^\/assessoria-leiloes-judiciais\/?$/, (req, res) => {
    const queryIndex = req.originalUrl.indexOf('?');
    const queryString = queryIndex !== -1 ? req.originalUrl.slice(queryIndex) : '';
    return res.redirect(301, `/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/${queryString}`);
  });

  // Permanent 301 redirects for the 104 eligible property alias URLs (Prompt 6.4)
  // Exact pathname lookup (normalizing only a single trailing slash), GET/HEAD only, preserves query string
  const PROPERTY_ALIAS_REDIRECTS = new Map<string, string>([
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-afonso-de-taunay-631-apto-101/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-jornalista-ricardo-marinho-300-apto-312/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/barra-da-tijuca/apartamento/avenida-lucio-costa-6500-apto-203/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-alvaro-ramos-405-bloco-1-apto-1804/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-da-passagem-159-apto-803/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-general-goes-monteiro-8-bloco-f-apto-203/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-guilhermina-guinle-18-apto-401/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-lauro-muller-26-apto-1001/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-muniz-barreto-525-apto-301/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-sao-clemente-262-bloco-2-apto-1009/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/botafogo/apartamento/rua-voluntarios-da-patria-166-apto-203/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/catete/apartamento/rua-andrade-pertence-28-apto-704/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/av-gomes-freire-740-apto-202", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740-apto-202/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740-apto-202/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-nossa-senhora-de-fatima-60-apto-501/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-rio-branco-185-apto-1224/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-treze-de-maio-47-apto-1808/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/gomes-freire-740-apto-202", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/avenida-gomes-freire-740-apto-202/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-evaristo-da-veiga-21-apto-503/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/centro/apartamento/rua-leandro-martins-22-apto-620/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-atlantica-3806-apto-312/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-314-apto-1101/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-nossa-senhora-de-copacabana-903-apto-301/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/avenida-princesa-isabel-134-apto-801/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-105-apto-801", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105-apto-801/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/barata-ribeiro-54-apto-301", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54-apto-301/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barao-de-ipanema-105-apto-604/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-105-apto-801/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-334-apto-303/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-barata-ribeiro-54-apto-301/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-decio-vilares-265-apto-304/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-domingos-ferreira-10-apto-1002/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-duvivier-50-apto-201/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-figueiredo-magalhaes-286-sala-612", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286-sala-612/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-francisco-sa-38-apto-205/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-hilario-de-gouveia-132-apto-502/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124-apto-102/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-124-apto-102", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-moraes-124-apto-102/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-marechal-mascarenhas-de-morais-190-apto-703/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-raul-pompeia-240-apto-702/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-sa-ferreira-188-apto-804/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/apartamento/rua-siqueira-campos-143-apto-740/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/predio-comercial/rua-tonelero-202", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/hotel/rua-tonelero-202/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/copacabana/sala/rua-figueiredo-magalhaes-286-sala-612/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/cosme-velho/cobertura/praca-sao-judas-tadeu-6-apto-601/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/avenida-rui-barbosa-408-apto-201/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praca-jose-de-alencar-5-apto-215/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-12-apto-306/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/praia-do-flamengo-284-apto-301/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-almirante-tamandare-21-apto-1101/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-correa-dutra-99-apto-803/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-honorio-de-barros-23-apto-601/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/flamengo/apartamento/rua-marques-de-abrantes-16-apto-203/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-major-rubens-vaz-97-apto-201/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gavea/apartamento/rua-marques-de-sao-vicente-86-apto-104/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/gloria/apartamento/rua-santo-amaro-172-apto-205/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-davi-campista-296-apto-603/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/apartamento/rua-desembargador-burle-55-apto-302/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/humaita/cobertura/rua-engenheiro-marques-porto-77-cobertura-01/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-apto-1501", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-barao-da-torre-292-apto-404/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-vinicius-de-moraes-71-apto-402/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-188-apto-602/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/apartamento/rua-visconde-de-piraja-82-loja-103", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82-loja-103/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/imovel/rua-visconde-de-piraja-82-loja-103", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82-loja-103/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/ipanema/loja/rua-visconde-de-piraja-82-loja-103/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-botanico/apartamento/rua-engenheiro-pena-chaves-36-apto-402/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/jardim-guanabara/apartamento/rua-breno-guimaraes-106-apto-105/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/avenida-henrique-dodsworth-133-apto-206/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/apartamento/rua-fonte-da-saudade-270-apto-402", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270-apto-402/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/lagoa/cobertura/rua-fonte-da-saudade-270-apto-402/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-336-bloco-1-apto-826/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347-407", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/laranjeiras/apartamento/rua-das-laranjeiras-347/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/ataulfo-de-paiva-50-bloco-c1-apto-404", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-bloco-c1-apto-404/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-bloco-c1-apto-404/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-apto-404", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/avenida-ataulfo-de-paiva-50-bloco-c1-apto-404/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-capitao-cesar-de-andrade-168-apto-1104/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-general-urquiza-117-apto-501/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leblon/apartamento/rua-professor-saboya-ribeiro-60-apto-104/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/leme/apartamento/rua-gustavo-sampaio-723-apto-601/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/avenida-maracana-480-apto-902/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/maracana/apartamento/rua-morais-e-silva-51-apto-1401/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi-icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/avenida-jornalista-alberto-francisco-torres-237-apto-1004/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/icarai/apartamento/rua-domingues-de-sa-206-bloco-02-apto-1501/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/niteroi/apartamento/rua-vereador-duque-estrada-169-bloco-3-apto-402/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/rio-comprido/apartamento/avenida-presidente-vargas-3555-bloco-e-apto-403/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/francisco-muratori-30-apto-301", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30-apto-301/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/apartamento/rua-francisco-muratori-30-apto-301/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casarao/rua-joaquim-murtinho-587", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/pousada-casarao/rua-joaquim-murtinho-587/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/imovel-residencial/rua-julio-otoni-254", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/santa-teresa/casa/rua-julio-otoni-254/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/avenida-prefeito-mendes-de-morais-1400-bloco-2-apto-503/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/sao-conrado/apartamento/estrada-das-canoas-722-bloco-2-apto-109/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-barao-de-itapagipe-417-bloco-a-apto-501/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-enes-de-souza-45-apto-204/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-francisco-xavier-90-apto-503/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-sao-miguel-335-bloco-2-apto-205/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/apartamento/rua-uruguai-94-apto-104/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/tijuca/cobertura/rua-delgado-de-carvalho-75-cobertura-01/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/avenida-portugal-584-apto-501/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/ramon-franco-120-apto-402", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120-apto-402/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-candido-gaffree-166-apto-202/"],
    ["/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120", "/assessoria-leiloes-judiciais-imoveis-rio-de-janeiro/urca/apartamento/rua-ramon-franco-120-apto-402/"],
  ]);

  app.use((req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      return next();
    }
    const rawPathname = req.path;
    const normalizedPathname =
      rawPathname.length > 1 && rawPathname.endsWith("/")
        ? rawPathname.slice(0, -1)
        : rawPathname;
    const targetPath = PROPERTY_ALIAS_REDIRECTS.get(normalizedPathname);
    if (targetPath) {
      const queryIndex = req.originalUrl.indexOf("?");
      const queryString = queryIndex !== -1 ? req.originalUrl.slice(queryIndex) : "";
      return res.redirect(301, `${targetPath}${queryString}`);
    }
    return next();
  });

  // Serve static assets / Vite middleware
  const isDev = process.env.NODE_ENV === "development";

  if (isDev) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    const notFoundPage = path.join(distPath, '404.html');

    const sendNotFound = (res: express.Response) => {
      res.set('X-Robots-Tag', 'noindex, follow');
      if (fs.existsSync(notFoundPage) && fs.statSync(notFoundPage).isFile()) {
        return res.status(404).sendFile(notFoundPage);
      }
      return res.status(404).type('text/plain; charset=utf-8').send('Página não encontrada (404).');
    };

    app.get('/404.html', (_req, res) => sendNotFound(res));
    app.use(express.static(distPath));

    // Serve existing pre-rendered HTML files; return real HTTP 404 for unknown routes (eliminates Soft 404)
    app.use((req, res) => {
      try {
        const decodedPath = decodeURIComponent(req.path || '/');
        if (decodedPath.includes('\0') || decodedPath.includes('\\')) {
          return sendNotFound(res);
        }

        const relPath = decodedPath.startsWith('/') ? decodedPath.slice(1) : decodedPath;
        const candidateFile = path.resolve(distPath, relPath);
        if (
          candidateFile.startsWith(distPath + path.sep) &&
          fs.existsSync(candidateFile) &&
          fs.statSync(candidateFile).isFile()
        ) {
          return res.sendFile(candidateFile);
        }

        const candidateIndex = path.resolve(distPath, relPath, 'index.html');
        if (
          candidateIndex.startsWith(distPath + path.sep) &&
          fs.existsSync(candidateIndex) &&
          fs.statSync(candidateIndex).isFile()
        ) {
          return res.sendFile(candidateIndex);
        }
      } catch (_e) {
        return sendNotFound(res);
      }
      return sendNotFound(res);
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
