import { useState, useEffect, useRef } from "react";
import {
  Briefcase, Mail, Globe, Rocket, ChevronRight, Sparkles, Clock,
  CheckCircle2, AlertCircle, Eye, MousePointerClick, Calendar, FileText,
  ShieldCheck, TrendingUp, User, MapPin, Building2, Target, Activity,
  BookOpen, PlayCircle, Download, Search, Bell, ChevronDown, ArrowRight,
  Radio, Zap, Lock, UserCheck, MessageSquare, BarChart3, Layers,
  CircleDot, ArrowUpRight, Info, X, RotateCcw, Flame, Minus, Plus,
  Headphones, Play, Pause, SkipForward, Trophy, DollarSign, Maximize2, ArrowLeft
} from "lucide-react";

// ===== STYLES =====
const css = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter+Tight:wght@400;500;600;700&display=swap');

.font-display { font-family: 'Fraunces', Georgia, serif; font-feature-settings: "ss01"; letter-spacing: -0.02em; }
.font-body { font-family: 'Inter Tight', -apple-system, sans-serif; }

@keyframes fadeInUp { from { opacity: 0; transform: translateY(8px);} to { opacity: 1; transform: translateY(0);} }
@keyframes slideInRight { from { opacity: 0; transform: translateX(-12px);} to { opacity: 1; transform: translateX(0);} }
@keyframes pulseSignal { 0%,100% { box-shadow: 0 0 0 0 rgba(30,58,95,0.4);} 50% { box-shadow: 0 0 0 6px rgba(30,58,95,0);} }
@keyframes shimmer { 0% { background-position: -200% 0;} 100% { background-position: 200% 0;} }
@keyframes scorePop { 0% { transform: scale(1);} 40% { transform: scale(1.08); color: #b8893a;} 100% { transform: scale(1);} }
@keyframes drawLine { from { stroke-dashoffset: 100;} to { stroke-dashoffset: 0;} }
@keyframes flowDash { from { stroke-dashoffset: 0;} to { stroke-dashoffset: -20;} }
@keyframes nodeReveal { from { opacity: 0; transform: translate(-50%, -50%) scale(0.6); } to { opacity: 1; transform: translate(-50%, -50%) scale(1); } }
@keyframes edgeFadeIn { from { opacity: 0; } to { opacity: var(--edge-opacity, 1); } }
@keyframes agentCardRise { from { opacity: 0; transform: translateY(12px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes agentHalo { 0%,100% { box-shadow: 0 0 0 0 rgba(184,137,58,0.22); } 50% { box-shadow: 0 0 0 8px rgba(184,137,58,0); } }
@keyframes agentSheen { 0% { transform: translateX(-120%); } 100% { transform: translateX(140%); } }
@keyframes relayPacket { 0% { left: 23%; opacity: 0; transform: translate(-50%, -50%) scale(0.65); } 12% { opacity: 1; transform: translate(-50%, -50%) scale(1); } 72% { left: 77%; opacity: 1; transform: translate(-50%, -50%) scale(1); } 100% { left: 77%; opacity: 0; transform: translate(-50%, -50%) scale(0.75); } }
@keyframes relayFlow { from { background-position: 0 0; } to { background-position: 48px 0; } }
@keyframes relayNodeGlow { 0%,100% { box-shadow: 0 0 0 0 rgba(184,137,58,0.16); } 50% { box-shadow: 0 0 0 9px rgba(184,137,58,0); } }
@keyframes relayStepPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.18); } }
@keyframes relayNodeBreathe { 0%,100% { transform: scale(1); filter: brightness(1); } 50% { transform: scale(1.045); filter: brightness(1.08); } }
@keyframes relayOrbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes pickGlow { 0%,100% { border-color: rgba(184,137,58,0.35); box-shadow: 0 0 0 rgba(184,137,58,0); } 50% { border-color: rgba(184,137,58,0.95); box-shadow: 0 4px 14px rgba(184,137,58,0.18); } }

.animate-fade-up { animation: fadeInUp 0.5s ease-out forwards; }
.animate-slide-in { animation: slideInRight 0.4s ease-out forwards; }
.animate-pulse-signal { animation: pulseSignal 2s infinite; }
.animate-score-pop { animation: scorePop 0.6s ease-out; }
.animate-agent-rise { animation: agentCardRise 0.5s cubic-bezier(.2,.8,.2,1) both; }
.shimmer { background: linear-gradient(90deg, #eef2f7 0%, #f8fafc 50%, #eef2f7 100%); background-size: 200% 100%; animation: shimmer 2s infinite; }
.agent-sheen { position: relative; overflow: hidden; }
.agent-sheen::after { content: ""; position: absolute; inset: 0; width: 45%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent); transform: translateX(-120%); animation: agentSheen 3.4s ease-in-out infinite; pointer-events: none; }
.relay-flow-line { background-image: linear-gradient(90deg, rgba(30,58,95,0.18) 0 40%, rgba(184,137,58,0.9) 40% 54%, rgba(30,58,95,0.18) 54% 100%); background-size: 48px 3px; animation: relayFlow 3.2s linear infinite; }
.relay-packet { animation: relayPacket 9s cubic-bezier(.2,.8,.2,1) infinite; }
.relay-node-glow { animation: relayNodeGlow 4.6s ease-in-out infinite; }
.relay-step-pulse { animation: relayStepPulse 2.7s ease-in-out infinite; }
.relay-agent-core { position: relative; animation: relayNodeBreathe 4.8s ease-in-out infinite; z-index: 1; }
.relay-agent-core::before { content: ""; position: absolute; inset: -8px; border-radius: 9999px; background: conic-gradient(from 0deg, transparent 0deg, var(--relay-color, #b8893a) 110deg, transparent 210deg, transparent 360deg); opacity: 0.38; animation: relayOrbit 9s linear infinite; z-index: -1; }
.relay-pick-chip { animation: pickGlow 4s ease-in-out infinite; }

.scrollbar-thin::-webkit-scrollbar { width: 6px; height: 6px; }
.scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
.scrollbar-thin::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }

.connector { stroke-dasharray: 100; animation: drawLine 0.8s ease-out forwards; }
`;

// ===== COLORS =====
const C = {
  navy: "#1e3a5f",
  navyDark: "#14284a",
  navyLight: "#2d5a87",
  bg: "#f7f5f0",
  cream: "#faf8f3",
  ink: "#0f172a",
  muted: "#64748b",
  line: "#e2e8f0",
  gold: "#b8893a",
  goldSoft: "#f3ead5",
  success: "#16a34a",
  warn: "#ea580c",
  sales: "#1e3a5f",
  marketing: "#b8893a",
  digital: "#2d5a87",
  product: "#0f766e",
  salesTint: "#e6edf7",
  salesTintDeep: "#c9d6e8",
  marketingTint: "#f9eecf",
  marketingTintDeep: "#ebd9a3",
  serviceTint: "#e0eaf5",
  serviceTintDeep: "#c0d3e8",
  productTint: "#dff5ef",
  productTintDeep: "#a7dfd2",
};

const AGENT_ACCENTS = ["#b8893a", "#2563eb", "#16a34a", "#db2777", "#7c3aed", "#ea580c", "#0891b2", "#4f46e5"];

function accentFor(id, offset = 0) {
  const seed = String(id).split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return AGENT_ACCENTS[(seed + offset) % AGENT_ACCENTS.length];
}

// ===== STAGES =====
const STAGES = [
  { id: "identified", label: "Identified", min: 0,   max: 15 },
  { id: "engaged",    label: "Engaged",    min: 15,  max: 35 },
  { id: "qualified",  label: "Qualified",  min: 35,  max: 60 },
  { id: "opportunity",label: "Opportunity",min: 60,  max: 85 },
  { id: "meeting",    label: "Meeting Set",min: 85,  max: 200 },
];

function stageFor(score) {
  return STAGES.find((s) => score >= s.min && score < s.max) || STAGES[STAGES.length - 1];
}

const initialAdvisor = {
  name: "Maya Rodriguez",
  firm: "UBS Financial Services",
  location: "Los Angeles, CA",
  interest: null,
  needs: [],
  opportunity: "Latent",
  nba: "—",
  confidence: "—",
  aum: "$0",
  compliance: "Standard",
};

const ENGAGED_ADVISOR = {
  name: "Maya Rodriguez",
  firm: "UBS Financial Services",
  location: "Los Angeles, CA",
  interest: "Muni SMA / tax-aware income",
  needs: ["HNW client explanation", "Customization", "Transition support"],
  opportunity: "Active",
  nba: "Schedule SMA specialist",
  confidence: "High",
  aum: "$4.2M projected",
  compliance: "UBS-approved only",
};

const DOORS = [
  { id: "sales",     label: "Sales",     sub: "Wholesaler meeting",    icon: Briefcase, origin: "sales" },
  { id: "marketing", label: "Marketing", sub: "Email & digital",       icon: Mail,      origin: "marketing" },
  { id: "service",   label: "Service",   sub: "Advisor support line",  icon: Headphones, origin: "service" },
];

// ===== CHANNEL AGENTS =====
const INIT_CHANNEL_AGENTS = {
  sales:     { role: "idle", task: null },
  marketing: { role: "idle", task: null },
  service:   { role: "idle", task: null },
};

const CHANNEL_AGENT_META = {
  sales:     { name: "Sales Agent",     channel: "Sales",     color: C.sales,     Icon: Briefcase,  tools: ["prep", "schedule", "follow"] },
  marketing: { name: "Marketing Agent", channel: "Marketing", color: C.marketing, Icon: Mail,       tools: ["content", "journey", "personalize"] },
  service:   { name: "Service Agent",   channel: "Service",   color: C.digital,   Icon: Headphones, tools: ["resolve", "escalate", "prep"] },
};

const UTILITY_AGENT_META = {
  prep:        { name: "Prep Me",         Icon: BookOpen },
  schedule:    { name: "Schedule Me",     Icon: Calendar },
  follow:      { name: "Follow Me",       Icon: Eye },
  content:     { name: "Content Assembler", Icon: FileText },
  journey:     { name: "Journey Orchestrator", Icon: Activity },
  personalize: { name: "Personalize Me",  Icon: Sparkles },
  resolve:     { name: "Resolve Me",      Icon: CheckCircle2 },
  escalate:    { name: "Escalate Me",     Icon: ArrowUpRight },
};

// Pipeline contribution shown on door cards
const DOOR_PIPELINE = {
  sales:     { score: "+45", note: "Full cascade" },
  marketing: { score: "+33 / +40", note: "Click · Reply" },
  service:   { score: "+28", note: "Issue → opportunity" },
};

// ============================================================================
// APP
// ============================================================================
export default function App() {
  const [door, setDoor] = useState(null);
  const [advisor, setAdvisor] = useState(initialAdvisor);
  const [signals, setSignals] = useState([]);
  const [agents, setAgents] = useState({ prep: "idle", schedule: "idle", follow: "idle" });
  const [channelAgents, setChannelAgents] = useState(INIT_CHANNEL_AGENTS);
  const [score, setScore] = useState(0);
  const [lastDelta, setLastDelta] = useState(null);
  const [showImpact, setShowImpact] = useState(false);
  const [graphOpen, setGraphOpen] = useState(true);
  const [scenarioMode, setScenarioMode] = useState(null); // null = scenario 1, "timeline" = scenario 2

  const selectDoor = (id) => {
    setDoor(id);
    setScenarioMode(null);
    setAdvisor(initialAdvisor);
    setSignals([]);
    setAgents({ prep: "idle", schedule: "idle", follow: "idle" });
    setChannelAgents(INIT_CHANNEL_AGENTS);
    setScore(0);
    setLastDelta(null);
  };

  const switchScenario = (mode) => {
    setScenarioMode(mode);
    setDoor(null);
    setAdvisor(initialAdvisor);
    setSignals([]);
    setAgents({ prep: "idle", schedule: "idle", follow: "idle" });
    setChannelAgents(INIT_CHANNEL_AGENTS);
    setScore(0);
    setLastDelta(null);
  };

  const reset = () => {
    setDoor(null);
    setScenarioMode(null);
    setAdvisor(initialAdvisor);
    setSignals([]);
    setAgents({ prep: "idle", schedule: "idle", follow: "idle" });
    setChannelAgents(INIT_CHANNEL_AGENTS);
    setScore(0);
    setLastDelta(null);
  };

  const pushSignal = (type, text, delta = 0) => {
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setSignals((s) => [{ id: Date.now() + Math.random(), time, type, text, delta }, ...s]);
    if (delta !== 0) {
      setScore((s) => Math.max(0, s + delta));
      setLastDelta({ delta, text, id: Date.now() });
    }
  };

  const activateAdvisor = () => setAdvisor(ENGAGED_ADVISOR);

  return (
    <div className="font-body" style={{ background: C.bg, minHeight: "100vh", color: C.ink }}>
      <style>{css}</style>

      {/* HEADER */}
      <header className="border-b" style={{ borderColor: C.line, background: C.cream }}>
        <div className="max-w-[1440px] mx-auto px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div style={{ width: 32, height: 32, background: C.navy }} className="flex items-center justify-center">
              <div style={{ width: 14, height: 14, background: C.cream }}></div>
            </div>
            <div>
              <div className="text-[11px] tracking-[0.2em] uppercase" style={{ color: C.muted }}>
                Capital Group · Future State Demo
              </div>
              <div className="font-display text-xl" style={{ color: C.navy }}>
                Advisor Experience Twin
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowImpact(true)}
              className="text-xs tracking-wide uppercase px-4 py-2 border transition-colors"
              style={{ borderColor: C.navy, color: C.navy }}
              onMouseEnter={(e) => { e.currentTarget.style.background = C.navy; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = C.navy; }}
            >
              Enterprise Impact
            </button>
            <button
              onClick={reset}
              className="text-xs tracking-wide uppercase px-4 py-2 flex items-center gap-2"
              style={{ color: C.muted }}
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>
        </div>
      </header>

      {/* SCENARIO TABS */}
      <div className="border-b" style={{ borderColor: C.line, background: "#fff" }}>
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex items-stretch gap-0">
            <ScenarioTab
              active={scenarioMode === null}
              onClick={() => switchScenario(null)}
              num="01"
              title="The Muni Moment"
              sub="Choose a door · watch the network respond"
            />
            <ScenarioTab
              active={scenarioMode === "timeline"}
              onClick={() => switchScenario("timeline")}
              num="02"
              title="The PPS Journey"
              sub="28 days · 2 products · $3.5M AUM won"
            />
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-8 py-10">
        {scenarioMode === null && (
        <>

        {/* HERO — editorial magazine layout */}
        <div className="mb-12 grid grid-cols-12 gap-10">
          <div className="col-span-8 flex flex-col">
            {/* Scenario tag + gold rule */}
            <div className="flex items-center gap-4 mb-8">
              <div className="text-[10px] tracking-[0.35em] uppercase" style={{ color: C.gold }}>
                Scenario 01
              </div>
              <div className="h-px flex-1 max-w-[60px]" style={{ background: C.gold }} />
              <div className="text-[10px] tracking-[0.35em] uppercase" style={{ color: C.muted }}>
                The Muni Moment
              </div>
            </div>

            {/* Huge editorial title */}
            <h1 className="font-display mb-8" style={{
              color: C.navy,
              fontSize: "clamp(48px, 5.5vw, 72px)",
              lineHeight: 0.98,
              letterSpacing: "-0.025em",
            }}>
              One advisor.<br/>
              <em style={{ color: C.gold, fontStyle: "italic", fontWeight: 400 }}>Many doors.</em><br/>
              One connected response.
            </h1>

            {/* Three-column deck copy at bottom */}
            <div className="mt-auto grid grid-cols-3 gap-6 pt-6 border-t" style={{ borderColor: C.line }}>
              <div>
                <div className="text-[9px] tracking-[0.25em] uppercase mb-2" style={{ color: C.gold }}>The advisor</div>
                <div className="text-[13px] leading-relaxed" style={{ color: C.ink }}>
                  Maya Rodriguez — UBS financial advisor, Los Angeles, HNW tax-sensitive book.
                </div>
              </div>
              <div>
                <div className="text-[9px] tracking-[0.25em] uppercase mb-2" style={{ color: C.gold }}>The moment</div>
                <div className="text-[13px] leading-relaxed" style={{ color: C.ink }}>
                  Capital Group's municipal SMA capabilities now available on the UBS platform.
                </div>
              </div>
              <div>
                <div className="text-[9px] tracking-[0.25em] uppercase mb-2" style={{ color: C.gold }}>The question</div>
                <div className="text-[13px] leading-relaxed" style={{ color: C.ink }}>
                  Whichever door she enters — do sales, marketing, and digital act as <em>one</em>?
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-4">
            <AdvisorCard advisor={advisor} score={score} />
          </div>
        </div>

        {/* DOOR SELECTOR */}
        <div className="mb-8">
          <div className="flex items-baseline justify-between mb-4">
            <div className="text-[10px] tracking-[0.3em] uppercase flex items-center gap-2" style={{ color: C.navy }}>
              <span style={{ color: C.gold }}>▸</span> Choose an entry point
            </div>
            <div className="text-[10px] tracking-[0.25em] uppercase" style={{ color: C.muted }}>
              Three ways in · one pipeline
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {DOORS.map((d) => {
              const Icon = d.icon;
              const active = door === d.id;
              const contribution = DOOR_PIPELINE[d.id];
              return (
                <button
                  key={d.id}
                  onClick={() => selectDoor(d.id)}
                  className="text-left transition-all relative overflow-hidden group"
                  style={{
                    background: active ? C.navy : "#fff",
                    color: active ? "#fff" : C.ink,
                    border: `1px solid ${active ? C.navy : C.line}`,
                    transform: active ? "translateY(-3px)" : "none",
                    boxShadow: active ? "0 12px 32px rgba(30,58,95,0.18)" : "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      e.currentTarget.style.borderColor = C.gold;
                      e.currentTarget.style.transform = "translateY(-1px)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      e.currentTarget.style.borderColor = C.line;
                      e.currentTarget.style.transform = "translateY(0)";
                    }
                  }}
                >
                  {/* Top accent rule */}
                  <div className="h-0.5 w-full" style={{ background: active ? C.gold : C.navy }} />

                  <div className="p-5">
                    {/* Icon + door number */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 flex items-center justify-center"
                        style={{ background: active ? "rgba(255,255,255,0.08)" : C.cream }}>
                        <Icon size={18} style={{ color: active ? C.gold : C.navy }} />
                      </div>
                      <div className="text-[10px] tracking-[0.2em] uppercase font-mono"
                        style={{ color: active ? C.goldSoft : C.muted }}>
                        Door 0{DOORS.findIndex((x) => x.id === d.id) + 1}
                      </div>
                    </div>

                    {/* Label */}
                    <div className="font-display text-[22px] leading-none mb-1.5" style={{ letterSpacing: "-0.01em" }}>
                      {d.label}
                    </div>
                    <div className="text-[11px] mb-5" style={{ color: active ? "rgba(255,255,255,0.6)" : C.muted }}>
                      {d.sub}
                    </div>

                    {/* Footer row */}
                    <div className="pt-3 flex items-center justify-between border-t"
                      style={{ borderColor: active ? "rgba(255,255,255,0.15)" : C.line }}>
                      <div className="text-[9px] tracking-[0.2em] uppercase"
                        style={{ color: active ? "rgba(255,255,255,0.5)" : C.muted }}>
                        Origin<br/>
                        <span style={{ color: active ? C.gold : C.navy, fontWeight: 600, letterSpacing: "0.15em" }}>
                          {d.origin}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] tracking-[0.2em] uppercase"
                          style={{ color: active ? "rgba(255,255,255,0.5)" : C.muted }}>
                          Pipeline
                        </div>
                        <div className="font-mono font-bold text-[13px]"
                          style={{ color: active ? C.gold : C.navy }}>
                          {contribution.score}
                        </div>
                      </div>
                    </div>
                  </div>

                  {active && (
                    <div className="absolute top-4 right-4 flex items-center gap-1 px-1.5 py-0.5"
                      style={{ background: C.gold, color: C.navy }}>
                      <CircleDot size={9} />
                      <span className="text-[8px] tracking-[0.15em] uppercase font-bold">Active</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* SIGNAL NETWORK GRAPH */}
        <SignalNetworkGraph
          activeDoor={door}
          score={score}
          channelAgents={channelAgents}
          open={graphOpen}
          onToggle={() => setGraphOpen(!graphOpen)}
        />
        </>
        )}

        {scenarioMode === "timeline" && (
          <div className="mb-6">
            <div className="flex items-center gap-4">
              <div className="text-[10px] tracking-[0.35em] uppercase" style={{ color: C.gold }}>Scenario 02</div>
              <div className="h-px flex-1 max-w-[60px]" style={{ background: C.gold }} />
              <div className="font-display text-[20px]" style={{ color: C.navy, letterSpacing: "-0.01em" }}>
                The PPS Journey — <em style={{ color: C.gold, fontStyle: "italic", fontWeight: 400 }}>28 days to full relationship</em>
              </div>
              <div className="flex-1 h-px" style={{ background: C.line }} />
              <div className="flex items-center gap-5 text-[10px] tracking-[0.2em] uppercase" style={{ color: C.muted, fontWeight: 600 }}>
                <span>10 touchpoints</span>
                <span style={{ color: C.line }}>·</span>
                <span>3 channels</span>
                <span style={{ color: C.line }}>·</span>
                <span style={{ color: C.gold }}>$3.5M won</span>
              </div>
            </div>
          </div>
        )}

        {/* MAIN STAGE + SIDEBAR */}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-8">
            <div
              className="bg-white border min-h-[600px]"
              style={{ borderColor: C.line }}
            >
              {!door && !scenarioMode && <EmptyStage />}
              {scenarioMode === "timeline" && <Scenario2Timeline push={pushSignal} setChannelAgents={setChannelAgents} setAdvisor={setAdvisor} />}
              {!scenarioMode && door === "sales"     && <DoorField    push={pushSignal} setAgents={setAgents} setChannelAgents={setChannelAgents} activate={activateAdvisor} />}
              {!scenarioMode && door === "marketing" && <DoorEmail    push={pushSignal} setAgents={setAgents} setChannelAgents={setChannelAgents} activate={activateAdvisor} />}
              {!scenarioMode && door === "service"   && <DoorService  push={pushSignal} setAgents={setAgents} setChannelAgents={setChannelAgents} activate={activateAdvisor} /> }
            </div>
          </div>

          <div className="col-span-4 space-y-4">
            <PipelineScore score={score} signals={signals} lastDelta={lastDelta} />
            <ChannelAgentsPanel channelAgents={channelAgents} agents={agents} activeDoor={door} />
            <SignalStream signals={signals} />
          </div>
        </div>
      </div>

      {showImpact && <ImpactModal onClose={() => setShowImpact(false)} />}
    </div>
  );
}

// ============================================================================
// AGENT HIERARCHY GRAPH — multi-layer tree of all channel + sub-agents
// ============================================================================

const AGENT_HIERARCHY = {
  hub: { id: "hub", label: "Capital Group", x: 640, y: 70, type: "hub" },
  channels: [
    {
      id: "sales", label: "Sales", x: 180, y: 200, color: C.sales, Icon: Briefcase,
      desc: "Wholesaler-led relationships across the advisor lifecycle",
      categories: null,
      leaves: [
        { id: "sl_lead",     label: "Lead Me",        x:  90, y: 380, desc: "Identifies and prioritizes high-fit advisors" },
        { id: "sl_schedule", label: "Schedule Me",    x: 260, y: 380, desc: "Books meetings, calls, demos with optimal participants" },
        { id: "sl_prep",     label: "Prep Me",        x:  90, y: 480, desc: "Builds pre-meeting briefs from CRM, history, intent" },
        { id: "sl_coach",    label: "Coach Me",       x: 260, y: 480, desc: "Real-time coaching during calls and meetings" },
        { id: "sl_engage",   label: "Engage Me",      x:  90, y: 580, desc: "Drafts personalized outreach for human approval" },
        { id: "sl_followup", label: "Follow-up",      x: 260, y: 580, desc: "Tracks commitments, ensures next steps land" },
      ],
    },
    {
      id: "marketing", label: "Marketing", x: 660, y: 200, color: C.marketing, Icon: Mail,
      desc: "Creates and delivers personalized content across channels",
      categories: [
        {
          id: "mk_cc", label: "Content Creation", x: 545, y: 320, desc: "8 specialized creators",
          leaves: [
            { id: "mk_resource", label: "Resource Gatherer",     x: 470, y: 440, desc: "Pulls source materials and prior approved content" },
            { id: "mk_doc",      label: "Document Analyzer",     x: 620, y: 440, desc: "Extracts claims, structure, and compliance flags" },
            { id: "mk_copy",     label: "Copywriter / Editor",   x: 470, y: 520, desc: "Drafts and refines for tone and audience" },
            { id: "mk_audit",    label: "Audit Support",         x: 620, y: 520, desc: "Tracks lineage, citations, approvals through review" },
            { id: "mk_legal",    label: "Legal & Compliance",    x: 470, y: 600, desc: "Reviews against regulatory and brand guidelines" },
            { id: "mk_image",    label: "Image Analyzer",        x: 620, y: 600, desc: "Generates and reviews visuals against brand" },
            { id: "mk_audience", label: "Audience Builder",      x: 470, y: 680, desc: "Defines and refines targeting criteria and segments" },
            { id: "mk_dist",     label: "Distribution",          x: 620, y: 680, desc: "Routes finished assets to channels and queues" },
          ],
        },
        {
          id: "mk_delivery", label: "Delivery", x: 770, y: 320, desc: "3 channel specialists",
          leaves: [
            { id: "mk_voc",      label: "Voice of Client",       x: 770, y: 440, desc: "Tunes messaging to advisor's actual language" },
            { id: "mk_linkedin", label: "LinkedIn Post",         x: 770, y: 520, desc: "Composes and schedules LinkedIn-native posts" },
            { id: "mk_email",    label: "Personalized Email",    x: 770, y: 600, desc: "Drafts 1:1 emails with full context per advisor" },
          ],
        },
      ],
      leaves: null,
    },
    {
      id: "service", label: "Service", x: 1090, y: 200, color: C.digital, Icon: Headphones,
      desc: "Reactive support that surfaces proactive opportunities",
      categories: [
        {
          id: "sv_triage", label: "Triage & Routing", x: 940, y: 320, desc: "3 specialists",
          leaves: [
            { id: "sv_classify", label: "Inquiry Classifier",    x: 940, y: 440, desc: "Categorizes incoming questions by topic and urgency" },
            { id: "sv_verify",   label: "Identity Verifier",     x: 940, y: 520, desc: "Confirms advisor identity and authority to act" },
            { id: "sv_priority", label: "Priority Scorer",       x: 940, y: 600, desc: "Ranks issues by impact and SLA risk" },
          ],
        },
        {
          id: "sv_resolution", label: "Resolution", x: 1090, y: 320, desc: "4 specialists",
          leaves: [
            { id: "sv_knowledge",label: "Knowledge Retriever",   x: 1090, y: 440, desc: "Pulls approved answers from the knowledge base" },
            { id: "sv_lookup",   label: "Account Lookup",        x: 1090, y: 520, desc: "Surfaces full account context for the rep" },
            { id: "sv_resolve",  label: "Resolve Me",            x: 1090, y: 600, desc: "Drafts resolution and confirms with advisor" },
            { id: "sv_escalate", label: "Escalate Me",           x: 1090, y: 680, desc: "Routes to wholesaler/specialist when out of scope" },
          ],
        },
        {
          id: "sv_insight", label: "Insight", x: 1240, y: 320, desc: "3 specialists",
          leaves: [
            { id: "sv_sentiment",label: "Sentiment Analyzer",    x: 1240, y: 440, desc: "Reads tone, friction, and satisfaction signals" },
            { id: "sv_crosssell",label: "Cross-sell Detector",   x: 1240, y: 520, desc: "Spots organic product opportunities in conversation" },
            { id: "sv_qa",       label: "QA Logger",             x: 1240, y: 600, desc: "Logs interaction, outcome, and audit trail" },
          ],
        },
      ],
      leaves: null,
    },
    {
      id: "product", label: "Product", x: 640, y: 380, color: C.product, Icon: Layers,
      desc: "Shared product intelligence available to Sales, Marketing, and Service",
      categories: null,
      leaves: [
        { id: "prd_askipm", label: "AskIPM", x: 520, y: 520, desc: "Answers product and portfolio manager questions from approved product intelligence" },
        { id: "prd_qar",    label: "QAR",    x: 640, y: 520, desc: "Quality assurance review for product claims, context, and source grounding" },
        { id: "prd_idprep", label: "IDPrep", x: 760, y: 520, desc: "Prepares investment detail, positioning, and advisor-ready product context" },
      ],
    },
  ],
};
// ============================================================================
// SIGNAL NETWORK GRAPH — triangle of 3 channels with click-to-drill-down
// ============================================================================

// ---- Triangle view layout (default) — viewBox 1280x720 ----
const TRI_NODES = {
  sales:     { id: "sales",     label: "Sales",     channel: "Sales",     x: 640, y: 150, color: C.sales,     Icon: Briefcase,  count: 6 },
  marketing: { id: "marketing", label: "Marketing", channel: "Marketing", x: 940, y: 560, color: C.marketing, Icon: Mail,       count: 11 },
  service:   { id: "service",   label: "Service",   channel: "Service",   x: 340, y: 560, color: C.digital,   Icon: Headphones, count: 10 },
  product:   { id: "product",   label: "Product",   channel: "Product",   x: 640, y: 560, color: C.product,   Icon: Layers,     count: 3 },
};
const TRI_HUB = { x: 640, y: 380 };

// Cross-channel flows with alpha
const TRI_FLOWS = [
  { from: "sales",     to: "marketing", p: 85, s: 5,  curve: 70,  desc: "Meeting notes trigger journey + personalized literature" },
  { from: "sales",     to: "service",   p: 30, s: 3,  curve: 70,  desc: "Wholesaler flags service items for proactive support" },
  { from: "marketing", to: "sales",     p: 22, s: 10, curve: 70,  desc: "High-intent click/reply → wholesaler alert" },
  { from: "marketing", to: "service",   p: 15, s: 2,  curve: 70,  desc: "Campaign-driven questions routed to service" },
  { from: "service",   to: "sales",     p: 55, s: 8,  curve: 70,  desc: "Service call surfaces advisor need → wholesaler alert" },
  { from: "service",   to: "marketing", p: 40, s: 3,  curve: 70,  desc: "Service interaction enrolls advisor in nurture journey" },
];

const PRODUCT_SPOKES = [
  { from: "product", to: "sales" },
  { from: "product", to: "marketing" },
  { from: "product", to: "service" },
];

// Smooth perpendicular-offset curve between two nodes
function triEdgePath(from, to, curvePerp, nodeRadius = 50) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.sqrt(dx*dx + dy*dy);
  const ux = dx/len, uy = dy/len;
  const px = uy, py = -ux;
  const mx = (from.x + to.x)/2, my = (from.y + to.y)/2;
  const cx = mx + px * curvePerp, cy = my + py * curvePerp;
  const x1s = from.x + ux*nodeRadius, y1s = from.y + uy*nodeRadius;
  const x2s = to.x   - ux*nodeRadius, y2s = to.y   - uy*nodeRadius;
  const lx = 0.25*x1s + 0.5*cx + 0.25*x2s;
  const ly = 0.25*y1s + 0.5*cy + 0.25*y2s;
  return { d: `M ${x1s} ${y1s} Q ${cx} ${cy} ${x2s} ${y2s}`, labelX: lx, labelY: ly };
}

// ---- Focused (drill-down) layout per channel ----
// Horizontal tree: channel on the LEFT, sub-agents flowing to the RIGHT
// ViewBox 900x520
// ---- Focused (drill-down) layouts — single column per category, dendrogram routing ----
// ViewBox 1280x720. Channel on LEFT. Sub-agents stack VERTICALLY for clean tree branches.
//
// Branch X positions (where all siblings of a parent share a vertical "trunk"):
//   - Channel→Category trunk:  x = 320
//   - Channel→Leaf trunk (Sales): x = 460
//   - Category→Leaf trunk:     x = 620
const FOCUSED_LAYOUT = {
  sales: {
    channelPos: { x: 200, y: 380 },
    nodes: [
      // 6 leaves clustered around Sales y=380 — 90px spacing for compact, balanced L-shapes
      { id: "sl_lead",     parent: "sales", type: "leaf", x: 800, y: 155 },
      { id: "sl_schedule", parent: "sales", type: "leaf", x: 800, y: 245 },
      { id: "sl_prep",     parent: "sales", type: "leaf", x: 800, y: 335 },
      { id: "sl_coach",    parent: "sales", type: "leaf", x: 800, y: 425 },
      { id: "sl_engage",   parent: "sales", type: "leaf", x: 800, y: 515 },
      { id: "sl_followup", parent: "sales", type: "leaf", x: 800, y: 605 },
    ],
  },
  product: {
    channelPos: { x: 200, y: 380 },
    nodes: [
      { id: "prd_askipm", parent: "product", type: "leaf", x: 800, y: 275 },
      { id: "prd_qar",    parent: "product", type: "leaf", x: 800, y: 380 },
      { id: "prd_idprep", parent: "product", type: "leaf", x: 800, y: 485 },
    ],
  },
  marketing: {
    channelPos: { x: 200, y: 380 },
    nodes: [
      // L2 categories — stacked
      { id: "mk_cc",       parent: "marketing", type: "category", x: 480, y: 240 },
      { id: "mk_delivery", parent: "marketing", type: "category", x: 480, y: 600 },
      // CC's 8 leaves — single column at x=820, clustered around CC y=240, 60 spacing, span 420
      { id: "mk_resource", parent: "mk_cc", type: "leaf", x: 820, y:  60 },
      { id: "mk_doc",      parent: "mk_cc", type: "leaf", x: 820, y: 120 },
      { id: "mk_copy",     parent: "mk_cc", type: "leaf", x: 820, y: 180 },
      { id: "mk_audit",    parent: "mk_cc", type: "leaf", x: 820, y: 240 },
      { id: "mk_legal",    parent: "mk_cc", type: "leaf", x: 820, y: 300 },
      { id: "mk_image",    parent: "mk_cc", type: "leaf", x: 820, y: 360 },
      { id: "mk_audience", parent: "mk_cc", type: "leaf", x: 820, y: 420 },
      { id: "mk_dist",     parent: "mk_cc", type: "leaf", x: 820, y: 480 },
      // Delivery's 3 leaves — clustered around Delivery y=600
      { id: "mk_voc",      parent: "mk_delivery", type: "leaf", x: 820, y: 540 },
      { id: "mk_linkedin", parent: "mk_delivery", type: "leaf", x: 820, y: 600 },
      { id: "mk_email",    parent: "mk_delivery", type: "leaf", x: 820, y: 660 },
    ],
  },
  service: {
    channelPos: { x: 200, y: 380 },
    nodes: [
      // 3 categories stacked vertically
      { id: "sv_triage",     parent: "service", type: "category", x: 480, y: 130 },
      { id: "sv_resolution", parent: "service", type: "category", x: 480, y: 380 },
      { id: "sv_insight",    parent: "service", type: "category", x: 480, y: 620 },
      // Triage's 3 leaves — single column, 60 spacing around y=130
      { id: "sv_classify", parent: "sv_triage", type: "leaf", x: 820, y:  70 },
      { id: "sv_verify",   parent: "sv_triage", type: "leaf", x: 820, y: 130 },
      { id: "sv_priority", parent: "sv_triage", type: "leaf", x: 820, y: 190 },
      // Resolution's 4 leaves — single column, 60 spacing around y=380
      { id: "sv_knowledge",parent: "sv_resolution", type: "leaf", x: 820, y: 290 },
      { id: "sv_lookup",   parent: "sv_resolution", type: "leaf", x: 820, y: 350 },
      { id: "sv_resolve",  parent: "sv_resolution", type: "leaf", x: 820, y: 410 },
      { id: "sv_escalate", parent: "sv_resolution", type: "leaf", x: 820, y: 470 },
      // Insight's 3 leaves — single column, 60 spacing around y=620
      { id: "sv_sentiment",parent: "sv_insight", type: "leaf", x: 820, y: 560 },
      { id: "sv_crosssell",parent: "sv_insight", type: "leaf", x: 820, y: 620 },
      { id: "sv_qa",       parent: "sv_insight", type: "leaf", x: 820, y: 680 },
    ],
  },
};

// Branch X (vertical trunk position) for each parent — siblings share these
const TRUNK_X = {
  // Channel → its direct children
  sales:     460,  // sales has leaves directly
  product:   460,  // product has leaves directly
  marketing: 320,  // marketing has categories
  service:   320,  // service has categories
  // Category → its leaves
  mk_cc:        620,
  mk_delivery:  620,
  sv_triage:    620,
  sv_resolution: 620,
  sv_insight:   620,
};

// Half-widths for computing edge endpoints (so edges terminate OUTSIDE each box, never through them)
// Each value is half the actual rendered width + a small visual gap
const NODE_HALF = { channel: 52, category: 78, leaf: 88 };

// Build a lookup of agent metadata (label + desc) from AGENT_HIERARCHY (already defined)
const AGENT_LOOKUP = (() => {
  const m = {};
  AGENT_HIERARCHY.channels.forEach((ch) => {
    m[ch.id] = { label: ch.label, desc: ch.desc, color: ch.color, Icon: ch.Icon };
    if (ch.categories) {
      ch.categories.forEach((cat) => {
        m[cat.id] = { label: cat.label, desc: cat.desc, color: ch.color };
        cat.leaves.forEach((l) => { m[l.id] = { label: l.label, desc: l.desc, color: ch.color }; });
      });
    } else if (ch.leaves) {
      ch.leaves.forEach((l) => { m[l.id] = { label: l.label, desc: l.desc, color: ch.color }; });
    }
  });
  return m;
})();

// Dendrogram (orthogonal L-shape) path. Goes parent→trunkX horizontally, then vertically
// to child Y, then horizontally to child. Rounded corners. Guarantees no line crosses any sibling box.
function dendrogramPath(parentRight, parentY, trunkX, childY, childLeft) {
  if (Math.abs(childY - parentY) < 0.5) {
    // Same row → straight horizontal line
    return `M ${parentRight} ${parentY} L ${childLeft} ${childY}`;
  }
  const r = 10; // corner radius
  const sign = childY > parentY ? 1 : -1;
  return [
    `M ${parentRight} ${parentY}`,
    `L ${trunkX - r} ${parentY}`,
    `Q ${trunkX} ${parentY} ${trunkX} ${parentY + sign * r}`,
    `L ${trunkX} ${childY - sign * r}`,
    `Q ${trunkX} ${childY} ${trunkX + r} ${childY}`,
    `L ${childLeft} ${childY}`,
  ].join(" ");
}

function SignalNetworkGraph({ open, onToggle, channelAgents, activeDoor, score }) {
  const [focused, setFocused] = useState(null); // null = triangle, "sales"/"marketing"/"service" = drilldown
  const [expanded, setExpanded] = useState([]); // category ids currently expanded, e.g. ["sv_triage", "sv_resolution"]
  const [hovered, setHovered] = useState(null);
  const [maximized, setMaximized] = useState(false);
  const [showAll, setShowAll] = useState(false); // "show all sub-agents" — only meaningful in maximized mode
  const [showNetworkAgents, setShowNetworkAgents] = useState(false); // maximized main-network overview

  // Auto-collapse expanded when changing channel
  useEffect(() => { setExpanded([]); }, [focused]);
  // Auto-disable showAll when leaving maximized OR changing channel
  useEffect(() => {
    if (!maximized) {
      setShowAll(false);
      setShowNetworkAgents(false);
    }
  }, [maximized]);
  useEffect(() => {
    setShowAll(false);
    setShowNetworkAgents(false);
  }, [focused]);

  // Active channels from scenario state
  const activeChannels = new Set();
  Object.entries(channelAgents || {}).forEach(([id, state]) => {
    if (state && state.role && state.role !== "idle") activeChannels.add(id);
  });

  // Esc key exits maximized mode
  useEffect(() => {
    if (!maximized) return;
    const handler = (e) => { if (e.key === "Escape") setMaximized(false); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [maximized]);

  const outerWrapClass = maximized ? "" : "mb-8 border";
  const outerWrapStyle = maximized
    ? { position: "fixed", inset: 0, zIndex: 60, background: "rgba(15,23,42,0.85)", padding: "32px", display: "flex", flexDirection: "column" }
    : { borderColor: C.line, background: "#fff" };

  const innerWrapStyle = maximized
    ? { background: "#fff", border: `1px solid ${C.line}`, flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", borderRadius: "2px" }
    : {};

  return (
    <div className={outerWrapClass} style={outerWrapStyle}>
      <div style={innerWrapStyle}>
      {/* Header */}
      <div className="px-6 py-4 border-b flex items-center gap-5" style={{ borderColor: C.line, background: "#fff" }}>
        <div className="w-10 h-10 flex items-center justify-center" style={{ background: C.navy }}>
          <Activity size={16} style={{ color: C.gold }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <div className="text-[11px] tracking-[0.3em] uppercase" style={{ color: C.navy, fontWeight: 600 }}>
              Signal Network
            </div>
            <div className="h-4 w-px" style={{ background: C.line }} />
            <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.muted }}>
              {focused ? "Drill-down · agent topology" : "6 transitions · 3 channels · shared product · 30 agents"}
            </div>
          </div>
          <div className="text-[11px] mt-1" style={{ color: C.muted }}>
            {showNetworkAgents
              ? <>Full topology view · <b style={{ color: C.navy }}>30 sub-agents</b> across Sales, Marketing, Service, and shared Product</>
              : focused
              ? (showAll
                  ? <>Showing all <b style={{ color: C.navy }}>{FOCUSED_LAYOUT[focused].nodes.filter((n) => n.type === "leaf").length}</b> sub-agents · {AGENT_LOOKUP[focused]?.label} agent system</>
                  : (expanded.length > 0
                      ? <>Viewing <b style={{ color: C.navy }}>{expanded.map((id) => AGENT_LOOKUP[id]?.label).filter(Boolean).join(" + ")}</b> sub-agents · click a category again to collapse it</>
                      : (FOCUSED_LAYOUT[focused].nodes.some((n) => n.type === "category")
                          ? <>Click any <b style={{ color: C.navy }}>category</b> to view its sub-agents · {AGENT_LOOKUP[focused]?.label} agent system</>
                          : `${AGENT_LOOKUP[focused]?.label} agent system — every leaf is an autonomous agent`)))
              : "Click any channel or Product to drill into its agents · Product is shared across all three channels"}
          </div>
        </div>
        {focused || showNetworkAgents ? (
          <button onClick={() => {
              if (showNetworkAgents) setShowNetworkAgents(false);
              else if (expanded.length > 0) setExpanded([]);
              else setFocused(null);
            }}
            className="text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 border flex items-center gap-1.5 transition-colors"
            style={{ borderColor: C.gold, background: C.goldSoft, color: C.navy, fontWeight: 600 }}>
            <ArrowLeft size={11} /> {showNetworkAgents ? "Back to network" : (expanded.length > 0 ? "Back to channel" : "Back to network")}
          </button>
        ) : (activeChannels.size > 0 ? (
          <div className="flex items-center gap-2 px-3 py-1.5" style={{ background: C.goldSoft }}>
            <CircleDot size={10} style={{ color: C.gold }} />
            <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.navy, fontWeight: 600 }}>
              {activeChannels.size} active
            </span>
          </div>
        ) : (
          <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.muted }}>
            Latent state
          </div>
        ))}
        {maximized && !focused && (
          <button onClick={() => setShowNetworkAgents(!showNetworkAgents)}
            className="text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 border flex items-center gap-1.5 transition-colors"
            style={{
              borderColor: showNetworkAgents ? C.gold : C.navy,
              background: showNetworkAgents ? C.gold : "transparent",
              color: showNetworkAgents ? "#fff" : C.navy,
              fontWeight: 600,
            }}
            title={showNetworkAgents ? "Return to channel network" : "Show every Sales, Marketing, Service, and Product agent"}>
            <Layers size={11} />
            {showNetworkAgents ? "Hide agents" : "Show all agents"}
          </button>
        )}
        {/* Show-all toggle — only meaningful in maximized mode while focused on a channel with categories */}
        {maximized && focused && FOCUSED_LAYOUT[focused].nodes.some((n) => n.type === "category") && (
          <button onClick={() => { setShowAll(!showAll); if (!showAll) setExpanded([]); }}
            className="text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 border flex items-center gap-1.5 transition-colors"
            style={{
              borderColor: showAll ? C.gold : C.navy,
              background: showAll ? C.gold : "transparent",
              color: showAll ? "#fff" : C.navy,
              fontWeight: 600,
            }}
            title={showAll ? "Hide leaves and return to category view" : "Show every sub-agent at once (only available when maximized)"}>
            <Layers size={11} />
            {showAll ? "Collapse all" : `Show all ${FOCUSED_LAYOUT[focused].nodes.filter((n) => n.type === "leaf").length} agents`}
          </button>
        )}
        <button onClick={() => setMaximized(!maximized)}
          className="w-8 h-8 flex items-center justify-center border transition-colors"
          style={{
            borderColor: maximized ? C.gold : C.line,
            background: maximized ? C.goldSoft : "transparent",
            color: C.navy,
          }}
          title={maximized ? "Exit fullscreen (Esc)" : "Maximize"}
          onMouseEnter={(e) => { if (!maximized) e.currentTarget.style.borderColor = C.navy; }}
          onMouseLeave={(e) => { if (!maximized) e.currentTarget.style.borderColor = C.line; }}>
          {maximized ? <X size={12} /> : <Maximize2 size={12} />}
        </button>
        <button onClick={onToggle}
          className="w-8 h-8 flex items-center justify-center border transition-colors"
          style={{ borderColor: C.line, color: C.navy }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = C.navy; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.line; }}>
          {open ? <Minus size={12} /> : <Plus size={12} />}
        </button>
      </div>

      {(open || maximized) && (
        <div className="p-6" style={{ background: C.cream, flex: maximized ? 1 : "auto", display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Legend */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b flex-wrap gap-3" style={{ borderColor: C.line }}>
            <div className="flex items-center gap-5 text-[10px] tracking-[0.15em] uppercase flex-wrap" style={{ color: C.muted }}>
              {showNetworkAgents ? (
                <>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: C.sales }} />
                    <span>Sales agents</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: C.marketing }} />
                    <span>Marketing agents</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: C.digital }} />
                    <span>Service agents</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: C.product }} />
                    <span>Shared product agents</span>
                  </div>
                  <div className="h-3 w-px" style={{ background: C.line }} />
                  <span style={{ color: C.navy, fontWeight: 600 }}>Every colored card is a working sub-agent</span>
                </>
              ) : !focused ? (
                <>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-0.5" style={{ background: C.gold }} />
                    <span style={{ color: C.navy, fontWeight: 600 }}>Active flow</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-px" style={{ background: "#94a3b8" }} />
                    <span>Latent flow</span>
                  </div>
                  <div className="h-3 w-px" style={{ background: C.line }} />
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 font-mono text-[9px] border" style={{ borderColor: C.line, background: "#fff", color: C.navy, fontWeight: 700 }}>85%</span>
                    <span>Transition alpha</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 font-mono text-[9px]" style={{ background: C.navy, color: C.gold, fontWeight: 700 }}>+5</span>
                    <span>Score delta</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: AGENT_LOOKUP[focused].color }} />
                    <span style={{ color: C.navy, fontWeight: 600 }}>{AGENT_LOOKUP[focused].label} channel</span>
                  </div>
                  <div className="h-3 w-px" style={{ background: C.line }} />
                  <span>Hover any agent for description</span>
                </>
              )}
            </div>
          </div>

          {/* Canvas — STRICT 1280:720 aspect ratio in both modes so SVG curves and HTML overlay always align */}
          <div className="relative" style={{
            aspectRatio: "1280 / 720",
            width: "100%",
            maxWidth: maximized ? "calc((100vh - 180px) * 1280 / 720)" : "100%",
            margin: maximized ? "auto" : undefined,
            background: showNetworkAgents
              ? "linear-gradient(135deg, #fff 0%, #fff 42%, rgba(184,137,58,0.10) 100%)"
              : focused
              ? `linear-gradient(135deg, #fff 0%, #fff 55%, ${AGENT_LOOKUP[focused].color}10 100%)`
              : "#fff",
            border: `1px solid ${C.line}`,
            transition: "background 0.4s ease",
          }}>
            <svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid meet"
              style={{ width: "100%", height: "100%", display: "block" }}>
              <defs>
                <radialGradient id="hubGradTri" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={C.navy} />
                  <stop offset="100%" stopColor={C.navyDark} />
                </radialGradient>
              </defs>

              {!focused && !showNetworkAgents && (
                <TriangleSvg activeChannels={activeChannels} hovered={hovered} score={score} />
              )}
              {showNetworkAgents && (
                <AllAgentsSvg />
              )}
              {focused && (
                <FocusedSvg channelId={focused} hovered={hovered} setHovered={setHovered} expanded={expanded} showAll={showAll} />
              )}
            </svg>

            {!focused && !showNetworkAgents && (
              <TriangleOverlay
                activeChannels={activeChannels}
                hovered={hovered}
                setHovered={setHovered}
                onSelect={(id) => setFocused(id)}
              />
            )}
            {showNetworkAgents && (
              <AllAgentsOverlay
                activeChannels={activeChannels}
                onSelect={(id) => {
                  setShowNetworkAgents(false);
                  setFocused(id);
                }}
              />
            )}
            {focused && (
              <FocusedOverlay
                channelId={focused}
                hovered={hovered}
                setHovered={setHovered}
                activeChannels={activeChannels}
                onReturn={() => setFocused(null)}
                expanded={expanded}
                setExpanded={setExpanded}
                showAll={showAll}
                setShowAll={setShowAll}
              />
            )}

            {/* Tooltip */}
            {!showNetworkAgents && hovered && (() => {
              const meta = AGENT_LOOKUP[hovered];
              if (!meta) return null;
              const pos = (() => {
                if (!focused) return TRI_NODES[hovered];
                if (hovered === focused) return FOCUSED_LAYOUT[focused].channelPos;
                const n = FOCUSED_LAYOUT[focused].nodes.find((nd) => nd.id === hovered);
                return n ? { x: n.x, y: n.y } : null;
              })();
              if (!pos) return null;
              const xPct = (pos.x / 1280) * 100;
              const yPct = (pos.y / 720) * 100;
              const showAbove = pos.y > 360;
              return (
                <div className="absolute pointer-events-none z-50"
                  style={{
                    left: `${xPct}%`,
                    top: `calc(${yPct}% ${showAbove ? "- 14px" : "+ 38px"})`,
                    transform: showAbove ? "translate(-50%, -100%)" : "translate(-50%, 0)",
                  }}>
                  <div className="px-3 py-2 max-w-[260px]" style={{
                    background: C.navy, color: "#fff",
                    boxShadow: "0 6px 20px rgba(15,23,42,0.3)",
                    borderTop: `2px solid ${meta.color || C.gold}`,
                  }}>
                    <div className="font-display text-[13px] mb-0.5" style={{ letterSpacing: "-0.01em", fontWeight: 500 }}>
                      {meta.label}
                    </div>
                    <div className="text-[11px] leading-snug" style={{ color: "rgba(255,255,255,0.85)" }}>
                      {meta.desc}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Footer hint */}
          <div className="mt-3 text-[10px] tracking-[0.15em] uppercase text-center" style={{ color: C.muted, fontWeight: 600 }}>
            {showNetworkAgents ? (
              <span>All agent families visible · use <b style={{ color: C.navy }}>Hide agents</b> or <b style={{ color: C.navy }}>Back to network</b> to return</span>
            ) : focused ? (
              <span>Showing {AGENT_LOOKUP[focused].label}'s sub-agents · click <b style={{ color: C.navy }}>Back to network</b> to return</span>
            ) : (
              <span>Click <b style={{ color: C.navy }}>Sales</b> · <b style={{ color: C.navy }}>Marketing</b> · <b style={{ color: C.navy }}>Service</b> · or <b style={{ color: C.product }}>Product</b> to drill into its agents</span>
            )}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

// ---- TRIANGLE VIEW ----
function TriangleSvg({ activeChannels, hovered, score }) {
  // Compute edges
  const edges = TRI_FLOWS.map((f) => {
    const fromNode = TRI_NODES[f.from];
    const toNode = TRI_NODES[f.to];
    const geom = triEdgePath(fromNode, toNode, f.curve);
    return { ...f, ...geom };
  });
  const productSpokes = PRODUCT_SPOKES.map((f) => {
    const fromNode = TRI_NODES[f.from];
    const toNode = TRI_NODES[f.to];
    const geom = triEdgePath(fromNode, toNode, f.to === "sales" ? 0 : f.to === "marketing" ? -38 : 38, 44);
    return { ...f, ...geom };
  });

  return (
    <g className="animate-fade-up">
      {/* Shared product spokes */}
      {productSpokes.map((e, i) => {
        const isHoverProduct = hovered === "product" || hovered === e.to;
        return (
          <g key={`product-${i}`} opacity={isHoverProduct ? 1 : 0.58}>
            <path d={e.d} fill="none" stroke={C.product} strokeWidth={isHoverProduct ? 2.3 : 1.5}
              strokeDasharray="5 6" strokeLinecap="round"
              style={{ animation: "flowDash 2.4s linear infinite", transition: "all 0.3s" }}
            />
          </g>
        );
      })}

      {/* Edges */}
      {edges.map((e, i) => {
        const isActive = activeChannels.has(e.from) && activeChannels.has(e.to);
        const isHoverFrom = hovered === e.from;
        const dim = hovered && hovered !== e.from && hovered !== e.to;
        const stroke = isHoverFrom ? C.gold : (isActive ? TRI_NODES[e.from].color : "#94a3b8");
        const sw = isHoverFrom ? 2.5 : (isActive ? 2 : 1.25);
        const opacity = dim ? 0.2 : 1;
        return (
          <g key={i} opacity={opacity} style={{ transition: "opacity 0.3s" }}>
            <path d={e.d} fill="none" stroke={stroke} strokeWidth={sw} markerEnd="url(#arrow-tri)"
              style={isHoverFrom ? { strokeDasharray: "6 4", animation: "flowDash 1.4s linear infinite" } : {}}
            />
          </g>
        );
      })}
      <defs>
        <marker id="arrow-tri" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
        </marker>
      </defs>

      {/* Hub */}
      <g>
        <circle cx={TRI_HUB.x} cy={TRI_HUB.y} r="60" fill="url(#hubGradTri)" stroke={C.gold} strokeWidth="1.5" />
        <circle cx={TRI_HUB.x} cy={TRI_HUB.y} r="68" fill="none" stroke={C.gold} strokeWidth="0.5" opacity="0.3" />
        <text x={TRI_HUB.x} y={TRI_HUB.y - 18} textAnchor="middle"
          fill={C.goldSoft} fontSize="9" letterSpacing="2.5" fontFamily="Inter Tight, sans-serif"
          style={{ textTransform: "uppercase", fontWeight: 600 }}>
          Lead Pipeline
        </text>
        <text x={TRI_HUB.x} y={TRI_HUB.y + 12} textAnchor="middle"
          fill="#fff" fontSize="30" fontFamily="Fraunces, Georgia, serif" fontWeight="500"
          style={{ letterSpacing: "-0.02em" }}>
          {score}
        </text>
        <text x={TRI_HUB.x} y={TRI_HUB.y + 30} textAnchor="middle"
          fill={C.gold} fontSize="9" letterSpacing="2.5" fontFamily="Inter Tight, sans-serif"
          style={{ textTransform: "uppercase", fontWeight: 700 }}>
          {stageFor(score).label}
        </text>
      </g>

      {/* Product is a shared capability, so it sits inside the triangle rather than on the channel perimeter. */}
      <g opacity="0.95">
        <circle cx={TRI_NODES.product.x} cy={TRI_NODES.product.y} r="72" fill={C.product} opacity="0.08" />
        <circle cx={TRI_NODES.product.x} cy={TRI_NODES.product.y} r="50" fill="none" stroke={C.product} strokeWidth="1.2" strokeDasharray="4 5" opacity="0.58" />
      </g>
    </g>
  );
}

function TriangleOverlay({ activeChannels, hovered, setHovered, onSelect }) {
  const edges = TRI_FLOWS.map((f) => {
    const fromNode = TRI_NODES[f.from];
    const toNode = TRI_NODES[f.to];
    const geom = triEdgePath(fromNode, toNode, f.curve);
    return { ...f, ...geom };
  });

  return (
    <>
      {/* Edge labels */}
      {edges.map((e, i) => {
        const isHoverFrom = hovered === e.from;
        const dim = hovered && hovered !== e.from && hovered !== e.to;
        if (dim) return null;
        return (
          <div key={i} className="absolute pointer-events-none"
            style={{
              left: `${(e.labelX / 1280) * 100}%`,
              top: `${(e.labelY / 720) * 100}%`,
              transform: "translate(-50%, -50%)",
            }}>
            <div className="flex items-center"
              style={{
                background: "#fff",
                border: `1px solid ${isHoverFrom ? C.gold : C.line}`,
                boxShadow: isHoverFrom ? "0 4px 10px rgba(184,137,58,0.25)" : "0 1px 3px rgba(15,23,42,0.06)",
              }}>
              <span className="font-mono text-[10px] px-1.5 py-1" style={{
                color: isHoverFrom ? C.navy : C.muted, fontWeight: 700,
              }}>{e.p}%</span>
              <span className="w-px self-stretch" style={{ background: C.line }} />
              <span className="font-mono text-[10px] px-1.5 py-1" style={{
                background: isHoverFrom ? C.navy : "transparent",
                color: isHoverFrom ? C.gold : C.muted, fontWeight: 700,
              }}>+{e.s}</span>
            </div>
          </div>
        );
      })}

      {/* Channel nodes (clickable) */}
      {Object.values(TRI_NODES).map((n) => {
        const isActive = activeChannels.has(n.id);
        const isHovered = hovered === n.id;
        const dim = hovered && hovered !== n.id;
        const Icon = n.Icon;
        return (
          <button key={n.id}
            onMouseEnter={() => setHovered(n.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onSelect(n.id)}
            className="absolute group"
            style={{
              left: `${(n.x / 1280) * 100}%`,
              top: `${(n.y / 720) * 100}%`,
              transform: "translate(-50%, -50%)",
              opacity: dim ? 0.4 : 1,
              transition: "opacity 0.3s",
            }}>
            <div className="relative">
              {(isActive || isHovered) && (
                <div className="absolute inset-0 rounded-full"
                  style={{
                    background: n.color, opacity: 0.25, transform: "scale(1.55)",
                    animation: "pulseSignal 1.8s infinite",
                  }} />
              )}
              <div className="relative flex flex-col items-center justify-center cursor-pointer transition-transform"
                style={{
                  width: 92, height: 92, borderRadius: "50%",
                  background: n.color,
                  border: `3px solid ${isHovered ? C.gold : n.color}`,
                  boxShadow: isHovered ? "0 12px 28px rgba(15,23,42,0.25)" : "0 6px 18px rgba(0,0,0,0.15)",
                  transform: isHovered ? "scale(1.08)" : "scale(1)",
                }}>
                <Icon size={20} style={{ color: "#fff", marginBottom: 2 }} />
                <div className="text-[10px] tracking-[0.15em] uppercase font-bold" style={{ color: "rgba(255,255,255,0.95)" }}>
                  {n.label}
                </div>
              </div>
              {/* Agent count badge */}
              <div className="absolute -top-1 -right-1 flex items-center justify-center"
                style={{
                  width: 26, height: 26, borderRadius: 13, background: C.gold, color: C.navy,
                  fontSize: 11, fontWeight: 800, fontFamily: "ui-monospace, monospace",
                  boxShadow: "0 3px 8px rgba(0,0,0,0.18)",
                  border: "2px solid #fff",
                }}>
                {n.count}
              </div>
              {/* "Click to expand" indicator on hover */}
              {isHovered && (
                <div className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] tracking-[0.2em] uppercase animate-fade-up"
                  style={{ top: "calc(100% + 6px)", color: C.gold, fontWeight: 700 }}>
                  ↓ Click to drill in
                </div>
              )}
            </div>
          </button>
        );
      })}
    </>
  );
}

// ---- ALL-AGENTS VIEW ----
function AllAgentsSvg() {
  const columns = [
    { x: 160, color: C.sales },
    { x: 480, color: C.marketing },
    { x: 800, color: C.digital },
    { x: 1120, color: C.product },
  ];

  return (
    <g className="animate-fade-up">
      <defs>
        <linearGradient id="all-agent-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.gold} stopOpacity="0.15" />
          <stop offset="100%" stopColor={C.gold} stopOpacity="0" />
        </linearGradient>
      </defs>
      {columns.map((c, i) => (
        <g key={i}>
          <rect x={c.x - 145} y="28" width="290" height="664" rx="4" fill={c.color} opacity="0.035" />
          <path
            d={`M ${c.x} 108 C ${c.x - 34} 210, ${c.x + 34} 330, ${c.x} 648`}
            fill="none"
            stroke={c.color}
            strokeWidth="1.5"
            strokeDasharray="8 8"
            opacity="0.26"
            style={{ animation: "flowDash 2.2s linear infinite" }}
          />
          <circle cx={c.x} cy="108" r="58" fill="url(#all-agent-band)" />
        </g>
      ))}
      <path d="M 295 105 C 355 72, 410 72, 445 105" fill="none" stroke={C.gold} strokeWidth="1.4" opacity="0.35" />
      <path d="M 615 105 C 675 72, 730 72, 765 105" fill="none" stroke={C.gold} strokeWidth="1.4" opacity="0.35" />
      <path d="M 935 105 C 995 72, 1050 72, 1085 105" fill="none" stroke={C.gold} strokeWidth="1.4" opacity="0.35" />
    </g>
  );
}

function countChannelLeaves(channel) {
  if (channel.leaves) return channel.leaves.length;
  return channel.categories.reduce((total, category) => total + category.leaves.length, 0);
}

function AllAgentsOverlay({ activeChannels, onSelect }) {
  return (
    <div className="absolute inset-0 p-5">
      <div className="grid grid-cols-4 gap-3 h-full">
        {AGENT_HIERARCHY.channels.map((channel, colIdx) => {
          const Icon = channel.Icon;
          const isActive = activeChannels.has(channel.id);
          const count = countChannelLeaves(channel);
          const tint = channel.id === "sales" ? C.salesTint : channel.id === "marketing" ? C.marketingTint : channel.id === "service" ? C.serviceTint : C.productTint;

          return (
            <div
              key={channel.id}
              className="min-h-0 flex flex-col animate-agent-rise"
              style={{ animationDelay: `${colIdx * 0.08}s` }}
            >
              <button
                onClick={() => onSelect(channel.id)}
                className="agent-sheen pointer-events-auto text-left mb-3 p-3 border transition-transform"
                style={{
                  background: `linear-gradient(135deg, ${channel.color} 0%, ${channel.color === C.marketing ? "#8d6a2a" : channel.color === C.digital ? "#1f4267" : channel.color === C.product ? "#0b4f4a" : C.navyDark} 100%)`,
                  borderColor: isActive ? C.gold : channel.color,
                  color: "#fff",
                  boxShadow: isActive ? `0 12px 28px ${channel.color}44, 0 0 0 3px ${C.gold}44` : `0 8px 20px ${channel.color}22`,
                  animation: isActive ? "agentHalo 1.9s infinite" : "none",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,255,255,0.14)" }}>
                    <Icon size={17} style={{ color: C.goldSoft }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="font-display text-[18px] leading-none" style={{ letterSpacing: "-0.01em" }}>{channel.label}</div>
                      <div className="text-[9px] font-mono px-1.5 py-0.5" style={{ background: C.gold, color: C.navy, fontWeight: 800 }}>
                        {count}
                      </div>
                    </div>
                    <div className="text-[10px] mt-1 leading-snug" style={{ color: "rgba(255,255,255,0.74)" }}>
                      {channel.desc}
                    </div>
                  </div>
                    <ArrowRight size={14} style={{ color: C.goldSoft }} />
                </div>
              </button>

              <div className="min-h-0 flex-1 overflow-y-auto scrollbar-thin pr-1 space-y-2">
                {channel.leaves && (
                  <div className="grid grid-cols-1 gap-1.5">
                    {channel.leaves.map((leaf, idx) => (
                      <AllAgentCard key={leaf.id} agent={leaf} channelColor={channel.color} tint={tint} index={idx} />
                    ))}
                  </div>
                )}

                {channel.categories && channel.categories.map((category, catIdx) => (
                  <div key={category.id} className="border animate-agent-rise" style={{
                    borderColor: `${channel.color}55`,
                    background: "#fff",
                    animationDelay: `${0.12 + (colIdx + catIdx) * 0.05}s`,
                  }}>
                    <div className="px-3 py-2 flex items-center gap-2" style={{
                      background: `linear-gradient(90deg, ${channel.color} 0%, ${channel.color}dd 100%)`,
                      color: "#fff",
                    }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: C.gold }} />
                      <div className="text-[10px] tracking-[0.14em] uppercase font-bold flex-1">{category.label}</div>
                      <span className="text-[9px] font-mono px-1.5 py-0.5" style={{ background: "rgba(255,255,255,0.16)", color: C.goldSoft }}>
                        {category.leaves.length}
                      </span>
                    </div>
                    <div className="p-2 grid grid-cols-1 gap-1.5">
                      {category.leaves.map((leaf, idx) => (
                        <AllAgentCard key={leaf.id} agent={leaf} channelColor={channel.color} tint={tint} index={idx + catIdx * 3} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AllAgentCard({ agent, channelColor, tint, index }) {
  const accent = accentFor(agent.id, index);
  return (
    <div
      className="animate-agent-rise transition-transform"
      style={{
        animationDelay: `${0.18 + index * 0.025}s`,
      }}
    >
      <div className="px-3 py-2 border flex items-start gap-2"
        style={{
          background: `linear-gradient(90deg, ${tint} 0%, #fff 100%)`,
          borderColor: `${accent}66`,
          borderLeft: `4px solid ${accent}`,
          boxShadow: `0 2px 8px ${channelColor}14`,
        }}>
        <div className="mt-1 w-2 h-2 rounded-full flex-shrink-0" style={{
          background: accent,
          boxShadow: `0 0 8px ${accent}88`,
        }} />
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold leading-tight truncate" style={{ color: channelColor }}>
            {agent.label}
          </div>
          <div className="text-[9px] leading-snug mt-0.5" style={{ color: C.muted }}>
            {agent.desc}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---- FOCUSED VIEW ----
function FocusedSvg({ channelId, hovered, expanded, showAll }) {
  const layout = FOCUSED_LAYOUT[channelId];
  const channelMeta = AGENT_LOOKUP[channelId];
  const channelColor = channelMeta.color;
  const cp = layout.channelPos;

  // Determine if a node is currently visible
  function isNodeVisible(node) {
    if (node.type === "category") return true;
    // Leaf
    if (showAll) return true; // maximized "show all" mode — every leaf visible
    if (node.parent === channelId) return true; // direct leaf (e.g. Sales)
    // Leaf under a category — show only when its category is expanded
    return expanded.includes(node.parent);
  }

  // Build edges: parent right edge → trunk → child left edge (dendrogram L-shape)
  // Skip edges to invisible nodes
  const edges = layout.nodes
    .filter(isNodeVisible)
    .map((n) => {
      const parent = n.parent === channelId
        ? { x: cp.x, y: cp.y, type: "channel" }
        : (() => {
            const p = layout.nodes.find((nd) => nd.id === n.parent);
            return { x: p.x, y: p.y, type: p.type };
          })();
      const parentHalf = NODE_HALF[parent.type];
      const childHalf = NODE_HALF[n.type];
      const startX = parent.x + parentHalf;
      const startY = parent.y;
      const endX = n.x - childHalf;
      const endY = n.y;
      const trunkX = TRUNK_X[n.parent] || (startX + (endX - startX) / 2);
      return { id: `e-${n.parent}-${n.id}`, parent: n.parent, child: n.id, d: dendrogramPath(startX, startY, trunkX, endY, endX) };
    });

  // Build hover lineage
  const lineage = (() => {
    if (!hovered) return null;
    const set = new Set();
    let curr = hovered;
    while (curr) {
      set.add(curr);
      const node = curr === channelId ? null : layout.nodes.find((nd) => nd.id === curr);
      curr = node ? node.parent : null;
    }
    return set;
  })();

  return (
    <g key={channelId} className="animate-fade-up">
      <defs>
        <linearGradient id={`focus-bg-${channelId}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={channelColor} stopOpacity="0.07" />
          <stop offset="55%" stopColor={channelColor} stopOpacity="0.025" />
          <stop offset="100%" stopColor={channelColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Soft channel-tinted halo behind the channel circle */}
      <ellipse cx={cp.x} cy={cp.y} rx={300} ry={360} fill={`url(#focus-bg-${channelId})`} />

      {edges.map((e) => {
        const inLineage = lineage && lineage.has(e.parent) && lineage.has(e.child);
        const stroke = inLineage ? C.gold : channelColor;
        const sw = inLineage ? 2.8 : 1.9;
        const opacity = lineage && !inLineage ? 0.18 : 0.95;
        return (
          <g key={e.id}>
            {inLineage && (
              <path d={e.d} fill="none" stroke={C.gold} strokeWidth={7} opacity={0.22}
                style={{ filter: "blur(2.5px)" }} />
            )}
            <path d={e.d} fill="none" stroke={stroke} strokeWidth={sw} opacity={opacity}
              strokeLinecap="round" strokeLinejoin="round"
              style={{ transition: "all 0.3s" }} />
          </g>
        );
      })}
    </g>
  );
}

function FocusedOverlay({ channelId, hovered, setHovered, activeChannels, onReturn, expanded, setExpanded, showAll, setShowAll }) {
  const layout = FOCUSED_LAYOUT[channelId];
  const channelMeta = AGENT_LOOKUP[channelId];
  const channelColor = channelMeta.color;
  const ChannelIcon = TRI_NODES[channelId].Icon;
  const cp = layout.channelPos;

  // Channel-specific tint pair for leaf backgrounds
  const tint     = channelId === "sales" ? C.salesTint     : channelId === "marketing" ? C.marketingTint     : channelId === "service" ? C.serviceTint     : C.productTint;
  const tintDeep = channelId === "sales" ? C.salesTintDeep : channelId === "marketing" ? C.marketingTintDeep : channelId === "service" ? C.serviceTintDeep : C.productTintDeep;

  // Determine if a node is currently visible
  function isNodeVisible(node) {
    if (node.type === "category") return true;
    // Leaf
    if (showAll) return true; // maximized "show all" mode — every leaf visible
    if (node.parent === channelId) return true; // direct leaf (e.g. Sales)
    // Leaf under a category — show only when its category is expanded
    return expanded.includes(node.parent);
  }

  // Build hover lineage
  const lineage = (() => {
    if (!hovered) return null;
    const set = new Set();
    let curr = hovered;
    while (curr) {
      set.add(curr);
      const node = curr === channelId ? null : layout.nodes.find((nd) => nd.id === curr);
      curr = node ? node.parent : null;
    }
    return set;
  })();

  const isActiveChannel = activeChannels.has(channelId);

  return (
    <>
      {/* The channel — on the LEFT, click to return to triangle */}
      <div className="absolute"
        style={{
          left: `${(cp.x / 1280) * 100}%`,
          top: `${(cp.y / 720) * 100}%`,
          transform: "translate(-50%, -50%)",
        }}>
        <button
          onMouseEnter={() => setHovered(channelId)}
          onMouseLeave={() => setHovered(null)}
          onClick={onReturn}
          className="relative flex flex-col items-center justify-center cursor-pointer transition-transform"
          title="Click to return to network"
          style={{
            width: 96, height: 96, borderRadius: "50%",
            background: `radial-gradient(circle at 30% 25%, ${channelColor}, ${channelColor === C.navy ? C.navyDark : channelColor === C.marketing ? "#8d6a2a" : channelColor === C.product ? "#0b4f4a" : "#1f4267"} 75%)`,
            border: `3px solid ${hovered === channelId ? C.gold : "rgba(255,255,255,0.85)"}`,
            boxShadow: hovered === channelId
              ? `0 14px 32px ${channelColor}55, 0 0 0 6px ${C.gold}30`
              : `0 10px 26px ${channelColor}44`,
            animation: "nodeReveal 0.5s ease-out both",
            transform: hovered === channelId ? "scale(1.06)" : "scale(1)",
          }}>
          {(isActiveChannel || hovered === channelId) && (
            <div className="absolute inset-0 rounded-full"
              style={{
                background: channelColor, opacity: 0.3, transform: "scale(1.45)",
                animation: "pulseSignal 1.8s infinite",
              }} />
          )}
          {/* Soft inner highlight for depth */}
          <div className="absolute inset-1 rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle at 35% 28%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 55%)",
            }} />
          <ChannelIcon size={22} style={{ color: "#fff", marginBottom: 2, position: "relative" }} />
          <div className="text-[10px] tracking-[0.15em] uppercase font-bold relative" style={{ color: "rgba(255,255,255,0.95)" }}>
            {channelMeta.label}
          </div>
        </button>
        {/* Click-to-return hint on hover */}
        {hovered === channelId && (
          <div className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] tracking-[0.2em] uppercase animate-fade-up"
            style={{ top: "calc(100% + 8px)", color: C.gold, fontWeight: 700 }}>
            ← Click to go back
          </div>
        )}
      </div>

      {/* Sub-agents */}
      {layout.nodes.filter(isNodeVisible).map((n, idx) => {
        const meta = AGENT_LOOKUP[n.id];
        if (!meta) return null;
        const isHovered = hovered === n.id;
        const inLineage = lineage && lineage.has(n.id);
        const dim = lineage && !inLineage;
        const animDelay = (n.type === "category" ? 0.1 : 0.25) + (idx % 8) * 0.04;
        const nodeAccent = accentFor(n.id, idx);

        if (n.type === "category") {
          // Count children for the badge
          const childCount = layout.nodes.filter((nd) => nd.parent === n.id).length;
          const isExpanded = expanded.includes(n.id);
          return (
            <div key={n.id} className="absolute"
              style={{
                left: `${(n.x / 1280) * 100}%`,
                top: `${(n.y / 720) * 100}%`,
                transform: "translate(-50%, -50%)",
                opacity: dim ? 0.3 : 1,
                transition: "opacity 0.3s",
                animation: `nodeReveal 0.5s ease-out ${animDelay}s both`,
              }}>
              <button
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => {
                  if (showAll) {
                    setShowAll(false);
                    setExpanded([n.id]);
                    return;
                  }
                  setExpanded((ids) => isExpanded ? ids.filter((id) => id !== n.id) : [...ids, n.id]);
                }}
                className="agent-sheen flex items-center justify-center gap-2 transition-transform relative cursor-pointer"
                title={showAll
                  ? `Focus ${meta.label} and hide the other sub-agents`
                  : (isExpanded ? "Click to collapse" : `Click to view ${childCount} sub-agents`)}
                style={{
                  width: 166, height: 44,
                  background: `linear-gradient(135deg, ${channelColor} 0%, ${nodeAccent} 115%)`,
                  border: `2px solid ${isExpanded ? C.gold : (isHovered || inLineage ? C.gold : "rgba(255,255,255,0.2)")}`,
                  fontSize: 11, fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  boxShadow: isExpanded
                    ? `0 12px 30px ${channelColor}77, 0 0 0 5px ${C.gold}40`
                    : isHovered
                      ? `0 10px 26px ${channelColor}66, 0 0 0 4px ${C.gold}26`
                      : `0 4px 14px ${channelColor}55`,
                  transform: isHovered || isExpanded ? "scale(1.06)" : "scale(1)",
                }}>
                {/* subtle inner highlight */}
                <div className="absolute inset-0 pointer-events-none rounded-[1px] overflow-hidden"
                  style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 50%)" }} />
                <span className="w-2 h-2 rounded-full relative" style={{ background: C.gold, boxShadow: `0 0 8px ${C.gold}` }} />
                <span className="relative">{meta.label}</span>
                {/* Chevron expand/collapse indicator */}
                <span className="relative text-[10px]" style={{ color: "rgba(255,255,255,0.85)" }}>
                  {isExpanded ? "▾" : "▸"}
                </span>
                {/* Child-count badge */}
                <span className="absolute -right-2 -top-2 flex items-center justify-center"
                  style={{
                    width: 22, height: 22, borderRadius: "50%",
                    background: isExpanded ? C.gold : "#fff",
                    color: isExpanded ? "#fff" : C.navyDark,
                    fontSize: 10, fontWeight: 800,
                    boxShadow: "0 3px 8px rgba(15,23,42,0.25)",
                    border: `2px solid ${isExpanded ? "#fff" : C.gold}`,
                  }}>
                  {childCount}
                </span>
              </button>
              {/* "Click to expand" hint when not expanded and hovered */}
              {!isExpanded && isHovered && (
                <div className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] tracking-[0.2em] uppercase animate-fade-up"
                  style={{ top: "calc(100% + 6px)", color: C.gold, fontWeight: 700 }}>
                  ↓ Click to drill in
                </div>
              )}
            </div>
          );
        }

        // Leaf
        return (
          <div key={n.id} className="absolute"
            style={{
              left: `${(n.x / 1280) * 100}%`,
              top: `${(n.y / 720) * 100}%`,
              transform: "translate(-50%, -50%)",
              opacity: dim ? 0.22 : 1,
              transition: "opacity 0.3s",
              animation: `nodeReveal 0.5s ease-out ${animDelay}s both`,
            }}>
            <button
              onMouseEnter={() => setHovered(n.id)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-default transition-all"
              style={{
                width: 168, minHeight: 38,
                display: "flex", alignItems: "center", gap: 8,
                background: isHovered ? "#fff" : `linear-gradient(90deg, ${tint} 0%, #fff 100%)`,
                borderLeft: `5px solid ${isHovered || inLineage ? C.gold : nodeAccent}`,
                borderTop: `1px solid ${isHovered ? nodeAccent : tintDeep}`,
                borderRight: `1px solid ${isHovered ? nodeAccent : tintDeep}`,
                borderBottom: `1px solid ${isHovered ? nodeAccent : tintDeep}`,
                padding: "7px 12px 7px 11px",
                fontSize: 11,
                fontWeight: 600,
                color: channelColor,
                letterSpacing: "-0.005em",
                boxShadow: isHovered
                  ? `0 8px 22px ${channelColor}33, 0 0 0 3px ${C.gold}26`
                  : `0 1px 3px ${channelColor}1f`,
                transform: isHovered ? "scale(1.05) translateX(3px)" : "scale(1)",
                textAlign: "left",
                whiteSpace: "nowrap",
              }}>
              {/* dot indicator that brightens on hover */}
              <span className="rounded-full flex-shrink-0"
                style={{
                  width: 6, height: 6,
                  background: isHovered || inLineage ? C.gold : nodeAccent,
                  boxShadow: isHovered || inLineage ? `0 0 7px ${C.gold}` : `0 0 5px ${nodeAccent}66`,
                  transition: "all 0.3s",
                }} />
              <span className="truncate" style={{ flex: 1 }}>{meta.label}</span>
            </button>
          </div>
        );
      })}
    </>
  );
}


// ============================================================================
// PIPELINE SCORE — THE NEW STAR OF THE SIDEBAR
// ============================================================================
function PipelineScore({ score, signals, lastDelta }) {
  const stage = stageFor(score);
  const stageIndex = STAGES.findIndex((s) => s.id === stage.id);
  const maxForDisplay = 100;
  const pct = Math.min(100, (score / maxForDisplay) * 100);

  const contributors = signals.filter((s) => s.delta > 0).slice(0, 3);

  return (
    <div className="border" style={{ borderColor: C.navy, background: C.navy, color: "#fff" }}>
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
        <div className="flex items-center gap-2">
          <Flame size={14} style={{ color: C.gold }} />
          <div className="text-[11px] tracking-[0.2em] uppercase">Lead Pipeline</div>
        </div>
        <div className="text-[9px] tracking-[0.15em] uppercase" style={{ color: C.goldSoft }}>Live</div>
      </div>

      <div className="px-4 py-4">
        {/* Score */}
        <div className="flex items-end justify-between mb-4">
          <div>
            <div className="text-[9px] tracking-[0.2em] uppercase mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>Score</div>
            <div key={score} className="font-display text-[42px] leading-none animate-score-pop" style={{ color: "#fff" }}>
              {score}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[9px] tracking-[0.2em] uppercase mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>Stage</div>
            <div className="inline-block px-2.5 py-1 text-[10px] tracking-wider uppercase font-medium"
              style={{ background: C.gold, color: C.navy }}>
              {stage.label}
            </div>
          </div>
        </div>

        {/* Stage bar */}
        <div className="relative mb-5">
          <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.15)" }}>
            <div className="h-1 rounded-full transition-all duration-700" style={{ background: C.gold, width: `${pct}%` }} />
          </div>
          <div className="flex justify-between mt-2">
            {STAGES.map((s, i) => (
              <div key={s.id} className="flex flex-col items-center" style={{ width: `${100/STAGES.length}%` }}>
                <div className="w-1.5 h-1.5 rounded-full mb-1" style={{
                  background: i <= stageIndex ? C.gold : "rgba(255,255,255,0.25)"
                }} />
                <div className="text-[8px] tracking-wider uppercase text-center" style={{
                  color: i === stageIndex ? C.gold : "rgba(255,255,255,0.4)",
                  fontWeight: i === stageIndex ? 600 : 400
                }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Latest contributors */}
        {contributors.length > 0 && (
          <div className="pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.12)" }}>
            <div className="text-[9px] tracking-[0.2em] uppercase mb-2" style={{ color: "rgba(255,255,255,0.6)" }}>
              Latest score events
            </div>
            <div className="space-y-1.5">
              {contributors.map((c) => (
                <div key={c.id} className="flex items-center gap-2 text-[11px]">
                  <span className="font-mono font-medium inline-block min-w-[36px] text-center px-1.5 py-0.5 rounded"
                    style={{ background: C.gold, color: C.navy }}>
                    +{c.delta}
                  </span>
                  <span className="truncate flex-1" style={{ color: "rgba(255,255,255,0.85)" }}>{c.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {contributors.length === 0 && (
          <div className="pt-3 border-t text-[10px]" style={{ borderColor: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.5)" }}>
            Pick a door to start scoring…
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// SHARED COMPONENTS
// ============================================================================

function AdvisorCard({ advisor, score }) {
  const active = score > 0;
  const stage = stageFor(score);
  return (
    <div
      className="relative overflow-hidden h-full flex flex-col"
      style={{
        background: active ? C.navy : "#fff",
        color: active ? "#fff" : C.ink,
        border: `1px solid ${active ? C.navy : C.line}`,
        transition: "all 0.5s",
      }}
    >
      {/* Top gold rule */}
      <div className="h-0.5 w-full" style={{ background: C.gold }} />

      {/* Header band */}
      <div className="px-5 py-4 border-b flex items-center gap-3"
        style={{ borderColor: active ? "rgba(255,255,255,0.12)" : C.line }}>
        <div className="text-[9px] tracking-[0.3em] uppercase" style={{ color: active ? C.goldSoft : C.gold, fontWeight: 600 }}>
          The Advisor
        </div>
        <div className="flex-1 h-px" style={{ background: active ? "rgba(255,255,255,0.12)" : C.line }} />
        {active ? (
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: C.gold }} />
            <span className="text-[9px] tracking-[0.2em] uppercase" style={{ color: C.goldSoft }}>Live</span>
          </div>
        ) : (
          <span className="text-[9px] tracking-[0.2em] uppercase" style={{ color: C.muted }}>Awaiting</span>
        )}
      </div>

      {/* Identity */}
      <div className="px-5 pt-5 pb-4 flex items-center gap-4">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center font-display text-xl flex-shrink-0"
          style={{
            background: active ? C.gold : C.navy,
            color: active ? C.navy : "#fff",
            letterSpacing: "-0.02em",
          }}
        >
          MR
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display text-[20px] leading-tight" style={{ letterSpacing: "-0.01em" }}>
            {advisor.name}
          </div>
          <div className="text-[11px] mt-0.5" style={{ color: active ? "rgba(255,255,255,0.65)" : C.muted }}>
            {advisor.firm}
          </div>
          <div className="text-[11px]" style={{ color: active ? "rgba(255,255,255,0.5)" : C.muted }}>
            {advisor.location}
          </div>
        </div>
      </div>

      <div className="h-px mx-5" style={{ background: active ? "rgba(255,255,255,0.12)" : C.line }} />

      {/* Profile rows */}
      <div className="px-5 py-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[11px] flex-1">
        <ProfileRow label="Stage" value={stage.label} active={active} />
        <ProfileRow label="Opportunity" value={advisor.opportunity} active={active} />
        <ProfileRow label="Interest" value={advisor.interest || "—"} active={active} spans />
        <ProfileRow label="Next best action" value={advisor.nba} active={active} spans />
        <ProfileRow label="AUM potential" value={advisor.aum} active={active} />
        <ProfileRow label="Confidence" value={advisor.confidence} active={active} />
      </div>

      {/* Compliance footer */}
      {active ? (
        <div className="px-5 py-3 border-t text-[10px] tracking-[0.15em] uppercase flex items-center gap-1.5"
          style={{ borderColor: "rgba(255,255,255,0.15)", color: C.goldSoft, background: "rgba(0,0,0,0.15)" }}>
          <ShieldCheck size={11} /> {advisor.compliance}
        </div>
      ) : (
        <div className="px-5 py-3 border-t text-[10px] tracking-[0.15em] uppercase flex items-center gap-1.5"
          style={{ borderColor: C.line, color: C.muted, background: C.cream }}>
          <ShieldCheck size={11} /> {advisor.compliance}
        </div>
      )}
    </div>
  );
}

function ProfileRow({ label, value, active, spans }) {
  return (
    <div className={spans ? "col-span-2" : ""}>
      <div className="text-[9px] tracking-[0.15em] uppercase mb-0.5"
        style={{ color: active ? "rgba(255,255,255,0.5)" : C.muted }}>
        {label}
      </div>
      <div className="font-medium" style={{ color: active ? "#fff" : C.ink }}>
        {value}
      </div>
    </div>
  );
}

function SignalStream({ signals }) {
  return (
    <div className="bg-white border" style={{ borderColor: C.line }}>
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: C.line }}>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Radio size={14} style={{ color: C.navy }} />
            {signals.length > 0 && (
              <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full animate-pulse" style={{ background: C.gold }} />
            )}
          </div>
          <div className="text-[11px] tracking-[0.2em] uppercase" style={{ color: C.navy }}>Signal Stream</div>
        </div>
        <div className="text-[10px]" style={{ color: C.muted }}>{signals.length} events</div>
      </div>
      <div className="max-h-[280px] overflow-y-auto scrollbar-thin">
        {signals.length === 0 ? (
          <div className="px-4 py-8 text-center text-[12px]" style={{ color: C.muted }}>
            Waiting for signal…
          </div>
        ) : (
          signals.map((s, i) => (
            <div key={s.id} className="px-4 py-3 border-b animate-slide-in" style={{ borderColor: C.line, animationDelay: `${i * 0.03}s` }}>
              <div className="flex items-start gap-2">
                <SignalIcon type={s.type} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="text-[10px] font-mono" style={{ color: C.muted }}>{s.time}</span>
                    <span className="text-[9px] tracking-[0.15em] uppercase" style={{ color: C.gold }}>{s.type}</span>
                    {s.delta > 0 && (
                      <span className="ml-auto text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                        style={{ background: C.goldSoft, color: C.navy }}>
                        +{s.delta}
                      </span>
                    )}
                    {s.delta < 0 && (
                      <span className="ml-auto text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
                        style={{ background: "#fef2f2", color: "#991b1b" }}>
                        {s.delta}
                      </span>
                    )}
                  </div>
                  <div className="text-[12px] leading-snug" style={{ color: C.ink }}>{s.text}</div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function SignalIcon({ type }) {
  const map = {
    sales:     { Icon: Briefcase,         color: C.sales },
    intent:    { Icon: Target,            color: C.gold },
    marketing: { Icon: Mail,              color: C.marketing },
    digital:   { Icon: Globe,             color: C.digital },
    action:    { Icon: Zap,               color: C.gold },
    content:   { Icon: FileText,          color: C.muted },
    compliance:{ Icon: ShieldCheck,       color: C.success },
    partner:   { Icon: Rocket,            color: C.warn },
    pipeline:  { Icon: TrendingUp,        color: C.navyLight },
  };
  const { Icon, color } = map[type] || map.action;
  return (
    <div className="mt-0.5 w-5 h-5 flex items-center justify-center flex-shrink-0" style={{ background: `${color}15` }}>
      <Icon size={10} style={{ color }} />
    </div>
  );
}

function ChannelAgentsPanel({ channelAgents, agents, activeDoor }) {
  const order = ["sales", "marketing", "service"];
  const visible = order;

  // Find originator and count activated
  const originatorId = visible.find((id) => channelAgents[id]?.role === "originator");
  const originator = originatorId ? CHANNEL_AGENT_META[originatorId] : null;
  const activatedIds = visible.filter((id) => channelAgents[id]?.role === "activated");
  const idleCount = visible.filter((id) => channelAgents[id]?.role === "idle").length;

  return (
    <div className="bg-white border" style={{ borderColor: C.line }}>
      {/* Header */}
      <div className="px-4 py-3 border-b flex items-center gap-2" style={{ borderColor: C.line }}>
        <div className="w-6 h-6 flex items-center justify-center" style={{ background: C.navy }}>
          <Activity size={11} style={{ color: C.gold }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[11px] tracking-[0.2em] uppercase" style={{ color: C.navy, fontWeight: 600 }}>
            Channel Agents
          </div>
          <div className="text-[10px] truncate" style={{ color: C.muted }}>
            {originator
              ? `${originator.name} is originator · ${activatedIds.length} activated`
              : "All agents idle · awaiting signal"}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full" style={{
            background: originator ? C.gold : C.line,
            animation: originator ? "pulseSignal 1.6s infinite" : "none"
          }} />
          <span className="text-[9px] tracking-[0.15em] uppercase" style={{
            color: originator ? C.gold : C.muted, fontWeight: 600
          }}>
            {originator ? "Live" : "Idle"}
          </span>
        </div>
      </div>

      {/* Agent cards */}
      <div>
        {visible.map((id, idx) => {
          const state = channelAgents[id];
          const meta = CHANNEL_AGENT_META[id];
          const isOriginator = state?.role === "originator";
          const isActivated = state?.role === "activated";
          const isIdle = state?.role === "idle";
          const Icon = meta.Icon;
          const isLast = idx === visible.length - 1;

          return (
            <div key={id} className="relative">
              <div className="px-4 py-4 border-b" style={{
                borderColor: C.line,
                background: isOriginator ? "rgba(184,137,58,0.04)" : (isActivated ? "rgba(30,58,95,0.02)" : "#fff"),
                borderLeft: `3px solid ${isOriginator ? C.gold : (isActivated ? meta.color : "transparent")}`,
                transition: "all 0.4s",
              }}>
                {/* Head row */}
                <div className="flex items-start gap-3 mb-2">
                  {/* Icon with pulsing ring for originator, static dot for activated */}
                  <div className="relative flex-shrink-0">
                    {isOriginator && (
                      <div className="absolute inset-0 rounded-full animate-pulse-signal"
                        style={{ background: C.gold, opacity: 0.3 }} />
                    )}
                    <div className="relative w-9 h-9 flex items-center justify-center"
                      style={{
                        background: isOriginator ? C.gold : (isActivated ? meta.color : "#f1f5f9"),
                        border: isActivated && !isOriginator ? `1px solid ${meta.color}` : "none",
                      }}>
                      <Icon size={15} style={{
                        color: isOriginator ? C.navy : (isActivated ? "#fff" : C.muted)
                      }} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="text-[12px] font-display" style={{
                        color: C.ink, letterSpacing: "-0.01em", fontWeight: 500
                      }}>
                        {meta.name}
                      </div>
                      <div className="text-[8px] tracking-[0.2em] uppercase" style={{ color: meta.color, fontWeight: 700 }}>
                        {meta.channel}
                      </div>
                    </div>
                    {/* Role pill */}
                    <div className="mt-1">
                      {isOriginator && (
                        <span className="inline-flex items-center gap-1 text-[9px] tracking-[0.2em] uppercase px-1.5 py-0.5"
                          style={{ background: C.gold, color: C.navy, fontWeight: 700 }}>
                          <Zap size={8} /> Originator
                        </span>
                      )}
                      {isActivated && (
                        <span className="inline-flex items-center gap-1 text-[9px] tracking-[0.2em] uppercase px-1.5 py-0.5"
                          style={{ background: C.navy, color: "#fff", fontWeight: 700 }}>
                          <ArrowRight size={8} /> Activated
                        </span>
                      )}
                      {isIdle && (
                        <span className="text-[9px] tracking-[0.2em] uppercase" style={{ color: C.muted, fontWeight: 600 }}>
                          Idle
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Task description */}
                {state?.task && (
                  <div className="text-[11px] leading-relaxed pl-12 mb-2" style={{
                    color: isIdle ? C.muted : C.ink,
                    fontStyle: isIdle ? "italic" : "normal",
                  }}>
                    {state.task}
                  </div>
                )}

                {/* Tool chips */}
                {!isIdle && meta.tools.length > 0 && (
                  <div className="pl-12 flex flex-wrap gap-1.5">
                    {meta.tools.map((toolId) => {
                      const toolStatus = agents[toolId];
                      const toolMeta = UTILITY_AGENT_META[toolId];
                      const ToolIcon = toolMeta.Icon;
                      const toolActive = toolStatus === "working" || toolStatus === "done";
                      return (
                        <div key={toolId}
                          className="flex items-center gap-1 px-1.5 py-0.5 border"
                          style={{
                            borderColor: toolActive ? meta.color : C.line,
                            background: toolActive ? "#fff" : "transparent",
                          }}>
                          <ToolIcon size={9} style={{
                            color: toolActive ? meta.color : C.muted
                          }} />
                          <span className="text-[9px] tracking-[0.1em]" style={{
                            color: toolActive ? C.ink : C.muted,
                            fontWeight: toolActive ? 600 : 400,
                          }}>
                            {toolMeta.name}
                          </span>
                          {toolStatus === "working" && (
                            <span className="w-1 h-1 rounded-full animate-pulse"
                              style={{ background: C.gold }} />
                          )}
                          {toolStatus === "done" && (
                            <CheckCircle2 size={8} style={{ color: C.success }} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Activation route indicator */}
                {isOriginator && activatedIds.length > 0 && (
                  <div className="mt-3 pl-12 flex items-center gap-1.5 text-[9px] tracking-[0.15em] uppercase"
                    style={{ color: C.gold, fontWeight: 600 }}>
                    <span>Activates</span>
                    {activatedIds.map((aid, i) => (
                      <span key={aid} className="flex items-center gap-1">
                        {i > 0 && <span style={{ color: C.line }}>·</span>}
                        <span>{CHANNEL_AGENT_META[aid].channel}</span>
                      </span>
                    ))}
                  </div>
                )}
                {isActivated && originator && (
                  <div className="mt-3 pl-12 flex items-center gap-1.5 text-[9px] tracking-[0.15em] uppercase"
                    style={{ color: C.muted, fontWeight: 600 }}>
                    <ArrowRight size={9} style={{ transform: "rotate(180deg)" }} />
                    <span>Triggered by {originator.channel}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer — all available routes */}
      {originator && activatedIds.length > 0 && (
        <div className="px-4 py-3 border-t" style={{ borderColor: C.line, background: C.cream }}>
          <div className="text-[9px] tracking-[0.2em] uppercase mb-1.5" style={{ color: C.muted, fontWeight: 600 }}>
            Active activation routes
          </div>
          <div className="space-y-1">
            {activatedIds.map((aid) => (
              <div key={aid} className="flex items-center gap-1.5 text-[10px]">
                <span className="font-mono px-1 py-px text-[9px]" style={{
                  background: "#fff", border: `1px solid ${C.line}`, color: C.navy, fontWeight: 600
                }}>
                  {originator.channel}
                </span>
                <ArrowRight size={10} style={{ color: C.gold }} />
                <span className="font-mono px-1 py-px text-[9px]" style={{
                  background: CHANNEL_AGENT_META[aid].color, color: "#fff", fontWeight: 600
                }}>
                  {CHANNEL_AGENT_META[aid].channel}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AgentStatus({ status }) {
  if (status === "idle")   return <span className="text-[10px] tracking-wider uppercase" style={{ color: C.muted }}>Idle</span>;
  if (status === "working")return (
    <span className="text-[10px] tracking-wider uppercase flex items-center gap-1" style={{ color: C.gold }}>
      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: C.gold }}></span>Working
    </span>
  );
  return (
    <span className="text-[10px] tracking-wider uppercase flex items-center gap-1" style={{ color: C.success }}>
      <CheckCircle2 size={11} /> Done
    </span>
  );
}

function EmptyStage() {
  return (
    <div className="h-[600px] flex items-center justify-center">
      <div className="text-center max-w-md">
        <div className="font-display text-2xl mb-3" style={{ color: C.navy }}>Pick a door to begin</div>
        <p className="text-sm mb-5" style={{ color: C.muted }}>
          Watch how one advisor signal cascades across sales, marketing, and digital — and how every activity
          adds to the lead pipeline score.
        </p>
        <div className="grid grid-cols-3 gap-3 text-left">
          <MiniLegend color={C.sales} label="Sales" desc="Conversations, notes, opportunities" />
          <MiniLegend color={C.marketing} label="Marketing" desc="Campaigns, journeys, personalized literature" />
          <MiniLegend color={C.digital} label="Digital" desc="Site personalization, modules, assistant" />
        </div>
      </div>
    </div>
  );
}

function MiniLegend({ color, label, desc }) {
  return (
    <div className="p-3 border" style={{ borderColor: C.line }}>
      <div className="flex items-center gap-2 mb-1">
        <div className="w-2 h-2 rounded-full" style={{ background: color }} />
        <div className="text-[11px] font-display" style={{ color: C.ink }}>{label}</div>
      </div>
      <div className="text-[10px]" style={{ color: C.muted }}>{desc}</div>
    </div>
  );
}

// ============================================================================
// THE CROSS-FUNCTION CASCADE — the connected response visual
// ============================================================================
function ConnectedResponse({ origin, sales, marketing, digital, pipelineDelta, pipelineStage }) {
  // origin = "sales" | "marketing" | "digital" | "orchestrated"
  const fns = [
    { id: "sales",     label: "Sales",     color: C.sales,     Icon: Briefcase, items: sales },
    { id: "marketing", label: "Marketing", color: C.marketing, Icon: Mail,      items: marketing },
    { id: "digital",   label: "Digital",   color: C.digital,   Icon: Globe,     items: digital },
  ];

  return (
    <div className="border p-5 mb-5" style={{ borderColor: C.navy, background: C.cream }}>
      <div className="flex items-center gap-2 mb-4">
        <Activity size={13} style={{ color: C.navy }} />
        <div className="text-[10px] tracking-[0.25em] uppercase font-medium" style={{ color: C.navy }}>
          The connected response
        </div>
        <div className="flex-1 border-t mx-3" style={{ borderColor: C.line }} />
        <div className="text-[10px]" style={{ color: C.muted }}>
          One signal · three functions · one pipeline
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {fns.map((f) => {
          const isOrigin = origin === f.id;
          return (
            <div key={f.id} className="relative">
              <div className="p-3 h-full" style={{
                background: isOrigin ? f.color : "#fff",
                color: isOrigin ? "#fff" : C.ink,
                border: `1px solid ${isOrigin ? f.color : C.line}`,
                borderTop: `3px solid ${f.color}`,
              }}>
                <div className="flex items-center gap-2 mb-2">
                  <f.Icon size={12} style={{ color: isOrigin ? "#fff" : f.color }} />
                  <div className="text-[10px] tracking-[0.2em] uppercase font-medium">{f.label}</div>
                  <div className="ml-auto text-[8px] tracking-[0.15em] uppercase px-1.5 py-0.5 rounded"
                    style={{
                      background: isOrigin ? "rgba(255,255,255,0.2)" : (origin === "orchestrated" ? C.goldSoft : "#f1f5f9"),
                      color: isOrigin ? "#fff" : (origin === "orchestrated" ? C.navy : C.muted)
                    }}>
                    {isOrigin ? "Origin" : (origin === "orchestrated" ? "Coordinated" : "Triggered")}
                  </div>
                </div>
                <div className="space-y-1.5">
                  {f.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-[11px] leading-snug">
                      <div className="mt-1 w-1 h-1 rounded-full flex-shrink-0" style={{
                        background: isOrigin ? C.goldSoft : f.color
                      }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pipeline impact bar */}
      <div className="flex items-center gap-3 p-3" style={{ background: C.navy, color: "#fff" }}>
        <TrendingUp size={14} style={{ color: C.gold }} />
        <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.goldSoft }}>Pipeline impact</div>
        <div className="text-[13px]">
          <span className="font-mono font-bold" style={{ color: C.gold }}>+{pipelineDelta}</span> score ·
          stage advances to <b>{pipelineStage}</b>
        </div>
        <ArrowRight size={12} className="ml-auto" style={{ color: C.gold }} />
      </div>
    </div>
  );
}

// ============================================================================
// DOOR 1 — FIELD SALES
// ============================================================================
function DoorField({ push, setAgents, setChannelAgents, activate }) {
  const [step, setStep] = useState(0);

  const advance = (next) => {
    if (next === 1) {
      setAgents((a) => ({ ...a, prep: "done" }));
      push("sales", "Wholesaler checked into advisor meeting", 5);
      // Sales agent becomes originator immediately when meeting starts
      setChannelAgents((c) => ({
        ...c,
        sales: { role: "originator", task: "In meeting with Maya · Prep Me brief delivered" },
      }));
    }
    if (next === 2) {
      push("sales", "Meeting transcript captured", 15);
      setChannelAgents((c) => ({
        ...c,
        sales: { role: "originator", task: "Captured intent from meeting · opportunity 'Muni SMA expansion' created" },
      }));
    }
    if (next === 3) {
      push("intent", "Intent extracted: Muni SMA customization · UBS · CA", 20);
      push("marketing", "Generic muni suppressed · UBS-specific journey enrolled", 5);
      push("marketing", "Personalized literature assembled from approved modules", 0);
      push("digital", "Advisor hub personalized · hero module updated", 5);
      push("action", "SMA specialist follow-up meeting proposed", 0);
      push("compliance", "Content locked to UBS-approved literature", 0);
      setAgents((a) => ({ ...a, schedule: "working", follow: "working" }));
      activate();
      // Sales originated; Marketing + Digital now activated
      setChannelAgents({
        sales:     { role: "originator", task: "Intent captured · SMA specialist follow-up being booked" },
        marketing: { role: "activated",  task: "Suppressed generic muni · enrolled UBS journey · assembled personalized playbook" },
        digital:   { role: "activated",  task: "Hub hero rewritten for Maya's next visit · UBS modules curated" },
        partner:   { role: "idle", task: null },
      });
      setTimeout(() => setAgents((a) => ({ ...a, schedule: "done", follow: "done" })), 1200);
    }
    setStep(next);
  };

  const totalDelta = 45;

  return (
    <div className="p-8">
      <StageHeader eyebrow="Door 01" title="In the field with Maya" icon={Briefcase} tag="Sales-originated" />

      {/* STEP 0: Prep Brief */}
      {step >= 0 && (
        <div className="mb-6 animate-fade-up">
          <BlockLabel>Prep Me · brief for today's meeting</BlockLabel>
          <div className="border-l-2 pl-5 py-1 mb-4" style={{ borderColor: C.gold }}>
            <div className="text-[13px] leading-relaxed" style={{ color: C.ink }}>
              Maya historically uses <b>American Funds</b> for core equity and balanced exposure. Her book skews
              HNW in Southern California. Recent content views suggest rising interest in <b>municipal fixed
              income</b>. Lead on <b>tax-aware income, SMA customization, transition support, UBS platform fit</b>.
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              <FactChip label="Firm" value="UBS" />
              <FactChip label="State" value="California" />
              <FactChip label="Book" value="HNW, tax-sensitive" />
              <FactChip label="Core usage" value="American Funds" />
              <FactChip label="Gap" value="SMA adoption low" />
              <FactChip label="Opening" value="Muni SMA · UBS" />
            </div>
          </div>
          {step === 0 && <StepButton onClick={() => advance(1)}>Start the meeting →</StepButton>}
        </div>
      )}

      {/* STEP 1: Meeting transcript */}
      {step >= 1 && (
        <div className="mb-6 animate-fade-up">
          <BlockLabel>Live meeting · 10:14 AM</BlockLabel>
          <div className="space-y-3">
            <TranscriptLine speaker="Wholesaler" color={C.navy}>
              Thanks for making time, Maya. I want to hear what's coming up with your HNW clients.
            </TranscriptLine>
            <TranscriptLine speaker="Maya" color={C.gold}>
              I have several clients with concentrated positions and rising tax concerns. I'm curious about
              municipal SMAs, but I need something UBS-approved and easy to explain to clients.
            </TranscriptLine>
            {step >= 2 && (
              <div className="animate-fade-up mt-4 p-4 border" style={{ borderColor: C.gold, background: C.goldSoft }}>
                <div className="text-[10px] tracking-[0.2em] uppercase mb-2 flex items-center gap-1.5" style={{ color: C.navy }}>
                  <Sparkles size={11} /> Intent extracted in real time
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <FactChip label="Product" value="Municipal SMA" dark />
                  <FactChip label="Barrier" value="Client explanation + UBS approval" dark />
                  <FactChip label="Opportunity" value="Active" dark />
                </div>
              </div>
            )}
          </div>
          {step === 1 && <div className="mt-5"><StepButton onClick={() => advance(2)}>Capture what Maya said →</StepButton></div>}
          {step === 2 && <div className="mt-5"><StepButton onClick={() => advance(3)}>See the cross-function response →</StepButton></div>}
        </div>
      )}

      {/* STEP 3: The Connected Response */}
      {step >= 3 && (
        <div className="animate-fade-up">
          <ConnectedResponse
            origin="sales"
            sales={[
              "Meeting notes captured",
              "Opportunity created: Muni SMA expansion",
              "SMA specialist follow-up proposed",
            ]}
            marketing={[
              "Generic muni emails suppressed",
              "UBS Muni SMA journey enrolled",
              "Personalized literature auto-assembled",
            ]}
            digital={[
              "Advisor hub hero updated for Maya",
              "UBS-approved modules curated",
              '"Continue where you left off" activated',
            ]}
            pipelineDelta={totalDelta}
            pipelineStage="Qualified"
          />

          <BlockLabel highlight>See the rendered artifacts</BlockLabel>
          <div className="grid grid-cols-2 gap-4">
            <CascadeCard title="Personalized literature · Marketing" icon={FileText} expandable
              body={<LiteratureMini />}
              expandedBody={<PersonalizedLiterature />} />
            <CascadeCard title="Follow-up email · Schedule Me" icon={Mail} expandable
              body={<MiniEmail subject="Following up on our conversation — UBS Muni SMA next steps" />}
              expandedBody={<FullEmailFieldFollowup />} />
            <CascadeCard title="Maya's personalized hub · Digital" icon={Globe} expandable
              body={<MiniWebPreview />}
              expandedBody={<PersonalizedCapitalGroupSite variant="field" />} />
            <CascadeCard title="Sales opportunity · CRM" icon={TrendingUp} body={
              <div className="space-y-2 text-[12px]">
                <Row>Stage: <b>Qualified</b> (was Identified)</Row>
                <Row>AUM potential: <b>$4.2M projected</b></Row>
                <Row>Confidence: High · source: field meeting</Row>
                <Row>Next action: SMA specialist 20-min</Row>
              </div>
            } />
          </div>

          <div className="mt-6 p-4 border flex items-center gap-3" style={{ borderColor: C.line, background: C.cream }}>
            <ShieldCheck size={18} style={{ color: C.success }} />
            <div className="flex-1 text-[12px]" style={{ color: C.ink }}>
              <b>Governance check passed.</b> All outbound content restricted to UBS-approved Muni SMA literature.
              Human approval required before email send. Audit trail saved.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// DOOR 2 — EMAIL CAMPAIGN
// ============================================================================
function DoorEmail({ push, setAgents, setChannelAgents, activate }) {
  const [branch, setBranch] = useState(null);
  const [emailOpen, setEmailOpen] = useState(false);

  useEffect(() => {
    push("marketing", "Campaign sent: UBS advisors · Muni SMA awareness · Variant B", 2);
    setAgents((a) => ({ ...a, follow: "working" }));
    // Marketing becomes originator the moment the campaign is sent
    setChannelAgents({
      sales:     { role: "idle", task: null },
      marketing: { role: "originator", task: "Sent UBS Muni SMA campaign · Variant B · tracking engagement" },
      digital:   { role: "idle", task: null },
      partner:   { role: "idle", task: null },
    });
  }, []);

  const pickBranch = (b) => {
    setBranch(b);
    if (b === "click") {
      push("digital", "Email opened", 3);
      push("digital", "CTA clicked · UBS Muni SMA page visited", 10);
      push("digital", "Page dwell 4:12 · literature downloaded", 15);
      push("action", "Threshold crossed · wholesaler alerted", 5);
      push("sales", "High-intent alert sent to Marcus (wholesaler)", 5);
      push("marketing", "Next email adjusted: customization angle", 0);
      activate();
      setAgents((a) => ({ ...a, follow: "done" }));
      setChannelAgents({
        marketing: { role: "originator", task: "Engagement tracked · next send auto-tuned to customization angle" },
        sales:     { role: "activated",  task: "High-intent threshold crossed · wholesaler alert dispatched" },
        digital:   { role: "activated",  task: "Landing page personalized live for California HNW" },
        partner:   { role: "idle", task: null },
      });
    }
    if (b === "reply") {
      push("marketing", "Reply received · classified high-intent", 25);
      push("action", "Schedule Me drafting response + times", 0);
      push("sales", "Opportunity created · meeting held on calendar", 10);
      push("digital", "Hub pre-configured for post-meeting visit", 5);
      setAgents((a) => ({ ...a, schedule: "working" }));
      activate();
      setChannelAgents({
        marketing: { role: "originator", task: "Reply classified high-intent · Schedule Me drafting response" },
        sales:     { role: "activated",  task: "Opportunity created · wholesaler + SMA specialist meeting booked" },
        digital:   { role: "activated",  task: "Hub pre-configured for Maya's post-meeting visit" },
        partner:   { role: "idle", task: null },
      });
      setTimeout(() => setAgents((a) => ({ ...a, schedule: "done", follow: "done" })), 1200);
    }
    if (b === "ignore") {
      push("digital", "No open, no click · 72 hours elapsed", -2);
      push("marketing", "Path adjusted → softer subject, lower frequency", 0);
      setAgents((a) => ({ ...a, follow: "done" }));
      setChannelAgents({
        marketing: { role: "originator", task: "Holding outreach 72h · softer variant queued for T+7d" },
        sales:     { role: "idle",       task: "Not alerted — evidence of intent insufficient" },
        digital:   { role: "idle",       task: "Retargeting armed · awaiting Maya's return visit" },
        partner:   { role: "idle", task: null },
      });
    }
    if (b === "unsub") {
      push("marketing", "Unsubscribe received · journey suppressed", -25);
      push("compliance", "Preferences updated across all channels", 0);
      push("sales", "Wholesaler notified · no outbound email", 0);
      setAgents((a) => ({ ...a, follow: "done" }));
      setChannelAgents({
        marketing: { role: "originator", task: "Unsubscribe received · journey suppressed · preferences synced" },
        sales:     { role: "activated",  task: "Wholesaler notified to avoid outbound email · in-person only" },
        digital:   { role: "activated",  task: "Personalization dialed down · no retargeting modules" },
        partner:   { role: "idle", task: null },
      });
    }
  };

  return (
    <div className="p-8">
      <StageHeader eyebrow="Door 02" title="Marketing sends Maya a curated email" icon={Mail} tag="Marketing-originated" />

      <div className="mb-6">
        <BlockLabel>The email Marketing sent</BlockLabel>
        <EmailPreview expanded={emailOpen} onToggle={() => setEmailOpen(!emailOpen)} />
      </div>

      {!branch && (
        <div className="animate-fade-up">
          <BlockLabel highlight>Now — what does Maya do? The system branches intelligently.</BlockLabel>
          <div className="grid grid-cols-2 gap-3">
            <BranchButton onClick={() => pickBranch("click")} icon={MousePointerClick}
              title="She clicks through" sub="Opens email, clicks CTA, visits site" tone="success" score="+33" />
            <BranchButton onClick={() => pickBranch("reply")} icon={MessageSquare}
              title="She replies with interest" sub="&quot;Can someone walk me through this?&quot;" tone="gold" score="+40" />
            <BranchButton onClick={() => pickBranch("ignore")} icon={Clock}
              title="No response" sub="72 hours elapsed" tone="muted" score="-2" />
            <BranchButton onClick={() => pickBranch("unsub")} icon={X}
              title="Unsubscribe" sub="Negative signal received" tone="warn" score="-25" />
          </div>
        </div>
      )}

      {branch === "click"  && <BranchClick />}
      {branch === "reply"  && <BranchReply />}
      {branch === "ignore" && <BranchIgnore />}
      {branch === "unsub"  && <BranchUnsub />}

      {branch && (
        <button onClick={() => setBranch(null)} className="mt-6 text-[11px] tracking-wider uppercase flex items-center gap-1" style={{ color: C.muted }}>
          ← Try a different branch
        </button>
      )}
    </div>
  );
}

function EmailPreview({ expanded, onToggle }) {
  return (
    <div className="border" style={{ borderColor: C.line }}>
      <div className="px-5 py-3 border-b flex items-center gap-3" style={{ borderColor: C.line, background: "#fafbfc" }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: C.navy }}>
          <span className="text-white text-[11px] font-bold">CG</span>
        </div>
        <div className="flex-1">
          <div className="text-[12px]" style={{ color: C.ink }}><b>Capital Group</b> · advisor@capitalgroup.com</div>
          <div className="text-[11px]" style={{ color: C.muted }}>to maya.rodriguez@ubs.com · Today, 8:02 AM</div>
        </div>
        <button onClick={onToggle} className="text-[11px] tracking-wider uppercase" style={{ color: C.navy }}>
          {expanded ? "Collapse" : "Expand"}
        </button>
      </div>
      <div className="p-5">
        <div className="font-display text-xl mb-2" style={{ color: C.navy }}>
          UBS advisors: help tax-sensitive clients seek more from municipal bonds
        </div>
        <div className="text-[12px]" style={{ color: C.muted }}>
          Preview: Concentrated positions, rising tax drag, and growing demand for customization — see how Capital
          Group's municipal SMA capabilities on the UBS platform…
        </div>

        {expanded && (
          <div className="mt-5 pt-5 border-t text-[13px] leading-relaxed space-y-3 animate-fade-up" style={{ borderColor: C.line, color: C.ink }}>
            <p>Hi Maya,</p>
            <p>
              Many of your California peers are asking the same question: how do we help HNW clients with
              concentrated positions manage tax drag without compromising diversification?
            </p>
            <p>
              Our municipal SMA capabilities — now available through the UBS platform — offer national and
              state-focused strategies with meaningful customization for complex client situations.
            </p>
            <div className="pt-2">
              <div className="inline-block px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase" style={{ background: C.navy, color: "#fff" }}>
                View UBS Muni SMA resources →
              </div>
            </div>
            <p className="text-[11px] pt-3" style={{ color: C.muted }}>
              For registered financial professional use only. Not for distribution to the public.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function BranchClick() {
  return (
    <div className="animate-fade-up space-y-5">
      <ConnectedResponse
        origin="marketing"
        sales={[
          "High-intent alert sent to wholesaler",
          "Recommended: call within 24 hrs",
          "Context: customization + transition",
        ]}
        marketing={[
          "Engagement tracked (open → click → dwell)",
          "Stage: Awareness → Consideration",
          "Next send: customization angle",
        ]}
        digital={[
          "Landing page personalized live",
          "Related modules surfaced",
          "Retargeting unlocked for next visit",
        ]}
        pipelineDelta={33}
        pipelineStage="Engaged"
      />

      <BlockLabel highlight>The rendered artifacts</BlockLabel>
      <CascadeCard title="The page she lands on — personalized live" icon={Globe} expandable
        body={<MiniWebPreview />}
        expandedBody={<PersonalizedCapitalGroupSite variant="email" />} />

      <div className="grid grid-cols-2 gap-4">
        <CascadeCard title="Wholesaler alert · Salesforce card" icon={AlertCircle} body={
          <div className="space-y-2 text-[12px]">
            <Row>Email opened · CTA clicked</Row>
            <Row>Muni SMA page · <b>4:12 dwell</b></Row>
            <Row>Downloaded: Customization overview</Row>
            <Row><b>Recommended:</b> call within 24 hrs with transition talking points</Row>
          </div>
        }/>
        <CascadeCard title="Next marketing send · drafted" icon={Mail} body={
          <div className="space-y-2 text-[12px]">
            <Row><b>Subject:</b> Explaining muni SMA customization to HNW clients</Row>
            <Row>Variant selected based on dwell pattern</Row>
            <Row>Scheduled: T+48h if no wholesaler contact</Row>
            <Row>Suppressed: generic muni content</Row>
          </div>
        }/>
      </div>
    </div>
  );
}

function BranchReply() {
  return (
    <div className="animate-fade-up space-y-5">
      <ConnectedResponse
        origin="marketing"
        sales={[
          "Reply classified high-intent",
          "Opportunity created: Muni SMA · $4.2M",
          "Meeting held on wholesaler calendar",
        ]}
        marketing={[
          "Reply routed to Schedule Me",
          "Personalized literature queued as attachment",
          "Journey advanced to Opportunity stage",
        ]}
        digital={[
          "Hub pre-configured for post-meeting visit",
          "Meeting prep modules surfaced",
          "Follow-up content queued",
        ]}
        pipelineDelta={40}
        pipelineStage="Opportunity"
      />

      <BlockLabel highlight>Schedule Me · response draft (awaiting wholesaler approval)</BlockLabel>
      <div className="border" style={{ borderColor: C.line }}>
        <div className="px-5 py-3 border-b flex items-center gap-2" style={{ borderColor: C.line, background: "#fafbfc" }}>
          <Sparkles size={14} style={{ color: C.gold }} />
          <div className="text-[11px] tracking-[0.2em] uppercase" style={{ color: C.navy }}>
            Schedule Me · draft reply
          </div>
        </div>
        <div className="p-5 text-[13px] leading-relaxed space-y-3" style={{ color: C.ink }}>
          <div>Hi Maya,</div>
          <div>
            Happy to walk you through it. Given your UBS platform access and California client base, I'd suggest
            a 30-minute session with our municipal SMA specialist, David Chen. Three times that work this week:
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            <TimeChip day="Tue" date="Oct 29" time="10:00 AM PT" />
            <TimeChip day="Wed" date="Oct 30" time="2:30 PM PT" />
            <TimeChip day="Thu" date="Oct 31" time="11:00 AM PT" />
          </div>
          <div>
            I'm attaching the <b>UBS Muni SMA customization playbook</b> — personalized for your HNW California
            book, assembled from our approved content library.
          </div>
          <div>— Marcus</div>
        </div>
        <div className="px-5 py-3 border-t flex items-center justify-between" style={{ borderColor: C.line, background: C.cream }}>
          <div className="text-[10px] tracking-wider uppercase flex items-center gap-1.5" style={{ color: C.muted }}>
            <ShieldCheck size={11} /> UBS-approved attachments · wholesaler review required
          </div>
          <div className="flex gap-2">
            <button className="text-[10px] tracking-wider uppercase px-3 py-1.5 border" style={{ borderColor: C.line, color: C.muted }}>Edit</button>
            <button className="text-[10px] tracking-wider uppercase px-3 py-1.5" style={{ background: C.navy, color: "#fff" }}>Approve & send</button>
          </div>
        </div>
      </div>

      <CascadeCard title="Personalized literature · attached to reply" icon={FileText} expandable
        body={<LiteratureMini />}
        expandedBody={<PersonalizedLiterature />} />
    </div>
  );
}

function BranchIgnore() {
  return (
    <div className="animate-fade-up space-y-5">
      <ConnectedResponse
        origin="marketing"
        sales={[
          "NOT alerted — evidence of intent insufficient",
          "Protects wholesaler's time",
          "Awaits higher-signal trigger",
        ]}
        marketing={[
          "Hold on outreach for 72 hrs",
          "Softer variant queued for T+7d",
          "Frequency dampened",
        ]}
        digital={[
          "Retargeting armed (not active)",
          "Softer module ready if she visits",
          "No aggressive banners",
        ]}
        pipelineDelta={-2}
        pipelineStage="Identified (decay)"
      />

      <BlockLabel highlight>Intelligent branching logic</BlockLabel>
      <div className="border p-5" style={{ borderColor: C.line }}>
        <div className="space-y-3">
          <BranchRule step="T+72h" action="Hold · no further outreach" />
          <BranchRule step="T+7d"  action="Send softer variant: tax-aware income, different angle" />
          <BranchRule step="T+14d" action="Show retargeting module on advisor site if she visits" />
          <BranchRule step="N/A"   action="Wholesaler NOT alerted — no evidence of intent yet" />
        </div>
      </div>

      <div className="border p-5" style={{ borderColor: C.line, background: C.cream }}>
        <div className="text-[11px] tracking-[0.2em] uppercase mb-2 flex items-center gap-1.5" style={{ color: C.muted }}>
          <Info size={11} /> Why this matters for the pipeline
        </div>
        <div className="text-[12px]" style={{ color: C.ink }}>
          Silence is a signal, not a trigger to escalate. The system protects Maya from noise, protects the
          wholesaler's time, and holds score intact for a genuine future moment.
        </div>
      </div>
    </div>
  );
}

function BranchUnsub() {
  return (
    <div className="animate-fade-up space-y-5">
      <ConnectedResponse
        origin="marketing"
        sales={[
          "Wholesaler alerted · no outbound email",
          "In-person or phone contact only",
          "Preference logged to account",
        ]}
        marketing={[
          "Journey suppressed across all paths",
          "Preferences synced cross-channel",
          "Score reduced to respect intent",
        ]}
        digital={[
          "Site personalization dialed down",
          "No retargeting modules",
          "Compliant defaults restored",
        ]}
        pipelineDelta={-25}
        pipelineStage="Out of pipeline"
      />

      <BlockLabel>Cross-channel compliance response</BlockLabel>
      <div className="border p-5" style={{ borderColor: C.line }}>
        <div className="space-y-3">
          <BranchRule step="Marketing" action="UBS Muni SMA journey suppressed · preferences synced" />
          <BranchRule step="Sales"     action="Wholesaler alerted · avoid outbound email · in-person only" />
          <BranchRule step="Digital"   action="Personalization dialed down · no retargeting modules" />
          <BranchRule step="Compliance" action="Preference change logged with timestamp + audit trail" />
        </div>
      </div>
    </div>
  );
}

function BranchRule({ step, action }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-20 text-[10px] tracking-wider uppercase pt-1" style={{ color: C.gold }}>{step}</div>
      <div className="flex-1 text-[12px]" style={{ color: C.ink }}>{action}</div>
    </div>
  );
}

// ============================================================================
// DOOR 3 — WEBSITE
// ============================================================================
function DoorWeb({ push, setAgents, setChannelAgents, activate }) {
  const [mode, setMode] = useState("before");

  const transform = () => {
    setMode("personalizing");
    push("digital", "Known advisor detected · Maya Rodriguez · UBS", 5);
    push("intent", "Prior signals matched: Muni SMA · California · HNW", 10);
    push("digital", "Page personalized in real time", 5);
    setAgents((a) => ({ ...a, follow: "working" }));
    // Digital is immediate originator
    setChannelAgents({
      sales:     { role: "idle", task: null },
      marketing: { role: "idle", task: null },
      digital:   { role: "originator", task: "Known advisor detected · composing personalized hub in real time" },
      partner:   { role: "idle", task: null },
    });
    setTimeout(() => {
      setMode("after");
      push("content", "Modules selected from UBS-approved library", 0);
      push("digital", "Multi-module engagement · 3 modules opened", 10);
      push("sales", "High-intent alert sent to wholesaler", 5);
      push("marketing", "Next email auto-tuned to modules viewed", 0);
      push("compliance", "All content gated to registered financial professional", 0);
      activate();
      setAgents((a) => ({ ...a, follow: "done" }));
      // After dwell signal: Sales + Marketing activated
      setChannelAgents({
        digital:   { role: "originator", task: "Personalized hub composed · multi-module dwell tracked (3 modules · 8 min)" },
        sales:     { role: "activated",  task: "Multi-module dwell alert dispatched to wholesaler · 24hr call recommended" },
        marketing: { role: "activated",  task: "Next email auto-tuned to modules viewed · attachment re-assembled" },
        partner:   { role: "idle", task: null },
      });
    }, 1400);
  };

  return (
    <div className="p-8">
      <StageHeader eyebrow="Door 03" title="Maya visits capitalgroup.com/advisor" icon={Globe} tag="Digital-originated" />

      {mode === "before" && (
        <div className="animate-fade-up">
          <BlockLabel>Today — the static experience</BlockLabel>
          <StaticCapitalGroupSite />
          <div className="mt-5 flex items-center justify-between p-4 border" style={{ borderColor: C.gold, background: C.goldSoft }}>
            <div className="text-[13px]" style={{ color: C.ink }}>
              Same URL, same advisor — but the system already knows her.<br/>
              <b>What if the page knew too?</b>
            </div>
            <button onClick={transform}
              className="px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase flex items-center gap-2"
              style={{ background: C.navy, color: "#fff" }}>
              <Sparkles size={13} /> Personalize in real time
            </button>
          </div>
        </div>
      )}

      {mode === "personalizing" && (
        <div className="animate-fade-up">
          <BlockLabel>Reading Maya's signals…</BlockLabel>
          <div className="border p-8 flex items-center justify-center min-h-[400px]" style={{ borderColor: C.line, background: C.cream }}>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: C.navy }} />
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: C.gold, animationDelay: "0.2s" }} />
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: C.navyLight, animationDelay: "0.4s" }} />
              </div>
              <div className="font-display text-xl mb-3" style={{ color: C.navy }}>Composing Maya's hub</div>
              <div className="text-[12px] space-y-1" style={{ color: C.muted }}>
                <div>Firm: <b style={{ color: C.ink }}>UBS</b> · State: <b style={{ color: C.ink }}>California</b></div>
                <div>Prior intent: <b style={{ color: C.ink }}>Muni SMA customization</b></div>
                <div>Selecting UBS-approved modules…</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === "after" && (
        <div className="animate-fade-up">
          <ConnectedResponse
            origin="digital"
            sales={[
              "Alert: multi-module dwell detected",
              "Recommended: call within 24 hrs",
              "Pre-call context: modules viewed",
            ]}
            marketing={[
              "Next email tuned to modules viewed",
              "Personalized literature re-assembled",
              "Journey: Identified → Engaged",
            ]}
            digital={[
              "Hub personalized by firm + state + intent",
              '"Continue where you left off" activated',
              "Assistant primed on her open questions",
            ]}
            pipelineDelta={35}
            pipelineStage="Qualified"
          />

          <BlockLabel highlight>The personalized experience — rendered live</BlockLabel>
          <PersonalizedCapitalGroupSite variant="web" />

          <div className="grid grid-cols-2 gap-4 mt-5">
            <CascadeCard title="Wholesaler alert · Sales Console" icon={AlertCircle} body={
              <div className="space-y-2 text-[12px]">
                <Row>Maya visited 3 modules in 8 minutes</Row>
                <Row>Downloaded: Customization overview</Row>
                <Row>Open question logged: concentrated holdings</Row>
                <Row><b>Recommended:</b> call within 24 hrs</Row>
              </div>
            }/>
            <CascadeCard title="Next email · auto-tuned by Marketing" icon={Mail} body={
              <div className="space-y-2 text-[12px]">
                <Row><b>Subject:</b> Answering your question on concentrated holdings</Row>
                <Row>Tone: specific, not promotional</Row>
                <Row>Attachment: updated personalized literature</Row>
                <Row>Send: T+48h if no wholesaler contact</Row>
              </div>
            }/>
          </div>

          <div className="mt-4 flex items-center gap-3 text-[11px] tracking-wider uppercase" style={{ color: C.muted }}>
            <ShieldCheck size={12} style={{ color: C.success }} />
            UBS-approved · Registered financial professional only · Audit trail saved
          </div>
          <button onClick={() => setMode("before")} className="mt-4 text-[11px] tracking-wider uppercase flex items-center gap-1" style={{ color: C.muted }}>
            ← Show the static version again
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// STATIC vs PERSONALIZED SITE
// ============================================================================
function StaticCapitalGroupSite() {
  return (
    <div className="border" style={{ borderColor: C.line, background: "#fff" }}>
      <div className="px-4 py-2 flex items-center gap-2 border-b" style={{ borderColor: C.line, background: "#f1f5f9" }}>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 ml-3 px-3 py-1 rounded text-[11px]" style={{ background: "#fff", color: C.muted }}>
          capitalgroup.com/advisor/pro
        </div>
      </div>

      <div className="px-6 py-3 border-b flex items-center justify-between" style={{ borderColor: C.line }}>
        <div className="flex items-center gap-3">
          <div style={{ width: 22, height: 22, background: C.navy }} className="flex items-center justify-center">
            <div style={{ width: 10, height: 10, background: "#fff" }}></div>
          </div>
          <div>
            <div className="font-display text-[15px] leading-none" style={{ color: C.navy }}>CAPITAL</div>
            <div className="font-display text-[15px] leading-none" style={{ color: C.navy }}>GROUP</div>
          </div>
        </div>
        <div className="flex items-center gap-5 text-[11px]" style={{ color: C.ink }}>
          <span>For You</span><span>Investments</span><span>Insights</span><span>Tools & Resources</span><span>About Us</span>
        </div>
        <div className="text-[11px] px-3 py-1 rounded-full" style={{ background: C.navy, color: "#fff" }}>Log Out</div>
      </div>

      <div className="grid grid-cols-12">
        <div className="col-span-3 p-5 text-[11px] space-y-3" style={{ background: C.navy, color: "#fff", minHeight: 300 }}>
          <div className="pb-2 border-b" style={{ borderColor: "rgba(255,255,255,0.15)" }}><b>For You</b></div>
          <div style={{ color: "rgba(255,255,255,0.7)" }}>Insights</div>
          <div style={{ color: "rgba(255,255,255,0.7)" }}>My Growth Areas</div>
          <div style={{ color: "rgba(255,255,255,0.7)" }}>Courses</div>
          <div style={{ color: "rgba(255,255,255,0.7)" }}>Webinars & Events</div>
          <div className="pt-4 mt-4 border-t space-y-2" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Client Accounts</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Account Resource Center</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Forms & Literature</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Announcements</div>
          </div>
        </div>
        <div className="col-span-9 p-6" style={{ background: "#f8fafc" }}>
          <div className="font-display text-xl mb-3" style={{ color: C.navy }}>Welcome back, Maya!</div>
          <div className="p-3 border mb-4 text-[11px]" style={{ borderColor: C.line, background: "#fff" }}>
            <b>Exclusive news:</b> Introducing Capital Group KKR US Equity+, our latest offering bringing public and private offerings together.
          </div>
          <div className="text-[11px] tracking-wider uppercase mb-2" style={{ color: C.ink }}>Your Feed</div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { tag: "United States", title: "Geopolitics and the U.S. midterms" },
              { tag: "Global Affairs", title: "4 lasting impacts of the Iran war" },
              { tag: "Financial Planning", title: "ABLE accounts: an underutilized tool" },
            ].map((c, i) => (
              <div key={i} className="border" style={{ borderColor: C.line, background: "#fff" }}>
                <div className="h-16 shimmer" />
                <div className="p-3">
                  <div className="text-[9px] tracking-wider uppercase mb-1" style={{ color: C.muted }}>{c.tag}</div>
                  <div className="text-[11px] font-medium" style={{ color: C.ink }}>{c.title}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 border text-[10px] flex items-center gap-2" style={{ borderColor: "#fecaca", background: "#fef2f2", color: "#991b1b" }}>
            <AlertCircle size={12} />
            Generic content. No awareness of Maya's prior conversations, firm, or interests.
          </div>
        </div>
      </div>
    </div>
  );
}

function PersonalizedCapitalGroupSite({ variant = "web" }) {
  const heroByVariant = {
    field:  { eyebrow: "Continuing your conversation", title: "Your UBS Muni SMA next steps", sub: "Based on your meeting with Marcus this morning — customization, client explanation, and transition support." },
    email:  { eyebrow: "Welcome back", title: "The resources from your email — expanded", sub: "You opened our UBS Muni SMA note. Here's the deeper material, curated for California HNW clients." },
    web:    { eyebrow: "Welcome back, Maya", title: "Continue your Muni SMA conversation", sub: "Tailored to your UBS platform, California client base, and prior interest in tax-aware customization." },
    launch: { eyebrow: "New on the UBS platform", title: "UBS Muni SMA Launch Center", sub: "National and state-focused municipal SMA strategies — now available through UBS. Selected for your tax-sensitive client conversations." },
  };
  const hero = heroByVariant[variant];

  return (
    <div className="border" style={{ borderColor: C.line, background: "#fff" }}>
      <div className="px-4 py-2 flex items-center gap-2 border-b" style={{ borderColor: C.line, background: "#f1f5f9" }}>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 ml-3 px-3 py-1 rounded text-[11px] flex items-center gap-2" style={{ background: "#fff", color: C.muted }}>
          capitalgroup.com/advisor/pro
          <span className="ml-auto flex items-center gap-1 text-[10px]" style={{ color: C.gold }}>
            <Sparkles size={10} /> Personalized
          </span>
        </div>
      </div>

      <div className="px-6 py-3 border-b flex items-center justify-between" style={{ borderColor: C.line }}>
        <div className="flex items-center gap-3">
          <div style={{ width: 22, height: 22, background: C.navy }} className="flex items-center justify-center">
            <div style={{ width: 10, height: 10, background: "#fff" }}></div>
          </div>
          <div>
            <div className="font-display text-[15px] leading-none" style={{ color: C.navy }}>CAPITAL</div>
            <div className="font-display text-[15px] leading-none" style={{ color: C.navy }}>GROUP</div>
          </div>
        </div>
        <div className="flex items-center gap-5 text-[11px]" style={{ color: C.ink }}>
          <span>For You</span><span>Investments</span><span>Insights</span><span>Tools & Resources</span><span>About Us</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] px-2 py-0.5" style={{ background: C.goldSoft, color: C.navy }}>UBS</span>
          <div className="text-[11px] px-3 py-1 rounded-full" style={{ background: C.navy, color: "#fff" }}>Maya R.</div>
        </div>
      </div>

      <div className="grid grid-cols-12">
        <div className="col-span-3 p-5 text-[11px] space-y-3" style={{ background: C.navy, color: "#fff" }}>
          <div className="pb-2 mb-2 border-b" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
            <div className="text-[9px] tracking-wider uppercase mb-1" style={{ color: C.goldSoft }}>Your context</div>
            <div className="flex items-center gap-2 text-[11px]">
              <Building2 size={11} style={{ color: C.goldSoft }} /> UBS · California
            </div>
            <div className="flex items-center gap-2 text-[11px] mt-1">
              <Target size={11} style={{ color: C.goldSoft }} /> Muni SMA interest
            </div>
          </div>

          <div className="text-[9px] tracking-wider uppercase mb-1" style={{ color: C.goldSoft }}>For Maya today</div>
          <div className="flex items-center gap-2"><CircleDot size={10} style={{ color: C.gold }} /> UBS Muni SMA Launch</div>
          <div className="flex items-center gap-2 opacity-80"><ChevronRight size={10} /> Customization overview</div>
          <div className="flex items-center gap-2 opacity-80"><ChevronRight size={10} /> CA muni talking points</div>
          <div className="flex items-center gap-2 opacity-80"><ChevronRight size={10} /> Client conversation guide</div>
          <div className="flex items-center gap-2 opacity-80"><ChevronRight size={10} /> Book SMA specialist</div>

          <div className="pt-3 mt-3 border-t space-y-2" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
            <div className="text-[9px] tracking-wider uppercase mb-1" style={{ color: C.goldSoft }}>Library</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Forms & Literature</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Insights</div>
            <div style={{ color: "rgba(255,255,255,0.7)" }}>Tools</div>
          </div>
        </div>

        <div className="col-span-9 p-6 space-y-5" style={{ background: C.cream }}>
          <div className="p-6 relative overflow-hidden" style={{ background: C.navy, color: "#fff" }}>
            <div className="absolute top-0 right-0 w-40 h-40 opacity-10" style={{
              background: `radial-gradient(circle, ${C.gold} 0%, transparent 70%)`
            }} />
            <div className="text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: C.goldSoft }}>{hero.eyebrow}</div>
            <div className="font-display text-[28px] leading-[1.05] mb-3">{hero.title}</div>
            <div className="text-[12px] max-w-xl mb-4" style={{ color: "rgba(255,255,255,0.8)" }}>{hero.sub}</div>
            <div className="flex gap-2">
              <div className="px-4 py-2 text-[10px] tracking-[0.15em] uppercase" style={{ background: C.gold, color: C.navy }}>
                Schedule SMA specialist
              </div>
              <div className="px-4 py-2 text-[10px] tracking-[0.15em] uppercase border" style={{ borderColor: "rgba(255,255,255,0.3)" }}>
                View customization overview
              </div>
            </div>
          </div>

          <div>
            <div className="text-[10px] tracking-[0.2em] uppercase mb-3 flex items-center gap-1.5" style={{ color: C.gold }}>
              <Sparkles size={10} /> Because of your recent Capital Group conversation
            </div>
            <div className="grid grid-cols-3 gap-3">
              <ModuleCard title="UBS Muni SMA customization" meta="6 min read · UBS approved" Icon={FileText} />
              <ModuleCard title="California municipal bond talking points" meta="Client-ready · Updated today" Icon={MapPin} />
              <ModuleCard title="Portfolio transition guide" meta="HNW concentrated positions" Icon={Layers} />
            </div>
          </div>

          <div className="p-4 border" style={{ borderColor: C.line, background: "#fff" }}>
            <div className="text-[10px] tracking-[0.2em] uppercase mb-2" style={{ color: C.navy }}>Continue where you left off</div>
            <div className="grid grid-cols-2 gap-4 text-[12px]">
              <div>
                <div className="text-[10px] mb-1" style={{ color: C.muted }}>You viewed</div>
                <div style={{ color: C.ink }}><b>Municipal SMA customization</b></div>
              </div>
              <div>
                <div className="text-[10px] mb-1" style={{ color: C.muted }}>Next recommended</div>
                <div style={{ color: C.ink }}>Muni SMA Portfolio Analysis</div>
              </div>
              <div className="col-span-2 pt-2 border-t" style={{ borderColor: C.line }}>
                <div className="text-[10px] mb-1" style={{ color: C.muted }}>Your open question</div>
                <div style={{ color: C.ink }}><i>"How does customization work for concentrated holdings?"</i></div>
              </div>
            </div>
          </div>

          <div className="border p-4" style={{ borderColor: C.gold, background: C.goldSoft }}>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={13} style={{ color: C.navy }} />
              <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.navy }}>Ask Capital Group</div>
            </div>
            <div className="text-[12px] mb-3" style={{ color: C.ink }}>
              Compliant advisor-facing assistant · approved content only · no fiduciary advice
            </div>
            <div className="flex gap-2 text-[11px]">
              <div className="flex-1 px-3 py-2 bg-white border" style={{ borderColor: C.line, color: C.muted }}>
                How do I explain customization to a client with concentrated ETF positions?
              </div>
              <div className="px-3 py-2" style={{ background: C.navy, color: "#fff" }}>
                <Search size={12} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-2 text-[10px] tracking-wider uppercase" style={{ color: C.muted }}>
            <span className="flex items-center gap-1"><ShieldCheck size={11} /> UBS approved</span>
            <span className="flex items-center gap-1"><UserCheck size={11} /> Registered FP only</span>
            <span className="flex items-center gap-1"><Lock size={11} /> Advisor-facing</span>
            <span className="flex items-center gap-1"><FileText size={11} /> Audit trail</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModuleCard({ title, meta, Icon }) {
  return (
    <div className="p-4 border flex flex-col h-full" style={{ borderColor: C.line, background: "#fff" }}>
      <div className="w-8 h-8 flex items-center justify-center mb-3" style={{ background: C.goldSoft }}>
        <Icon size={14} style={{ color: C.navy }} />
      </div>
      <div className="text-[12px] font-medium mb-1 leading-tight" style={{ color: C.ink }}>{title}</div>
      <div className="text-[10px] mb-3" style={{ color: C.muted }}>{meta}</div>
      <div className="mt-auto text-[10px] tracking-wider uppercase flex items-center gap-1" style={{ color: C.navy }}>
        Open <ArrowRight size={10} />
      </div>
    </div>
  );
}

// ============================================================================
// DOOR 4 — UBS LAUNCH (ORCHESTRATED)
// ============================================================================
function DoorLaunch({ push, setAgents, setChannelAgents, activate }) {
  useEffect(() => {
    push("partner", "Partner launch detected: UBS Muni SMA", 5);
    push("intent", "Firm match: UBS · prior Muni SMA intent captured", 10);
    push("marketing", "Launch journey activated · personalized literature assembled", 10);
    push("digital", "UBS Muni SMA Launch Center composed for Maya", 10);
    push("sales", "Wholesaler notified · pre-loaded with Maya's context", 5);
    push("action", "SMA specialist follow-up queued", 0);
    setAgents((a) => ({ ...a, follow: "working" }));
    activate();
    // Partner originator; all three channel agents activated in parallel
    setChannelAgents({
      partner:   { role: "originator", task: "UBS Muni SMA launch event · Maya matched 94/100 (firm + state + intent)" },
      sales:     { role: "activated",  task: "Wholesaler notified with Maya's full context · SMA specialist queued" },
      marketing: { role: "activated",  task: "Launch journey enrolled · personalized UBS-CA-HNW playbook assembled" },
      digital:   { role: "activated",  task: "UBS Muni SMA Launch Center rendered for Maya · 94% match variant" },
    });
    setTimeout(() => setAgents((a) => ({ ...a, follow: "done" })), 800);
  }, []);

  return (
    <div className="p-8">
      <StageHeader eyebrow="Door 04" title="UBS launches · Maya logs in the next day" icon={Rocket} tag="Orchestrated" />

      <div className="mb-6 p-4 border flex items-center gap-4" style={{ borderColor: C.gold, background: C.goldSoft }}>
        <div className="w-10 h-10 flex items-center justify-center" style={{ background: C.navy }}>
          <Rocket size={16} style={{ color: C.gold }} />
        </div>
        <div className="flex-1">
          <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.navy }}>Orchestration trigger</div>
          <div className="text-[13px]" style={{ color: C.ink }}>
            Partner launch event + known advisor intent + firm match = coordinated response across all three
            functions within the hour.
          </div>
        </div>
      </div>

      <ConnectedResponse
        origin="orchestrated"
        sales={[
          "Wholesaler notified with Maya's full context",
          "Pre-call brief auto-generated by Prep Me",
          "Follow-up meeting proposed",
        ]}
        marketing={[
          "UBS Muni SMA launch journey enrolled",
          "Personalized literature auto-assembled",
          "Multi-touch sequence armed",
        ]}
        digital={[
          "Launch Center rendered for Maya",
          "UBS-CA-HNW variant selected (94% match)",
          "Assistant primed on launch details",
        ]}
        pipelineDelta={40}
        pipelineStage="Qualified"
      />

      <BlockLabel highlight>The UBS Muni SMA Launch Center — rendered for Maya</BlockLabel>
      <PersonalizedCapitalGroupSite variant="launch" />

      <div className="mt-6 grid grid-cols-4 gap-3">
        <MetricTile label="Launch audience" value="UBS advisors" />
        <MetricTile label="Maya's match score" value="94 / 100" accent />
        <MetricTile label="Content variant" value="UBS-CA / HNW" />
        <MetricTile label="Pipeline stage" value="Qualified" />
      </div>

      <div className="mt-6">
        <BlockLabel>Personalized literature · assembled from approved modules</BlockLabel>
        <CascadeCard title="UBS Muni SMA · California HNW Playbook" icon={FileText} expandable
          body={<LiteratureMini />}
          expandedBody={<PersonalizedLiterature />} />
      </div>
    </div>
  );
}

function MetricTile({ label, value, accent }) {
  return (
    <div className="p-3 border" style={{ borderColor: C.line, background: accent ? C.goldSoft : "#fff" }}>
      <div className="text-[9px] tracking-wider uppercase mb-1" style={{ color: C.muted }}>{label}</div>
      <div className="font-display text-base" style={{ color: accent ? C.navy : C.ink }}>{value}</div>
    </div>
  );
}

// ============================================================================
// PERSONALIZED LITERATURE — new artifact
// ============================================================================
function LiteratureMini() {
  return (
    <div className="flex gap-3">
      <div className="w-14 h-20 flex-shrink-0 relative" style={{ background: C.navy }}>
        <div className="absolute inset-1 border" style={{ borderColor: C.gold }} />
        <div className="absolute top-2 left-2 right-2 text-[7px] tracking-wider uppercase" style={{ color: C.goldSoft }}>UBS · CG</div>
        <div className="absolute bottom-2 left-2 right-2 text-[7px]" style={{ color: "rgba(255,255,255,0.6)" }}>
          Oct 2025
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[12px] font-medium mb-0.5" style={{ color: C.ink }}>
          UBS Muni SMA · California HNW Playbook
        </div>
        <div className="text-[10px] mb-2" style={{ color: C.muted }}>
          Prepared for Maya Rodriguez
        </div>
        <div className="flex gap-1 flex-wrap">
          <TagChip>UBS-approved</TagChip>
          <TagChip>6 modules</TagChip>
          <TagChip>Auto-assembled</TagChip>
        </div>
        <div className="text-[10px] mt-2" style={{ color: C.muted }}>Click "Open" to view the full playbook.</div>
      </div>
    </div>
  );
}

function TagChip({ children }) {
  return (
    <span className="text-[9px] tracking-wider uppercase px-1.5 py-0.5" style={{ background: C.goldSoft, color: C.navy }}>
      {children}
    </span>
  );
}

function PersonalizedLiterature() {
  const modules = [
    { n: "01", title: "Why muni SMAs for tax-sensitive HNW clients", source: "Capital Group · Muni SMA overview", pages: "2–4" },
    { n: "02", title: "UBS platform availability & eligibility",     source: "UBS Muni SMA launch materials",      pages: "5–6" },
    { n: "03", title: "California municipal landscape",                source: "CA state-focused strategy brief",    pages: "7–9" },
    { n: "04", title: "Customization for concentrated positions",     source: "SMA customization framework",        pages: "10–13" },
    { n: "05", title: "Client conversation script",                    source: "Advisor conversation library",      pages: "14–15" },
    { n: "06", title: "Transition & implementation process",          source: "SMA onboarding guide",               pages: "16–18" },
  ];

  return (
    <div className="border" style={{ borderColor: C.line, background: "#fff" }}>
      {/* Cover */}
      <div className="grid grid-cols-5 border-b" style={{ borderColor: C.line }}>
        <div className="col-span-2 p-6 relative overflow-hidden" style={{ background: C.navy, color: "#fff", minHeight: 280 }}>
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10" style={{
            background: `radial-gradient(circle, ${C.gold} 0%, transparent 70%)`
          }} />
          <div className="flex items-center gap-2 mb-6">
            <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.goldSoft }}>UBS</span>
            <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.4)" }}>×</span>
            <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.goldSoft }}>Capital Group</span>
          </div>
          <div className="text-[10px] tracking-[0.25em] uppercase mb-3" style={{ color: C.goldSoft }}>
            Advisor Playbook
          </div>
          <div className="font-display text-[26px] leading-[1.05] mb-4">
            UBS Muni SMA<br/>
            <em>California HNW</em><br/>
            Playbook
          </div>
          <div className="mt-auto pt-4 border-t text-[10px]" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
            <div style={{ color: "rgba(255,255,255,0.6)" }}>Prepared for</div>
            <div className="font-display text-[14px]" style={{ color: "#fff" }}>Maya Rodriguez</div>
            <div className="mt-3" style={{ color: "rgba(255,255,255,0.6)" }}>October 2025 · v.1</div>
          </div>
        </div>

        <div className="col-span-3 p-6" style={{ background: C.cream }}>
          <div className="text-[10px] tracking-[0.2em] uppercase mb-3 flex items-center gap-2" style={{ color: C.gold }}>
            <Sparkles size={11} /> Auto-assembled from approved modules
          </div>
          <div className="space-y-2">
            {modules.map((m) => (
              <div key={m.n} className="flex items-start gap-3 p-2 border" style={{ borderColor: C.line, background: "#fff" }}>
                <div className="font-display text-sm" style={{ color: C.gold }}>{m.n}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium leading-tight" style={{ color: C.ink }}>{m.title}</div>
                  <div className="text-[9px]" style={{ color: C.muted }}>{m.source} · p. {m.pages}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t" style={{ borderColor: C.line }}>
            <div className="text-[9px] tracking-[0.2em] uppercase mb-2" style={{ color: C.muted }}>Selected for Maya because</div>
            <div className="flex gap-1.5 flex-wrap">
              <TagChip>UBS</TagChip>
              <TagChip>California</TagChip>
              <TagChip>HNW tax-sensitive</TagChip>
              <TagChip>Muni SMA intent</TagChip>
              <TagChip>Concentrated positions</TagChip>
            </div>
          </div>
        </div>
      </div>

      {/* Sample page */}
      <div className="p-6">
        <div className="text-[10px] tracking-[0.2em] uppercase mb-4" style={{ color: C.muted }}>
          Sample · Module 04 · Customization for concentrated positions
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className="font-display text-lg mb-3" style={{ color: C.navy }}>
              When a client holds concentrated equity
            </div>
            <div className="text-[12px] leading-relaxed space-y-2" style={{ color: C.ink }}>
              <p>
                For HNW clients carrying concentrated positions, a municipal SMA can be customized to
                complement the tax profile of the broader household — without treating the bond allocation
                as a standalone portfolio.
              </p>
              <p>
                On the UBS platform, national and state-focused California strategies can be customized for
                duration, credit band, and sector exclusions relevant to the client's other holdings.
              </p>
            </div>
          </div>
          <div className="p-4" style={{ background: C.cream, border: `1px solid ${C.line}` }}>
            <div className="text-[10px] tracking-[0.15em] uppercase mb-2" style={{ color: C.gold }}>Client conversation cue</div>
            <div className="text-[12px] italic leading-relaxed" style={{ color: C.ink }}>
              "Given your concentrated tech position, we can build your muni allocation with a tax lens that
              accounts for your full picture — not just this account."
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t flex items-center gap-4 text-[10px] tracking-wider uppercase"
        style={{ borderColor: C.line, background: C.cream, color: C.muted }}>
        <span className="flex items-center gap-1"><ShieldCheck size={11} style={{ color: C.success }} /> UBS-approved</span>
        <span className="flex items-center gap-1"><UserCheck size={11} /> Registered FP only</span>
        <span className="flex items-center gap-1"><Lock size={11} /> Not for public distribution</span>
        <span className="flex items-center gap-1"><FileText size={11} /> Audit trail saved</span>
      </div>
    </div>
  );
}

// ============================================================================
// SHARED LITTLE COMPONENTS
// ============================================================================

function StageHeader({ eyebrow, title, icon: Icon, tag }) {
  return (
    <div className="mb-6 flex items-center justify-between pb-5 border-b" style={{ borderColor: C.line }}>
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="text-[10px] tracking-[0.25em] uppercase" style={{ color: C.gold }}>{eyebrow}</div>
          {tag && (
            <span className="text-[9px] tracking-[0.15em] uppercase px-2 py-0.5" style={{ background: C.goldSoft, color: C.navy }}>
              {tag}
            </span>
          )}
        </div>
        <div className="font-display text-2xl" style={{ color: C.navy }}>{title}</div>
      </div>
      <div className="w-11 h-11 flex items-center justify-center" style={{ background: C.navy }}>
        <Icon size={18} style={{ color: C.gold }} />
      </div>
    </div>
  );
}

function BlockLabel({ children, highlight }) {
  return (
    <div className={`text-[10px] tracking-[0.25em] uppercase mb-3 flex items-center gap-2`}
      style={{ color: highlight ? C.gold : C.muted }}>
      <span style={{ color: highlight ? C.gold : C.navy }}>▸</span>
      {children}
    </div>
  );
}

function FactChip({ label, value, dark }) {
  return (
    <div className="p-2.5" style={{ background: dark ? "#fff" : C.cream, border: `1px solid ${C.line}` }}>
      <div className="text-[9px] tracking-[0.15em] uppercase mb-0.5" style={{ color: C.muted }}>{label}</div>
      <div className="text-[12px] font-medium" style={{ color: C.ink }}>{value}</div>
    </div>
  );
}

function Row({ children }) {
  return <div className="flex items-start gap-2" style={{ color: C.ink }}>
    <div className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: C.gold }} />
    <div className="flex-1">{children}</div>
  </div>;
}

function StepButton({ onClick, children }) {
  return (
    <button onClick={onClick}
      className="px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase flex items-center gap-2 transition-all"
      style={{ background: C.navy, color: "#fff" }}
      onMouseEnter={(e) => e.currentTarget.style.background = C.navyDark}
      onMouseLeave={(e) => e.currentTarget.style.background = C.navy}>
      {children}
    </button>
  );
}

function TranscriptLine({ speaker, color, children }) {
  return (
    <div className="flex gap-3">
      <div className="w-20 flex-shrink-0">
        <div className="text-[10px] tracking-wider uppercase font-medium" style={{ color }}>{speaker}</div>
      </div>
      <div className="flex-1 text-[13px] leading-relaxed pb-3 border-b" style={{ color: C.ink, borderColor: C.line }}>
        "{children}"
      </div>
    </div>
  );
}

function CascadeCard({ title, icon: Icon, body, expandable, expandedBody }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="border" style={{ borderColor: C.line }}>
      <div className="px-4 py-3 flex items-center gap-2 border-b" style={{ borderColor: C.line, background: C.cream }}>
        <Icon size={13} style={{ color: C.navy }} />
        <div className="text-[11px] tracking-[0.15em] uppercase flex-1" style={{ color: C.navy }}>{title}</div>
        {expandable && (
          <button onClick={() => setExpanded(!expanded)} className="text-[10px] tracking-wider uppercase" style={{ color: C.gold }}>
            {expanded ? "Collapse" : "Open"}
          </button>
        )}
      </div>
      <div className="p-4">
        {expanded && expandable ? expandedBody : body}
      </div>
    </div>
  );
}

function MiniEmail({ subject }) {
  return (
    <div className="space-y-1">
      <div className="text-[10px]" style={{ color: C.muted }}>To: maya.rodriguez@ubs.com</div>
      <div className="text-[12px] font-medium" style={{ color: C.ink }}>{subject}</div>
      <div className="text-[11px]" style={{ color: C.muted }}>Click "Open" to view the full drafted email.</div>
    </div>
  );
}

function MiniWebPreview() {
  return (
    <div className="space-y-2">
      <div className="h-2 rounded shimmer" style={{ width: "60%" }} />
      <div className="text-[11px]" style={{ color: C.ink }}>
        <b>Hero:</b> "Continue your Muni SMA conversation"
      </div>
      <div className="text-[10px] space-y-0.5" style={{ color: C.muted }}>
        <div>• UBS customization overview</div>
        <div>• California municipal talking points</div>
        <div>• Schedule SMA specialist</div>
      </div>
      <div className="text-[10px]" style={{ color: C.muted }}>Click "Open" to view the rendered page.</div>
    </div>
  );
}

function FullEmailFieldFollowup() {
  return (
    <div className="border" style={{ borderColor: C.line }}>
      <div className="px-4 py-2 text-[11px] border-b" style={{ borderColor: C.line, background: "#fafbfc" }}>
        <b style={{ color: C.ink }}>Subject:</b> Following up on our conversation — UBS Muni SMA next steps
      </div>
      <div className="p-5 text-[13px] leading-relaxed space-y-3" style={{ color: C.ink }}>
        <div>Hi Maya,</div>
        <div>
          Thank you for your time this morning. Your point about concentrated positions and client explanation is
          exactly what our municipal SMA customization is designed for.
        </div>
        <div>
          I've pulled together three resources you asked about:
        </div>
        <ul className="pl-4 space-y-1 text-[12px]">
          <li>• UBS Muni SMA customization overview (UBS-approved)</li>
          <li>• California municipal bond client talking points</li>
          <li>• Portfolio transition guide for concentrated positions</li>
        </ul>
        <div>
          I'd like to set up a 20-minute call with David Chen, our SMA specialist. Three times below:
        </div>
        <div className="grid grid-cols-3 gap-2 my-2">
          <TimeChip day="Tue" date="Oct 29" time="10:00 AM PT" />
          <TimeChip day="Wed" date="Oct 30" time="2:30 PM PT" />
          <TimeChip day="Thu" date="Oct 31" time="11:00 AM PT" />
        </div>
        <div>— Marcus</div>
      </div>
    </div>
  );
}

function BranchButton({ onClick, icon: Icon, title, sub, tone, score }) {
  const tones = {
    success: { bg: "#fff", border: C.success, iconBg: "#dcfce7", iconColor: C.success, scoreColor: C.success },
    gold:    { bg: "#fff", border: C.gold, iconBg: C.goldSoft, iconColor: C.gold, scoreColor: C.gold },
    muted:   { bg: "#fff", border: C.line, iconBg: "#f1f5f9", iconColor: C.muted, scoreColor: C.muted },
    warn:    { bg: "#fff", border: "#fecaca", iconBg: "#fef2f2", iconColor: C.warn, scoreColor: C.warn },
  };
  const t = tones[tone];
  return (
    <button onClick={onClick} className="text-left p-4 flex items-start gap-3 transition-all"
      style={{ background: t.bg, border: `1px solid ${t.border}` }}
      onMouseEnter={(e) => e.currentTarget.style.background = "#fafbfc"}
      onMouseLeave={(e) => e.currentTarget.style.background = "#fff"}>
      <div className="w-9 h-9 flex items-center justify-center flex-shrink-0" style={{ background: t.iconBg }}>
        <Icon size={15} style={{ color: t.iconColor }} />
      </div>
      <div className="flex-1">
        <div className="flex items-baseline gap-2 mb-0.5">
          <div className="text-[13px] font-display font-medium" style={{ color: C.ink }}>{title}</div>
          {score && (
            <span className="ml-auto text-[10px] font-mono font-bold" style={{ color: t.scoreColor }}>
              {score}
            </span>
          )}
        </div>
        <div className="text-[11px]" style={{ color: C.muted }}>{sub}</div>
      </div>
    </button>
  );
}

function TimeChip({ day, date, time }) {
  return (
    <div className="border p-2 text-center" style={{ borderColor: C.navy }}>
      <div className="text-[9px] tracking-wider uppercase" style={{ color: C.gold }}>{day}</div>
      <div className="text-[13px] font-display" style={{ color: C.navy }}>{date}</div>
      <div className="text-[10px]" style={{ color: C.muted }}>{time}</div>
    </div>
  );
}

// ============================================================================
// SCENARIO TAB
// ============================================================================
function ScenarioTab({ active, onClick, num, title, sub }) {
  return (
    <button onClick={onClick}
      className="flex items-center gap-4 px-6 py-4 border-b-2 transition-all text-left"
      style={{
        borderColor: active ? C.gold : "transparent",
        background: active ? C.cream : "transparent",
        color: C.ink,
      }}
      onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "#fafbfc"; }}
      onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
    >
      <div className="font-display text-[24px]" style={{
        color: active ? C.navy : C.muted,
        letterSpacing: "-0.02em",
        fontWeight: 500,
      }}>
        {num}
      </div>
      <div>
        <div className="font-display text-[15px] leading-tight" style={{
          color: active ? C.navy : C.ink,
          letterSpacing: "-0.01em",
          fontWeight: 500,
        }}>
          {title}
        </div>
        <div className="text-[10px] tracking-[0.15em] uppercase" style={{
          color: active ? C.gold : C.muted,
          fontWeight: 600,
          marginTop: 2,
        }}>
          {sub}
        </div>
      </div>
    </button>
  );
}

// ============================================================================
// SCENARIO 2 — HERO
// ============================================================================
function Scenario2Hero() {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-4 mb-6">
        <div className="text-[10px] tracking-[0.35em] uppercase" style={{ color: C.gold }}>Scenario 02</div>
        <div className="h-px flex-1 max-w-[60px]" style={{ background: C.gold }} />
        <div className="text-[10px] tracking-[0.35em] uppercase" style={{ color: C.muted }}>The PPS Journey</div>
      </div>

      <h1 className="font-display mb-6" style={{
        color: C.navy,
        fontSize: "clamp(40px, 4.5vw, 58px)",
        lineHeight: 0.98,
        letterSpacing: "-0.025em",
      }}>
        From first conversation to full-relationship win —<br/>
        <em style={{ color: C.gold, fontStyle: "italic", fontWeight: 400 }}>in 28 days.</em>
      </h1>

      <p className="max-w-3xl text-[14px] leading-relaxed mb-6" style={{ color: C.muted }}>
        A realistic cross-sell: Maya opens with Muni SMA + PPS ETF interest at a single meeting. She converts
        Muni first. Marketing re-engages on PPS. The web click triggers Sales. The wholesaler books a
        specialist. The PPS deal closes. Every step pulls a specific agent — and the pipeline tells the story.
      </p>

      <div className="grid grid-cols-4 gap-3 pt-6 border-t" style={{ borderColor: C.line }}>
        <Scenario2KPI label="Duration" value="28 days" />
        <Scenario2KPI label="Touchpoints" value="10" />
        <Scenario2KPI label="Products won" value="2 · Muni + PPS" />
        <Scenario2KPI label="AUM won" value="$3.5M" accent />
      </div>
    </div>
  );
}

function Scenario2KPI({ label, value, accent }) {
  return (
    <div className="p-3 border" style={{
      borderColor: accent ? C.gold : C.line,
      background: accent ? C.goldSoft : "#fff"
    }}>
      <div className="text-[9px] tracking-[0.25em] uppercase mb-1" style={{ color: C.muted, fontWeight: 600 }}>
        {label}
      </div>
      <div className="font-display text-[18px]" style={{
        color: accent ? C.navy : C.ink,
        letterSpacing: "-0.01em",
        fontWeight: 500,
      }}>
        {value}
      </div>
    </div>
  );
}

// ============================================================================
// DOOR · SERVICE
// ============================================================================
function DoorService({ push, setAgents, setChannelAgents, activate }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    push("service", "Inbound: Maya contacted advisor support line", 3);
    setChannelAgents({
      sales:     { role: "idle", task: null },
      marketing: { role: "idle", task: null },
      service:   { role: "originator", task: "Maya on advisor support line · context loaded at ring time" },
    });
  }, []);

  const advance = (next) => {
    if (next === 1) {
      push("service", "Service Agent recognized Maya · loaded full context card", 8);
      push("content", "Answer composed from UBS-approved knowledge base", 0);
      setChannelAgents((c) => ({
        ...c,
        service: { role: "originator", task: "Resolved account question · detected PPS cross-sell opening" },
      }));
    }
    if (next === 2) {
      push("intent", "Cross-sell signal detected · PPS ETF interest inferred", 10);
      push("sales", "Wholesaler alerted · call recommended within 24 hrs", 5);
      push("marketing", "Enrolled in PPS nurture · literature queued", 2);
      push("compliance", "Interaction + sentiment logged · audit trail saved", 0);
      setChannelAgents({
        service:   { role: "originator", task: "Resolution complete · signal handed to Sales + Marketing" },
        sales:     { role: "activated",  task: "Wholesaler alerted · pre-briefed on Maya's service touch + PPS signal" },
        marketing: { role: "activated",  task: "PPS nurture journey enrolled · personalized literature assembled" },
      });
      activate();
    }
    setStep(next);
  };

  return (
    <div className="p-8">
      <StageHeader eyebrow="Door 03" title="Maya calls the advisor support line" icon={Headphones} tag="Service-originated" />

      {step >= 0 && (
        <div className="mb-6 animate-fade-up">
          <BlockLabel>Service Agent · context surfaced at ring time</BlockLabel>
          <div className="border" style={{ borderColor: C.line }}>
            <div className="p-5 flex items-center gap-4 border-b" style={{ borderColor: C.line, background: C.navy, color: "#fff" }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: C.gold }}>
                <Headphones size={18} style={{ color: C.navy }} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.goldSoft }}>Inbound · 11:42 AM</div>
                <div className="font-display text-xl">Maya Rodriguez · UBS</div>
                <div className="text-[11px]" style={{ color: "rgba(255,255,255,0.7)" }}>
                  Known advisor · 3 prior signals · 1 open opportunity
                </div>
              </div>
            </div>
            <div className="p-5">
              <div className="text-[10px] tracking-[0.2em] uppercase mb-3" style={{ color: C.gold }}>Context card</div>
              <div className="grid grid-cols-3 gap-3">
                <FactChip label="Firm" value="UBS · California" />
                <FactChip label="Recent" value="Muni SMA purchase · $2.1M" />
                <FactChip label="Open" value="PPS ETF · interest captured" />
                <FactChip label="Reason for call" value="Muni SMA account question" />
                <FactChip label="Authority" value="Registered FP verified" />
                <FactChip label="Prior interaction" value="Field meeting · Oct 24" />
              </div>
            </div>
          </div>
          {step === 0 && <div className="mt-5"><StepButton onClick={() => advance(1)}>Resolve the question →</StepButton></div>}
        </div>
      )}

      {step >= 1 && (
        <div className="mb-6 animate-fade-up">
          <BlockLabel>Conversation · Service Agent with Resolve Me</BlockLabel>
          <div className="space-y-3">
            <TranscriptLine speaker="Service" color={C.navy}>
              Hi Maya — I have your context up. You're asking about the quarterly statement for your new Muni SMA. Let me pull it.
            </TranscriptLine>
            <TranscriptLine speaker="Maya" color={C.gold}>
              Yes — and while I have you, I've been reading about the PPS ETF. How different is it from a classic muni allocation for my tax-sensitive clients?
            </TranscriptLine>
            <TranscriptLine speaker="Service" color={C.navy}>
              Great question. I'll resolve your statement and have our wholesaler follow up with a PPS conversation — he can bring our specialist if helpful.
            </TranscriptLine>
            {step === 1 && <div className="mt-5"><StepButton onClick={() => advance(2)}>See the handoff →</StepButton></div>}
          </div>
        </div>
      )}

      {step >= 2 && (
        <div className="animate-fade-up">
          <ConnectedResponse
            origin="service"
            sales={[
              "Wholesaler alerted · PPS cross-sell surfaced",
              "Call recommended within 24 hrs",
              "Prep Me loaded with service transcript",
            ]}
            marketing={[
              "Enrolled in PPS nurture journey",
              "Personalized PPS literature queued",
              "Email tone: complementary to muni",
            ]}
            digital={[
              "PPS module pre-positioned on hub",
              "Ask Capital Group primed on PPS",
              "Continue-where-left-off updated",
            ]}
            pipelineDelta={28}
            pipelineStage="Qualified"
          />

          <div className="grid grid-cols-2 gap-4">
            <CascadeCard title="Wholesaler alert · Salesforce" icon={AlertCircle} body={
              <div className="space-y-2 text-[12px]">
                <Row>Maya called about Muni SMA statement</Row>
                <Row>Asked about <b>PPS ETF for tax-sensitive clients</b></Row>
                <Row>Service has scheduled handoff · Call within 24 hrs</Row>
                <Row>Bring: PPS specialist option</Row>
              </div>
            } />
            <CascadeCard title="PPS nurture · Marketing" icon={Mail} body={
              <div className="space-y-2 text-[12px]">
                <Row>Enrolled in PPS education journey</Row>
                <Row>First touch: complementary, not promotional</Row>
                <Row>Suppressed: generic fixed-income content</Row>
                <Row>Attachment: personalized PPS one-pager</Row>
              </div>
            } />
          </div>

          <div className="mt-6 p-4 border flex items-center gap-3" style={{ borderColor: C.line, background: C.cream }}>
            <ShieldCheck size={18} style={{ color: C.success }} />
            <div className="flex-1 text-[12px]" style={{ color: C.ink }}>
              Service calls are no longer a dead-end. The question becomes context, the context becomes a signal,
              and the signal becomes coordinated cross-channel action.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// SCENARIO 2 — TIMELINE
// ============================================================================

const TIMELINE_EVENTS = [
  {
    id: 1,
    day: 1,
    dayLabel: "Mar 2, 2026",
    channel: "sales",
    title: "First meeting with wholesaler",
    summary: "Marcus (wholesaler) sits down with Maya in Los Angeles. The conversation covers her HNW book — she's interested in both Muni SMA (tax-aware core) and PPS ETF (inflation-complement).",
    agents: ["prep", "follow"],
    artifactType: "notes",
    artifact: {
      title: "Meeting notes · 10:42 AM",
      body: [
        { speaker: "Wholesaler", text: "Walk me through what's on your HNW clients' minds." },
        { speaker: "Maya", text: "Two themes — tax drag on concentrated positions, and real-return concerns with inflation sticky. I'm weighing Muni SMA and your PPS ETF." },
        { speaker: "Wholesaler", text: "Both fit. Let me get you material on each." },
      ],
      extracted: ["Product A: Muni SMA", "Product B: PPS ETF", "Book: HNW · CA · tax-sensitive", "Intent: strong on Muni; exploring PPS"],
    },
    score: 15,
    channelState: {
      sales:     { role: "originator", task: "Field meeting underway · dual-product intent captured" },
      marketing: { role: "idle", task: null },
      service:   { role: "idle", task: null },
    },
    signals: [
      ["sales", "Meeting notes captured — Muni SMA + PPS ETF signals", 15],
    ],
  },
  {
    id: 2,
    day: 3,
    dayLabel: "Mar 4, 2026",
    channel: "marketing",
    title: "Dual-product campaign email",
    summary: "Marketing picks up the sales signal. Content Assembler builds a personalized email covering both products side-by-side. Journey Orchestrator enrolls Maya in the UBS-CA-HNW path.",
    agents: ["content", "journey"],
    artifactType: "email",
    artifact: {
      subject: "For your HNW book — two fits worth a closer look",
      preview: "Following up on your conversation with Marcus. We've put together a tight overview covering both Muni SMA customization and our PPS ETF for tax + inflation considerations…",
      body: [
        "Hi Maya,",
        "Great conversation with Marcus on Monday. Based on what your clients are telling you, I've pulled the two pieces most relevant: a Muni SMA customization overview (UBS-approved for CA) and our PPS ETF positioning for tax-sensitive, inflation-aware portfolios.",
        "Both are short reads — open either one when you have a minute.",
      ],
      attachments: ["Muni SMA · CA customization", "PPS ETF · positioning brief"],
    },
    score: 5,
    channelState: {
      sales:     { role: "activated",  task: "Outcome tracked · opportunity opened: Muni + PPS" },
      marketing: { role: "originator", task: "Dual-product email sent · tracking engagement" },
      service:   { role: "idle", task: null },
    },
    signals: [
      ["marketing", "Dual-product email sent to Maya (Muni + PPS)", 5],
    ],
  },
  {
    id: 3,
    day: 14,
    dayLabel: "Mar 15, 2026",
    channel: "sales",
    title: "Muni SMA converts · PPS still open",
    summary: "Maya signs her first Muni SMA account: $2.1M. The PPS ETF opportunity stays open — still in consideration, no purchase signal.",
    agents: ["follow"],
    artifactType: "conversion",
    artifact: {
      title: "Opportunity · Muni SMA",
      status: "Closed Won",
      amount: "$2.1M",
      secondary: { title: "Opportunity · PPS ETF", status: "Open · Consideration", amount: "—" },
    },
    score: 30,
    channelState: {
      sales:     { role: "originator", task: "Muni SMA closed · $2.1M · PPS remains open" },
      marketing: { role: "activated",  task: "Conversion logged · PPS re-engagement auto-armed" },
      service:   { role: "idle", task: null },
    },
    signals: [
      ["sales", "Muni SMA closed · $2.1M · confidence: High", 30],
      ["intent", "PPS gap detected · re-engagement queued", 0],
    ],
  },
  {
    id: 4,
    day: 17,
    dayLabel: "Mar 18, 2026",
    channel: "marketing",
    title: "Personalized PPS re-engagement",
    summary: "Personalize Me detects the PPS-only gap. Marketing sends a tailored email — different tone, different angle, PPS-specific, with a direct link to a personalized web experience.",
    agents: ["personalize", "content"],
    artifactType: "email",
    artifact: {
      subject: "For your next client conversation — the PPS ETF piece",
      preview: "Now that your Muni SMA allocation is live, the PPS ETF can close the inflation-hedging gap without adding duration risk…",
      body: [
        "Hi Maya,",
        "Congrats on the Muni SMA being live. You mentioned the inflation piece was still unresolved — here's our sharpest take on how the PPS ETF fits alongside munis for tax-sensitive books.",
        "I've put this together as a live page so you can walk through it at your pace — customized for California and your HNW book.",
      ],
      cta: "View your PPS walkthrough →",
      ctaUrl: "capitalgroup.com/advisor/pps/maya-rodriguez",
    },
    score: 5,
    channelState: {
      sales:     { role: "activated",  task: "Informed of PPS nurture · monitoring for engagement" },
      marketing: { role: "originator", task: "Personalized PPS email sent · unique URL armed for tracking" },
      service:   { role: "idle", task: null },
    },
    signals: [
      ["marketing", "Personalized PPS email sent · unique web link issued", 5],
    ],
  },
  {
    id: 5,
    day: 21,
    dayLabel: "Mar 22, 2026",
    channel: "marketing",
    title: "Maya clicks · web visit",
    summary: "Maya opens the email and clicks the PPS link. She lands on a personalized capitalgroup.com walkthrough. Engagement Tracker logs 4:30 dwell, two module opens, one PDF download.",
    agents: ["personalize", "follow"],
    artifactType: "web",
    artifact: {
      url: "capitalgroup.com/advisor/pps/maya-rodriguez",
      hero: "Your PPS ETF walkthrough, Maya",
      sub: "Tailored for tax-sensitive California HNW — alongside your new Muni SMA allocation",
      modules: [
        { title: "PPS ETF · how it complements muni", meta: "Opened · 1:20" },
        { title: "California HNW · real-return framing", meta: "Opened · 2:40" },
        { title: "Client conversation script", meta: "Downloaded" },
      ],
    },
    score: 15,
    channelState: {
      sales:     { role: "activated",  task: "High-intent web behavior detected · alert threshold crossed" },
      marketing: { role: "originator", task: "Click + dwell + download captured · handing off to Sales" },
      service:   { role: "idle", task: null },
    },
    signals: [
      ["marketing", "PPS email opened · CTA clicked", 3],
      ["marketing", "Landing page · 4:30 dwell · 2 modules opened", 10],
      ["marketing", "Client-conversation PDF downloaded", 2],
    ],
  },
  {
    id: 6,
    day: 21,
    dayLabel: "Mar 22, 2026 · later",
    channel: "sales",
    title: "High-intent alert · wholesaler notified",
    summary: "Schedule Me (Sales) picks up the engagement signal. An alert lands in Marcus's feed with the full web trail attached.",
    agents: ["schedule", "prep"],
    artifactType: "alert",
    artifact: {
      title: "High-intent alert · Maya Rodriguez",
      body: [
        { label: "Signal", value: "Opened PPS email → 4:30 dwell on personalized page → downloaded conversation script" },
        { label: "Action", value: "Call within 24 hrs with PPS talking points" },
        { label: "Context", value: "Muni SMA closed Mar 15, 2026 · PPS remains open opportunity" },
      ],
    },
    score: 10,
    channelState: {
      sales:     { role: "originator", task: "High-intent alert received · Schedule Me arming call workflow" },
      marketing: { role: "activated",  task: "Handoff complete · monitoring for sales-side activity" },
      service:   { role: "idle", task: null },
    },
    signals: [
      ["action", "Wholesaler alert issued · 24hr action window", 10],
    ],
  },
  {
    id: 7,
    day: 22,
    dayLabel: "Mar 23, 2026",
    channel: "sales",
    title: "Wholesaler call · interest in specialist",
    summary: "Marcus calls Maya with the full context. Prep Me has briefed him in advance. Maya asks to meet a PPS specialist before committing.",
    agents: ["prep", "follow"],
    artifactType: "call",
    artifact: {
      title: "Call summary · 9:15 AM · 18 min",
      body: [
        { speaker: "Wholesaler", text: "Maya — saw you walked through the PPS page. What's resonating?" },
        { speaker: "Maya", text: "The tax + inflation framing. I need to see someone walk me through positioning with a real client scenario." },
        { speaker: "Wholesaler", text: "Let's get you 30 minutes with David — our PPS specialist. I'll pull together a client scenario in advance." },
      ],
      extracted: ["Explicit ask: meeting with PPS specialist", "Intent: very high", "Preferred format: real client scenario walkthrough"],
    },
    score: 15,
    channelState: {
      sales:     { role: "originator", task: "Call complete · Maya requested PPS specialist meeting" },
      marketing: { role: "idle",       task: null },
      service:   { role: "idle", task: null },
    },
    signals: [
      ["sales", "Explicit intent: specialist meeting requested", 15],
    ],
  },
  {
    id: 8,
    day: 23,
    dayLabel: "Mar 24, 2026",
    channel: "sales",
    title: "Schedule Me books the specialist meeting",
    summary: "Schedule Me auto-coordinates Maya + Marcus + David Chen (PPS specialist). Calendar invites sent. Prep Me begins assembling the specialist briefing.",
    agents: ["schedule", "prep"],
    artifactType: "calendar",
    artifact: {
      title: "PPS Specialist Session · Mar 24, 2026 · 2:30 PM PT",
      attendees: [
        { name: "Maya Rodriguez", role: "UBS Financial Advisor" },
        { name: "Marcus Chen", role: "Capital Group Wholesaler" },
        { name: "David Chen", role: "PPS Specialist · Capital Group" },
      ],
      agenda: [
        "Maya's concentrated-position client scenario",
        "PPS ETF positioning relative to muni allocation",
        "Tax + real-return framing for HNW conversations",
        "Implementation Q&A",
      ],
    },
    score: 10,
    channelState: {
      sales:     { role: "originator", task: "Specialist meeting booked · Prep Me assembling briefing" },
      marketing: { role: "idle",       task: null },
      service:   { role: "idle", task: null },
    },
    signals: [
      ["action", "Schedule Me booked 3-person specialist session", 10],
    ],
  },
  {
    id: 9,
    day: 26,
    dayLabel: "Mar 27, 2026",
    channel: "sales",
    title: "PPS specialist meeting",
    summary: "The three-person meeting happens. David walks through PPS mechanics, positioning, and a tailored HNW-CA client scenario. Maya signals she's ready to move.",
    agents: ["prep", "follow"],
    artifactType: "meeting",
    artifact: {
      title: "Specialist meeting · outcome",
      body: [
        "David walked Maya through a concentrated-equity client scenario showing PPS's role in a tax-drag-aware portfolio.",
        "Maya asked two implementation questions (both resolved). Explicit signal of readiness to move.",
        "Wholesaler follow-up: paperwork prep + client-ready summary within 48 hrs.",
      ],
      sentiment: "Very high · buy-ready",
    },
    score: 15,
    channelState: {
      sales:     { role: "originator", task: "Meeting closed with buy-ready signal · paperwork in motion" },
      marketing: { role: "activated",  task: "Post-sale onboarding journey pre-loaded" },
      service:   { role: "idle", task: null },
    },
    signals: [
      ["sales", "Meeting outcome: buy-ready · follow-through scheduled", 15],
    ],
  },
  {
    id: 10,
    day: 28,
    dayLabel: "Mar 29, 2026",
    channel: "sales",
    title: "PPS ETF closes · full-relationship win",
    summary: "Maya purchases the PPS ETF: $1.4M. The cross-sell completes. Follow Me closes the opportunity. The relationship is now two products deep — and every channel was part of the path.",
    agents: ["follow"],
    artifactType: "win",
    artifact: {
      title: "Opportunity · PPS ETF",
      status: "Closed Won",
      amount: "$1.4M",
      totalRelationship: "$3.5M AUM · 2 products · 28-day arc",
      attribution: [
        { channel: "Sales",     role: "Originated + closed",      weight: "50%" },
        { channel: "Marketing", role: "Re-engaged · handed off",  weight: "35%" },
        { channel: "Service",   role: "Standby · not invoked",    weight: "—" },
      ],
    },
    score: 40,
    channelState: {
      sales:     { role: "originator", task: "PPS ETF closed · $1.4M · opportunity won" },
      marketing: { role: "activated",  task: "Onboarding journey live · cross-sell attribution finalized" },
      service:   { role: "idle", task: null },
    },
    signals: [
      ["sales", "PPS ETF closed · $1.4M · confidence: Very High", 40],
      ["pipeline", "Full-relationship win · cross-channel attribution complete", 0],
    ],
  },
];

const PPS_AGENT_RELAYS = [
  {
    step: 1,
    day: "Mar 2, 2026",
    from: { channel: "sales", agent: "Prep Me", icon: BookOpen },
    to: { channel: "product", agent: "AskIPM", icon: Layers },
    capture: "Maya names two needs in one meeting: tax drag on concentrated positions and inflation-aware real return.",
    picks: ["UBS advisor", "CA HNW book", "Tax drag", "PPS exploration"],
    message: "Advisor context package: UBS, CA HNW book, Muni SMA immediate fit, PPS ETF exploration.",
    result: "Product intelligence starts preparing the approved PPS framing before Marketing writes anything.",
    handoff: "meeting notes -> product context",
    latency: "same day",
  },
  {
    step: 2,
    day: "Mar 4, 2026",
    from: { channel: "product", agent: "AskIPM", icon: Layers },
    to: { channel: "marketing", agent: "Content Assembler", icon: FileText },
    capture: "AskIPM resolves what can be said about PPS alongside Muni SMA for tax-sensitive clients.",
    picks: ["Approved PPS claims", "Muni comparison", "UBS language", "Tax-sensitive framing"],
    message: "Approved positioning, source-safe claims, UBS eligibility language, and two-product comparison cues.",
    result: "Marketing can send a dual-product email without inventing product language or losing compliance lineage.",
    handoff: "product claims -> approved email",
    latency: "2 days",
  },
  {
    step: 3,
    day: "Mar 15, 2026",
    from: { channel: "sales", agent: "Follow Me", icon: Eye },
    to: { channel: "marketing", agent: "Journey Orchestrator", icon: Activity },
    capture: "Muni SMA closes for $2.1M, but PPS remains open in consideration.",
    picks: ["$2.1M Muni won", "PPS still open", "High confidence", "Next-best-action"],
    message: "Closed-won Muni event plus unresolved PPS opportunity, confidence, and next-best-action trigger.",
    result: "Marketing suppresses generic fixed income and arms a PPS-only re-engagement path.",
    handoff: "conversion -> gap trigger",
    latency: "11 days",
  },
  {
    step: 4,
    day: "Mar 18, 2026",
    from: { channel: "marketing", agent: "Personalize Me", icon: Sparkles },
    to: { channel: "product", agent: "IDPrep", icon: Target },
    capture: "Maya needs a sharper PPS story now that her Muni SMA allocation is live.",
    picks: ["PPS-only gap", "Muni now live", "CA HNW angle", "Personalized page"],
    message: "Build a personalized PPS walkthrough for CA HNW clients, anchored to the new Muni allocation.",
    result: "IDPrep packages product detail into a live page that can be tracked and handed back to Sales.",
    handoff: "segment + intent -> product walkthrough",
    latency: "3 days",
  },
  {
    step: 5,
    day: "Mar 22, 2026",
    from: { channel: "marketing", agent: "Follow Me", icon: Eye },
    to: { channel: "sales", agent: "Schedule Me", icon: Calendar },
    capture: "Maya opens, clicks, spends 4:30 on the PPS page, opens two modules, and downloads a PDF.",
    picks: ["Email click", "4:30 dwell", "2 modules opened", "PDF downloaded"],
    message: "High-intent web trail with content viewed, dwell time, download, and product gap context.",
    result: "Sales receives a specific alert, not a vague lead score.",
    handoff: "web behavior -> sales alert",
    latency: "4 days",
  },
  {
    step: 6,
    day: "Mar 22, 2026 · later",
    from: { channel: "sales", agent: "Schedule Me", icon: Calendar },
    to: { channel: "sales", agent: "Prep Me", icon: BookOpen },
    capture: "The engagement threshold crosses the call-within-24-hours rule.",
    picks: ["Threshold crossed", "24-hour action", "PPS talking points", "Web trail"],
    message: "Call task, web trail, PPS talking points needed, and why this matters after Muni conversion.",
    result: "Prep Me turns raw intent into a ready-to-use wholesaler call brief.",
    handoff: "alert -> call brief",
    latency: "minutes",
  },
  {
    step: 7,
    day: "Mar 23, 2026",
    from: { channel: "sales", agent: "Prep Me", icon: BookOpen },
    to: { channel: "product", agent: "AskIPM", icon: Layers },
    capture: "Maya asks for a PPS specialist and a real client scenario walkthrough.",
    picks: ["Specialist requested", "Real client scenario", "Implementation questions", "Very high intent"],
    message: "Explicit specialist request, client scenario shape, objections, and preferred meeting format.",
    result: "AskIPM prepares the product-specialist answer path instead of leaving Sales to improvise.",
    handoff: "call summary -> specialist context",
    latency: "1 day",
  },
  {
    step: 8,
    day: "Mar 24, 2026",
    from: { channel: "sales", agent: "Schedule Me", icon: Calendar },
    to: { channel: "product", agent: "IDPrep", icon: Target },
    capture: "Maya, Marcus, and David Chen are booked for the PPS specialist session.",
    picks: ["3 attendees", "Agenda", "PPS modules viewed", "Client scenario"],
    message: "Meeting roster, agenda, client scenario, PPS modules viewed, and materials to prepare.",
    result: "IDPrep creates a product-ready session brief with the right examples and implementation topics.",
    handoff: "calendar -> session prep",
    latency: "1 day",
  },
  {
    step: 9,
    day: "Mar 27, 2026",
    from: { channel: "product", agent: "QAR", icon: ShieldCheck },
    to: { channel: "sales", agent: "Follow Me", icon: Eye },
    capture: "The specialist meeting uses PPS mechanics, positioning, and a tailored HNW-CA scenario.",
    picks: ["Claims checked", "Questions resolved", "Buy-ready signal", "Follow-up commitments"],
    message: "Claims checked, questions resolved, buy-ready sentiment, and follow-up commitments.",
    result: "Follow Me can move the opportunity forward with an audit-safe record of what was discussed.",
    handoff: "meeting QA -> opportunity follow-up",
    latency: "3 days",
  },
  {
    step: 10,
    day: "Mar 29, 2026",
    from: { channel: "sales", agent: "Follow Me", icon: Eye },
    to: { channel: "pipeline", agent: "Attribution Engine", icon: Trophy },
    capture: "Maya buys PPS ETF for $1.4M and becomes a two-product relationship.",
    picks: ["$1.4M PPS won", "$3.5M total AUM", "2-product relationship", "Attribution"],
    message: "Closed-won PPS, total AUM, channel contribution, product journey, and onboarding trigger.",
    result: "The enterprise view can explain not only what closed, but which agents moved the relationship.",
    handoff: "deal close -> attribution",
    latency: "2 days",
  },
];

function Scenario2Timeline({ push, setChannelAgents, setAdvisor }) {
  const [firedStep, setFiredStep] = useState(0);    // how many events have actually fired
  const [viewedStep, setViewedStep] = useState(0);  // which step's detail is on screen (0 = intro, 1..10 = that event)
  const [playing, setPlaying] = useState(false);
  const intervalRef = useRef(null);

  // Apply an event's signals + advisor changes (one-time, when firing)
  const applyEventSignals = (evt) => {
    evt.signals.forEach(([type, text, delta]) => push(type, text, delta));
    if (evt.id === 1) {
      setAdvisor({
        name: "Maya Rodriguez", firm: "UBS Financial Services", location: "Los Angeles, CA",
        interest: "Muni SMA · PPS ETF",
        needs: ["Tax-aware income", "Inflation hedge", "HNW client framing"],
        opportunity: "Active · 2 products", nba: "Send dual-product literature",
        confidence: "Medium-High", aum: "$0 (opp: $3.5M)", compliance: "UBS-approved only",
      });
    }
    if (evt.id === 3) setAdvisor((a) => ({ ...a, aum: "$2.1M · Muni SMA live", confidence: "High", nba: "Re-engage on PPS" }));
    if (evt.id === 6) setAdvisor((a) => ({ ...a, nba: "Call within 24 hrs · PPS" }));
    if (evt.id === 10) setAdvisor((a) => ({
      ...a, aum: "$3.5M · 2 products", confidence: "Very High",
      opportunity: "Won · cross-sell complete", nba: "Onboard PPS · plan next expansion",
    }));
  };

  // When viewedStep changes, push channel agent state to sidebar for that step
  useEffect(() => {
    if (viewedStep === 0) {
      setChannelAgents({ sales: { role: "idle", task: null }, marketing: { role: "idle", task: null }, service: { role: "idle", task: null } });
    } else {
      setChannelAgents(TIMELINE_EVENTS[viewedStep - 1].channelState);
    }
    // eslint-disable-next-line
  }, [viewedStep]);

  // Advance one step (fires next event)
  const stepForward = () => {
    if (firedStep >= TIMELINE_EVENTS.length) return;
    const next = firedStep + 1;
    applyEventSignals(TIMELINE_EVENTS[next - 1]);
    setFiredStep(next);
    setViewedStep(next);
  };

  // Jump to any tick (fires forward if needed, just views if behind)
  const jumpTo = (n) => {
    if (n > firedStep) {
      for (let i = firedStep + 1; i <= n; i++) applyEventSignals(TIMELINE_EVENTS[i - 1]);
      setFiredStep(n);
    }
    setViewedStep(n);
  };

  // Reset everything
  const resetTimeline = () => {
    setFiredStep(0);
    setViewedStep(0);
    setPlaying(false);
  };

  // Play loop
  useEffect(() => {
    if (!playing) { if (intervalRef.current) clearInterval(intervalRef.current); return; }
    intervalRef.current = setInterval(() => {
      setFiredStep((s) => {
        if (s >= TIMELINE_EVENTS.length) { setPlaying(false); return s; }
        applyEventSignals(TIMELINE_EVENTS[s]);
        setViewedStep(s + 1);
        return s + 1;
      });
    }, 9000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    // eslint-disable-next-line
  }, [playing]);

  const togglePlay = () => {
    if (firedStep >= TIMELINE_EVENTS.length) return;
    setPlaying((p) => !p);
  };

  const currentEvent = viewedStep > 0 ? TIMELINE_EVENTS[viewedStep - 1] : null;

  return (
    <div className="flex flex-col" style={{ minHeight: 620 }}>
      {/* Controls + ticks — locked top section */}
      <div className="border-b" style={{ borderColor: C.line, background: C.cream }}>
        {/* Controls bar */}
        <div className="flex items-stretch border-b" style={{ borderColor: C.line }}>
          <button onClick={togglePlay}
            disabled={firedStep >= TIMELINE_EVENTS.length}
            className="px-5 py-3 border-r flex items-center gap-2 transition-colors"
            style={{
              borderColor: C.line,
              background: playing ? C.gold : C.navy,
              color: playing ? C.navy : "#fff",
              opacity: firedStep >= TIMELINE_EVENTS.length ? 0.5 : 1,
              cursor: firedStep >= TIMELINE_EVENTS.length ? "not-allowed" : "pointer"
            }}>
            {playing ? <Pause size={13} /> : <Play size={13} />}
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold">
              {playing ? "Pause" : (firedStep === 0 ? "Play" : "Resume")}
            </span>
          </button>
          <button onClick={stepForward}
            disabled={firedStep >= TIMELINE_EVENTS.length || playing}
            className="px-5 py-3 border-r flex items-center gap-2"
            style={{
              borderColor: C.line, background: "#fff", color: C.navy,
              opacity: (firedStep >= TIMELINE_EVENTS.length || playing) ? 0.5 : 1,
            }}>
            <SkipForward size={12} />
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold">Step</span>
          </button>
          <button onClick={resetTimeline}
            className="px-5 py-3 border-r flex items-center gap-2"
            style={{ borderColor: C.line, background: "#fff", color: C.muted }}>
            <RotateCcw size={12} />
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold">Reset</span>
          </button>
          <div className="flex-1 px-5 py-3 flex items-center gap-4">
            <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.muted, fontWeight: 600 }}>
              {viewedStep === 0 ? "Ready to begin" : `Viewing step ${viewedStep}`}
            </div>
            <div className="flex-1 h-1" style={{ background: C.line }}>
              <div className="h-1 transition-all duration-500"
                style={{ background: C.gold, width: `${(firedStep / TIMELINE_EVENTS.length) * 100}%` }} />
            </div>
            <div className="font-mono text-[11px]" style={{ color: C.navy, fontWeight: 700 }}>
              {firedStep} / {TIMELINE_EVENTS.length}
            </div>
          </div>
        </div>

        {/* Ticks row */}
        <div className="px-5 py-4">
          <div className="flex items-start justify-between gap-1 relative">
            {/* Connecting line */}
            <div className="absolute left-[14px] right-[14px] top-[22px] h-px" style={{ background: C.line }} />
            <div className="absolute left-[14px] top-[22px] h-px transition-all duration-500"
              style={{
                background: C.gold,
                width: `calc(${(firedStep / TIMELINE_EVENTS.length) * 100}% - ${firedStep === 0 ? 14 : (firedStep === TIMELINE_EVENTS.length ? 28 : 14)}px)`
              }} />

            {TIMELINE_EVENTS.map((evt, idx) => {
              const n = idx + 1;
              const isFired = n <= firedStep;
              const isViewed = n === viewedStep;
              const isNext = n === firedStep + 1;
              const channelColor = evt.channel === "sales" ? C.sales : (evt.channel === "marketing" ? C.marketing : C.digital);

              return (
                <button key={evt.id}
                  onClick={() => jumpTo(n)}
                  className="relative flex flex-col items-center gap-1 z-10 group"
                  style={{ flex: "1 1 0" }}>
                  <div className="text-[8px] tracking-[0.15em] uppercase" style={{
                    color: isFired ? C.navy : C.muted,
                    fontWeight: 700,
                  }}>
                    {evt.dayLabel.split("·")[0].trim()}
                  </div>
                  <div className="relative mt-1">
                    {isViewed && (
                      <div className="absolute inset-0 -m-1 rounded-full"
                        style={{ background: C.gold, opacity: 0.25, animation: "pulseSignal 1.8s infinite" }} />
                    )}
                    <div className="relative w-3 h-3 rounded-full transition-all duration-300"
                      style={{
                        background: isFired ? channelColor : "#fff",
                        border: `2px solid ${isViewed ? C.gold : (isFired ? channelColor : C.line)}`,
                        transform: isViewed ? "scale(1.3)" : "scale(1)",
                      }} />
                  </div>
                  <div className="text-[8px] tracking-[0.15em] uppercase mt-1" style={{
                    color: isViewed ? C.gold : (isFired ? channelColor : C.muted),
                    fontWeight: isViewed ? 700 : 600,
                  }}>
                    {evt.channel === "sales" ? "Sl" : evt.channel === "marketing" ? "Mk" : "Sv"}
                  </div>
                  {isNext && !isFired && (
                    <div className="absolute -bottom-3.5 text-[7px] tracking-[0.15em] uppercase" style={{
                      color: C.gold, fontWeight: 700
                    }}>
                      Next
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* DETAIL AREA — always visible on one screen */}
      <div className="flex-1 overflow-hidden">
        {currentEvent ? (
          <TimelineDetail evt={currentEvent} firedStep={firedStep} jumpTo={jumpTo} />
        ) : (
          <TimelineIntro />
        )}
      </div>

      <PPSAgentRelaySection
        viewedStep={viewedStep}
        firedStep={firedStep}
        playing={playing}
      />
    </div>
  );
}

function relayChannelColor(channel) {
  if (channel === "sales") return C.sales;
  if (channel === "marketing") return C.marketing;
  if (channel === "service") return C.digital;
  if (channel === "product") return C.product;
  if (channel === "pipeline") return C.gold;
  return C.navy;
}

function relayChannelTint(channel) {
  if (channel === "sales") return C.salesTint;
  if (channel === "marketing") return C.marketingTint;
  if (channel === "service") return C.serviceTint;
  if (channel === "product") return C.productTint;
  if (channel === "pipeline") return C.goldSoft;
  return C.cream;
}

function relayChannelLabel(channel) {
  if (channel === "sales") return "Sales";
  if (channel === "marketing") return "Marketing";
  if (channel === "service") return "Service";
  if (channel === "product") return "Product";
  if (channel === "pipeline") return "Pipeline";
  return channel;
}

function PPSAgentRelaySection({ viewedStep, firedStep, playing }) {
  const activeStep = viewedStep || Math.min(Math.max(firedStep, 1), PPS_AGENT_RELAYS.length);
  const activeRelay = PPS_AGENT_RELAYS[activeStep - 1] || PPS_AGENT_RELAYS[0];
  const fromColor = relayChannelColor(activeRelay.from.channel);
  const toColor = relayChannelColor(activeRelay.to.channel);

  return (
    <div className="border-t" style={{ borderColor: C.line, background: "#fff" }}>
      <div className="px-6 py-5 border-b" style={{ borderColor: C.line, background: C.cream }}>
        <div className="flex items-center justify-between gap-4 mb-3">
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase mb-1 flex items-center gap-2" style={{ color: C.gold, fontWeight: 700 }}>
              <Activity size={11} /> Agent relay map
            </div>
            <div className="font-display text-[22px] leading-tight" style={{ color: C.navy, letterSpacing: "-0.015em", fontWeight: 500 }}>
              How the PPS signal moves from agent to agent
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-[9px] tracking-[0.2em] uppercase mb-1" style={{ color: C.muted, fontWeight: 700 }}>
              Active handoff
            </div>
            <div className="font-mono text-[18px]" style={{ color: C.navy, fontWeight: 800 }}>
              {activeRelay.step}/10
            </div>
            <div className="text-[9px] tracking-[0.15em] uppercase mt-1" style={{ color: playing ? C.gold : C.muted, fontWeight: 700 }}>
              9 sec per relay
            </div>
          </div>
        </div>
        <div className="text-[12px] leading-relaxed max-w-3xl" style={{ color: C.muted }}>
          This layer shows the invisible choreography behind the 28-day PPS journey: what each agent captures,
          the exact message it hands off, and how the next agent turns that signal into the next action.
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-5 gap-5">
          <div className="col-span-2">
            <div className="h-full border" style={{ borderColor: C.line, background: "#fff" }}>
              <div className="px-4 py-3 border-b" style={{ borderColor: C.line, background: C.navy, color: "#fff" }}>
                <div className="text-[9px] tracking-[0.2em] uppercase mb-1" style={{ color: C.goldSoft }}>Step story</div>
                <div className="font-display text-[18px] leading-tight" style={{ letterSpacing: "-0.01em" }}>
                  {activeRelay.from.agent} to {activeRelay.to.agent}
                </div>
              </div>
              <div className="p-4 space-y-4">
                <RelayStoryBlock icon={Target} label="What gets captured" text={activeRelay.capture} color={fromColor} />
                <RelayPickChips compact picks={activeRelay.picks} color={fromColor} />
                <RelayStoryBlock icon={ArrowRight} label="How it moves" text={activeRelay.message} color={C.gold} />
                <RelayStoryBlock icon={CheckCircle2} label="What changes next" text={activeRelay.result} color={toColor} />
              </div>
            </div>
          </div>

          <div className="col-span-3">
            <div className="relative border overflow-hidden" style={{
              borderColor: C.line,
              background: `linear-gradient(135deg, #fff 0%, ${relayChannelTint(activeRelay.from.channel)} 45%, ${relayChannelTint(activeRelay.to.channel)} 100%)`,
              minHeight: 300,
            }}>
              <div className="absolute inset-x-0 top-0 h-1" style={{
                background: `linear-gradient(90deg, ${fromColor}, ${C.gold}, ${toColor})`,
              }} />

              <div className="px-5 py-4 flex items-center justify-between">
                <div className="text-[10px] tracking-[0.22em] uppercase" style={{ color: C.navy, fontWeight: 700 }}>
                  {activeRelay.day} · {activeRelay.handoff}
                </div>
                <div className="text-[10px] tracking-[0.18em] uppercase px-2 py-1" style={{ background: "#fff", color: C.muted, border: `1px solid ${C.line}` }}>
                  Gap: {activeRelay.latency}
                </div>
              </div>

              <div className="relative px-6 pt-4 pb-7">
                <div className="absolute left-[22%] right-[22%] top-[91px] h-[3px] relay-flow-line" />
                <div key={activeRelay.step} className="absolute top-[91px] relay-packet z-20">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{
                    background: C.gold,
                    color: C.navy,
                    boxShadow: "0 10px 24px rgba(184,137,58,0.38)",
                    border: "3px solid #fff",
                  }}>
                    <Zap size={16} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-24">
                  <RelayNode node={activeRelay.from} label="Captures" color={fromColor} />
                  <RelayNode node={activeRelay.to} label="Receives" color={toColor} alignRight />
                </div>

                <RelayPickChips picks={activeRelay.picks} color={fromColor} />

                <div className="mt-7 p-4 border animate-fade-up" style={{ borderColor: C.gold, background: "rgba(255,255,255,0.78)" }}>
                  <div className="text-[9px] tracking-[0.22em] uppercase mb-2 flex items-center gap-1.5" style={{ color: C.gold, fontWeight: 800 }}>
                    <MessageSquare size={10} /> Message transferred
                  </div>
                  <div className="font-display text-[18px] leading-tight mb-2" style={{ color: C.navy, letterSpacing: "-0.01em" }}>
                    {activeRelay.message}
                  </div>
                  <div className="text-[12px] leading-relaxed" style={{ color: C.ink }}>
                    {activeRelay.result}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RelayPickChips({ picks = [], color, compact }) {
  if (!picks.length) return null;
  return (
    <div className={compact ? "pt-1" : "mt-7"}>
      <div className="text-[9px] tracking-[0.22em] uppercase mb-2 flex items-center gap-1.5" style={{ color, fontWeight: 800 }}>
        <Target size={10} /> Agent picks
      </div>
      <div className="flex flex-wrap gap-2">
        {picks.map((pick, idx) => (
          <span key={pick}
            className="relay-pick-chip text-[10px] tracking-[0.08em] uppercase px-2 py-1 border"
            style={{
              color: C.navy,
              background: "#fff",
              borderColor: `${color}66`,
              animationDelay: `${idx * 0.25}s`,
              fontWeight: 800,
            }}>
            {pick}
          </span>
        ))}
      </div>
    </div>
  );
}

function RelayNode({ node, label, color, alignRight }) {
  const Icon = node.icon;
  return (
    <div className={`relative ${alignRight ? "text-right" : "text-left"}`}>
      <div className={`inline-flex ${alignRight ? "flex-row-reverse" : ""} items-center gap-3`}>
        <div className="relay-node-glow relay-agent-core w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0" style={{
          "--relay-color": color,
          background: color,
          color: "#fff",
          border: `3px solid ${C.goldSoft}`,
        }}>
          <Icon size={22} />
        </div>
        <div>
          <div className="text-[9px] tracking-[0.22em] uppercase mb-1" style={{ color: C.muted, fontWeight: 800 }}>
            {label}
          </div>
          <div className="font-display text-[22px] leading-none" style={{ color, letterSpacing: "-0.015em", fontWeight: 500 }}>
            {node.agent}
          </div>
          <div className="text-[10px] tracking-[0.18em] uppercase mt-1" style={{ color: C.ink, fontWeight: 700 }}>
            {relayChannelLabel(node.channel)}
          </div>
          <div className="inline-flex items-center gap-1 mt-2 px-2 py-1" style={{ background: "#fff", border: `1px solid ${color}44` }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 7px ${color}` }} />
            <span className="text-[8px] tracking-[0.16em] uppercase" style={{ color, fontWeight: 800 }}>
              {label === "Captures" ? "listening" : "receiving"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function RelayStoryBlock({ icon: Icon, label, text, color }) {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 flex items-center justify-center flex-shrink-0" style={{ background: `${color}18`, color }}>
        <Icon size={14} />
      </div>
      <div>
        <div className="text-[9px] tracking-[0.2em] uppercase mb-1" style={{ color, fontWeight: 800 }}>
          {label}
        </div>
        <div className="text-[12px] leading-relaxed" style={{ color: C.ink }}>
          {text}
        </div>
      </div>
    </div>
  );
}

function TimelineIntro() {
  return (
    <div className="p-8 flex flex-col items-center justify-center" style={{ minHeight: 440 }}>
      <div className="text-[10px] tracking-[0.3em] uppercase mb-3" style={{ color: C.gold, fontWeight: 700 }}>
        Ready to begin
      </div>
      <div className="font-display text-[28px] leading-tight text-center mb-3 max-w-xl" style={{
        color: C.navy, letterSpacing: "-0.02em", fontWeight: 500
      }}>
        28 days. 3 channels. 2 products.<br/>
        <em style={{ color: C.gold, fontStyle: "italic", fontWeight: 400 }}>One full-relationship win.</em>
      </div>
      <div className="text-[13px] text-center max-w-xl mb-6" style={{ color: C.muted }}>
        Press <b style={{ color: C.navy }}>Play</b> to watch the arc unfold. Every step activates specific agents.
        Every artifact renders in place. Click any tick above to jump.
      </div>
      <div className="grid grid-cols-4 gap-3 w-full max-w-2xl">
        <IntroKPI label="Duration" value="28 days" />
        <IntroKPI label="Touchpoints" value="10" />
        <IntroKPI label="Products" value="Muni + PPS" />
        <IntroKPI label="AUM won" value="$3.5M" accent />
      </div>
    </div>
  );
}

function IntroKPI({ label, value, accent }) {
  return (
    <div className="p-3 border text-center" style={{
      borderColor: accent ? C.gold : C.line,
      background: accent ? C.goldSoft : "#fff"
    }}>
      <div className="text-[9px] tracking-[0.2em] uppercase mb-0.5" style={{ color: C.muted, fontWeight: 600 }}>{label}</div>
      <div className="font-display text-[15px]" style={{
        color: accent ? C.navy : C.ink, letterSpacing: "-0.01em", fontWeight: 500
      }}>{value}</div>
    </div>
  );
}

function TimelineDetail({ evt, firedStep, jumpTo }) {
  const channelColor = evt.channel === "sales" ? C.sales : (evt.channel === "marketing" ? C.marketing : C.digital);
  const channelLabel = evt.channel === "sales" ? "Sales" : (evt.channel === "marketing" ? "Marketing" : "Service");

  const isWin = evt.id === 10;

  return (
    <div className="h-full flex flex-col animate-fade-up" key={evt.id}>
      {/* Event header strip */}
      <div className="flex-shrink-0 px-6 py-4 border-b flex items-center gap-4" style={{
        borderColor: C.line,
        background: isWin ? C.navy : "#fff",
        color: isWin ? "#fff" : C.ink,
        borderTop: `3px solid ${channelColor}`,
      }}>
        <div className="w-11 h-11 flex items-center justify-center flex-shrink-0" style={{
          background: isWin ? C.gold : channelColor,
        }}>
          {isWin ? <Trophy size={18} style={{ color: C.navy }} /> : (
            evt.channel === "sales" ? <Briefcase size={16} style={{ color: "#fff" }} /> :
            evt.channel === "marketing" ? <Mail size={16} style={{ color: "#fff" }} /> :
            <Headphones size={16} style={{ color: "#fff" }} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[9px] tracking-[0.2em] uppercase font-bold" style={{
              color: isWin ? C.gold : channelColor
            }}>{channelLabel}</span>
            <span className="text-[9px]" style={{ color: isWin ? "rgba(255,255,255,0.4)" : C.muted }}>·</span>
            <span className="text-[9px] tracking-[0.2em] uppercase" style={{
              color: isWin ? "rgba(255,255,255,0.6)" : C.muted, fontWeight: 600
            }}>{evt.dayLabel}</span>
            <span className="text-[9px]" style={{ color: isWin ? "rgba(255,255,255,0.4)" : C.muted }}>·</span>
            <span className="text-[9px] tracking-[0.2em] uppercase" style={{
              color: isWin ? "rgba(255,255,255,0.6)" : C.muted, fontWeight: 600
            }}>Step {evt.id} / 10</span>
          </div>
          <div className="font-display text-[18px] leading-tight" style={{
            color: isWin ? "#fff" : C.navy, letterSpacing: "-0.01em", fontWeight: 500
          }}>
            {evt.title}
          </div>
        </div>
        <div className="flex-shrink-0 text-right">
          <div className="text-[9px] tracking-[0.2em] uppercase mb-0.5" style={{
            color: isWin ? "rgba(255,255,255,0.6)" : C.muted, fontWeight: 600
          }}>Pipeline</div>
          <div className="font-mono text-[22px] font-bold" style={{
            color: isWin ? C.gold : C.gold, letterSpacing: "-0.01em"
          }}>+{evt.score}</div>
        </div>
      </div>

      {/* Body: narrative + artifact side by side */}
      <div className="flex-1 grid grid-cols-5 overflow-hidden" style={{ minHeight: 380 }}>
        {/* Left: narrative + agents + nav */}
        <div className="col-span-2 p-5 border-r flex flex-col" style={{ borderColor: C.line, background: C.cream }}>
          <div className="text-[10px] tracking-[0.2em] uppercase mb-2" style={{ color: C.gold, fontWeight: 700 }}>
            What happened
          </div>
          <div className="text-[13px] leading-relaxed mb-4" style={{ color: C.ink }}>
            {evt.summary}
          </div>

          <div className="text-[10px] tracking-[0.2em] uppercase mb-2 mt-2" style={{ color: C.gold, fontWeight: 700 }}>
            Agents active
          </div>
          <div className="flex flex-wrap gap-1.5 mb-4">
            {evt.agents.map((a) => {
              const meta = UTILITY_AGENT_META[a];
              const Icon = meta.Icon;
              return (
                <div key={a} className="flex items-center gap-1.5 px-2 py-1 border" style={{
                  borderColor: channelColor, background: "#fff"
                }}>
                  <Icon size={11} style={{ color: channelColor }} />
                  <span className="text-[11px]" style={{ color: C.ink, fontWeight: 600 }}>
                    {meta.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Navigation buttons */}
          <div className="mt-auto pt-4 border-t flex items-center gap-2" style={{ borderColor: C.line }}>
            <button onClick={() => jumpTo(Math.max(1, evt.id - 1))}
              disabled={evt.id === 1}
              className="text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 border flex items-center gap-1"
              style={{
                borderColor: C.line, color: C.navy, background: "#fff",
                opacity: evt.id === 1 ? 0.4 : 1,
              }}>
              ← Prev
            </button>
            <button onClick={() => jumpTo(Math.min(TIMELINE_EVENTS.length, evt.id + 1))}
              disabled={evt.id === TIMELINE_EVENTS.length}
              className="text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 flex items-center gap-1"
              style={{
                background: C.navy, color: "#fff",
                opacity: evt.id === TIMELINE_EVENTS.length ? 0.4 : 1,
              }}>
              Next →
            </button>
            <div className="ml-auto text-[9px] tracking-[0.15em] uppercase" style={{ color: C.muted, fontWeight: 600 }}>
              {firedStep} of {TIMELINE_EVENTS.length} fired
            </div>
          </div>
        </div>

        {/* Right: artifact — always rendered inline */}
        <div className="col-span-3 overflow-y-auto scrollbar-thin" style={{ maxHeight: 480 }}>
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <ArtifactIcon type={evt.artifactType} color={channelColor} />
              <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.navy, fontWeight: 700 }}>
                {artifactTitle(evt.artifactType, evt.artifact)}
              </span>
            </div>
            <TimelineArtifactBody type={evt.artifactType} data={evt.artifact} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineArtifactBody({ type, data }) {
  if (type === "notes")      return <ArtifactNotes data={data} />;
  if (type === "email")      return <ArtifactEmail data={data} />;
  if (type === "conversion") return <ArtifactConversion data={data} />;
  if (type === "web")        return <ArtifactWeb data={data} />;
  if (type === "alert")      return <ArtifactAlert data={data} />;
  if (type === "call")       return <ArtifactCall data={data} />;
  if (type === "calendar")   return <ArtifactCalendar data={data} />;
  if (type === "meeting")    return <ArtifactMeeting data={data} />;
  if (type === "win")        return <ArtifactWin data={data} />;
  return null;
}

function artifactTitle(type, data) {
  const titles = {
    notes: "Meeting notes",
    email: "Email · " + (data.subject || ""),
    conversion: "Opportunity update",
    web: "Personalized web page",
    alert: "Wholesaler alert",
    call: "Call summary",
    calendar: "Calendar invite",
    meeting: "Meeting outcome",
    win: "Deal closed",
  };
  return titles[type] || "Artifact";
}

function ArtifactIcon({ type, color }) {
  const map = {
    notes: FileText, email: Mail, conversion: DollarSign, web: Globe,
    alert: AlertCircle, call: MessageSquare, calendar: Calendar, meeting: BookOpen, win: Trophy,
  };
  const Icon = map[type] || FileText;
  return <Icon size={12} style={{ color }} />;
}

function ArtifactNotes({ data }) {
  return (
    <div>
      <div className="text-[10px] tracking-[0.15em] uppercase mb-3" style={{ color: C.muted, fontWeight: 600 }}>
        {data.title}
      </div>
      <div className="space-y-2 mb-4">
        {data.body.map((line, i) => (
          <div key={i} className="flex gap-3">
            <div className="w-16 flex-shrink-0">
              <div className="text-[9px] tracking-[0.15em] uppercase" style={{ color: C.gold, fontWeight: 700 }}>{line.speaker}</div>
            </div>
            <div className="flex-1 text-[12px] leading-relaxed" style={{ color: C.ink }}>"{line.text}"</div>
          </div>
        ))}
      </div>
      <div className="pt-3 border-t" style={{ borderColor: C.line }}>
        <div className="text-[9px] tracking-[0.15em] uppercase mb-2" style={{ color: C.gold, fontWeight: 700 }}>
          <Sparkles size={10} style={{ display: "inline", marginRight: 4 }} />
          Extracted by Follow Me
        </div>
        <div className="flex flex-wrap gap-1.5">
          {data.extracted.map((tag, i) => (
            <span key={i} className="text-[10px] px-1.5 py-0.5 border" style={{
              borderColor: C.line, background: "#fff", color: C.ink
            }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArtifactEmail({ data }) {
  return (
    <div className="border" style={{ borderColor: C.line }}>
      <div className="p-3 border-b" style={{ borderColor: C.line, background: "#fafbfc" }}>
        <div className="text-[11px] mb-1"><b>Subject:</b> {data.subject}</div>
        <div className="text-[10px]" style={{ color: C.muted }}>To: maya.rodriguez@ubs.com · from: Marcus · UBS-approved</div>
      </div>
      <div className="p-4 text-[12px] leading-relaxed space-y-2" style={{ color: C.ink }}>
        {data.body.map((p, i) => <p key={i}>{p}</p>)}
        {data.cta && (
          <div className="pt-2">
            <div className="inline-block px-4 py-2 text-[10px] tracking-[0.15em] uppercase" style={{ background: C.navy, color: "#fff" }}>
              {data.cta}
            </div>
            {data.ctaUrl && <div className="text-[9px] mt-1 font-mono" style={{ color: C.muted }}>{data.ctaUrl}</div>}
          </div>
        )}
      </div>
      {data.attachments && (
        <div className="px-4 py-2 border-t flex items-center gap-2 flex-wrap" style={{ borderColor: C.line, background: C.cream }}>
          <span className="text-[9px] tracking-[0.15em] uppercase" style={{ color: C.muted, fontWeight: 600 }}>Attachments</span>
          {data.attachments.map((a, i) => (
            <span key={i} className="text-[10px] px-1.5 py-0.5 border flex items-center gap-1" style={{ borderColor: C.gold, background: "#fff" }}>
              <FileText size={9} style={{ color: C.gold }} />{a}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function ArtifactConversion({ data }) {
  return (
    <div className="space-y-3">
      <div className="p-4 border flex items-center gap-4" style={{ borderColor: C.success, background: "#f0fdf4" }}>
        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: C.success }}>
          <CheckCircle2 size={18} style={{ color: "#fff" }} />
        </div>
        <div className="flex-1">
          <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.success, fontWeight: 700 }}>{data.status}</div>
          <div className="font-display text-[18px]" style={{ color: C.navy, letterSpacing: "-0.01em", fontWeight: 500 }}>{data.title}</div>
        </div>
        <div className="font-display text-[24px]" style={{ color: C.success, letterSpacing: "-0.02em", fontWeight: 600 }}>{data.amount}</div>
      </div>
      {data.secondary && (
        <div className="p-4 border flex items-center gap-4" style={{ borderColor: C.line, background: C.cream }}>
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: C.gold, opacity: 0.8 }}>
            <Clock size={16} style={{ color: C.navy }} />
          </div>
          <div className="flex-1">
            <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.gold, fontWeight: 700 }}>{data.secondary.status}</div>
            <div className="font-display text-[16px]" style={{ color: C.ink, letterSpacing: "-0.01em", fontWeight: 500 }}>{data.secondary.title}</div>
          </div>
          <div className="font-display text-[20px]" style={{ color: C.muted, fontWeight: 500 }}>{data.secondary.amount}</div>
        </div>
      )}
    </div>
  );
}

function ArtifactWeb({ data }) {
  return (
    <div className="border" style={{ borderColor: C.line }}>
      <div className="px-3 py-2 flex items-center gap-2 border-b" style={{ borderColor: C.line, background: "#f1f5f9" }}>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="text-[10px] font-mono" style={{ color: C.muted }}>{data.url}</div>
        <span className="ml-auto text-[9px] flex items-center gap-1" style={{ color: C.gold }}>
          <Sparkles size={9} /> Personalized
        </span>
      </div>
      <div className="p-5" style={{ background: C.navy, color: "#fff" }}>
        <div className="text-[10px] tracking-[0.2em] uppercase mb-2" style={{ color: C.goldSoft }}>Welcome back</div>
        <div className="font-display text-[22px] leading-tight mb-2" style={{ letterSpacing: "-0.02em" }}>{data.hero}</div>
        <div className="text-[11px]" style={{ color: "rgba(255,255,255,0.75)" }}>{data.sub}</div>
      </div>
      <div className="p-4 space-y-2" style={{ background: C.cream }}>
        {data.modules.map((m, i) => (
          <div key={i} className="flex items-center gap-3 p-2 border" style={{ borderColor: C.line, background: "#fff" }}>
            <FileText size={12} style={{ color: C.navy }} />
            <div className="flex-1 text-[12px]" style={{ color: C.ink }}>{m.title}</div>
            <div className="text-[10px] tracking-[0.15em] uppercase" style={{ color: C.gold, fontWeight: 600 }}>{m.meta}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArtifactAlert({ data }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <AlertCircle size={14} style={{ color: C.warn }} />
        <div className="text-[11px] tracking-[0.2em] uppercase" style={{ color: C.warn, fontWeight: 700 }}>High-intent alert</div>
      </div>
      <div className="font-display text-[15px] mb-3" style={{ color: C.navy, letterSpacing: "-0.01em", fontWeight: 500 }}>{data.title}</div>
      <div className="space-y-2">
        {data.body.map((row, i) => (
          <div key={i} className="flex gap-3">
            <div className="w-20 flex-shrink-0 text-[10px] tracking-[0.15em] uppercase" style={{ color: C.gold, fontWeight: 600 }}>{row.label}</div>
            <div className="flex-1 text-[12px]" style={{ color: C.ink }}>{row.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArtifactCall({ data }) {
  return (
    <div>
      <div className="text-[10px] tracking-[0.15em] uppercase mb-3" style={{ color: C.muted, fontWeight: 600 }}>{data.title}</div>
      <div className="space-y-2 mb-4">
        {data.body.map((line, i) => (
          <div key={i} className="flex gap-3">
            <div className="w-20 flex-shrink-0 text-[9px] tracking-[0.15em] uppercase" style={{ color: C.gold, fontWeight: 700 }}>{line.speaker}</div>
            <div className="flex-1 text-[12px] leading-relaxed" style={{ color: C.ink }}>"{line.text}"</div>
          </div>
        ))}
      </div>
      <div className="pt-3 border-t" style={{ borderColor: C.line }}>
        <div className="text-[9px] tracking-[0.15em] uppercase mb-2" style={{ color: C.gold, fontWeight: 700 }}>
          <Sparkles size={10} style={{ display: "inline", marginRight: 4 }} /> Extracted by Follow Me
        </div>
        <div className="flex flex-wrap gap-1.5">
          {data.extracted.map((tag, i) => (
            <span key={i} className="text-[10px] px-1.5 py-0.5 border" style={{ borderColor: C.line, background: "#fff", color: C.ink }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArtifactCalendar({ data }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 flex items-center justify-center" style={{ background: C.navy }}>
          <Calendar size={16} style={{ color: C.gold }} />
        </div>
        <div className="flex-1">
          <div className="font-display text-[16px]" style={{ color: C.navy, letterSpacing: "-0.01em", fontWeight: 500 }}>{data.title}</div>
          <div className="text-[10px] tracking-[0.15em] uppercase" style={{ color: C.gold, fontWeight: 600 }}>Booked · 3 attendees</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {data.attendees.map((a, i) => (
          <div key={i} className="p-3 border" style={{ borderColor: C.line }}>
            <div className="font-display text-[13px] mb-0.5" style={{ color: C.ink, letterSpacing: "-0.01em", fontWeight: 500 }}>{a.name}</div>
            <div className="text-[10px]" style={{ color: C.muted }}>{a.role}</div>
          </div>
        ))}
      </div>
      <div className="border-t pt-3" style={{ borderColor: C.line }}>
        <div className="text-[10px] tracking-[0.15em] uppercase mb-2" style={{ color: C.gold, fontWeight: 600 }}>Agenda · drafted by Prep Me</div>
        <div className="space-y-1">
          {data.agenda.map((item, i) => (
            <div key={i} className="flex items-start gap-2 text-[12px]" style={{ color: C.ink }}>
              <div className="mt-1.5 w-1 h-1 rounded-full" style={{ background: C.gold }} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArtifactMeeting({ data }) {
  return (
    <div>
      <div className="text-[10px] tracking-[0.15em] uppercase mb-3" style={{ color: C.muted, fontWeight: 600 }}>{data.title}</div>
      <div className="space-y-2 mb-4 text-[12px] leading-relaxed" style={{ color: C.ink }}>
        {data.body.map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <div className="p-3 border flex items-center gap-3" style={{ borderColor: C.success, background: "#f0fdf4" }}>
        <TrendingUp size={16} style={{ color: C.success }} />
        <div className="text-[11px] tracking-[0.15em] uppercase" style={{ color: C.success, fontWeight: 700 }}>Sentiment:</div>
        <div className="text-[12px] font-bold" style={{ color: C.ink }}>{data.sentiment}</div>
      </div>
    </div>
  );
}

function ArtifactWin({ data }) {
  return (
    <div>
      <div className="p-5 border flex items-center gap-4 mb-4" style={{ borderColor: C.gold, background: C.goldSoft }}>
        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: C.gold }}>
          <Trophy size={20} style={{ color: C.navy }} />
        </div>
        <div className="flex-1">
          <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: C.gold, fontWeight: 700 }}>{data.status}</div>
          <div className="font-display text-[22px]" style={{ color: C.navy, letterSpacing: "-0.02em", fontWeight: 500 }}>{data.title}</div>
          <div className="text-[11px] mt-0.5" style={{ color: C.navy }}>{data.totalRelationship}</div>
        </div>
        <div className="font-display text-[28px]" style={{ color: C.navy, letterSpacing: "-0.02em", fontWeight: 600 }}>{data.amount}</div>
      </div>
      <div className="border-t pt-3" style={{ borderColor: C.line }}>
        <div className="text-[10px] tracking-[0.15em] uppercase mb-2" style={{ color: C.gold, fontWeight: 600 }}>
          <Sparkles size={10} style={{ display: "inline", marginRight: 4 }} /> Attribution · all channels weighed
        </div>
        <div className="space-y-1.5">
          {data.attribution.map((a, i) => (
            <div key={i} className="flex items-center gap-3 text-[12px]">
              <div className="w-20 text-[10px] tracking-[0.15em] uppercase" style={{ color: C.navy, fontWeight: 700 }}>{a.channel}</div>
              <div className="flex-1" style={{ color: C.ink }}>{a.role}</div>
              <div className="font-mono font-bold text-[12px]" style={{ color: C.gold }}>{a.weight}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// ENTERPRISE IMPACT MODAL
// ============================================================================
function ImpactModal({ onClose }) {
  const rows = [
    { fn: "Sales",      before: "Meeting notes live in CRM only",          after: "Notes update marketing, digital & pipeline score instantly" },
    { fn: "Marketing",  before: "Broad-segment campaigns + static PDFs",    after: "Personalized literature auto-assembled from approved modules" },
    { fn: "Digital",    before: "Site treats most visits the same",         after: "Page personalized by firm, interest, journey stage, eligibility" },
    { fn: "Pipeline",   before: "Activity counts, no quality signal",       after: "Every event scored; stage advances as confidence grows" },
    { fn: "Leadership", before: "Measures activity",                        after: "Measures progression toward meetings, adoption, AUM opportunity" },
    { fn: "Compliance", before: "Reviews disconnected materials",           after: "Approved content + rationale + audit trail on every action" },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-8" style={{ background: "rgba(15,23,42,0.7)" }}>
      <div className="bg-white max-w-5xl w-full max-h-[90vh] overflow-y-auto scrollbar-thin" style={{ border: `1px solid ${C.line}` }}>
        <div className="px-8 py-5 border-b flex items-center justify-between" style={{ borderColor: C.line, background: C.navy, color: "#fff" }}>
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase" style={{ color: C.goldSoft }}>Enterprise view</div>
            <div className="font-display text-2xl">What changed across Capital Group</div>
          </div>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center" style={{ background: "rgba(255,255,255,0.1)" }}>
            <X size={14} />
          </button>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-12 gap-4 pb-3 text-[10px] tracking-[0.2em] uppercase border-b" style={{ borderColor: C.line, color: C.muted }}>
            <div className="col-span-2">Function</div>
            <div className="col-span-5">Before</div>
            <div className="col-span-5">Future state</div>
          </div>
          {rows.map((r) => (
            <div key={r.fn} className="grid grid-cols-12 gap-4 py-4 border-b items-start" style={{ borderColor: C.line }}>
              <div className="col-span-2 font-display text-base" style={{ color: C.navy }}>{r.fn}</div>
              <div className="col-span-5 text-[13px]" style={{ color: C.muted }}>{r.before}</div>
              <div className="col-span-5 text-[13px] flex items-start gap-2" style={{ color: C.ink }}>
                <ArrowUpRight size={14} style={{ color: C.gold, marginTop: 3 }} />
                <span>{r.after}</span>
              </div>
            </div>
          ))}

          <div className="mt-8 p-5 border" style={{ borderColor: C.gold, background: C.goldSoft }}>
            <div className="text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: C.navy }}>Design principle</div>
            <div className="font-display text-xl leading-snug" style={{ color: C.navy }}>
              Every interaction teaches Capital Group how to make the next interaction more relevant — and
              every activity moves the pipeline.
            </div>
            <div className="text-[12px] mt-3" style={{ color: C.ink }}>
              The advisor didn't experience sales, marketing, and digital as separate functions. She experienced
              <i> Capital Group</i>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
