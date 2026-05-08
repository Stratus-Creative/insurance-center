# Insurance Quoting Agent — Architecture, Data, Privacy & Build Plan

**Filed:** May 2026  
**Context:** Side quest exploring what it would take to build an automated quoting pipeline for The Insurance Center or a similar independent insurance agency.

---

## Part 1: What Actually Goes Into a Quote

An insurance quote is a rating calculation. The carrier's rating engine takes a set of inputs and outputs a premium. The inputs fall into three buckets:

### 1A — What the Applicant Provides (Voluntary)
- **Personal:** Full name, date of birth, current address, phone, email
- **Property (home):** Property address, year built, square footage, construction type (frame/brick/masonry), roof type and age, number of stories, heating type, distance to fire station/hydrant, pool/trampoline/dog
- **Auto:** VIN(s), year/make/model, annual mileage, garaging address, primary use (commute/pleasure/business)
- **Drivers:** Name, DOB, license number, years licensed, relationship to named insured
- **Prior insurance:** Current carrier, policy expiration, years continuously insured, any lapses
- **Coverage selections:** Dwelling amount, deductible, liability limits, scheduled items

### 1B — What Gets Pulled Automatically (With Applicant Consent)
These are "soft" or "hard" pulls depending on use:

| Data Source | What It Contains | Pulled Via |
|-------------|-----------------|-----------|
| **Credit/Insurance Score** | Payment history, utilization, derogatory marks — NOT FICO. Carriers use insurance-specific scores (LexisNexis, TransUnion, Equifax). NOT the same as loan credit. | LexisNexis, CBIS (TransUnion), Equifax |
| **MVR (Motor Vehicle Record)** | Violations, accidents, license status, DUI/DWI | State DMV via AAMVA network or LexisNexis |
| **CLUE Report (C.L.U.E.)** | Comprehensive Loss Underwriting Exchange — prior claims on the PROPERTY or AUTO in the last 7 years | LexisNexis |
| **ISO Property Data** | Construction, square footage, year built, replacement cost estimate from property records | Verisk/ISO |
| **Prior Policy Verification** | Confirms continuous insurance, prior carrier, limits | IVANS, LexisNexis |

### 1C — What Carriers Internally Apply
- Territory/ZIP code factors (crime rates, weather exposure, catastrophe zones)
- Underwriting rules (age of roof, prior losses, breed restrictions)
- Carrier-specific factors and proprietary adjustments
- Reinsurance requirements

**The key insight:** SSN is the lookup key, not stored data. You provide SSN → credit bureau returns an opaque insurance score (a number, not a full report) → SSN is discarded or encrypted at rest. The carrier never needs to store the raw SSN after the score is returned.

---

## Part 2: The Current Manual Process at an Agency Like TIC

1. Client fills out a paper or digital application
2. Agent enters data into a rater (EZLynx, PL Rating, Applied Rater)
3. Rater orders credit score, CLUE, MVR automatically using SSN/DOB/license#
4. Rater hits each carrier's rating API and returns comparative quotes
5. Agent reviews, selects best option, presents to client
6. Client selects, agent binds coverage with the carrier
7. Carrier issues policy documents

This whole process takes 20–45 minutes of agent time per quote, assuming clean data.

---

## Part 3: The API / Data Layer

### Comparative Raters (The Central Hub)
These are the platforms independent agents actually use. They have pre-negotiated connections to carrier rating APIs:

| Platform | Notes |
|----------|-------|
| **EZLynx** | Most widely used independent agency rater. Has a public API (EZLynx API) for submitting applicants and retrieving quotes. REST-based. |
| **PL Rating** (Vertafore) | Deep carrier integrations. Used by larger agencies. |
| **Applied Rater** (Applied Systems) | Enterprise-tier. Used by the largest agencies. |
| **Tarmika** | Newer, developer-friendly API. Designed for embedding in non-agency platforms. |
| **Semsee** | API-first comparative rater. Strong for building on top of. |
| **Bolt** (now part of Majesco) | Carrier-side platform, sometimes exposed to agents. |

### Direct Carrier APIs
A handful of carriers expose direct rating APIs. Most do not — they only rate through certified rater platforms:
- **Progressive:** Has a direct agency API (PAPI). Most integrated carrier.
- **Travelers:** Has API access for high-volume agents.
- **Nationwide, Liberty Mutual:** Have partner APIs, not generally available.
- **Most smaller carriers:** Only rate through IVANS or rater middleware.

### Data Provider APIs

| Provider | Data | Notes |
|----------|------|-------|
| **LexisNexis Risk Solutions** | CLUE, MVR, insurance scores, identity verification | Primary data provider for insurance. API access requires carrier/agency agreement and FCRA compliance certification. |
| **Verisk** (ISO) | Property data, catastrophe modeling, CLUE property | Used mostly by carriers, not directly by agents. |
| **TransUnion CBIS** | Insurance credit scores | Requires FCRA permissible purpose agreement. |
| **AAMVA** | MVR direct from state DMVs | Used by carriers and rater platforms, not directly by agents. |

---

## Part 4: How an AI Agent Could Work

### The Realistic Architecture

```
User submits intake form
        ↓
AI Agent (orchestrator)
        ↓
┌───────────────────────────────────────────────┐
│  Step 1: Data validation & normalization      │
│  - Validate address (USPS CASS)               │
│  - Validate VIN (NHTSA API — free)            │
│  - Validate license plate → VIN if needed     │
│  - Standardize dates, names, coverage amounts │
└───────────────────────────────────────────────┘
        ↓
┌───────────────────────────────────────────────┐
│  Step 2: Pre-fill from public data            │
│  - Pull property data from county assessor    │
│    (most counties have open APIs or bulk data)│
│  - Pull year built, sq footage, construction  │
│  - ISO replacement cost estimate              │
└───────────────────────────────────────────────┘
        ↓
┌───────────────────────────────────────────────┐
│  Step 3: Consent gate                         │
│  - Present clear consent disclosure           │
│  - Obtain explicit consent for credit pull,   │
│    MVR, CLUE — with specific language         │
│  - Log timestamp, IP, consent text version    │
└───────────────────────────────────────────────┘
        ↓
┌───────────────────────────────────────────────┐
│  Step 4: Third-party data pulls (parallel)    │
│  - Insurance score → LexisNexis/TransUnion    │
│  - MVR → LexisNexis or state DMV             │
│  - CLUE → LexisNexis                         │
│  - SSN used only here, then purged/encrypted  │
└───────────────────────────────────────────────┘
        ↓
┌───────────────────────────────────────────────┐
│  Step 5: Submit to rater API                  │
│  - Push enriched application to EZLynx/Semsee │
│  - Retrieve quotes from all eligible carriers │
│  - Apply underwriting rules filter            │
└───────────────────────────────────────────────┘
        ↓
┌───────────────────────────────────────────────┐
│  Step 6: AI analysis & recommendation         │
│  - Compare coverage, price, carrier rating    │
│  - Flag gaps (no flood, low liability, etc.)  │
│  - Recommend top 2-3 options with reasoning   │
│  - Identify bundle opportunities              │
└───────────────────────────────────────────────┘
        ↓
Agent presents results to licensed agent for review
        ↓
Licensed agent approves, presents to client
        ↓
Client selects → agent binds
```

### What AI Can and Cannot Do

| Task | Can AI Do It? | Notes |
|------|--------------|-------|
| Intake and data collection | ✅ Yes | Natural language intake, form completion |
| Data validation/normalization | ✅ Yes | VIN lookups, address standardization |
| Public data enrichment | ✅ Yes | County assessor, USPS, NHTSA APIs |
| Ordering credit/MVR/CLUE | ✅ Yes | Via LexisNexis API with proper agreements |
| Submitting to rater | ✅ Yes | EZLynx API, Semsee API |
| Comparing quotes | ✅ Yes | Structured comparison, gap analysis |
| Recommending coverage | ✅ Yes (with caveats) | Must disclose AI involvement, agent reviews |
| **Binding coverage** | ❌ No | Requires licensed agent. Period. |
| **Signing policy documents** | ❌ No | Requires named insured signature |
| **Providing binding advice** | ❌ Careful | E&O exposure. Agent reviews all AI recommendations. |

**The law is clear:** In all 50 states, insurance must be sold by a licensed agent. AI can do everything before and after the licensed touchpoint — but cannot replace it.

### Annual Re-Quote Automation

This is the highest-ROI agent opportunity. At renewal (60 days before expiration):

```
Cron: 60 days before policy expiration
        ↓
Pull existing policy data from AMS (Agency Management System)
        ↓
Check for life changes (address, drivers, vehicles)
  → Send brief SMS/email to client: "Anything changed?"
        ↓
Re-run quote with current data + updated carrier rates
        ↓
AI comparison: current rate vs. market
  → "Your renewal is $X. Market shows $Y–$Z alternatives."
        ↓
If savings > threshold: flag for agent review
  → Agent reaches out with recommendation
        ↓
If current carrier is still competitive: auto-renew note to agent
```

This turns a reactive renewal call into a proactive market sweep. Agents doing this manually check maybe 20% of renewals. An agent could do 100%.

---

## Part 5: Privacy & Sensitive Data Architecture

This is the hardest part to get right. Insurance data is governed by multiple overlapping frameworks.

### Regulatory Framework

| Regulation | Scope | Key Requirements |
|------------|-------|-----------------|
| **GLBA (Gramm-Leach-Bliley Act)** | Federal — all financial institutions including insurance agents | Privacy notice required, opt-out rights, safeguard rules |
| **FCRA (Fair Credit Reporting Act)** | Federal — governs credit report use | Permissible purpose required, adverse action notices required, data accuracy obligations |
| **State Insurance Codes** | 50 different state regimes | GA, SC have specific data requirements for insurance transactions |
| **CCPA / State Privacy Laws** | CA residents, expanding to others | Right to know, delete, opt-out of sale |
| **NAIC Model Privacy Act** | Adopted in most states | Governs collection and disclosure of personal info by insurers/agents |

### SSN Handling

**Never store SSN in plaintext. Ever.**

The correct pattern:

```
1. Collect SSN via TLS-encrypted form
2. Immediately encrypt in memory before any logging
3. Use SSN as lookup key only:
   - Submit to LexisNexis/credit bureau
   - Receive opaque score/report
4. Purge SSN from application memory
5. Store only the score returned, not SSN
6. If SSN must be retained (some carriers require it for bind):
   - Encrypt at rest using AES-256
   - Store in isolated, access-logged vault (HashiCorp Vault, AWS Secrets Manager)
   - Key rotation on schedule
   - Strict need-to-know access controls
   - Audit log every access
```

**What you absolutely cannot do:**
- Log SSN to application logs
- Store SSN in a standard database column
- Transmit SSN in URL parameters
- Store SSN in browser localStorage/sessionStorage
- Send SSN via unencrypted email

### Credit Report / CLUE Data

FCRA permissible purpose for insurance: **"Review of account for insurance underwriting purposes."**

Requirements:
- Must obtain written consent before pulling (consent form, timestamped, versioned)
- Must provide adverse action notice if quote is declined or rated higher due to credit
- Must provide source of report on request ("LexisNexis Insurance Score, 888-xxx-xxxx")
- Data must be disposed of per retention policy (typically 7 years, then destroy)
- Cannot use for marketing without separate consent
- Cannot share with third parties beyond the underwriting transaction

### Architecture for Sensitive Data

```
┌─────────────────────────────────────────────────────┐
│                  PUBLIC TIER                         │
│  Next.js frontend — no sensitive data stored here   │
│  Forms submit via HTTPS POST to API                 │
└──────────────────┬──────────────────────────────────┘
                   │ TLS
┌──────────────────▼──────────────────────────────────┐
│                  API TIER                            │
│  Receives form data                                  │
│  Immediately encrypts SSN                           │
│  Logs application data WITHOUT SSN                  │
│  Calls data providers                               │
│  Purges SSN after pull                              │
└──────────────────┬──────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────┐
│               VAULT / SECRETS TIER                  │
│  HashiCorp Vault or AWS Secrets Manager             │
│  SSN stored only if carrier requires for bind       │
│  Encrypted at rest, AES-256                        │
│  Audit log on every access                         │
│  Auto-expire after policy issuance                 │
└──────────────────┬──────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────┐
│               DATA TIER                             │
│  PostgreSQL (Supabase)                              │
│  Stores: application ID, quote results, scores,    │
│  consent records, policy data                      │
│  Does NOT store: SSN, raw credit data, full CLUE   │
│  Row-level security enabled                        │
│  Encrypted at rest                                 │
└─────────────────────────────────────────────────────┘
```

### Consent Record (What to Store)

Every data pull needs a consent record:

```typescript
interface ConsentRecord {
  id: string;                    // UUID
  applicant_id: string;          // FK to application
  consent_type: 'credit' | 'mvr' | 'clue' | 'all';
  consent_text_version: string;  // Hash or version ID of the exact text shown
  consent_text_hash: string;     // SHA-256 of the disclosure text
  consented_at: Date;            // Timestamp
  ip_address: string;            // IPv4/IPv6 of submitter
  user_agent: string;            // Browser/device info
  method: 'checkbox' | 'signature' | 'verbal_recorded';
  agent_id?: string;             // If agent witnessed/assisted
}
```

This record is your legal defense if a consumer later claims they didn't consent to a credit pull.

---

## Part 6: What It Would Cost to Build

### Tier 1 — MVP (Agency Tool, Manual Binding)
**What it does:** Automates intake, validation, ordering of data pulls, and submission to a rater. Agent still reviews and binds.

| Component | Cost |
|-----------|------|
| EZLynx Agency account + API access | ~$200–400/month |
| LexisNexis Insurance API agreement | Volume-based; typically $0.50–3.00/pull depending on product |
| Development (intake form, API integration, quote display) | 40–80 hours |
| GLBA-compliant privacy infrastructure | Part of dev work |
| Supabase (data tier) | $25/month |
| Total monthly run rate | ~$300–500/month |

**Revenue case:** If TIC quotes 50 new applications/month and this saves 30 min/quote, that's 25 hours of agent time recovered. At $50/hour fully-loaded, that's $1,250/month in recovered capacity. ROI positive immediately.

### Tier 2 — Annual Re-Quote Engine
**What it does:** Automated annual market sweep at renewal, flags savings opportunities, pre-fills renewal data.

Additional:
- Temporal workflow (Temporal.io) for 60-day renewal triggers
- AMS integration (Applied Epic / HawkSoft) to pull existing policy data
- SMS/email communication layer (Twilio, Resend)
- ~$500–1,000/month additional in services

### Tier 3 — Full Agent (Conversational AI Intake)
**What it does:** Client texts or talks to an AI agent that collects all quote information conversationally, validates in real-time, and hands a complete application to the agent.

Additional:
- Claude API for conversational intake
- Voice layer (Twilio Voice or Bland AI) if doing phone
- RAG over carrier underwriting guidelines for pre-screening
- ~$200–500/month depending on volume

---

## Part 7: Practical Next Steps (If Steve Wanted to Build This)

1. **Immediate:** Get an EZLynx or Semsee account. These give you the carrier integrations. Check if TIC already has one.

2. **Short term:** Apply for LexisNexis Insurance API access. This requires:
   - Proof of insurance license (agent/agency license numbers)
   - FCRA permissible purpose certification
   - Data security questionnaire
   - Takes 2–6 weeks to get approved

3. **Medium term:** Build the intake → validation → rater submission pipeline. This is the core automation and where 80% of the time savings live.

4. **Longer term:** Add the annual re-quote cron job. This is the highest retention/revenue value feature.

5. **Ongoing:** Maintain GLBA Privacy Notice annually, ensure consent records are preserved 7 years, train any agent on adverse action notice requirements.

---

## Part 8: The Hard Truth

The actual quoting APIs (LexisNexis, EZLynx) are not available to just anyone. They require:
- A valid insurance agency license in the states you operate
- Proof of E&O coverage
- FCRA permissible purpose certification
- Data security assessments (especially for LexisNexis)
- Volume commitments in some cases

This is not a side project you can spin up in a weekend without credentials. **But TIC already has all of those credentials.** Steve Dekle already has the agency license, E&O, and carrier relationships. The infrastructure is the missing piece — and that's what software can provide.

If this were being built for TIC specifically, the pitch is:
> "You already have the license, the carriers, and the clients. We're building the automation layer that runs 24/7 between your quoting system and your clients — so your agents spend time advising, not data-entering."

---

*Document filed under: /docs/side-quests/insurance-quoting-agent.md*  
*This is exploratory architecture, not legal advice. Consult a licensed attorney and your state insurance department before building any consumer-facing quoting tool.*
