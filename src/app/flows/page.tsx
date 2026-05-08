'use client';

import { useState } from 'react';

type TabId = 'lead' | 'homebuyer' | 'renewal';

const tabs: { id: TabId; label: string }[] = [
  { id: 'lead', label: '💬 Lead Nurture' },
  { id: 'homebuyer', label: '🏡 New Homebuyer Welcome' },
  { id: 'renewal', label: '📅 Policy Renewal' },
];

// ─── Shared primitives ───────────────────────────────────────────────────────

function StartMarker() {
  return (
    <div style={{ width: 280, display: 'flex', justifyContent: 'center' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 20px', borderRadius: 20, fontSize: 13, fontWeight: 700, background: '#16a34a', color: 'white' }}>
        🚩 Start
      </span>
    </div>
  );
}

function EndMarker() {
  return (
    <div style={{ width: 280, display: 'flex', justifyContent: 'center' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 20px', borderRadius: 20, fontSize: 13, fontWeight: 700, background: '#475569', color: 'white' }}>
        ⛳ End
      </span>
    </div>
  );
}

function Connector() {
  return (
    <div style={{ width: 280, overflow: 'visible' }}>
      <div style={{ width: 2, height: 30, background: '#cbd5e1', margin: '0 auto', position: 'relative' }}>
        <div style={{ position: 'absolute', bottom: -7, left: '50%', transform: 'translateX(-50%)', borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: '7px solid #94a3b8' }} />
      </div>
    </div>
  );
}

function Pill({ label, variant }: { label: string; variant: 'green' | 'blue' | 'gold' }) {
  const bg = variant === 'green' ? '#0d9488' : variant === 'blue' ? '#3b82f6' : '#c9a962';
  const color = variant === 'gold' ? '#0c2340' : 'white';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap', marginRight: 8, flexShrink: 0, background: bg, color }}>
      {label}
    </span>
  );
}

function ExitNode({ title, sub }: { title: string; sub: string }) {
  return (
    <div style={{ background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: 10, padding: '8px 12px', minWidth: 145 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: '#16a34a', marginBottom: 2 }}>{title}</div>
      <div style={{ fontSize: 11, color: '#64748b', lineHeight: 1.4 }}>{sub}</div>
    </div>
  );
}

// ─── Node variants ────────────────────────────────────────────────────────────

type NodeVariant = 'dark' | 'gold' | 'teal' | 'red' | 'green' | 'purple' | 'default';

const nodeStyles: Record<NodeVariant, React.CSSProperties> = {
  dark:    { background: '#0c2340', border: '1.5px solid #0c2340' },
  gold:    { background: 'white',   border: '1.5px solid #e2e8f0', borderLeft: '3px solid #c9a962' },
  teal:    { background: 'white',   border: '1.5px solid #e2e8f0', borderLeft: '3px solid #0d9488' },
  red:     { background: '#fef2f2', border: '1.5px solid #fca5a5' },
  green:   { background: '#f0fdf4', border: '1.5px solid #86efac' },
  purple:  { background: 'white',   border: '1.5px solid #e2e8f0', borderLeft: '3px solid #8b5cf6' },
  default: { background: 'white',   border: '1.5px solid #e2e8f0' },
};

const titleStyles: Record<NodeVariant, React.CSSProperties> = {
  dark:    { color: '#c9a962' },
  gold:    { color: '#0c2340' },
  teal:    { color: '#0c2340' },
  red:     { color: '#dc2626' },
  green:   { color: '#16a34a' },
  purple:  { color: '#7c3aed' },
  default: { color: '#0c2340' },
};

const iconBgStyles: Record<NodeVariant, React.CSSProperties> = {
  dark:    { background: 'rgba(255,255,255,.12)' },
  red:     { background: '#fee2e2' },
  green:   { background: '#dcfce7' },
  gold:    { background: '#f1f5f9' },
  teal:    { background: '#f1f5f9' },
  purple:  { background: '#f5f3ff' },
  default: { background: '#f1f5f9' },
};

function FlowNode({
  icon, title, desc, variant = 'default', exit,
}: {
  icon: string;
  title: string;
  desc: React.ReactNode;
  variant?: NodeVariant;
  exit?: { pill: string; pillVariant: 'green' | 'blue'; title: string; sub: string };
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', width: 620 }}>
      <div style={{ width: 280, flexShrink: 0 }}>
        <div style={{ ...nodeStyles[variant], borderRadius: 12, padding: '12px 14px', boxShadow: '0 2px 8px rgba(0,0,0,.06)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, flexShrink: 0, ...iconBgStyles[variant] }}>
              {icon}
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 2, ...titleStyles[variant] }}>{title}</div>
              <div style={{ fontSize: 11.5, color: '#64748b', lineHeight: 1.5 }}>{desc}</div>
            </div>
          </div>
        </div>
      </div>
      {exit && (
        <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
          <div style={{ width: 36, height: 2, background: '#cbd5e1', flexShrink: 0 }} />
          <Pill label={exit.pill} variant={exit.pillVariant} />
          <ExitNode title={exit.title} sub={exit.sub} />
        </div>
      )}
    </div>
  );
}

function TriggerBadge({ label }: { label: string }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: 8, padding: '4px 10px', fontSize: 11, color: '#475569', fontWeight: 600, marginBottom: 20 }}>
      Trigger: <span style={{ color: '#0c2340' }}>{label}</span>
    </div>
  );
}

// ─── Flow 1: Lead Nurture ─────────────────────────────────────────────────────

function LeadNurtureFlow() {
  return (
    <div style={{ width: 620, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <TriggerBadge label="Quote form submitted on TIC website" />
      <StartMarker />
      <Connector />
      <FlowNode variant="dark" icon="📝" title="Quote Form Submitted"
        desc="Prospect fills out name, email, phone, and coverage type on the TIC website" />
      <Connector />
      <FlowNode variant="gold" icon="⚡" title="Instant — Agent Email Alert"
        desc="Agent receives an email with the prospect's details and coverage interest immediately" />
      <Connector />
      <FlowNode icon="📞" title="Agent Makes Contact"
        desc="Agent calls or emails the prospect within 24 hours to discuss their quote"
        exit={{ pill: '✓ Converted', pillVariant: 'green', title: 'Policy Started', sub: 'Sequence ends → moves to renewal tracking' }} />
      <Connector />
      <FlowNode variant="gold" icon="✉️" title="Day 3 — Follow-up Email"
        desc={`"Still thinking it over? We're here to answer any questions about your quote."`} />
      <Connector />
      <FlowNode variant="teal" icon="💬" title="Day 7 — SMS Nudge"
        desc='"Hey [Name], just checking in on your insurance quote — happy to help anytime. – TIC"'
        exit={{ pill: '↩ They Respond', pillVariant: 'blue', title: 'Agent Follows Up', sub: 'Sequence pauses — agent handles from here' }} />
      <Connector />
      <FlowNode variant="gold" icon="📩" title="Day 14 — Final Check-in Email"
        desc={`"Last check-in from us — your quote is still available whenever you're ready."`}
        exit={{ pill: '↩ They Respond', pillVariant: 'blue', title: 'Agent Follows Up', sub: 'Sequence pauses — agent handles from here' }} />
      <Connector />
      <FlowNode variant="red" icon="🗄️" title="Archived — Cold Lead"
        desc="No response after 14 days. Marked inactive. Can be re-activated for seasonal campaigns." />
      <Connector />
      <EndMarker />
    </div>
  );
}

// ─── Flow 2: Homebuyer Welcome ────────────────────────────────────────────────

function HomebuyerFlow() {
  return (
    <div style={{ width: 620, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <TriggerBadge label="Homebuyer quote form submitted on TIC website" />
      <StartMarker />
      <Connector />
      <FlowNode variant="dark" icon="🏡" title="Homebuyer Form Submitted"
        desc="Prospect fills out the new homebuyer quote form — name, address, closing date, lender info" />
      <Connector />
      <FlowNode variant="gold" icon="⚡" title="Instant — Agent Alert"
        desc="Agent notified with property address, closing date, and lender info to begin quote preparation" />
      <Connector />
      <FlowNode variant="green" icon="✉️" title="Instant — Welcome Email to Prospect"
        desc="Automated email sent immediately with helpful homebuyer resources" />
      <Connector />
      <FlowNode variant="purple" icon="📋" title="Email Contents"
        desc={
          <span>
            <strong style={{ color: '#0c2340', display: 'block', marginBottom: 4 }}>What&apos;s inside the welcome email:</strong>
            ✅ 11 new homeowner risk tips (pipes, roof, AC, fire safety...)<br />
            ✅ 10 coverage questions to ask their agent<br />
            ✅ Closing process checklist<br />
            ✅ What to expect at closing re: insurance<br />
            ✅ Direct line to call TIC with questions
          </span>
        } />
      <Connector />
      <FlowNode variant="gold" icon="📞" title="Agent Follows Up Within 24 hrs"
        desc="Agent contacts prospect with their personalized homeowners insurance quote, timed to closing date"
        exit={{ pill: '✓ Gets Insured', pillVariant: 'green', title: 'Policy Issued', sub: 'Moves to renewal tracking automatically' }} />
      <Connector />
      <FlowNode variant="teal" icon="💬" title="If No Response — Nurture Sequence Begins"
        desc="Prospect rolls into the standard lead nurture flow (Day 3 email → Day 7 SMS → Day 14 final email)" />
      <Connector />
      <EndMarker />
    </div>
  );
}

// ─── Flow 3: Policy Renewal ───────────────────────────────────────────────────

function PolicyRenewalFlow() {
  return (
    <div style={{ width: 620, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
      <TriggerBadge label="Policy expiration date on file" />
      <StartMarker />
      <Connector />
      <FlowNode variant="dark" icon="📄" title="Policy Captured in System"
        desc="When a policy is issued, the expiration date is saved. The system begins counting down automatically." />
      <Connector />
      <FlowNode variant="gold" icon="📅" title="60 Days Out — Email + SMS"
        desc={`"Your policy renews in 60 days. Let's make sure you still have the best rate — give us a call."`}
        exit={{ pill: '✓ Contacts TIC', pillVariant: 'green', title: 'Agent Handles Renewal', sub: 'Sequence ends — agent takes over' }} />
      <Connector />
      <FlowNode variant="gold" icon="🔔" title="30 Days Out — Email + SMS + Agent Flagged"
        desc={`"30 days until your coverage expires. Let's shop the market and get you renewed."`}
        exit={{ pill: '✓ Contacts TIC', pillVariant: 'green', title: 'Agent Handles Renewal', sub: 'Sequence ends — agent takes over' }} />
      <Connector />
      <FlowNode variant="teal" icon="🚨" title="7 Days Out — Final SMS + Email"
        desc={`"Your coverage expires in 7 days. Call us today — we'll get you taken care of fast."`}
        exit={{ pill: '↩ Responds', pillVariant: 'blue', title: 'Agent Handles Renewal', sub: 'Sequence ends — agent takes over' }} />
      <Connector />
      <FlowNode variant="red" icon="⚠️" title="Policy Lapsed — Urgent Flag"
        desc="No response after all reminders. Flagged in dashboard as urgent. Client at risk of coverage gap." />
      <Connector />
      <EndMarker />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function FlowsPage() {
  const [active, setActive] = useState<TabId>('lead');

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 24px 80px' }}>

        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ width: 48, height: 4, background: '#c9a962', borderRadius: 4, marginBottom: 20 }} />
          <h1 style={{ fontSize: 32, fontWeight: 800, color: '#0c2340', margin: '0 0 10px', fontFamily: 'Georgia, serif' }}>
            TIC Automated Follow-Up Flows
          </h1>
          <p style={{ fontSize: 16, color: '#64748b', margin: 0, lineHeight: 1.6 }}>
            Three automated sequences that run in the background — keeping prospects engaged,
            welcoming new homebuyers, and making sure no renewal slips through the cracks.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid #e2e8f0', marginBottom: 40, gap: 0 }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              style={{
                padding: '10px 20px',
                fontSize: 13,
                fontWeight: 600,
                color: active === t.id ? '#0c2340' : '#94a3b8',
                background: 'none',
                border: 'none',
                borderBottom: active === t.id ? '3px solid #c9a962' : '3px solid transparent',
                marginBottom: -2,
                cursor: 'pointer',
                transition: 'all .15s',
                whiteSpace: 'nowrap',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Active flow */}
        <div style={{ overflowX: 'auto' }}>
          {active === 'lead'      && <LeadNurtureFlow />}
          {active === 'homebuyer' && <HomebuyerFlow />}
          {active === 'renewal'   && <PolicyRenewalFlow />}
        </div>

        {/* Footer note */}
        <div style={{ marginTop: 48, background: '#0c2340', borderRadius: 16, padding: '20px 24px', color: '#94a3b8', fontSize: 13, lineHeight: 1.6 }}>
          <strong style={{ color: '#c9a962' }}>How it works: </strong>
          Every sequence stops automatically the moment a prospect responds or converts — no one gets a follow-up after they&apos;ve already talked to an agent.
          Email is handled by Resend, SMS by Twilio, and all data lives in Supabase so the full agent dashboard can be built on top of it later.
        </div>

      </div>
    </div>
  );
}
