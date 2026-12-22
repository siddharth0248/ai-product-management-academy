export type LearningReference = { title: string; organization: string; url: string; note: string };

export const moduleReferences: Record<number, LearningReference[]> = {
  1: [
    { title: "Product Management Handbook", organization: "Atlassian", url: "https://www.atlassian.com/agile/product-management", note: "Product roles, lifecycle, value, and cross-functional work." },
    { title: "Product Discovery Handbook", organization: "Atlassian", url: "https://www.atlassian.com/software/jira/product-discovery/resources/handbook/introduction", note: "Discovery practices, opportunity framing, prioritization, and feedback." },
    { title: "Product Management Learning & Development", organization: "GitLab", url: "https://handbook.gitlab.com/handbook/product/product-management/learning-and-development/", note: "An openly published operating handbook with practical product principles." },
    { title: "Continuous Discovery Habits resources", organization: "Product Talk", url: "https://www.producttalk.org/", note: "Evidence-based discovery, opportunity mapping, and customer learning." }
  ],
  2: [
    { title: "Product Discovery Handbook", organization: "Atlassian", url: "https://www.atlassian.com/software/jira/product-discovery/resources/handbook/introduction", note: "Discovery practices and ways to connect customer evidence to product decisions." },
    { title: "Continuous Discovery Habits resources", organization: "Product Talk", url: "https://www.producttalk.org/", note: "Interviewing, opportunity solution trees, and continuous customer learning." },
    { title: "The Mom Test", organization: "Rob Fitzpatrick", url: "https://www.momtestbook.com/", note: "A practical approach to asking customer questions that reduce biased feedback." },
    { title: "Human-Centered Design", organization: "IDEO.org", url: "https://www.designkit.org/", note: "Field research, synthesis, ideation, and prototyping methods." }
  ],
  3: [
    { title: "Product Management Handbook", organization: "Atlassian", url: "https://www.atlassian.com/agile/product-management", note: "Product vision, strategy, roadmaps, and prioritization." },
    { title: "Product Discovery Handbook", organization: "Atlassian", url: "https://www.atlassian.com/software/jira/product-discovery/resources/handbook/introduction", note: "Opportunity assessment and evidence-informed prioritization." },
    { title: "RICE prioritization framework", organization: "Intercom", url: "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/", note: "A transparent scoring method and its limitations." },
    { title: "Good Strategy / Bad Strategy", organization: "Richard Rumelt", url: "https://www.penguinrandomhouse.com/books/305069/good-strategybad-strategy-by-richard-rumelt/", note: "A useful foundation for diagnosing challenges and making coherent choices." }
  ],
  4: [
    { title: "The Scrum Guide", organization: "Scrum.org", url: "https://scrumguides.org/scrum-guide.html", note: "A concise primary source for Scrum roles, events, artifacts, and commitments." },
    { title: "The Kanban Guide", organization: "Kanban Guides", url: "https://kanbanguides.org/", note: "Flow, work-in-progress limits, service delivery, and improvement." },
    { title: "Accelerate: State of DevOps research", organization: "Google Cloud / DORA", url: "https://dora.dev/", note: "Evidence and measures related to software delivery performance and reliability." },
    { title: "Continuous Delivery", organization: "Martin Fowler", url: "https://martinfowler.com/bliki/ContinuousDelivery.html", note: "Release practices, automation, and reducing delivery risk." }
  ],
  5: [
    { title: "Machine Learning Crash Course", organization: "Google", url: "https://developers.google.com/machine-learning/crash-course/", note: "Free interactive foundations covering models, training, evaluation, and practical ML." },
    { title: "AI for Everyone", organization: "DeepLearning.AI", url: "https://www.deeplearning.ai/courses/ai-for-everyone/", note: "Accessible framing of what AI can and cannot do and how AI projects work." },
    { title: "AI Risk Management Framework", organization: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "A lifecycle framework for governing, mapping, measuring, and managing AI risk." },
    { title: "People + AI Guidebook", organization: "Google PAIR", url: "https://pair.withgoogle.com/guidebook-v2/", note: "Human-centered design principles for AI-powered products." }
  ],
  6: [
    { title: "Generative AI", organization: "Google Cloud", url: "https://cloud.google.com/use-cases/generative-ai", note: "Generative AI concepts and application patterns; use alongside technical documentation." },
    { title: "The Illustrated Transformer", organization: "Jay Alammar", url: "https://jalammar.github.io/illustrated-transformer/", note: "Visual explanation of transformer architecture and attention." },
    { title: "People + AI Guidebook", organization: "Google PAIR", url: "https://pair.withgoogle.com/guidebook-v2/", note: "Human-centered product design, user expectations, trust, and control." },
    { title: "Generative AI Profile", organization: "NIST", url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence", note: "Risk considerations specific to generative AI systems." }
  ],
  7: [
    { title: "Prompt Engineering Guide", organization: "DAIR.AI", url: "https://www.promptingguide.ai/", note: "Prompt patterns, examples, evaluation, and limitations." },
    { title: "Prompt engineering", organization: "OpenAI", url: "https://developers.openai.com/api/docs/guides/prompt-engineering", note: "Practical guidance for structuring instructions and improving model outputs." },
    { title: "Prompt injection", organization: "OWASP GenAI Security Project", url: "https://genai.owasp.org/llm-top-10/", note: "Threat patterns and mitigations relevant to prompt-driven applications." },
    { title: "Evaluation best practices", organization: "OpenAI", url: "https://developers.openai.com/api/docs/guides/evaluation-best-practices", note: "Designing repeatable evaluations instead of relying on anecdotal prompt tests." }
  ],
  8: [
    { title: "Artificial Intelligence Index Report", organization: "Stanford HAI", url: "https://aiindex.stanford.edu/report/", note: "Evidence on model capabilities, adoption, investment, and broader AI trends." },
    { title: "Foundation Model Transparency Index", organization: "Stanford CRFM", url: "https://crfm.stanford.edu/fmti/", note: "A framework for examining transparency across foundation model providers." },
    { title: "Model selection and deployment guidance", organization: "Google Cloud", url: "https://cloud.google.com/vertex-ai/generative-ai/docs/learn/model- Garden", note: "Model choice and deployment concepts; verify current provider details before procurement." },
    { title: "AI Risk Management Framework", organization: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "Risk-based evaluation of model, vendor, and deployment choices." }
  ],
  9: [
    { title: "People + AI Guidebook", organization: "Google PAIR", url: "https://pair.withgoogle.com/guidebook-v2/", note: "Human-centered design patterns across the AI product lifecycle." },
    { title: "Human-AI Experience (HAX) Toolkit", organization: "Microsoft", url: "https://www.microsoft.com/en-us/haxtoolkit/", note: "Guidelines and tools for designing effective human-AI interactions." },
    { title: "AI Risk Management Framework", organization: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "Governance and risk practices from design through operation." },
    { title: "Evaluation best practices", organization: "OpenAI", url: "https://developers.openai.com/api/docs/guides/evaluation-best-practices", note: "Evaluation datasets, graders, and iterative quality improvement." }
  ],
  10: [
    { title: "The Business Model Canvas", organization: "Strategyzer", url: "https://www.strategyzer.com/library/the-business-model-canvas", note: "A structured way to examine value creation, delivery, and capture." },
    { title: "A practical guide to measuring AI ROI", organization: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "Use risk and measurement practices to complement financial business cases." },
    { title: "Product Management Learning & Development", organization: "GitLab", url: "https://handbook.gitlab.com/handbook/product/product-management/learning-and-development/", note: "Product operating practices, planning, and cross-functional decision-making." },
    { title: "DORA research", organization: "Google Cloud", url: "https://dora.dev/", note: "Evidence for balancing delivery speed, stability, and organizational performance." }
  ],
  11: [
    { title: "Building Effective Agents", organization: "Anthropic", url: "https://www.anthropic.com/research/building-effective-agents", note: "When to use simple workflows versus agents, and how to design tool-using systems." },
    { title: "Agents", organization: "OpenAI", url: "https://developers.openai.com/api/docs/guides/agents", note: "Current implementation concepts for tools, orchestration, and agent workflows." },
    { title: "Evaluation best practices", organization: "OpenAI", url: "https://developers.openai.com/api/docs/guides/evaluation-best-practices", note: "Systematic evaluation of variable model behavior." },
    { title: "Generative AI Profile", organization: "NIST", url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence", note: "Risk analysis for generative systems, including reliability and human oversight." }
  ],
  12: [
    { title: "AI application development", organization: "OpenAI", url: "https://developers.openai.com/tracks/ai-application-development", note: "A practical track covering application development, evaluation, and guardrails." },
    { title: "People + AI Guidebook", organization: "Google PAIR", url: "https://pair.withgoogle.com/guidebook-v2/", note: "Human-centered product design and responsible AI experience patterns." },
    { title: "AI Risk Management Framework", organization: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework", note: "A governance framework for the capstone's risk and operating plan." },
    { title: "Evaluation best practices", organization: "OpenAI", url: "https://developers.openai.com/api/docs/guides/evaluation-best-practices", note: "A foundation for the capstone's evaluation strategy and launch gates." }
  ]
};
