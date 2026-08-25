import React, { useState } from "react";
import {
  LayoutDashboard,
  Inbox as InboxIcon,
  Users,
  Plug,
  ArrowLeft,
  Send,
  StickyNote,
  Sparkles,
  Plus,
  Instagram,
  MessageCircle,
  Globe,
  Facebook,
  Clock,
  ChevronDown,
} from "lucide-react";

/* ---------------------------------------------------------
   Resource Desk — Clickable Prototype
   Demo persona: Custom Threads (custom T-shirt printing co.)
   Screens: Landing, Setup, Dashboard, Inbox, Detail, Teams, Integrations
--------------------------------------------------------- */

const CHANNEL = {
  Instagram: { color: "#C0367B", icon: Instagram, label: "Instagram" },
  WhatsApp: { color: "#1F9E6B", icon: MessageCircle, label: "WhatsApp" },
  Website: { color: "#2A5C57", icon: Globe, label: "Website" },
  Facebook: { color: "#3D5A99", icon: Facebook, label: "Facebook" },
};

const TEAMS = [
  { name: "Sales", members: 5, active: 12, color: "#2A5C57" },
  { name: "Customer Support", members: 8, active: 23, color: "#C0367B" },
  { name: "Operations", members: 3, active: 6, color: "#B8842E" },
  { name: "Partners", members: 2, active: 4, color: "#3D5A99" },
];

const INITIAL_CONVOS = [
  {
    id: 1,
    contact: "Ahmed Khan",
    channel: "Instagram",
    preview: "Hi, how much for 100 custom T-shirts?",
    thread: [
      { from: "them", text: "Hi, how much for 100 custom T-shirts?", time: "10:32 AM" },
    ],
    time: "2 min ago",
    status: "New",
    team: "Sales",
    owner: "Ali",
    priority: "Normal",
    notes: [],
  },
  {
    id: 2,
    contact: "Sarah Williams",
    channel: "Website",
    preview: "I want to know where my order is.",
    thread: [
      { from: "them", text: "I want to know where my order is.", time: "10:29 AM" },
    ],
    time: "5 min ago",
    status: "New",
    team: "Customer Support",
    owner: "Fatima",
    priority: "Normal",
    notes: [],
  },
  {
    id: 3,
    contact: "ABC Clothing Supplier",
    channel: "WhatsApp",
    preview: "Your fabric shipment will arrive tomorrow.",
    thread: [
      { from: "them", text: "Your fabric shipment will arrive tomorrow.", time: "10:22 AM" },
    ],
    time: "12 min ago",
    status: "New",
    team: "Partners",
    owner: "Owner",
    priority: "Low",
    notes: [],
  },
  {
    id: 4,
    contact: "Grand Oak Hotels",
    channel: "Facebook",
    preview: "Looking for staff uniform printing — 60 pieces, need a quote.",
    thread: [
      { from: "them", text: "Looking for staff uniform printing — 60 pieces, need a quote.", time: "9:54 AM" },
    ],
    time: "40 min ago",
    status: "In Progress",
    team: "Sales",
    owner: "Ali",
    priority: "High",
    notes: [{ author: "Ali", text: "Sent catalog, waiting on fabric choice." }],
  },
  {
    id: 5,
    contact: "Meera Iyer",
    channel: "Instagram",
    preview: "Can I get a design proof before you print the full batch?",
    thread: [
      { from: "them", text: "Can I get a design proof before you print the full batch?", time: "9:10 AM" },
    ],
    time: "1 hr ago",
    status: "Waiting",
    team: "Customer Support",
    owner: "Fatima",
    priority: "Normal",
    notes: [],
  },
];

function ChannelBadge({ channel, size = 16 }) {
  const meta = CHANNEL[channel];
  const Icon = meta.icon;
  return (
    <span
      className="inline-flex items-center gap-1.5 font-medium"
      style={{ color: meta.color, fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: 0.3 }}
    >
      <Icon size={size} strokeWidth={2} />
      {meta.label.toUpperCase()}
    </span>
  );
}

function StatusPill({ status }) {
  const map = {
    New: { bg: "#EAF2EF", fg: "#2A5C57" },
    "In Progress": { bg: "#FBF1E1", fg: "#8A6114" },
    Waiting: { bg: "#F3EAEF", fg: "#8A3A5F" },
    Resolved: { bg: "#EDEDE8", fg: "#5C5A52" },
  };
  const c = map[status] || map.New;
  return (
    <span
      className="px-2 py-0.5 rounded-full font-semibold"
      style={{ background: c.bg, color: c.fg, fontSize: 10.5, fontFamily: "var(--font-mono)", letterSpacing: 0.4 }}
    >
      {status.toUpperCase()}
    </span>
  );
}

function Sidebar({ screen, setScreen }) {
  const items = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "inbox", label: "Unified Inbox", icon: InboxIcon },
    { key: "teams", label: "Teams", icon: Users },
    { key: "integrations", label: "Integrations", icon: Plug },
  ];
  return (
    <div
      className="flex flex-col shrink-0"
      style={{ width: 220, background: "var(--ink)", color: "#EDEBE3", minHeight: "100%" }}
    >
      <div className="px-5 pt-6 pb-8">
        <div style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 600, letterSpacing: -0.3 }}>
          Resource Desk
        </div>
        <div style={{ fontSize: 11, color: "#9C9A8E", fontFamily: "var(--font-mono)", marginTop: 4 }}>
          CUSTOM THREADS
        </div>
      </div>
      <nav className="flex flex-col gap-1 px-3">
        {items.map((item) => {
          const Icon = item.icon;
          const active = screen === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setScreen(item.key)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-colors"
              style={{
                background: active ? "rgba(237,235,227,0.1)" : "transparent",
                color: active ? "#FFFFFF" : "#B7B5A9",
                fontSize: 13.5,
                fontWeight: active ? 600 : 500,
                border: "none",
                cursor: "pointer",
              }}
            >
              <Icon size={16} strokeWidth={2} />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto px-5 py-5" style={{ fontSize: 11, color: "#6E6C61", fontFamily: "var(--font-mono)" }}>
        v0.1 — prototype
      </div>
    </div>
  );
}

function LandingScreen({ setScreen }) {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-full px-6 text-center"
      style={{ background: "var(--bg)" }}
    >
      <div
        className="w-2 h-2 rounded-full mb-6"
        style={{ background: "var(--accent)" }}
      />
      <div
        style={{ fontFamily: "var(--font-display)", fontSize: 44, fontWeight: 600, color: "var(--ink)", letterSpacing: -1 }}
      >
        Resource Desk
      </div>
      <p style={{ fontSize: 16, color: "var(--ink-soft)", marginTop: 14, maxWidth: 380, lineHeight: 1.5 }}>
        One place for your business conversations and work.
      </p>
      <div className="flex gap-3 mt-9">
        <button
          onClick={() => setScreen("setup")}
          className="px-5 py-2.5 rounded-lg font-semibold"
          style={{ background: "var(--accent)", color: "#fff", fontSize: 14, border: "none", cursor: "pointer" }}
        >
          Get Started
        </button>
        <button
          onClick={() => setScreen("dashboard")}
          className="px-5 py-2.5 rounded-lg font-semibold"
          style={{ background: "transparent", color: "var(--ink)", fontSize: 14, border: "1.5px solid var(--border)", cursor: "pointer" }}
        >
          Log In
        </button>
      </div>
      <div className="flex items-center gap-4 mt-14">
        {Object.entries(CHANNEL).map(([name, meta]) => {
          const Icon = meta.icon;
          return <Icon key={name} size={16} color={meta.color} strokeWidth={2} />;
        })}
        <span style={{ fontSize: 11.5, color: "var(--ink-soft)", fontFamily: "var(--font-mono)" }}>
          four channels, one inbox
        </span>
      </div>
    </div>
  );
}

function SetupScreen({ setScreen }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full px-6" style={{ background: "var(--bg)" }}>
      <div className="w-full" style={{ maxWidth: 380 }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 600, color: "var(--ink)" }}>
          Welcome to Resource Desk
        </div>
        <p style={{ fontSize: 13.5, color: "var(--ink-soft)", marginTop: 6, marginBottom: 28 }}>
          Tell us about your business — you can change this anytime.
        </p>

        <label style={{ fontSize: 11.5, fontFamily: "var(--font-mono)", color: "var(--ink-soft)", letterSpacing: 0.4 }}>
          BUSINESS NAME
        </label>
        <input
          defaultValue="Custom Threads"
          className="w-full mt-1.5 mb-5 px-3.5 py-2.5 rounded-lg outline-none"
          style={{ border: "1.5px solid var(--border)", background: "var(--surface)", fontSize: 14, color: "var(--ink)" }}
        />

        <label style={{ fontSize: 11.5, fontFamily: "var(--font-mono)", color: "var(--ink-soft)", letterSpacing: 0.4 }}>
          INDUSTRY
        </label>
        <div className="relative mt-1.5 mb-5">
          <select
            defaultValue="Clothing / Retail"
            className="w-full px-3.5 py-2.5 rounded-lg outline-none appearance-none"
            style={{ border: "1.5px solid var(--border)", background: "var(--surface)", fontSize: 14, color: "var(--ink)" }}
          >
            <option>Clothing / Retail</option>
            <option>Recruitment Agency</option>
            <option>Construction</option>
            <option>Other</option>
          </select>
          <ChevronDown size={15} style={{ position: "absolute", right: 12, top: 12, color: "var(--ink-soft)" }} />
        </div>

        <label style={{ fontSize: 11.5, fontFamily: "var(--font-mono)", color: "var(--ink-soft)", letterSpacing: 0.4 }}>
          TEAM SIZE
        </label>
        <div className="relative mt-1.5 mb-8">
          <select
            defaultValue="5–10"
            className="w-full px-3.5 py-2.5 rounded-lg outline-none appearance-none"
            style={{ border: "1.5px solid var(--border)", background: "var(--surface)", fontSize: 14, color: "var(--ink)" }}
          >
            <option>1–4</option>
            <option>5–10</option>
            <option>11–25</option>
            <option>25+</option>
          </select>
          <ChevronDown size={15} style={{ position: "absolute", right: 12, top: 12, color: "var(--ink-soft)" }} />
        </div>

        <button
          onClick={() => setScreen("dashboard")}
          className="w-full py-2.5 rounded-lg font-semibold"
          style={{ background: "var(--accent)", color: "#fff", fontSize: 14, border: "none", cursor: "pointer" }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

function DashboardScreen({ convos, setScreen }) {
  const counts = { New: 0, "In Progress": 0, Waiting: 0, Resolved: 26 };
  convos.forEach((c) => { if (counts[c.status] !== undefined) counts[c.status]++; });

  return (
    <div className="p-8" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 600, color: "var(--ink)" }}>
        Good morning, Hassnain 👋
      </div>
      <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4 }}>
        Here's what's moving across Custom Threads today.
      </p>

      <div className="grid grid-cols-4 gap-3 mt-7">
        {Object.entries(counts).map(([label, val]) => (
          <div key={label} className="rounded-xl p-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600, color: "var(--ink)" }}>{val}</div>
            <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ink-soft)", letterSpacing: 0.3, marginTop: 2 }}>
              {label.toUpperCase()}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5 mt-6">
        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ink-soft)", letterSpacing: 0.4, marginBottom: 12 }}>
            TEAM ACTIVITY
          </div>
          {TEAMS.map((t) => (
            <div key={t.name} className="flex items-center justify-between py-2" style={{ borderTop: "1px solid var(--border)" }}>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: t.color }} />
                <span style={{ fontSize: 13.5, color: "var(--ink)" }}>{t.name}</span>
              </div>
              <span style={{ fontSize: 12.5, color: "var(--ink-soft)" }}>{t.active} active</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ink-soft)", letterSpacing: 0.4, marginBottom: 12 }}>
            RECENT ACTIVITY
          </div>
          {convos.slice(0, 4).map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between py-2 cursor-pointer"
              style={{ borderTop: "1px solid var(--border)" }}
              onClick={() => setScreen("inbox")}
            >
              <div className="flex items-center gap-2">
                <span className="w-1 h-4 rounded-full" style={{ background: CHANNEL[c.channel].color }} />
                <span style={{ fontSize: 13.5, color: "var(--ink)" }}>{c.contact}</span>
              </div>
              <ChannelBadge channel={c.channel} size={12} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InboxScreen({ convos, setScreen, setSelected }) {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? convos : convos.filter((c) => c.status === filter || c.channel === filter);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div className="px-8 pt-8 pb-4">
        <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 600, color: "var(--ink)" }}>
          Unified Inbox
        </div>
        <div className="flex gap-2 mt-4">
          {["All", "New", "In Progress", "Waiting"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3 py-1.5 rounded-full font-medium"
              style={{
                fontSize: 12.5,
                border: `1.5px solid ${filter === f ? "var(--accent)" : "var(--border)"}`,
                background: filter === f ? "var(--accent)" : "transparent",
                color: filter === f ? "#fff" : "var(--ink-soft)",
                cursor: "pointer",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="px-8 pb-8 flex flex-col gap-2.5">
        {filtered.map((c) => (
          <div
            key={c.id}
            onClick={() => { setSelected(c.id); setScreen("detail"); }}
            className="flex items-center gap-4 rounded-xl px-4 py-3.5 cursor-pointer"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <span className="w-1 self-stretch rounded-full" style={{ background: CHANNEL[c.channel].color, minHeight: 40 }} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5">
                <span style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>{c.contact}</span>
                <ChannelBadge channel={c.channel} />
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {c.preview}
              </div>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <StatusPill status={c.status} />
              <span style={{ fontSize: 11, color: "var(--ink-soft)", fontFamily: "var(--font-mono)" }}>{c.time}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-10" style={{ color: "var(--ink-soft)", fontSize: 13 }}>
            Nothing here right now.
          </div>
        )}
      </div>
    </div>
  );
}

function DetailScreen({ convo, setScreen, updateConvo }) {
  const [note, setNote] = useState("");
  if (!convo) return null;
  const meta = CHANNEL[convo.channel];

  const addNote = () => {
    if (!note.trim()) return;
    updateConvo(convo.id, { notes: [...convo.notes, { author: "You", text: note.trim() }] });
    setNote("");
  };

  return (
    <div className="flex" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div className="flex-1 px-8 py-8">
        <button
          onClick={() => setScreen("inbox")}
          className="flex items-center gap-1.5 mb-6"
          style={{ background: "none", border: "none", color: "var(--ink-soft)", fontSize: 13, cursor: "pointer" }}
        >
          <ArrowLeft size={15} /> Back to Inbox
        </button>

        <div className="flex items-center gap-3 mb-1">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center font-semibold"
            style={{ background: meta.color + "20", color: meta.color, fontSize: 14 }}
          >
            {convo.contact.split(" ").map((w) => w[0]).join("")}
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600, color: "var(--ink)" }}>
              {convo.contact}
            </div>
            <ChannelBadge channel={convo.channel} />
          </div>
        </div>

        <div className="mt-6 rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
          {convo.thread.map((m, i) => (
            <div key={i} className="mb-3 last:mb-0">
              <div
                className="inline-block px-3.5 py-2.5 rounded-xl"
                style={{ background: "var(--bg)", fontSize: 14, color: "var(--ink)", maxWidth: 420 }}
              >
                {m.text}
              </div>
              <div style={{ fontSize: 10.5, color: "var(--ink-soft)", fontFamily: "var(--font-mono)", marginTop: 3 }}>
                {m.time}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl p-4" style={{ background: "var(--surface-soft)", border: "1px dashed var(--border)" }}>
          <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ink-soft)", letterSpacing: 0.4, marginBottom: 10 }}>
            INTERNAL NOTES — not visible to customer
          </div>
          {convo.notes.length === 0 && (
            <div style={{ fontSize: 12.5, color: "var(--ink-soft)" }}>No internal notes yet.</div>
          )}
          {convo.notes.map((n, i) => (
            <div key={i} className="mb-2 text-sm">
              <span style={{ fontWeight: 600, color: "var(--ink)" }}>{n.author}: </span>
              <span style={{ color: "var(--ink-soft)" }}>{n.text}</span>
            </div>
          ))}
          <div className="flex gap-2 mt-3">
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add an internal note…"
              className="flex-1 px-3 py-2 rounded-lg outline-none"
              style={{ border: "1px solid var(--border)", fontSize: 13, background: "var(--surface)" }}
            />
            <button
              onClick={addNote}
              className="px-3 py-2 rounded-lg"
              style={{ background: "var(--amber)", border: "none", cursor: "pointer" }}
            >
              <StickyNote size={15} color="#fff" />
            </button>
          </div>
        </div>

        <div className="flex gap-2.5 mt-5">
          <button
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-semibold"
            style={{ background: "var(--accent)", color: "#fff", fontSize: 13, border: "none", cursor: "pointer" }}
          >
            <Send size={14} /> Reply
          </button>
          <button
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-semibold"
            style={{ background: "transparent", color: "var(--ink)", fontSize: 13, border: "1.5px solid var(--border)", cursor: "pointer" }}
          >
            <Sparkles size={14} /> AI Assist
          </button>
        </div>
      </div>

      <div className="p-6" style={{ width: 260, borderLeft: "1px solid var(--border)" }}>
        <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ink-soft)", letterSpacing: 0.4, marginBottom: 14 }}>
          ASSIGNMENT
        </div>
        {[
          { label: "TEAM", value: convo.team, options: TEAMS.map((t) => t.name), key: "team" },
          { label: "OWNER", value: convo.owner, options: ["Ali", "Fatima", "Owner"], key: "owner" },
          { label: "PRIORITY", value: convo.priority, options: ["Low", "Normal", "High"], key: "priority" },
          { label: "STATUS", value: convo.status, options: ["New", "In Progress", "Waiting", "Resolved"], key: "status" },
        ].map((field) => (
          <div key={field.key} className="mb-4">
            <label style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--ink-soft)", letterSpacing: 0.3 }}>
              {field.label}
            </label>
            <div className="relative mt-1">
              <select
                value={field.value}
                onChange={(e) => updateConvo(convo.id, { [field.key]: e.target.value })}
                className="w-full px-2.5 py-2 rounded-lg outline-none appearance-none"
                style={{ border: "1px solid var(--border)", fontSize: 13, background: "var(--surface)", color: "var(--ink)" }}
              >
                {field.options.map((o) => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown size={13} style={{ position: "absolute", right: 8, top: 9, color: "var(--ink-soft)" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamsScreen() {
  return (
    <div className="p-8" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 600, color: "var(--ink)" }}>
        Teams
      </div>
      <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4, marginBottom: 6 }}>
        Categories are built for how <em>your</em> business is organized — rename or add teams anytime.
      </p>
      <div className="grid grid-cols-2 gap-4 mt-6">
        {TEAMS.map((t) => (
          <div key={t.name} className="rounded-xl p-5" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: t.color }} />
              <span style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600, color: "var(--ink)" }}>
                {t.name}
              </span>
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>{t.members} members</div>
            <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>{t.active} active conversations</div>
          </div>
        ))}
        <button
          className="rounded-xl p-5 flex items-center justify-center gap-2 font-medium"
          style={{ border: "1.5px dashed var(--border)", color: "var(--ink-soft)", fontSize: 13.5, background: "none", cursor: "pointer" }}
        >
          <Plus size={15} /> Add a team
        </button>
      </div>
      <div className="mt-8 rounded-xl p-5" style={{ background: "var(--surface-soft)", border: "1px dashed var(--border)" }}>
        <div style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--ink-soft)", letterSpacing: 0.4, marginBottom: 8 }}>
          SAME RESOURCE DESK, DIFFERENT BUSINESS
        </div>
        <p style={{ fontSize: 13, color: "var(--ink)", lineHeight: 1.6 }}>
          A recruitment agency might use <strong>Candidates / Employers / Operations / Finance</strong>.
          A construction firm might use <strong>Customers / Projects / Vendors / Site Team</strong>.
          The workflow stays the same — only the labels change.
        </p>
      </div>
    </div>
  );
}

function IntegrationsScreen() {
  const channels = [
    { name: "Website", status: "Connected", color: "#2A5C57" },
    { name: "Instagram", status: "Demo Mode", color: "#B8842E" },
    { name: "WhatsApp", status: "Demo Mode", color: "#B8842E" },
    { name: "Facebook", status: "Coming Soon", color: "#9C9A8E" },
  ];
  return (
    <div className="p-8" style={{ background: "var(--bg)", minHeight: "100%" }}>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 600, color: "var(--ink)" }}>
        Connected Channels
      </div>
      <p style={{ fontSize: 13, color: "var(--ink-soft)", marginTop: 4 }}>
        Manage where Resource Desk pulls conversations from.
      </p>
      <div className="flex flex-col gap-2.5 mt-6" style={{ maxWidth: 460 }}>
        {channels.map((c) => {
          const Icon = CHANNEL[c.name].icon;
          return (
            <div
              key={c.name}
              className="flex items-center justify-between rounded-xl px-4 py-3.5"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <div className="flex items-center gap-3">
                <Icon size={17} color={CHANNEL[c.name].color} />
                <span style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>{c.name}</span>
              </div>
              <span
                className="px-2.5 py-1 rounded-full font-semibold"
                style={{ background: c.color + "20", color: c.color, fontSize: 11, fontFamily: "var(--font-mono)" }}
              >
                {c.status.toUpperCase()}
              </span>
            </div>
          );
        })}
        <button
          className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-medium mt-1"
          style={{ border: "1.5px dashed var(--border)", color: "var(--ink-soft)", fontSize: 13, background: "none", cursor: "pointer" }}
        >
          <Plus size={15} /> Connect Channel
        </button>
      </div>
    </div>
  );
}

export default function ResourceDeskPrototype() {
  const [screen, setScreen] = useState("landing");
  const [convos, setConvos] = useState(INITIAL_CONVOS);
  const [selectedId, setSelectedId] = useState(null);

  const updateConvo = (id, patch) => {
    setConvos((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };
  const selected = convos.find((c) => c.id === selectedId);

  const shell = ["dashboard", "inbox", "detail", "teams", "integrations"].includes(screen);

  return (
    <div style={{ fontFamily: "var(--font-body)" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
        :root {
          --bg: #F7F6F2;
          --surface: #FFFFFF;
          --surface-soft: #FBFAF6;
          --ink: #1D2420;
          --ink-soft: #767468;
          --border: #E6E3D9;
          --accent: #2A5C57;
          --amber: #B8842E;
          --font-display: 'Space Grotesk', sans-serif;
          --font-body: 'Inter', sans-serif;
          --font-mono: 'IBM Plex Mono', monospace;
        }
        * { box-sizing: border-box; }
        select { cursor: pointer; }
      `}</style>
      <div className="flex" style={{ minHeight: 640, maxHeight: 780, overflow: "hidden", borderRadius: 14, border: "1px solid var(--border)" }}>
        {shell && <Sidebar screen={screen} setScreen={setScreen} />}
        <div className="flex-1 overflow-y-auto" style={{ maxHeight: 780 }}>
          {screen === "landing" && <LandingScreen setScreen={setScreen} />}
          {screen === "setup" && <SetupScreen setScreen={setScreen} />}
          {screen === "dashboard" && <DashboardScreen convos={convos} setScreen={setScreen} />}
          {screen === "inbox" && <InboxScreen convos={convos} setScreen={setScreen} setSelected={setSelectedId} />}
          {screen === "detail" && <DetailScreen convo={selected} setScreen={setScreen} updateConvo={updateConvo} />}
          {screen === "teams" && <TeamsScreen />}
          {screen === "integrations" && <IntegrationsScreen />}
        </div>
      </div>
    </div>
  );
}
