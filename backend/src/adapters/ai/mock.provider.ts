import { IAiProvider, DiscoveryResult, SkillRecommendation } from './ai.interface';

type CandidateSkill = {
  id: string;
  slug: string;
  name: string;
  description: string;
  versions: Array<{
    version: string;
    securityAssessment?: { score: number | null; status: string } | null;
    qualityAssessment?: { score: number | null } | null;
  }>;
};

interface DomainCluster {
  category: string;
  keywords: string[];
  synonyms: Record<string, string[]>;
}

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'your', 'have',
  'will', 'need', 'want', 'help', 'build', 'building', 'create', 'creating',
  'make', 'making', 'using', 'used', 'project', 'app', 'application', 'system',
  'tool', 'tools', 'code', 'how', 'what', 'best', 'good', 'some', 'more',
  'about', 'can', 'could', 'should', 'would', 'like', 'just', 'also', 'when',
  'where', 'which', 'their', 'there', 'then', 'than', 'them', 'they', 'been',
  'being', 'were', 'are', 'was', 'has', 'had', 'does', 'did', 'not', 'but',
  'out', 'all', 'any', 'one', 'two', 'new', 'use', 'way', 'work', 'working',
]);

const DOMAIN_CLUSTERS: DomainCluster[] = [
  {
    category: 'Web3 & Smart Contracts',
    keywords: [
      'solidity', 'foundry', 'hardhat', 'solana', 'anchor', 'web3',
      'smart contract', 'evm', 'ethereum', 'defi', 'erc20', 'erc721',
      'nft', 'wagmi', 'viem', 'ethers', 'blockchain', 'crypto', 'token',
    ],
    synonyms: {
      'smart contract': ['solidity', 'foundry', 'hardhat', 'solana', 'evm'],
      blockchain: ['web3', 'solidity', 'solana', 'ethereum'],
      ethereum: ['solidity', 'evm', 'foundry', 'hardhat', 'wagmi', 'viem'],
      solana: ['anchor', 'rust', 'web3'],
      defi: ['solidity', 'smart contract', 'erc20', 'web3'],
    },
  },
  {
    category: 'Fintech & Payments',
    keywords: [
      'stripe', 'plaid', 'pci', 'pci-dss', 'fintech', 'payment', 'payments',
      'billing', 'checkout', 'subscription', 'subscriptions', 'invoice',
      'banking', 'ledger', 'kyc', 'aml', 'treasury',
    ],
    synonyms: {
      payment: ['stripe', 'checkout', 'billing', 'pci', 'fintech'],
      payments: ['stripe', 'checkout', 'billing', 'pci', 'fintech'],
      banking: ['plaid', 'fintech', 'ledger', 'pci'],
      pci: ['pci-dss', 'security', 'fintech', 'stripe'],
      subscription: ['stripe', 'billing', 'checkout'],
    },
  },
  {
    category: 'Security & Auditing',
    keywords: [
      'owasp', 'security', 'audit', 'auditing', 'vulnerability', 'pentest',
      'xss', 'sqli', 'csrf', 'rbac', 'oauth', 'jwt', 'cve', 'semgrep',
      'secrets', 'static analysis', 'encryption', 'compliance', 'hardening',
    ],
    synonyms: {
      security: ['owasp', 'audit', 'vulnerability', 'hardening', 'rbac'],
      audit: ['security', 'owasp', 'vulnerability', 'static analysis'],
      pentest: ['owasp', 'security', 'vulnerability', 'xss', 'sqli'],
      auth: ['better-auth', 'oauth', 'jwt', 'rbac', 'security'],
    },
  },
  {
    category: 'Game Development & 3D',
    keywords: [
      'godot', 'gdscript', 'unity', 'unreal', 'ue5', 'threejs', 'three.js',
      'webgl', 'webgpu', 'glsl', 'wgsl', 'shader', 'shaders', 'bevy',
      'rapier', 'phaser', 'pygame', 'gamedev', 'game', 'physics', '3d', '2d',
      'babylon', 'canvas', 'ecs',
    ],
    synonyms: {
      gamedev: ['godot', 'unity', 'unreal', 'bevy', 'phaser', 'pygame'],
      game: ['gamedev', 'godot', 'unity', 'unreal', 'phaser', 'pygame', 'bevy'],
      '3d': ['threejs', 'webgl', 'shader', 'godot', 'unity', 'unreal', 'bevy'],
      shader: ['glsl', 'wgsl', 'webgl', 'webgpu', 'threejs'],
      physics: ['rapier', 'godot', 'unity', 'bevy'],
      threejs: ['three.js', 'webgl', '3d', 'shader'],
      'three.js': ['threejs', 'webgl', '3d', 'shader'],
    },
  },
  {
    category: 'Media, Video & Audio',
    keywords: [
      'ffmpeg', 'video', 'reels', 'shorts', 'remotion', 'mp4', 'transcode',
      'flux', 'comfyui', 'stable diffusion', 'image', 'whisper', 'elevenlabs',
      'audio', 'tts', 'stt', 'speech', 'voice', 'podcast', 'media', 'render',
    ],
    synonyms: {
      video: ['ffmpeg', 'remotion', 'reels', 'shorts', 'transcode'],
      reels: ['video', 'shorts', 'ffmpeg', 'remotion'],
      image: ['flux', 'comfyui', 'stable diffusion'],
      audio: ['whisper', 'elevenlabs', 'tts', 'stt', 'voice'],
      tts: ['elevenlabs', 'audio', 'speech', 'voice'],
      speech: ['whisper', 'elevenlabs', 'tts', 'stt', 'audio'],
    },
  },
  {
    category: 'Documentation & Education',
    keywords: [
      'mermaid', 'excalidraw', 'diagram', 'diagrams', 'flowchart', 'slides',
      'presentation', 'deck', 'socratic', 'tutor', 'learn', 'learning',
      'education', 'teaching', 'docs', 'documentation', 'mintlify', 'openapi',
      'swagger', 'markdown', 'mdx',
    ],
    synonyms: {
      diagram: ['mermaid', 'excalidraw', 'flowchart'],
      diagrams: ['mermaid', 'excalidraw', 'flowchart'],
      docs: ['mintlify', 'documentation', 'openapi', 'markdown', 'mermaid'],
      documentation: ['docs', 'mintlify', 'openapi', 'markdown'],
      tutor: ['socratic', 'learn', 'education', 'teaching'],
      learn: ['socratic', 'tutor', 'education'],
      slides: ['presentation', 'deck', 'mermaid'],
    },
  },
  {
    category: 'Frontend & UI/UX',
    keywords: [
      'react', 'next.js', 'nextjs', 'vue', 'svelte', 'sveltekit', 'nuxt',
      'astro', 'tailwind', 'tailwindcss', 'shadcn', 'radix', 'gsap', 'framer',
      'framer-motion', 'motion', 'animation', 'color', 'oklch', 'palette',
      'design system', 'accessibility', 'a11y', 'wcag', 'aria', 'css', 'ui',
      'ux', 'frontend',
    ],
    synonyms: {
      nextjs: ['next.js', 'react', 'frontend'],
      'next.js': ['nextjs', 'react', 'frontend'],
      tailwindcss: ['tailwind', 'css', 'shadcn'],
      tailwind: ['tailwindcss', 'css', 'shadcn'],
      animation: ['gsap', 'framer', 'framer-motion', 'motion'],
      framer: ['framer-motion', 'motion', 'animation', 'react'],
      a11y: ['accessibility', 'wcag', 'aria'],
      accessibility: ['a11y', 'wcag', 'aria'],
      color: ['oklch', 'palette', 'design system', 'tailwind'],
      oklch: ['color', 'palette', 'css'],
    },
  },
  {
    category: 'Testing & QA',
    keywords: [
      'playwright', 'cypress', 'vitest', 'jest', 'pytest', 'tdd', 'bdd',
      'e2e', 'testing', 'test', 'unit test', 'integration', 'coverage',
      'mocking', 'qa',
    ],
    synonyms: {
      testing: ['playwright', 'vitest', 'jest', 'pytest', 'tdd', 'e2e'],
      tdd: ['vitest', 'jest', 'pytest', 'testing'],
      e2e: ['playwright', 'cypress', 'testing'],
    },
  },
  {
    category: 'Backend & APIs',
    keywords: [
      'trpc', 'graphql', 'apollo', 'rest', 'grpc', 'fastapi', 'python',
      'pydantic', 'rust', 'cargo', 'tokio', 'golang', 'go', 'gin', 'node',
      'nodejs', 'express', 'nestjs', 'typescript', 'javascript', 'prisma',
      'drizzle', 'sqlalchemy', 'api', 'backend',
    ],
    synonyms: {
      golang: ['go', 'gin', 'backend'],
      go: ['golang', 'gin', 'backend'],
      python: ['fastapi', 'pydantic', 'pytest', 'sqlalchemy'],
      fastapi: ['python', 'pydantic', 'api'],
      graphql: ['apollo', 'api', 'trpc'],
      typescript: ['node', 'trpc', 'next.js', 'react', 'vitest'],
    },
  },
  {
    category: 'Cloud, DevOps & Databases',
    keywords: [
      'docker', 'dockerfile', 'kubernetes', 'k8s', 'helm', 'terraform', 'iac',
      'cloudflare', 'workers', 'r2', 'postgres', 'postgresql', 'sqlite',
      'redis', 'supabase', 'neon', 'better-auth', 'ci/cd', 'github actions',
      'nginx', 'aws', 'serverless', 'devops', 'database',
    ],
    synonyms: {
      k8s: ['kubernetes', 'helm', 'docker'],
      kubernetes: ['k8s', 'helm', 'docker'],
      postgresql: ['postgres', 'database', 'supabase', 'prisma'],
      postgres: ['postgresql', 'database', 'supabase', 'prisma'],
      database: ['postgres', 'postgresql', 'supabase', 'sqlite', 'prisma', 'redis'],
      cloudflare: ['workers', 'r2', 'serverless'],
      'better-auth': ['auth', 'oauth', 'jwt', 'supabase'],
    },
  },
  {
    category: 'AI, Agents & Developer Tools',
    keywords: [
      'neovim', 'nvim', 'lua', 'vim', 'mcp', 'model context protocol',
      'agent', 'agents', 'llm', 'rag', 'embeddings', 'prompt', 'langgraph',
      'ai', 'cli', 'terminal', 'workflow', 'automation',
    ],
    synonyms: {
      nvim: ['neovim', 'lua', 'vim'],
      neovim: ['nvim', 'lua', 'vim'],
      mcp: ['model context protocol', 'agent', 'llm'],
      'model context protocol': ['mcp', 'agent'],
      llm: ['ai', 'agent', 'rag', 'prompt'],
      rag: ['embeddings', 'llm', 'postgres'],
    },
  },
];

const ALL_TECH_KEYWORDS: string[] = Array.from(
  new Set(DOMAIN_CLUSTERS.flatMap((c) => c.keywords))
);

const SYNONYM_MAP: Map<string, string[]> = (() => {
  const map = new Map<string, string[]>();
  for (const cluster of DOMAIN_CLUSTERS) {
    for (const [term, syns] of Object.entries(cluster.synonyms)) {
      const existing = map.get(term) ?? [];
      map.set(term, Array.from(new Set([...existing, ...syns])));
    }
  }
  return map;
})();

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/c\+\+/g, ' cpp ')
    .replace(/c#/g, ' csharp ')
    .replace(/next\.js/g, ' next.js nextjs ')
    .replace(/three\.js/g, ' three.js threejs ')
    .replace(/ci\/cd/g, ' ci/cd cicd ');
}

function tokenize(text: string): string[] {
  const normalized = normalizeText(text);
  const rawTokens = normalized.split(/[^a-z0-9._-]+/).filter(Boolean);
  const tokens: string[] = [];

  for (const raw of rawTokens) {
    const cleaned = raw.replace(/^[._-]+|[._-]+$/g, '');
    if (!cleaned || cleaned.length < 2 || STOPWORDS.has(cleaned)) continue;
    tokens.push(cleaned);

    // Also emit sub-tokens for hyphenated/dotted identifiers like "better-auth" or "next.js"
    if (cleaned.includes('-') || cleaned.includes('.')) {
      for (const part of cleaned.split(/[.-]+/)) {
        if (part.length >= 2 && !STOPWORDS.has(part)) {
          tokens.push(part);
        }
      }
    }
  }

  return tokens;
}

interface QueryTerm {
  term: string;
  weight: number;
  isPhrase: boolean;
}

function buildQueryTerms(userPrompt: string): {
  queryTerms: QueryTerm[];
  identifiedTech: string[];
  taskCategories: string[];
} {
  const promptLower = userPrompt.toLowerCase();
  const normalizedPrompt = normalizeText(userPrompt);

  // 1. Identify canonical domain technologies mentioned in the prompt
  const identifiedTech = ALL_TECH_KEYWORDS.filter((tech) => {
    if (tech.includes(' ') || tech.includes('-') || tech.includes('.')) {
      return promptLower.includes(tech) || normalizedPrompt.includes(tech);
    }
    const regex = new RegExp(`\\b${tech.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    return regex.test(normalizedPrompt);
  });

  // 2. Determine matching task categories
  const matchedCategories = new Set<string>();
  for (const cluster of DOMAIN_CLUSTERS) {
    if (cluster.keywords.some((kw) => identifiedTech.includes(kw))) {
      matchedCategories.add(cluster.category);
    }
  }
  const taskCategories =
    matchedCategories.size > 0
      ? Array.from(matchedCategories).slice(0, 4)
      : ['Fullstack Development'];

  // 3. Build weighted query terms (exact tokens + phrases + weighted synonyms)
  const termWeights = new Map<string, QueryTerm>();
  const addTerm = (term: string, weight: number, isPhrase: boolean) => {
    const existing = termWeights.get(term);
    if (!existing || weight > existing.weight) {
      termWeights.set(term, { term, weight, isPhrase });
    }
  };

  for (const tech of identifiedTech) {
    addTerm(tech, 1.35, tech.includes(' ') || tech.includes('-') || tech.includes('.'));
    const syns = SYNONYM_MAP.get(tech);
    if (syns) {
      for (const syn of syns) {
        addTerm(syn, 0.6, syn.includes(' ') || syn.includes('-') || syn.includes('.'));
      }
    }
  }

  for (const token of tokenize(userPrompt)) {
    addTerm(token, 1.0, false);
    const syns = SYNONYM_MAP.get(token);
    if (syns) {
      for (const syn of syns) {
        addTerm(syn, 0.55, syn.includes(' ') || syn.includes('-') || syn.includes('.'));
      }
    }
  }

  return {
    queryTerms: Array.from(termWeights.values()),
    identifiedTech,
    taskCategories,
  };
}

function termFreq(tokens: string[], term: string): number {
  let count = 0;
  for (const t of tokens) {
    if (t === term) count += 1;
  }
  return count;
}

function bm25FieldScore(
  tf: number,
  fieldLen: number,
  avgFieldLen: number,
  idf: number,
  k1 = 1.2,
  b = 0.75
): number {
  if (tf === 0 || fieldLen === 0) return 0;
  const normLen = avgFieldLen > 0 ? fieldLen / avgFieldLen : 1;
  return idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + b * normLen)));
}

/**
 * Grounded AI Discovery Provider.
 * Uses a multi-domain BM25 + synonym scorer by default (zero external dependencies,
 * deterministic, zero hallucinated skills), and optionally re-ranks top grounded
 * candidates via OpenAI or Gemini when OPENAI_API_KEY or GEMINI_API_KEY is set.
 */
export class MockAiProvider implements IAiProvider {
  public readonly providerName = 'mock-grounded-discovery';

  async discoverSkills(
    userPrompt: string,
    candidateSkills: CandidateSkill[]
  ): Promise<DiscoveryResult> {
    const { queryTerms, identifiedTech, taskCategories } = buildQueryTerms(userPrompt);

    if (candidateSkills.length === 0 || queryTerms.length === 0) {
      return {
        parsedIntent: {
          primaryGoal: userPrompt.slice(0, 150),
          identifiedTechnologies: identifiedTech,
          taskCategories,
        },
        recommendations: [],
        explanation:
          'No directly matching skills found in the current registry catalog for these specific requirements.',
        providerUsed: this.providerName,
      };
    }

    // Pre-tokenize all candidate fields
    const docs = candidateSkills.map((skill) => {
      const slugTokens = tokenize(skill.slug);
      const nameTokens = tokenize(skill.name);
      const descTokens = tokenize(skill.description);
      const combinedLower = `${skill.slug} ${skill.name} ${skill.description}`.toLowerCase();
      const tokenSet = new Set([...slugTokens, ...nameTokens, ...descTokens]);
      return { skill, slugTokens, nameTokens, descTokens, combinedLower, tokenSet };
    });

    const N = docs.length;
    const avgSlugLen = docs.reduce((s, d) => s + d.slugTokens.length, 0) / N;
    const avgNameLen = docs.reduce((s, d) => s + d.nameTokens.length, 0) / N;
    const avgDescLen = docs.reduce((s, d) => s + d.descTokens.length, 0) / N;

    // Document frequency & IDF per query term
    const idfMap = new Map<string, number>();
    for (const qt of queryTerms) {
      let df = 0;
      for (const doc of docs) {
        if (qt.isPhrase ? doc.combinedLower.includes(qt.term) : doc.tokenSet.has(qt.term)) {
          df += 1;
        }
      }
      const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      idfMap.set(qt.term, idf);
    }

    // Score each candidate using field-weighted BM25
    const rawScored: Array<{
      skill: CandidateSkill;
      rawScore: number;
      matchedTerms: string[];
      secScore: number;
      qualScore: number;
    }> = [];

    for (const doc of docs) {
      let rawScore = 0;
      const matchedTerms: string[] = [];

      for (const qt of queryTerms) {
        const idf = idfMap.get(qt.term) ?? 0;
        let termScore = 0;

        if (qt.isPhrase) {
          if (doc.skill.slug.toLowerCase().includes(qt.term)) termScore += 3.0 * idf;
          if (doc.skill.name.toLowerCase().includes(qt.term)) termScore += 2.5 * idf;
          if (doc.skill.description.toLowerCase().includes(qt.term)) termScore += 1.2 * idf;
        } else {
          const slugTf = termFreq(doc.slugTokens, qt.term);
          const nameTf = termFreq(doc.nameTokens, qt.term);
          const descTf = termFreq(doc.descTokens, qt.term);

          termScore += 3.0 * bm25FieldScore(slugTf, doc.slugTokens.length, avgSlugLen, idf);
          termScore += 2.5 * bm25FieldScore(nameTf, doc.nameTokens.length, avgNameLen, idf);
          termScore += 1.0 * bm25FieldScore(descTf, doc.descTokens.length, avgDescLen, idf);
        }

        if (termScore > 0) {
          rawScore += termScore * qt.weight;
          if (!matchedTerms.includes(qt.term)) {
            matchedTerms.push(qt.term);
          }
        }
      }

      if (rawScore > 0) {
        const latestVersion = doc.skill.versions[0];
        const secScore = latestVersion?.securityAssessment?.score ?? 50;
        const qualScore = latestVersion?.qualityAssessment?.score ?? secScore;
        rawScored.push({
          skill: doc.skill,
          rawScore,
          matchedTerms,
          secScore,
          qualScore,
        });
      }
    }

    rawScored.sort((a, b) => b.rawScore - a.rawScore);

    const maxRaw = rawScored[0]?.rawScore ?? 1;
    const normDenominator = Math.max(maxRaw, 2.0);

    const bm25Recommendations: SkillRecommendation[] = rawScored
      .slice(0, 20)
      .map((item) => {
        const relevanceFactor = Math.min(1.0, item.rawScore / normDenominator);
        const securityFactor = item.secScore / 100;
        const qualityFactor = item.qualScore / 100;
        const confidenceScore =
          Math.round(
            Math.min(
              0.99,
              relevanceFactor * 0.75 + securityFactor * 0.15 + qualityFactor * 0.1
            ) * 100
          ) / 100;

        return {
          skillId: item.skill.id,
          slug: item.skill.slug,
          name: item.skill.name,
          confidenceScore,
          reason: `BM25 match on [${item.matchedTerms.slice(0, 6).join(', ')}]. Security score: ${item.secScore}/100.`,
          potentialConflicts:
            item.secScore < 70
              ? ['Notice: This skill has security findings that should be reviewed before deployment.']
              : [],
        };
      });

    // Optional LLM re-ranking over the top BM25-grounded candidates
    if (bm25Recommendations.length > 0) {
      const llmReranked = await this.tryLlmRerank(
        userPrompt,
        bm25Recommendations.slice(0, 12),
        candidateSkills
      );
      if (llmReranked) {
        return {
          parsedIntent: {
            primaryGoal: userPrompt.slice(0, 150),
            identifiedTechnologies: identifiedTech,
            taskCategories,
          },
          recommendations: llmReranked.recommendations,
          explanation: `AI-reranked ${llmReranked.recommendations.length} grounded skills for your project stack (${identifiedTech.join(', ') || 'general'}).`,
          providerUsed: llmReranked.providerUsed,
        };
      }
    }

    return {
      parsedIntent: {
        primaryGoal: userPrompt.slice(0, 150),
        identifiedTechnologies: identifiedTech,
        taskCategories,
      },
      recommendations: bm25Recommendations,
      explanation:
        bm25Recommendations.length > 0
          ? `Found ${bm25Recommendations.length} indexed skills matching your project stack (${identifiedTech.join(', ') || 'general'}).`
          : 'No directly matching skills found in the current registry catalog for these specific requirements.',
      providerUsed: this.providerName,
    };
  }

  private async tryLlmRerank(
    userPrompt: string,
    topCandidates: SkillRecommendation[],
    allCandidates: CandidateSkill[]
  ): Promise<{ recommendations: SkillRecommendation[]; providerUsed: string } | null> {
    const openAiKey = process.env.OPENAI_API_KEY?.trim();
    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    if (!openAiKey && !geminiKey) {
      return null;
    }

    const candidateBySlug = new Map(allCandidates.map((s) => [s.slug, s]));
    const recBySlug = new Map(topCandidates.map((r) => [r.slug, r]));

    const compactCandidates = topCandidates.map((rec) => {
      const full = candidateBySlug.get(rec.slug);
      return {
        slug: rec.slug,
        name: rec.name,
        description: full?.description.slice(0, 220) ?? '',
        bm25Score: rec.confidenceScore,
        securityScore: full?.versions[0]?.securityAssessment?.score ?? 50,
      };
    });

    const systemInstruction =
      'You are an AI skill registry ranker. Given a user goal and candidate skills from our database, re-rank the most relevant skills. ONLY select slugs from the provided candidates. Return strict JSON: {"recommendations":[{"slug":"...","confidenceScore":0.0,"reason":"..."}]}.';
    const userMessage = `User goal: ${userPrompt}\n\nCandidates:\n${JSON.stringify(compactCandidates)}`;

    try {
      let rawContent: string | undefined;
      let providerUsed = this.providerName;

      if (openAiKey) {
        providerUsed = 'openai-reranked-discovery';
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${openAiKey}`,
          },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
            temperature: 0.1,
            response_format: { type: 'json_object' },
            messages: [
              { role: 'system', content: systemInstruction },
              { role: 'user', content: userMessage },
            ],
          }),
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) return null;
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        rawContent = data.choices?.[0]?.message?.content;
      } else if (geminiKey) {
        providerUsed = 'gemini-reranked-discovery';
        const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(geminiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: `${systemInstruction}\n\n${userMessage}` }] }],
              generationConfig: {
                temperature: 0.1,
                responseMimeType: 'application/json',
              },
            }),
            signal: AbortSignal.timeout(8000),
          }
        );
        if (!res.ok) return null;
        const data = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        rawContent = data.candidates?.[0]?.content?.parts?.[0]?.text;
      }

      if (!rawContent) return null;
      const parsed = JSON.parse(rawContent) as {
        recommendations?: Array<{ slug?: string; confidenceScore?: number; reason?: string }>;
      };

      if (!Array.isArray(parsed.recommendations)) return null;

      // Grounding check: strictly keep only candidates that actually exist in the DB
      const grounded: SkillRecommendation[] = [];
      const seenSlugs = new Set<string>();

      for (const item of parsed.recommendations) {
        if (!item.slug || seenSlugs.has(item.slug)) continue;
        const realSkill = candidateBySlug.get(item.slug);
        const origRec = recBySlug.get(item.slug);
        if (!realSkill || !origRec) continue;

        seenSlugs.add(item.slug);
        const score =
          typeof item.confidenceScore === 'number' && Number.isFinite(item.confidenceScore)
            ? Math.max(0.05, Math.min(0.99, Math.round(item.confidenceScore * 100) / 100))
            : origRec.confidenceScore;

        grounded.push({
          skillId: realSkill.id,
          slug: realSkill.slug,
          name: realSkill.name,
          confidenceScore: score,
          reason:
            typeof item.reason === 'string' && item.reason.trim().length > 0
              ? item.reason.trim()
              : origRec.reason,
          potentialConflicts: origRec.potentialConflicts,
        });
      }

      if (grounded.length === 0) return null;
      grounded.sort((a, b) => b.confidenceScore - a.confidenceScore);
      return { recommendations: grounded, providerUsed };
    } catch {
      // Fall back cleanly to deterministic BM25 scorer
      return null;
    }
  }
}

export const mockAiProvider = new MockAiProvider();
