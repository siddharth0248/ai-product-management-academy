import type { LessonSection } from "./course";

export type UnitEnrichment = {
  explanation: string[];
  workedExample: { title: string; scenario: string; reasoning: string; decision: string };
  practice: { instruction: string; deliverable: string; successCriteria: string[] };
  pitfalls: string[];
};

export const unitEnrichments: Record<number, UnitEnrichment[]> = {
  1: [
    {
      explanation: [
        "A useful way to understand product management is as a decision discipline under uncertainty. A team rarely begins with complete knowledge of the user, the problem, the best solution, or the conditions required for adoption. The PM creates a learning system: identify the most consequential uncertainty, gather evidence, make a decision, deliver a testable increment, observe what happens, and update the plan. This is different from simply maintaining a list of requested features. A feature request is evidence that someone wants something; it is not yet proof that the request addresses the most important problem or that the proposed solution is the best response.",
        "Product value has several connected dimensions. Desirability asks whether people need or value the result. Feasibility asks whether the team can build and operate it with available technology, skills, data, and dependencies. Viability asks whether the product can be sustained financially or institutionally. Responsible delivery adds safety, privacy, accessibility, legal, environmental, and societal considerations. These dimensions are interdependent: a technically impressive product can fail if it does not fit a real workflow, while a popular product can still be unsustainable if its operating costs or risks are unacceptable. Good product decisions make these dimensions explicit rather than optimizing one in isolation."
      ],
      workedExample: {
        title: "A data portal with low successful discovery",
        scenario: "A research organization reports that its new data portal has 40,000 monthly page views. Leadership proposes adding a conversational AI assistant because the portal is perceived as difficult to use.",
        reasoning: "Page views show activity, not whether researchers found an appropriate dataset. Before choosing a chatbot, examine task completion, search refinements, exits, support requests, and interviews. Observe researchers trying to answer realistic questions: identify a dataset with the required variable, geographic coverage, time period, access conditions, and analysis format. The breakdown may be incomplete metadata or unclear access rules rather than a lack of conversational interaction.",
        decision: "Define the product opportunity as helping researchers make a confident fit-for-purpose dataset decision. Test metadata improvements and guided filters alongside a small conversational prototype. Compare successful task completion, time, confidence, and error rates before committing to a larger build."
      },
      practice: {
        instruction: "Choose a product you use or support. Describe one user group, the task they are trying to complete, the obstacle they face, and the evidence you currently have. Then list three plausible interventions, including at least one that does not involve adding software or AI.",
        deliverable: "A one-page opportunity note with user, context, problem, evidence, alternatives, and the next uncertainty to investigate.",
        successCriteria: ["Names a specific user and context rather than 'everyone'.", "Describes a problem independently of a proposed feature.", "Separates observed evidence from assumptions.", "Includes more than one possible intervention."]
      },
      pitfalls: ["Treating the loudest request as the most important user need.", "Assuming that a product is successful because it launched or has high traffic.", "Starting with a preferred technology and searching for a problem to justify it.", "Ignoring operating, support, privacy, accessibility, or maintenance costs."]
    },
    {
      explanation: [
        "Product and project management are best understood as complementary lenses, not competing job titles. Project management creates a controlled path through a defined body of work. It makes delivery more predictable by clarifying scope, milestones, dependencies, resources, risks, and completion criteria. Product management connects that work to an ongoing reason for investment: a user problem, a strategic outcome, and evidence that the solution is useful. Project controls can help a product team deliver responsibly, but they cannot establish that the team selected the right problem.",
        "The distinction becomes especially important when a project is declared successful. Delivery measures answer questions such as whether agreed scope was completed within constraints. Product measures answer whether users adopted the result, whether their task became easier or safer, whether the organization achieved its intended benefit, and whether the product can be operated sustainably. Both sets matter. A team that ignores delivery discipline may waste resources; a team that ignores product outcomes may efficiently deliver something nobody needs. In hybrid roles, make the two responsibilities visible so that schedule reporting does not crowd out product learning."
      ],
      workedExample: {
        title: "On-time delivery, disappointing adoption",
        scenario: "A team completes a six-month project to replace a legacy reporting tool. It meets the approved scope and launch date, but only 18% of the intended users return after their first login.",
        reasoning: "The project may have met its delivery commitments while the product hypothesis remains unproven. Investigate whether users understand the new workflow, whether critical reports are missing, whether performance is acceptable, and whether training or migration created friction. Do not label the entire effort a failure or success based only on one dimension.",
        decision: "Close the delivery project with an honest record of scope and schedule performance, but keep product ownership active. Establish an adoption and task-success improvement plan, prioritize the largest workflow barriers, and review outcome evidence after each increment."
      },
      practice: {
        instruction: "Take a recent initiative and write two short status summaries: one from a project perspective and one from a product perspective. Identify which decisions each summary enables.",
        deliverable: "A paired delivery-and-outcome status report with at least two measures in each view.",
        successCriteria: ["Delivery measures are not presented as user outcomes.", "The product view identifies adoption or task impact.", "Risks and dependencies have owners.", "The report makes a clear decision or ask."]
      },
      pitfalls: ["Using 'project complete' as a synonym for 'product successful'.", "Assuming a PM must personally own every schedule, design, technical, and operational decision.", "Creating separate product and project plans that contradict each other.", "Measuring only output volume or milestone completion."]
    },
    {
      explanation: [
        "The product lifecycle is a set of recurring modes of work, not a rigid waterfall. Discovery reduces uncertainty about users and opportunities. Strategy and definition turn that learning into choices about target users, desired outcomes, positioning, scope, and constraints. Delivery turns selected choices into working increments. Launch prepares the whole service—not just the software—for real use. Operation and growth monitor reliability, adoption, support, value, and changing needs. Retirement plans a responsible end to the service. Evidence moves in both directions: support incidents may reveal a discovery question, and a strategy change may require a new delivery plan.",
        "Each lifecycle mode should have an explicit question and useful evidence. Discovery asks whether the problem is important and understood. Definition asks what outcome and boundaries should guide the next investment. Delivery asks whether the increment works for the intended users and meets quality requirements. Launch asks whether users and operators can adopt and support it. Operation asks whether the product remains valuable, safe, reliable, and affordable. Retirement asks how to transition users and data without avoidable harm. These questions help teams avoid stage-gate theater, where documents are produced merely to pass a phase rather than to improve decisions."
      ],
      workedExample: {
        title: "A dataset API moves from pilot to service",
        scenario: "A team builds a pilot API that exposes a curated environmental dataset. A few researchers successfully test it, and a sponsor asks for a production launch.",
        reasoning: "The pilot validates basic technical feasibility but may not validate broader user demand, access patterns, service-level needs, support ownership, documentation, security, or cost. The launch decision requires evidence from users and operators. After launch, usage and incidents may reveal new requirements such as bulk access, versioning, or clearer provenance.",
        decision: "Use a staged transition: validate representative workflows, define operational ownership and service objectives, complete security and accessibility reviews, prepare documentation and support, then release to a bounded audience. Expand only after monitoring confirms readiness."
      },
      practice: {
        instruction: "Map a product you know across discovery, definition, delivery, launch, operation/growth, and retirement. For each mode, identify one decision, one artifact or evidence source, and one accountable role.",
        deliverable: "A lifecycle map with entry questions, outputs, and feedback loops.",
        successCriteria: ["Includes operation and retirement, not only build and launch.", "Shows feedback loops between stages.", "Distinguishes evidence from documents.", "Names operational ownership."]
      },
      pitfalls: ["Treating lifecycle stages as one-way handoffs.", "Planning launch as a communications event rather than an operational transition.", "Failing to budget for support, maintenance, and evolution.", "Leaving retirement until a system is already unsafe or expensive to sustain."]
    },
    {
      explanation: [
        "Outputs, outcomes, and impact form a useful chain, but the links between them are hypotheses. An output is what a team produces: a feature, API, dataset, workflow, or release. An outcome is a change in user behavior or capability: users complete a task faster, make fewer errors, or can perform work that was previously impractical. Impact is the broader organizational, scientific, economic, or societal consequence. A team may control outputs directly, influence outcomes through product design, and contribute to impact alongside many other factors. Being precise about this distinction prevents teams from claiming that a shipped feature automatically caused a mission-level benefit.",
        "A good measurement system combines a primary outcome measure with leading indicators and guardrails. The primary measure represents the change the product is meant to create. Leading indicators provide earlier signals, such as activation or completion of a key step. Guardrails detect unacceptable side effects, such as rising error rates, unequal access, privacy incidents, latency, or cost. Define the metric before launch: numerator, denominator, population, time window, data source, owner, and decision threshold. Where possible, establish a baseline and compare like with like. If causal attribution is important, consider experiments or comparison groups; otherwise describe the result as an observed association rather than proof of causation.",
        "Avoid vanity metrics that can rise while user value falls. Page views, registrations, and model calls can be useful diagnostic signals, but they are not sufficient success measures. A product can generate more searches because users are confused. An AI assistant can have many conversations while providing incorrect or unhelpful answers. Pair volume with quality: task success, relevance, user effort, trust calibration, accessibility, safety, and unit cost. A metric is valuable only if it changes a decision or helps the team learn."
      ],
      workedExample: {
        title: "Measuring a dataset discovery improvement",
        scenario: "A portal team releases filters for time range, spatial coverage, and variables. The release doubles filter usage in the first month.",
        reasoning: "Increased filter use may indicate discoverability, but it does not establish that users found suitable datasets. Define a representative task and measure successful identification of a fit-for-purpose collection. Track time to decision and confidence, while monitoring zero-result searches, abandonment, accessibility, and support requests.",
        decision: "Use successful discovery-task completion as the primary outcome, median time-to-decision as a supporting measure, and zero-result rate and support burden as guardrails. Compare a pre-release baseline with post-release results and segment by user experience level."
      },
      practice: {
        instruction: "For the product opportunity in your brief, create an outcome chain from shipped output to user behavior to organizational impact. Select one primary outcome, two leading indicators, and two guardrails.",
        deliverable: "A measurement specification that defines each metric, its calculation, data source, owner, baseline, target, and review cadence.",
        successCriteria: ["The primary measure captures user or customer change.", "Guardrails represent meaningful failure or harm.", "Metric definitions are measurable and unambiguous.", "The proposed target is justified rather than invented."]
      },
      pitfalls: ["Calling feature delivery an outcome.", "Using page views or model calls as the only success metric.", "Setting targets without a baseline or denominator.", "Ignoring unintended effects and differences across user groups."]
    },
    {
      explanation: [
        "The PM role is defined more by the decisions and outcomes it stewards than by a universal task list. In one organization, a PM may lead discovery and strategy; in another, research, design, architecture, or program management may be separate roles. Clarify the local operating model: who owns product direction, who makes technical decisions, who approves risk, who manages delivery, and who is accountable for service operation. Ambiguous ownership creates delays and hidden assumptions. A lightweight decision-rights agreement can identify who recommends, decides, contributes evidence, executes, and must be informed.",
        "Strong PMs combine customer understanding, analytical reasoning, strategic judgment, communication, prioritization, facilitation, and delivery literacy. Technical literacy does not mean writing production code; it means understanding enough about architecture, data, integration, reliability, security, and constraints to ask useful questions and recognize when specialist input is needed. For AI products, add literacy in data provenance, model limitations, evaluation, human oversight, privacy, safety, and drift. The PM should not pretend to be the domain expert in every area. The skill is to bring experts together, make uncertainty visible, and ensure that decisions have evidence and accountable owners.",
        "Influence is a core part of the role because PMs often coordinate people who do not report to them. Influence comes from a clear problem statement, credible evidence, transparent trade-offs, reliable follow-through, and the ability to listen to concerns. It does not come from presenting a roadmap as a command. When disagreement persists, distinguish factual disagreement, value disagreement, and resource conflict; each requires a different resolution path."
      ],
      workedExample: {
        title: "A platform feature crosses organizational boundaries",
        scenario: "A PM is asked to add a new data ingestion capability. The work depends on a data provider, cloud infrastructure, security review, metadata standards, and a user-facing application team.",
        reasoning: "The PM cannot make every specialist decision. The PM must clarify the user outcome, define cross-team dependencies, identify decision owners, surface risks, and establish how changes will be coordinated. Technical leads own architecture recommendations; security specialists assess controls; product leadership resolves priority trade-offs.",
        decision: "Create a decision map and dependency plan. Assign one accountable owner to each decision, define escalation triggers, and maintain a shared record of assumptions, risks, and decisions."
      },
      practice: {
        instruction: "Create a skills-and-ownership map for a product team. Include product, design/research, engineering, data/ML, security/privacy, operations, support, and executive stakeholders where relevant.",
        deliverable: "A team operating agreement with decision rights, collaboration expectations, and escalation paths.",
        successCriteria: ["Separates accountability from consultation.", "Includes operational and risk owners.", "Identifies gaps or overloaded roles.", "Explains how disagreements and urgent risks are escalated."]
      },
      pitfalls: ["Confusing influence with authority.", "Trying to be the technical, design, research, and business expert simultaneously.", "Leaving decision ownership implicit.", "Treating stakeholder communication as a broadcast rather than a two-way process."]
    },
    {
      explanation: [
        "A case study should demonstrate the reasoning path from an observed problem to a testable product decision. Begin with the context and user task, then examine where the workflow breaks. Distinguish symptoms from causes: repeated searches may reflect poor ranking, but they may also reflect ambiguous metadata, unfamiliar terms, access restrictions, or a mismatch between the user's question and the catalog's information model. Use multiple evidence sources where possible. Analytics show patterns at scale; interviews explain motivations; observation exposes workarounds; support records reveal recurring failures; technical audits identify system constraints.",
        "Generate solution options at different levels of intervention. Some problems require better content or governance, not a new interface. Others may benefit from filters, comparison views, APIs, documentation, training, semantic retrieval, or a conversational layer. Compare options against user value, feasibility, time to learn, risk, and lifetime operating cost. A small experiment should test the riskiest assumption, not merely demonstrate that a prototype can be built. Define who will participate, what task they will perform, what counts as success, and how failure will change the plan.",
        "When the product involves scientific or public data, trust and provenance are part of the experience. Users need to understand what a dataset represents, its temporal and spatial coverage, variables, resolution, limitations, update cadence, license or access restrictions, and processing lineage. A fluent assistant that hides uncertainty can make discovery worse by giving a confident but unsupported recommendation. Any AI-supported discovery experience should cite the underlying metadata, distinguish retrieved facts from generated explanation, and provide a route to inspect the source record."
      ],
      workedExample: {
        title: "Choosing between metadata work and an AI assistant",
        scenario: "Researchers report that finding data takes too long. The team has budget for one initial improvement: metadata remediation, improved faceted search, or a retrieval-augmented assistant.",
        reasoning: "Interview and task-test researchers first. If they cannot determine coverage or variable meaning because records are incomplete, metadata remediation is foundational. If records are complete but filters are hard to use, search improvements may have the best cost-benefit. If users struggle to translate natural-language questions into catalog concepts, an assistant may help—but only if it retrieves authoritative records and exposes evidence.",
        decision: "Prioritize the bottleneck supported by research. Establish a baseline task set, fix the highest-impact metadata gaps, and then test whether a guided or AI interface adds measurable benefit beyond the improved foundation."
      },
      practice: {
        instruction: "Conduct a mini discovery study with at least three representative users or, if access is unavailable, analyze anonymized support tickets and documented workflows. Identify one friction point and compare three interventions.",
        deliverable: "A case-study memo with evidence, root-cause hypotheses, options, trade-off matrix, experiment design, and decision recommendation.",
        successCriteria: ["Uses more than one evidence source or explicitly states the limitation.", "Compares non-AI and AI options fairly.", "Defines a measurable experiment.", "Includes trust, provenance, and operational considerations."]
      },
      pitfalls: ["Assuming the first proposed solution is the root-cause fix.", "Treating a small convenience sample as representative.", "Ignoring metadata and workflow quality when adding AI.", "Evaluating an AI assistant only on response fluency."]
    },
    {
      explanation: [
        "A product brief is a decision-support document, not a contract to build a predetermined feature. It should make the opportunity understandable to people who were not in the discovery conversations. A strong brief identifies the target user and context, the problem and its consequences, the evidence behind the claim, the desired outcome, the strategic connection, the constraints, and the next learning step. Keep the problem statement separate from the solution hypothesis. This preserves room to compare different interventions and prevents the document from becoming a justification for a feature already chosen.",
        "Make assumptions explicit and rank them by both uncertainty and consequence. An assumption that is uncertain but harmless may not deserve immediate testing. An assumption that is highly consequential—such as whether users can legally access the data, whether the model can meet an accuracy threshold, or whether a workflow can be integrated—may invalidate the whole investment. Test the riskiest assumption with the smallest credible experiment. This could be an interview, a manual concierge test, a clickable prototype, a data-quality audit, a technical spike, or an offline model evaluation. Choose the method that produces decision-relevant evidence at the lowest reasonable cost and risk.",
        "A brief should also state what is out of scope and what would change the recommendation. This makes the work falsifiable and helps stakeholders understand the boundaries of the proposal. Avoid invented precision: if the baseline is unknown, say that it must be measured. If the benefit is estimated, show the assumptions and range. A transparent brief is more useful than a polished business case built on unsupported certainty."
      ],
      workedExample: {
        title: "From feature request to testable product hypothesis",
        scenario: "A director asks for a dashboard showing all data onboarding activity. The team has limited engineering capacity and several possible improvements competing for attention.",
        reasoning: "The dashboard may be a solution to a deeper need: leaders may lack visibility into onboarding status, teams may not know who owns metadata corrections, or producers may be uncertain about next steps. Interview each group and inspect the current process. Determine which decisions are delayed and why.",
        decision: "Write a brief around reducing avoidable onboarding delays and clarifying next actions. Compare a shared status view, workflow notifications, clearer producer guidance, and process ownership changes. Pilot the smallest intervention and measure time from submission to accepted collection plus the rate of preventable rework."
      },
      practice: {
        instruction: "Complete a product brief for a real or realistic product. Include a user/problem statement, evidence log, outcome chain, constraints, options considered, assumptions ranked by risk, and a validation plan.",
        deliverable: "A two-page product brief plus an assumptions-and-experiments table.",
        successCriteria: ["Problem is solution-independent and evidence-backed.", "Outcome and guardrails are measurable.", "Assumptions are labeled and ranked.", "Includes a credible low-cost experiment and a decision rule."]
      },
      pitfalls: ["Writing a feature specification before validating the problem.", "Presenting estimates as facts.", "Leaving out constraints, non-goals, or decision owners.", "Treating the brief as approval to build rather than a basis for learning."]
    },
    {
      explanation: [
        "A review is useful when it tests transfer, not memorization. You should be able to apply product thinking to a new situation: explain who the user is, what progress they need, what evidence supports the problem, what alternatives exist, what outcome matters, and what uncertainty should be reduced next. If you can repeat a definition but cannot use it to make a decision, the concept is not yet learned. Revisit the unit, work through a different example, and explain the reasoning in your own words.",
        "Reflect on the quality of your evidence and the decisions it supports. Ask whose perspective is missing, which assumption could invalidate the proposal, whether the success measure can be manipulated, and what would count as evidence against your preferred solution. A strong PM is willing to change direction when evidence changes. Record not only what you decided but why, what you expected, and what you will inspect later. This creates a decision history that helps the team learn instead of repeatedly debating the same questions.",
        "Use the product brief as a living artifact. After stakeholder interviews or a prototype test, update the evidence, assumptions, scope, and next step. Preserve prior versions or a short decision log so that changes are explainable. Product work is iterative: the goal is not to defend the first brief but to improve the quality of the next decision."
      ],
      workedExample: {
        title: "A review that changes the recommendation",
        scenario: "Your initial brief recommends a semantic search feature. A usability test reveals that users can find the correct collection, but cannot determine whether its license permits their intended use.",
        reasoning: "The test has exposed a more consequential problem than search relevance. Continuing to optimize search would improve the wrong part of the journey. The product opportunity needs to include access and licensing clarity.",
        decision: "Revise the brief, document why the priority changed, and test whether clearer access metadata and guidance improve users' ability to make a safe selection."
      },
      practice: {
        instruction: "Present your brief to a peer or colleague. Ask them to challenge the user definition, evidence, outcome metric, alternatives, and riskiest assumption. Revise the brief and write a short decision log.",
        deliverable: "A revised brief plus a one-page reflection describing what changed and why.",
        successCriteria: ["Can explain the opportunity without naming a feature.", "Identifies what evidence would change the decision.", "Documents at least one meaningful revision.", "Separates confidence from certainty."]
      },
      pitfalls: ["Treating review as a quiz-only activity.", "Defending the original idea instead of learning from critique.", "Failing to record why priorities changed.", "Moving forward when the user, problem, or outcome is still unclear."]
    }
  ]
};
