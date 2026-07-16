export type TermCategory = "core" | "tools" | "memory" | "commands" | "arch";

export interface Term {
  n: string;
  cat: TermCategory;
  label: string;
  term: string;
  def: string;
}

export const CAT_COLORS: Record<TermCategory, string> = {
  core: "oklch(76% 0.21 42)",
  tools: "oklch(79% 0.2 196)",
  memory: "oklch(76% 0.21 148)",
  commands: "oklch(71% 0.25 330)",
  arch: "oklch(73% 0.22 288)",
};

export const TERMS: Term[] = [
  {
    n: "01",
    cat: "core",
    label: "Core",
    term: "Claude Code",
    def: `Anthropic's <strong>terminal-native AI coding agent</strong> that reads, edits, and runs code autonomously. Not a chatbot with a code block — a full agent that acts.`,
  },
  {
    n: "02",
    cat: "core",
    label: "Core",
    term: "Agentic Mode",
    def: `<strong>Multi-step autonomous execution</strong> — Claude plans, acts, verifies, and iterates without needing a human prompt at each step. Set the goal. Let it go.`,
  },
  {
    n: "03",
    cat: "core",
    label: "Core",
    term: "Context Window",
    def: `The model's <strong>working memory</strong> — the total tokens Claude can hold in mind at once. Bigger window = more code, more history, more context, more power.`,
  },
  {
    n: "04",
    cat: "core",
    label: "Core",
    term: "Artifacts",
    def: `The <strong>concrete outputs</strong> Claude produces — source files, configs, docs, scripts. The stuff that actually gets committed, reviewed, and shipped.`,
  },
  {
    n: "05",
    cat: "core",
    label: "Core",
    term: "Extended Thinking",
    def: `A mode where Claude <strong>reasons in a private scratchpad</strong> before answering. Token-hungry but dramatically sharper on complex, multi-constraint problems.`,
  },
  {
    n: "06",
    cat: "tools",
    label: "Tools",
    term: "MCP",
    def: `<strong>Model Context Protocol</strong> — an open standard for plugging Claude into external tools, databases, and APIs. The USB-C of AI integrations.`,
  },
  {
    n: "07",
    cat: "tools",
    label: "Tools",
    term: "Tool Calls",
    def: `How Claude <strong>reaches beyond text and into the world</strong> — reading files, running commands, querying APIs. Every action Claude takes is a tool call under the hood.`,
  },
  {
    n: "08",
    cat: "tools",
    label: "Tools",
    term: "Bash Tool",
    def: `<strong>Direct shell access</strong>. Claude runs terminal commands on your actual machine. With this power comes mandatory permission guardrails. Use them.`,
  },
  {
    n: "09",
    cat: "tools",
    label: "Tools",
    term: "Computer Use",
    def: `Claude <strong>sees your screen and can click, type, scroll</strong>. Automates any GUI workflow with no API. Like hiring someone who can operate any software.`,
  },
  {
    n: "10",
    cat: "memory",
    label: "Memory",
    term: "CLAUDE.md",
    def: `Your project's <strong>persistent brain</strong>. A markdown file Claude reads at every session start — architecture, conventions, rules. Write it once, enforced always.`,
  },
  {
    n: "11",
    cat: "memory",
    label: "Memory",
    term: "Memory Files",
    def: `Files <strong>auto-loaded at session startup</strong>. CLAUDE.md is the main one, but you can chain multiple across a monorepo for layered, scoped context.`,
  },
  {
    n: "12",
    cat: "memory",
    label: "Memory",
    term: "Prompt Caching",
    def: `Anthropic's system that <strong>caches repeated context</strong> between API calls — slashing latency and cost for long system prompts and large codebases.`,
  },
  {
    n: "13",
    cat: "commands",
    label: "Commands",
    term: "/init",
    def: `The <strong>bootstrap command</strong>. Scans your project, learns your stack, and creates CLAUDE.md. Run it once per repo — it's how Claude meets your codebase.`,
  },
  {
    n: "14",
    cat: "commands",
    label: "Commands",
    term: "/compact",
    def: `<strong>Compresses old context</strong> to reclaim token space mid-session. Keeps the signal, summarizes the noise. Like cliff notes for your conversation history.`,
  },
  {
    n: "15",
    cat: "commands",
    label: "Commands",
    term: "/clear",
    def: `<strong>Full context wipe</strong>. The nuclear option — fresh slate, zero history. Reach for it when a session derails or you need a hard context switch.`,
  },
  {
    n: "16",
    cat: "commands",
    label: "Commands",
    term: "Slash Commands",
    def: `<strong>/shortcuts for power users</strong>. Quick triggers for /init, /compact, /clear, /review, and more. The keyboard shortcuts of the agentic developer workflow.`,
  },
  {
    n: "17",
    cat: "arch",
    label: "Architecture",
    term: "Subagents",
    def: `Claude <strong>spawning mini-Claude workers</strong> to tackle subtasks in parallel. One orchestrator delegates to specialists — faster execution, cleaner concerns.`,
  },
  {
    n: "18",
    cat: "arch",
    label: "Architecture",
    term: "Hooks",
    def: `<strong>Lifecycle callbacks</strong> that fire before or after any tool call. Intercept to log, validate, block, or transform Claude's actions before they land.`,
  },
  {
    n: "19",
    cat: "arch",
    label: "Architecture",
    term: "Permissions",
    def: `Your <strong>trust guardrails</strong> — which tools, paths, and commands Claude can autonomously use. Fine-grained control over exactly what the agent is allowed to touch.`,
  },
  {
    n: "20",
    cat: "arch",
    label: "Architecture",
    term: "Headless Mode",
    def: `Claude Code <strong>without any UI</strong>, running in CI/CD pipelines, cron jobs, or scripts. Full agentic power, zero human interaction required. Automate everything.`,
  },
];
