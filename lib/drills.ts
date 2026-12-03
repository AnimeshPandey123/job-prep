import type { Drill } from "./types";

export const drills: Drill[] = [
  {
    id: "screen-shipped",
    lane: "screen",
    title: "The last thing you shipped",
    minutes: 18,
    storyId: "joey",
    prompt:
      "A hiring manager says: walk me through the last thing you shipped.\n\nYou have four minutes of uninterrupted talk. Use one ASquared product, not three. Then stop.\n\nCover, in this order: who the user is, what was ambiguous when you started, the decision you made, what is actually in production, and what you would change if you had another two weeks.",
    setup: [
      "Stand or sit as you would on the call. Say it once, then listen to the recording.",
      "Pick Joey, Gecko, or ReelLife before you start the clock. Switching products mid-answer is the miss.",
      "When you finish the four minutes, answer the probes out loud. Do not restart the story.",
    ],
    probes: [
      "What did you personally decide, as opposed to the team?",
      "What did you explicitly not build?",
      "How did you know it was good enough to put in front of a user?",
      "What are you watching now that it is live?",
    ],
    rubric: [
      {
        id: "ownership",
        label: "Your decision",
        strong: "A listener could point at one choice and say that was yours.",
      },
      {
        id: "evidence",
        label: "A real system",
        strong: "User, constraint, and what shipped are all specific.",
      },
      {
        id: "scope",
        label: "What you left out",
        strong: "You named a cut and why it could wait.",
      },
      {
        id: "communicate",
        label: "Room to interrupt",
        strong: "You ended. You did not fill the silence with a second story.",
      },
    ],
    debrief: [
      "Three products in one answer reads as a résumé recital. One product, with a decision, reads as senior.",
      "If you described the model and never described the user, run it again and start with the person.",
      "“We built” is fine as scene-setting. The follow-up is always what you decided. Have that sentence ready.",
    ],
  },
  {
    id: "screen-scope",
    lane: "screen",
    title: "What you own that a mid-level does not",
    minutes: 16,
    prompt:
      "Senior is a scope word. In six minutes, answer this: what do you own at ASquared that a strong mid-level engineer on the same team would not own?\n\nOwn means outcomes, tradeoffs, and the conversations you are in. It does not mean the hardest tickets.\n\nIf the honest answer is that you write the hard code and someone else owns the outcome, say that. Then say which outcome you are ready to own on the next team.",
    setup: [
      "Speak to one imaginary hiring manager, not to the page.",
      "Use the three client applications only if you can say what owning them required of you this month.",
    ],
    probes: [
      "Who disagreed with you, and what did you do with that?",
      "What got worse because of a choice you made?",
      "Where do you still need a staff engineer in the room?",
    ],
    rubric: [
      {
        id: "scope",
        label: "Scope, not tickets",
        strong: "You described an outcome and the people involved, not a task list.",
      },
      {
        id: "ownership",
        label: "Honest altitude",
        strong: "You did not inflate the role, and you did not undersell the decisions.",
      },
      {
        id: "tradeoff",
        label: "A cost",
        strong: "Something got slower, riskier, or narrower because of your choice.",
      },
      {
        id: "communicate",
        label: "Level they can place",
        strong: "They could write a senior summary from what you said.",
      },
    ],
    debrief: [
      "Interviewers are often asked to recommend a level, not only a hire. Scope, ambiguity, and raising other people are the usual separators.",
      "Mentoring is a senior signal only when you can name what changed for the other person.",
      "Wanting staff-shaped work is not the same as having done it. Keep those sentences apart.",
    ],
  },
  {
    id: "screen-logistics",
    lane: "screen",
    title: "Four sentences, then stop",
    minutes: 10,
    prompt:
      "Before architecture, a recruiter asks four practical things. Answer each in one sentence, out loud, then stop.\n\n1. Where you are, and how you want to work.\n2. Notice period, or when you can start.\n3. The compensation band you are actually targeting.\n4. Your real right-to-work position, in the true wording. Do not borrow a smoother sentence.\n\nIf you cannot say one of these cold, that is the gap for today. Say the true sentence, listen back, and say it again until it is boring.",
    setup: [
      "No preamble. Sentence, stop, next sentence.",
      "Use your real status. This app will not hand you a visa sentence.",
      "Your search is aimed at senior product roles, UK remote first. Say the version you would actually accept.",
    ],
    probes: [
      "Would you take three days a week in Manchester?",
      "Is that band base, or total?",
      "What happens if the company cannot sponsor?",
    ],
    rubric: [
      {
        id: "communicate",
        label: "Clean and short",
        strong: "Each answer was one sentence and did not apologise.",
      },
      {
        id: "evidence",
        label: "True and specific",
        strong: "A stranger could act on the location, date, band, and status.",
      },
      {
        id: "ownership",
        label: "No performance",
        strong: "You did not decorate the work-status answer.",
      },
      {
        id: "scope",
        label: "A band you mean",
        strong: "The number is a range you would still say after they write it down.",
      },
    ],
    debrief: [
      "Rambling on work authorization reads as uncertainty, even when the facts are fine.",
      "Give the band and let the silence sit. A speech about fairness weakens the number.",
      "If the true status sentence is still fuzzy, check it before the next recruiter call and then keep it stable.",
    ],
  },
  {
    id: "screen-why",
    lane: "screen",
    title: "Why this kind of team",
    minutes: 8,
    prompt:
      "Ninety seconds. They ask why you want a senior role on a product team rather than another contract or a delivery shop.\n\nNo origin story. Name the work you want to be accountable for. Use Joey, Gecko, or ReelLife as proof you have already done a version of it.",
    setup: [
      "Time the ninety seconds for real. Most people talk for three minutes.",
      "Ban the words passionate, synergy, and fast-paced.",
    ],
    probes: [
      "What would make you leave in the first year?",
      "What kind of manager wastes you?",
    ],
    rubric: [
      {
        id: "evidence",
        label: "Proof, not a wish",
        strong: "The want is tied to work you have already shipped.",
      },
      {
        id: "communicate",
        label: "Ninety seconds",
        strong: "You stopped inside the time.",
      },
      {
        id: "scope",
        label: "The work, not the perk",
        strong: "You talked about accountability, not remote policy.",
      },
      {
        id: "ownership",
        label: "A preference with a spine",
        strong: "They know what you would turn down.",
      },
    ],
    debrief: [
      "Product companies are listening for whether you want the outcome or the ticket queue.",
      "A reason that could be said to any employer is not a reason.",
    ],
  },
  {
    id: "code-webhook",
    lane: "coding",
    title: "Idempotent tariff events",
    minutes: 30,
    prompt:
      "Assistant closed.\n\nGecko-shaped work, abstracted. A provider posts tariff and meter events. The same event can arrive twice, and they can arrive out of order. Write a function that records an event once and only recomputes a site when the incoming event is newer than what you stored.\n\nTalk while you write. Start by stating the key you will dedupe on, and one test you want to fail first.",
    setup: [
      "Language: TypeScript or Python. Either is fine.",
      "You do not need a running project. Say the key, the function, and the test out loud.",
      "Say the storage assumption out loud: one process, or many.",
    ],
    probes: [
      "What happens when two instances handle the same event?",
      "The provider retries for 24 hours. What do you persist?",
      "How do you test the out-of-order case without sleeping?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "The key and the order",
        strong: "Dedupe key and ordering rule were stated before the code.",
      },
      {
        id: "verify",
        label: "A test that can fail",
        strong: "You named an input and the stored row you expect.",
      },
      {
        id: "production",
        label: "Two instances",
        strong: "You said what breaks if the check-then-write is not atomic.",
      },
      {
        id: "communicate",
        label: "Narration",
        strong: "A listener could follow the code without reading over your shoulder.",
      },
    ],
    debrief: [
      "A unique constraint on the provider event id beats a read-then-insert. Say that even if you sketched the simple version first.",
      "Recompute should key off the event time you trust, not off arrival time.",
      "Returning 200 before the write is durable turns retries into silent loss. Mention where you would acknowledge.",
    ],
  },
  {
    id: "code-extract",
    lane: "coding",
    title: "Extract, and admit what is missing",
    minutes: 30,
    prompt:
      "Assistant closed.\n\nA clinician will read this later. Write a function that takes a short intake transcript and returns structured fields: name, symptom, duration, medication. Any field the transcript does not support must come back as missing. The function must not guess.\n\nSay one short transcript out loud, including a sentence that almost states a medication and does not.",
    setup: [
      "No model call required. You are writing the contract and the parser behaviour.",
      "Say what you refuse to default. Empty string is a guess. Null is a claim that you looked.",
    ],
    probes: [
      "The transcript says “maybe ibuprofen”. What do you return?",
      "Where would a model be allowed to help, and where must a human confirm?",
      "What test locks the refusal to guess?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "Missing versus wrong",
        strong: "You separated unknown from a confident value.",
      },
      {
        id: "verify",
        label: "The nasty transcript",
        strong: "Your example would catch a helpful hallucination.",
      },
      {
        id: "production",
        label: "A human in the loop",
        strong: "You said who confirms before this is stored as clinical record.",
      },
      {
        id: "communicate",
        label: "The contract",
        strong: "The return type is obvious to the next engineer.",
      },
    ],
    debrief: [
      "The senior move is the type: found, missing, and ambiguous are three states. Two states hide the dangerous one.",
      "This is the Joey problem in miniature. The model may draft. It may not invent the chart.",
    ],
  },
  {
    id: "code-ratelimit",
    lane: "coding",
    title: "A limit you can explain",
    minutes: 25,
    prompt:
      "Assistant closed.\n\nA public intake endpoint is being scraped. Add a per-IP limit of 10 requests a minute. Implement the in-memory version, and say, before you finish, exactly how it fails when you run two servers.\n\nPrefer a boring structure. Say the complexity and the memory bound.",
    setup: [
      "Sketch the data structure first, in words, then code.",
      "Include what status and body the caller gets when limited.",
    ],
    probes: [
      "A clinic shares one NAT address. Who did you just lock out?",
      "Where does the limit live if the process restarts?",
      "What would you log so you can tell abuse from a partner integration?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "Who is counted",
        strong: "You questioned IP as the identity before defending it.",
      },
      {
        id: "tradeoff",
        label: "Memory now, shared later",
        strong: "You named the in-memory failure and the next store.",
      },
      {
        id: "production",
        label: "The locked-out clinic",
        strong: "You noticed a shared address is a product bug, not only a scale bug.",
      },
      {
        id: "verify",
        label: "The boundary",
        strong: "Request 10 and request 11 are both specified.",
      },
    ],
    debrief: [
      "Fixed window versus sliding window is a fine tradeoff to name. Do not recite both implementations unless they ask.",
      "The product answer may be a key per clinic, with IP as a backstop. That is senior. The class is the counter.",
    ],
  },
  {
    id: "code-intervals",
    lane: "coding",
    title: "Can we take this booking",
    minutes: 30,
    prompt:
      "Assistant closed.\n\nA boat is booked in half-open ranges [start, end). Given existing bookings and a requested window, return whether it can be accepted. Overlapping edges at a single instant do not conflict: one trip may end when the next begins.\n\nWrite the function and three cases: clear overlap, touching edges, and a request that contains an existing booking completely.",
    setup: [
      "Sort or not: say which, and the cost.",
      "Say the function and the three cases. Correctness matters more than syntax polish.",
    ],
    probes: [
      "The list is unsorted and has a thousand bookings. What do you change?",
      "Time zones. What do you store?",
      "Two requests arrive together for the same window. What is missing from this function?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "Half-open ranges",
        strong: "You repeated the touching-edge rule before coding.",
      },
      {
        id: "verify",
        label: "Three cases",
        strong: "Overlap, touch, and containment are all written down.",
      },
      {
        id: "tradeoff",
        label: "The next bottleneck",
        strong: "You know this function is not the concurrency control.",
      },
      {
        id: "communicate",
        label: "A readable check",
        strong: "The condition can be read aloud in one sentence.",
      },
    ],
    debrief: [
      "Containment is the case people miss when they only check start-inside.",
      "The database still needs a constraint or a transaction. Mention it when they ask about two requests. Do not pretend the pure function is the system.",
    ],
  },
  {
    id: "code-cursor-page",
    lane: "coding",
    title: "An audit log that can grow",
    minutes: 25,
    prompt:
      "Assistant closed.\n\nDesign the read API for an audit log of clinical access. It will get large. Offset pagination will skip and repeat rows when new entries arrive.\n\nSpecify the request, the response, and the ordering. Write the query shape in words or SQL. Include the test that proves a new row inserted at the top does not shift page two.",
    setup: [
      "This is still a coding round. The artefact is the contract plus the query, not a speech about databases in general.",
      "Say what the cursor is made of.",
    ],
    probes: [
      "Two events share a timestamp. What is the tie break?",
      "Who is allowed to call this, and what do you redact?",
      "Why not a page number, in one sentence they can repeat to a product manager?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "Order and tie break",
        strong: "The sort is unique, so the cursor cannot land between twins.",
      },
      {
        id: "verify",
        label: "The shift test",
        strong: "You described a concrete insert and the stable page.",
      },
      {
        id: "production",
        label: "Access and redaction",
        strong: "An audit log of clinical access is itself sensitive.",
      },
      {
        id: "tradeoff",
        label: "Why not offset",
        strong: "You can say the failure in plain language.",
      },
    ],
    debrief: [
      "A cursor of (created_at, id) with a strict tuple comparison is the usual boring answer. Boring is the point.",
      "Page numbers are a product convenience. Give them a “load older” model rather than pretending offsets are stable.",
    ],
  },
  {
    id: "design-intake",
    lane: "design",
    title: "Intake the clinician can trust",
    minutes: 35,
    storyId: "joey",
    prompt:
      "Design a clinical intake assistant for a small clinic. Patients talk in their own words. A clinician must leave with a structured summary they are willing to sign.\n\nYou have done a version of this. Treat that as experience you should mark as experience. Where you are inventing the rest, say you are inventing it.\n\nSet the scale yourself: one clinic, a few dozen intakes a day. Do not design for a million users unless they push you there.",
    setup: [
      "First five minutes: users, what is stored, what the model is forbidden to do, and where a human confirms.",
      "Draw nothing unless a sentence fails you. Speak the path of one intake.",
      "Keep Joey’s real constraints. Do not add a diagnosis feature for drama.",
    ],
    probes: [
      "The model is confidently wrong about a medication. What happens to the record?",
      "Context is long by visit four. What do you keep, and what do you drop?",
      "How do you know quality dropped this week?",
      "Where does Model Armor, or any guardrail, sit, and what does it not catch?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "Scale you chose",
        strong: "You set a clinic-sized number and designed to it.",
      },
      {
        id: "tradeoff",
        label: "Draft versus record",
        strong: "The signed note and the model draft are different objects.",
      },
      {
        id: "production",
        label: "Wrong, on purpose",
        strong: "You walked a bad medication through the system.",
      },
      {
        id: "verify",
        label: "How you notice drift",
        strong: "There is a check a human or a set of cases performs, not a vibe.",
      },
    ],
    debrief: [
      "Guardrails filter some inputs and outputs. They do not make an extraction true. Say that line. It is the senior line.",
      "Store the transcript, the draft, the edits a clinician made, and who signed. That edit gap is your evaluation set.",
      "PostHog’s bar applies: mark what you shipped on Joey versus what you would try next.",
    ],
  },
  {
    id: "design-energy",
    lane: "design",
    title: "Advice when one feed is late",
    minutes: 35,
    storyId: "gecko",
    prompt:
      "Design the backend for household energy recommendations. You ingest inverter readings, a tariff, and a weather forecast. Once a day you suggest when to charge a battery and which tariff to look at. You also show an estimated saving.\n\nThe interesting part is a feed being late or wrong. Start there after you have set the user and the fresh-enough rule.",
    setup: [
      "Say which feed you would refuse to call a model without.",
      "Say what you integrated in real life versus what you are designing fresh.",
    ],
    probes: [
      "Octopus is down. What does the household see tonight?",
      "The saving estimate is optimistic. Where is the assumption shown?",
      "You have two workers. How do you avoid double-charging a recommendation job?",
      "What is expensive here, the model or the polling?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "Fresh enough",
        strong: "Each feed has a maximum age and a behaviour when it is older.",
      },
      {
        id: "tradeoff",
        label: "Build versus integrate",
        strong: "You said what you would buy from the tariff provider and what you would compute.",
      },
      {
        id: "production",
        label: "A late feed",
        strong: "The UI and the job both have a defined degraded mode.",
      },
      {
        id: "scope",
        label: "Daily, not realtime",
        strong: "You did not invent a streaming platform for a daily suggestion.",
      },
    ],
    debrief: [
      "A missing tariff should suppress the saving number, not render a stale one in the same style.",
      "Idempotent job identity is (site, local date). Say it.",
      "Cost belongs in the design. A model call per reading is a choice you should reject out loud.",
    ],
  },
  {
    id: "design-notify",
    lane: "design",
    title: "A tablet on home wifi",
    minutes: 35,
    storyId: "reellife",
    prompt:
      "Design notifications for a tablet-first care app. The tablet sits in a home with indifferent wifi. Family and carers need a small number of meaningful prompts, not a feed.\n\nSpend the first third on who is allowed to be prompted, and how you avoid sending the same prompt twice. Then talk about quiet hours. End on what you would build in the first six weeks and what you would leave on a list.",
    setup: [
      "One path: an event inside the product becomes at most one prompt on the tablet.",
      "Mention ReelLife only as experience with the setting. Design this system cleanly.",
    ],
    probes: [
      "The push provider times out after you have sent. Did the carer get it?",
      "A prompt at 2am. Who decided that was allowed?",
      "What do you monitor so you hear about silence, not only errors?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "Who and when",
        strong: "Audience and quiet hours are requirements, not decorations.",
      },
      {
        id: "production",
        label: "At most once",
        strong: "Retries cannot double-prompt, and a timeout is not success.",
      },
      {
        id: "scope",
        label: "Six weeks",
        strong: "You named the first slice and left a real feature out.",
      },
      {
        id: "tradeoff",
        label: "Silence as a signal",
        strong: "You would rather page on a missing heartbeat than on a noisy error rate.",
      },
    ],
    debrief: [
      "Record the intent to send, attempt, and acknowledgement as separate facts.",
      "Quiet hours are a product rule with a clinical exception path. Name who can override.",
      "Six weeks of a senior plan is one channel done properly, not four channels sketched.",
    ],
  },
  {
    id: "design-evals",
    lane: "design",
    title: "How you would score an agent",
    minutes: 35,
    storyId: "mercor",
    prompt:
      "Design an evaluation harness for a coding agent. The agent gets a repo and a task. You need to decide whether a change is production-ready.\n\nUse what you actually did at Mercor as the part you have operated. Be explicit about the part you are extending.\n\nA pass/fail from another model is allowed only as one input. It cannot be the decision.",
    setup: [
      "Define a task, a fixture, and what “pass” means before you talk about runners.",
      "Include a task the agent can game if you score the wrong thing.",
    ],
    probes: [
      "The tests are green and the patch deletes a check. Did it pass?",
      "How do you keep the tasks from leaking into the agent’s context next month?",
      "What did full Pytest coverage not tell you, when you had it?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "Pass means",
        strong: "A pass is a behaviour in the repo, not a fluent explanation.",
      },
      {
        id: "verify",
        label: "A gameable score",
        strong: "You showed a green run that should still fail review.",
      },
      {
        id: "tradeoff",
        label: "Judge model, demoted",
        strong: "Another LLM can hint. It does not sign the result.",
      },
      {
        id: "evidence",
        label: "Mercor, labelled",
        strong: "You separated contract evaluation work from this design.",
      },
    ],
    debrief: [
      "Hidden tests, a lint or typecheck, and a diff review catch different cheats. You want at least two.",
      "Coverage of the harness is not quality of the tasks. Your Mercor story is about that difference. Use it.",
    ],
  },
  {
    id: "design-crm",
    lane: "design",
    title: "Leads that must not double",
    minutes: 30,
    prompt:
      "A booking platform creates a person when they enquire. That person must exist once in a CRM, even though your process will retry and the CRM will time out.\n\nDesign the sync. Talk about identity, the outbox or the job, and what a human sees when the CRM was down for an hour.\n\nYou have done a Zoho sync on a booking platform. Mark that as experience. Do not pretend you remember every field if you do not.",
    setup: [
      "Pick the identity key before the transport.",
      "Draw the failure where the CRM commits and your process does not see the response.",
    ],
    probes: [
      "Both sides now have the lead, and you retry. What happens?",
      "A salesperson edited the CRM record. Do you overwrite it tonight?",
      "How do you replay a day without paging the sales team twice?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "Identity",
        strong: "You chose a key that survives a retry.",
      },
      {
        id: "production",
        label: "The lost response",
        strong: "Commit-then-timeout is the case you designed, not an afterthought.",
      },
      {
        id: "tradeoff",
        label: "Overwrite versus skip",
        strong: "Human edits in the CRM have a rule.",
      },
      {
        id: "scope",
        label: "One object",
        strong: "You synced the lead. You did not redesign the CRM.",
      },
    ],
    debrief: [
      "Store the CRM id against your enquiry id once you learn it. Look up by that pair before you create.",
      "An outbox row with a unique enquiry id makes the retry boring. Boring is the design.",
    ],
  },
  {
    id: "beh-safety",
    lane: "behavioral",
    title: "Safety against the ship date",
    minutes: 12,
    storyId: "joey",
    prompt:
      "Tell me about a time you slowed a ship date because of a risk the model introduced.\n\nUse Joey. Twelve minutes, spoken. They want the disagreement, the person who wanted to ship, what you refused, and what a clinician actually sees.",
    setup: [
      "Facts you may use are in the story bank. Do not add a metric you cannot defend.",
      "Name the other person’s reasonable motive. They were not an obstacle.",
    ],
    probes: [
      "What would have been harmed if you had shipped the earlier version?",
      "What did Model Armor not cover, so you still needed a process?",
      "What did you cut to make the safer version fit?",
    ],
    rubric: [
      {
        id: "evidence",
        label: "A specific risk",
        strong: "The risk is a behaviour of the system, not “AI can be wrong”.",
      },
      {
        id: "ownership",
        label: "Your refusal",
        strong: "There is a sentence you said, or a change you insisted on.",
      },
      {
        id: "tradeoff",
        label: "Their motive",
        strong: "The person who wanted to ship had a reason you can respect.",
      },
      {
        id: "scope",
        label: "What you cut",
        strong: "Safety did not mean boiling the ocean. Something else moved.",
      },
    ],
    debrief: [
      "If you have not lived a sharp version of this conflict, do not invent one. Use the closest real decision, and say it was a decision about guardrails and review rather than a dramatic showdown.",
      "The scar is the interesting part: what you still do not catch automatically.",
    ],
  },
  {
    id: "beh-scope",
    lane: "behavioral",
    title: "What you refused to build",
    minutes: 12,
    storyId: "gecko",
    prompt:
      "Tell me about a time you cut scope. What did you drop, and how did you decide?\n\nUse Gecko or the wider ASquared delivery. The integrator’s temptation is to wrap every API. The senior answer is the integration you postponed, and the user outcome you still protected.",
    setup: [
      "One cut. What remained must still be a product.",
      "If the cut was a client’s idea, say how you put the tradeoff in front of them.",
    ],
    probes: [
      "Who was unhappy, and what did you show them?",
      "What did you integrate instead of building, and what did that cost you later?",
      "How did you know the estimate of savings was honest enough to show?",
    ],
    rubric: [
      {
        id: "scope",
        label: "A real cut",
        strong: "Something named was dropped. “We focused” is not a cut.",
      },
      {
        id: "tradeoff",
        label: "Build versus buy",
        strong: "You can say what you refused to reimplement.",
      },
      {
        id: "evidence",
        label: "The user still served",
        strong: "The remaining slice has a household outcome.",
      },
      {
        id: "ownership",
        label: "How it was decided",
        strong: "A person heard the tradeoff from you.",
      },
    ],
    debrief: [
      "Dover’s scope question is this one. Bring the dropped piece, the decider, and the result.",
      "A savings number without an assumption will be unpicked. Have the assumption or drop the number.",
    ],
  },
  {
    id: "beh-latency",
    lane: "behavioral",
    title: "Down to 500 milliseconds",
    minutes: 12,
    storyId: "latency",
    prompt:
      "Your CV says you cut latency by about 95 percent, to 500ms, with queries and caching. Tell the story as if they have the CV in front of them. They do.\n\nThey will ask what you measured, what you changed, and what got stale. If you remember the shape and not the table names, say that. Do not invent a schema in the room.",
    setup: [
      "Before, after, tool you used to see it, change, risk.",
      "Separate the monolith-to-services move from the latency work if they were not the same change.",
    ],
    probes: [
      "What was the cache key, and what was the TTL?",
      "What request got faster, and what request did you ignore?",
      "How did you know you had not cached a bug?",
    ],
    rubric: [
      {
        id: "evidence",
        label: "Before and after",
        strong: "The measurement method is in the answer, not only the percentage.",
      },
      {
        id: "ownership",
        label: "The change that was yours",
        strong: "A listener knows which edit or index you were responsible for.",
      },
      {
        id: "production",
        label: "Stale data",
        strong: "You named what could be wrong and still fast.",
      },
      {
        id: "communicate",
        label: "No invented schema",
        strong: "Gaps in memory were labelled as gaps.",
      },
    ],
    debrief: [
      "The number is only as strong as the measurement. “It felt faster” will not carry 95 percent.",
      "If the precise query is gone from memory, practice the true sentence: what class of query, what class of cache, what you would measure again.",
    ],
  },
  {
    id: "beh-cicd",
    lane: "behavioral",
    title: "The hour you deleted",
    minutes: 12,
    storyId: "cicd",
    prompt:
      "You took deploys from about an hour to about five minutes. Tell it as an operations story, not a tools list.\n\nWhat was the hour made of, what did you remove, who started trusting the pipeline, and what broke in the first weeks. Docker, EC2, RDS, S3, and CodeCommit can appear. They are not the story.",
    setup: [
      "Keep the claim narrow: pipeline time, not idea-to-customer lead time.",
      "One client context is enough. AQUA is fair game if that is the true one.",
    ],
    probes: [
      "What was the rollback?",
      "What did a developer do differently on a Tuesday?",
      "What did you refuse to automate?",
    ],
    rubric: [
      {
        id: "evidence",
        label: "Where the hour went",
        strong: "The old hour has steps, not a vibe of slowness.",
      },
      {
        id: "ownership",
        label: "What you removed",
        strong: "A manual step died, and you know which one.",
      },
      {
        id: "production",
        label: "The first break",
        strong: "Trust in the pipeline includes the failure you hit after.",
      },
      {
        id: "scope",
        label: "Narrow claim",
        strong: "You did not upgrade five minutes into a transformation narrative.",
      },
    ],
    debrief: [
      "Senior listeners want the social change: who was scared to press the button, and how the button became boring.",
      "A tools list is the mid-level version of this story.",
    ],
  },
  {
    id: "beh-mentor",
    lane: "behavioral",
    title: "Someone who got faster",
    minutes: 12,
    storyId: "mentoring",
    prompt:
      "Tell me about someone you helped grow. Not a philosophy of mentorship. One person, what they could not do, what you changed in review or pairing, and what they did afterwards that they were not doing before.\n\nIf the sharpest true story is an interview you ran, or a doc you wrote at Mercor, use that. Do not promote yourself to their manager.",
    setup: [
      "If no name is appropriate to say, use a role and a timeframe and be honest that you are withholding the name.",
      "The change must be visible in their work.",
    ],
    probes: [
      "What did you stop doing for them?",
      "What feedback landed badly?",
      "How did you decide someone was ready to be interviewed, or to own a service?",
    ],
    rubric: [
      {
        id: "evidence",
        label: "A visible change",
        strong: "Their work changed in a way a third person could see.",
      },
      {
        id: "ownership",
        label: "No false title",
        strong: "The influence is real and the authority is not inflated.",
      },
      {
        id: "tradeoff",
        label: "What you stopped rescuing",
        strong: "You let them carry something you used to carry.",
      },
      {
        id: "communicate",
        label: "A person, not a brand",
        strong: "The story could not be swapped onto any senior CV.",
      },
    ],
    debrief: [
      "“I love mentoring” scores as a zero. The change in their work is the whole answer.",
      "Interviewing candidates counts if you can say what bar you were holding and one mistake in how you held it.",
    ],
  },
  {
    id: "beh-reellife",
    lane: "behavioral",
    title: "The tablet in the house",
    minutes: 12,
    storyId: "reellife",
    prompt:
      "Tell me about a product where the hard part was the setting, not the framework.\n\nUse ReelLife. Who is in the room when the tablet is on, what you made secure, and what a shared monorepo let you do that three repos would have made slower. Twelve minutes, spoken.",
    setup: [
      "The user is a household dealing with dementia care. Do not turn it into a growth story.",
      "If you did not sit with carers, say who brought you the constraint.",
    ],
    probes: [
      "What did authentication have to stop, specifically?",
      "What did you put in the monorepo, and what did you refuse to share?",
      "What fails when the home wifi is indifferent?",
    ],
    rubric: [
      {
        id: "evidence",
        label: "The setting",
        strong: "A listener can picture the tablet and who is around it.",
      },
      {
        id: "ownership",
        label: "What you led",
        strong: "Your part of the backend, auth, or repo shape is clear.",
      },
      {
        id: "tradeoff",
        label: "What you shared",
        strong: "The monorepo has a reason, and a boundary.",
      },
      {
        id: "production",
        label: "Home conditions",
        strong: "Security or reliability shows up as a household problem.",
      },
    ],
    debrief: [
      "Expo is not the story. The trust boundary in a care setting is the story.",
      "If the monorepo answer is only “it was easier”, say what became a single change instead of three.",
    ],
  },
  {
    id: "beh-research",
    lane: "behavioral",
    title: "Research, named as research",
    minutes: 12,
    storyId: "dissertation",
    prompt:
      "Walk me through your dissertation system. The bar is whether you can describe a multi-agent design and then say, unprompted, where it is not a product.\n\nCover the agents, one decision they debated, what the backtest could tell you, and what it could not.",
    setup: [
      "Say “this was research” in the first minute.",
      "No implied fund, no implied live trading, no client.",
    ],
    probes: [
      "When two agents disagreed, who won, and where was that rule written?",
      "What would you refuse to ship from this design into a real portfolio tool?",
      "What did you measure besides a backtest curve?",
    ],
    rubric: [
      {
        id: "evidence",
        label: "A real architecture",
        strong: "The agents have jobs, and the backtest has a purpose.",
      },
      {
        id: "ownership",
        label: "Labelled research",
        strong: "You marked the boundary before they had to ask.",
      },
      {
        id: "tradeoff",
        label: "What you would not ship",
        strong: "There is a piece you like that you would still keep out of production.",
      },
      {
        id: "verify",
        label: "The limit of the backtest",
        strong: "You said what historical replay cannot see.",
      },
    ],
    debrief: [
      "This story helps on AI design rounds only if the label stays on it. The moment it sounds like a shipped trading product, it hurts you.",
      "A disagreement policy between agents is the part worth slowing down for.",
    ],
  },
  {
    id: "beh-mercor",
    lane: "behavioral",
    title: "What you would not call ready",
    minutes: 12,
    storyId: "mercor",
    prompt:
      "You evaluated coding agents against real tasks. Tell me about a result that looked finished and was not production-ready.\n\nWhat did you look at, what failed, and what rule you would still apply when an agent opens a pull request for you.",
    setup: [
      "Contract scope stays contract scope.",
      "Full coverage can be mentioned only alongside an assertion that mattered.",
    ],
    probes: [
      "Did the tests pass? Why was that not enough?",
      "What did you write down so the next reviewer did not relitigate it?",
      "Where do you still let an agent move fast on your current team?",
    ],
    rubric: [
      {
        id: "evidence",
        label: "A specific miss",
        strong: "The failure is a kind of diff, not “AI makes mistakes”.",
      },
      {
        id: "verify",
        label: "Your check",
        strong: "There is a step you performed that a green suite did not.",
      },
      {
        id: "ownership",
        label: "A rule you still use",
        strong: "The story ends in a practice on the current team.",
      },
      {
        id: "communicate",
        label: "Labelled contract",
        strong: "You did not narrate Mercor as a product you owned.",
      },
    ],
    debrief: [
      "This story is how you answer the 2026 question: show me you can work with an agent and still be the engineer.",
      "Bring one concrete reject reason. Style nits do not count.",
    ],
  },
  {
    id: "judge-clinical",
    lane: "judgment",
    title: "The note that writes itself",
    minutes: 15,
    codeLabel: "Pull request",
    code: `@router.post("/intake")
async def save_intake(note: dict):
    raw = llm.complete(note["transcript"])
    data = json.loads(raw)
    db.insert("clinical_notes", data)
    return {"ok": True}
`,
    prompt:
      "You are the senior on this pull request. The author says the happy path works and the clinic wants it this week.\n\nReview it out loud. Lead with what you would block. Then what you would ask. Then what you would allow to ship behind a flag, if anything.",
    setup: [
      "Risk before style. There is no style worth mentioning until the risk is out.",
      "Tie the block to a patient, not to a best-practice poster.",
    ],
    probes: [
      "The model returns valid JSON with a medication the patient never said. Does your review catch that?",
      "What log line would you forbid?",
    ],
    rubric: [
      {
        id: "production",
        label: "Block the write",
        strong: "Unverified model output is not a clinical record.",
      },
      {
        id: "verify",
        label: "Valid is not true",
        strong: "You separated parse success from factual support.",
      },
      {
        id: "scope",
        label: "A shippable slice",
        strong: "You offered a smaller path: draft, review, then store.",
      },
      {
        id: "communicate",
        label: "A review a human can hear",
        strong: "The author would know the next change without feeling ambushed.",
      },
    ],
    debrief: [
      "Also missing, once the risk is named: authentication, a schema, an audit of who saved, and a failure path when the model returns prose.",
      "The senior review does not start with type hints.",
    ],
  },
  {
    id: "judge-webhook",
    lane: "judgment",
    title: "Retries will be generous",
    minutes: 15,
    codeLabel: "Pull request",
    code: `export async function POST(req: Request) {
  const event = await req.json();
  await db.energyReading.create({ data: event });
  await recomputeTariff(event.siteId);
  return Response.json({ ok: true });
}
`,
    prompt:
      "A partner posts meter events and retries when they do not get a 2xx. Review this handler. Say what duplicates, what you would insist on before merge, and what you would not bother nitpicking.",
    setup: [
      "Assume the partner is competent and impatient.",
      "Say the unique key you want.",
    ],
    probes: [
      "The recompute succeeds and the response is lost. What does the partner do?",
      "Events arrive for site A, then an older event for site A. What should the reading table do?",
    ],
    rubric: [
      {
        id: "production",
        label: "Duplicate reads",
        strong: "You blocked unbounded inserts of the same event.",
      },
      {
        id: "verify",
        label: "Signature and schema",
        strong: "You asked how you know this caller is the partner.",
      },
      {
        id: "tradeoff",
        label: "Nits left alone",
        strong: "You named one thing you would not block on.",
      },
      {
        id: "communicate",
        label: "The merge bar",
        strong: "The author has a short list, not a lecture.",
      },
    ],
    debrief: [
      "Unique on the provider event id, verify a signature, validate the body, and make recompute safe to run twice.",
      "Insert-then-recompute needs an order you can explain if recompute fails halfway.",
    ],
  },
  {
    id: "judge-test",
    lane: "judgment",
    title: "A test that cannot fail",
    minutes: 12,
    codeLabel: "Pull request",
    code: `def test_agent_picks_hold(monkeypatch):
    monkeypatch.setattr(agent, "decide", lambda _: "hold")
    assert agent.decide(sample) == "hold"
`,
    prompt:
      "This was added to an evaluation suite so the build stays green. Review it. Say what it proves, what a bad agent can still do, and the replacement you would ask for.",
    setup: [
      "You have written real Pytest around eval pipelines. Review as that person.",
      "Contempt is not a review. Be specific about the fixture you want.",
    ],
    probes: [
      "Is there any world where this test is a reasonable seam?",
      "What would you assert about a rationale, if you assert anything?",
    ],
    rubric: [
      {
        id: "verify",
        label: "It cannot catch a regression",
        strong: "You said the test mocks the unit it claims to test.",
      },
      {
        id: "evidence",
        label: "A replacement",
        strong: "You asked for a fixture and a behaviour, not “more coverage”.",
      },
      {
        id: "tradeoff",
        label: "The seam, fairly",
        strong: "You know when a mock belongs at a boundary.",
      },
      {
        id: "communicate",
        label: "Usable comment",
        strong: "The author can rewrite the test from your note.",
      },
    ],
    debrief: [
      "Mock the market data or the clock, not the decision. Assert on the recommendation and on a reason that cites the fixture.",
      "Coverage going up because of this test is a reason to reject it, not to merge it.",
    ],
  },
  {
    id: "judge-auth",
    lane: "judgment",
    title: "The user id in the body",
    minutes: 15,
    codeLabel: "Pull request",
    code: `export async function updateSite(
  siteId: string,
  userId: string,
  patch: object,
) {
  await db.site.update({ where: { id: siteId }, data: patch });
}
`,
    prompt:
      "This server action ships tonight unless you stop it. Review it as the person who has built authentication for a care product and an energy product. Say the attack, the data you would refuse to accept in patch, and the test that should exist.",
    setup: [
      "Lead with who can call this, not with typing style.",
      "object is part of the bug. Say why.",
    ],
    probes: [
      "The caller is logged in as a carer. Which sites may they touch?",
      "What field in patch would you be most unhappy to see?",
    ],
    rubric: [
      {
        id: "production",
        label: "The attack",
        strong: "You described reading or writing someone else’s site, and mass assignment.",
      },
      {
        id: "verify",
        label: "The test",
        strong: "A test calls as user A and targets user B’s site.",
      },
      {
        id: "scope",
        label: "Allowed fields",
        strong: "You named an allowlist rather than a ban on one bad key.",
      },
      {
        id: "communicate",
        label: "Stop tonight",
        strong: "The author knows this does not ship.",
      },
    ],
    debrief: [
      "Identity comes from the session. The body’s user id is ignored or treated as hostile.",
      "patch: object updates whatever the client sends, including owner id, if the schema allows it. Validate a named type.",
    ],
  },
  {
    id: "judge-cache",
    lane: "judgment",
    title: "Forever, including the failure",
    minutes: 12,
    codeLabel: "Pull request",
    code: `const cache = new Map<string, Promise<Tariff>>();

export function getTariff(siteId: string) {
  if (!cache.has(siteId)) {
    cache.set(siteId, fetchTariff(siteId));
  }
  return cache.get(siteId)!;
}
`,
    prompt:
      "This cache was added because tariff fetches were slow. Review it. Say what is cached besides a tariff, how long it lives, and the production symptom you would expect a week later.",
    setup: [
      "Trace one rejection and one successful tariff that later changes.",
      "Offer a small replacement, not a platform.",
    ],
    probes: [
      "Two callers miss together. How many fetches do you want?",
      "What is the bound on the map?",
    ],
    rubric: [
      {
        id: "production",
        label: "The cached failure",
        strong: "A rejected promise stays in the map and fails until restart.",
      },
      {
        id: "tradeoff",
        label: "Freshness",
        strong: "You put a lifetime on a tariff, because tariffs change.",
      },
      {
        id: "verify",
        label: "The week-later symptom",
        strong: "You named a household seeing a dead or stale price.",
      },
      {
        id: "scope",
        label: "A small replacement",
        strong: "TTL, in-flight sharing, and no cache on rejection. Not a new service.",
      },
    ],
    debrief: [
      "Sharing one in-flight promise is a feature. Keeping it forever is the bug. Split those in the review so you do not sound like you hate caching.",
      "Bound the map. A process that lives for a month should not remember every site it has ever seen.",
    ],
  },
  {
    id: "agent-retries",
    lane: "agents",
    title: "Narrate the working session",
    minutes: 20,
    prompt:
      "DoorDash-shaped round, compressed. You are on a shared screen, in your own editor, assistant allowed. The repo is a small service that records order status. The task: make partner retries safe so the same status event does not apply twice.\n\nYou will not build it in this app. You will narrate the session.\n\nWrite, in order: how you orient for the first five minutes, the task you hand the agent, the check you run yourself, the line you will reject even if the tests are green, and the moment you stop and explain rather than start a second feature.",
    setup: [
      "Speak it as if the interviewer can see a screen. Short sentences.",
      "Finishing is not the score. A tight loop is the score. Velocity still matters, so your plan should fit twenty minutes, not an afternoon.",
    ],
    probes: [
      "The agent rewrites the repository layout. What do you say?",
      "Which test did you already have in your head before you prompted?",
    ],
    rubric: [
      {
        id: "clarify",
        label: "Orient first",
        strong: "You read the existing write path before you delegated.",
      },
      {
        id: "verify",
        label: "Your check",
        strong: "There is a test or a command you would run with your own hands.",
      },
      {
        id: "scope",
        label: "You stop",
        strong: "A second feature is explicitly out of the session.",
      },
      {
        id: "ownership",
        label: "The line you reject",
        strong: "You named a plausible green diff you would still revert.",
      },
    ],
    debrief: [
      "A strong narration sounds like: I want the unique key on the partner event, I will ask for a failing test first, I will read the migration, I will not accept a handler that catches errors and returns 200.",
      "Cerebras’s bar: you can explain, change, and debug the result. Plan those three, not a prompt aesthetic.",
    ],
  },
  {
    id: "agent-stop",
    lane: "agents",
    title: "Say stop out loud",
    minutes: 15,
    prompt:
      "The agent has a green diff and wants to keep going. It proposes rewriting the module, adding a queue, and “cleaning up” unrelated files.\n\nPractice the stop. Out loud, in under a minute: what you will keep, what you will revert, and the next instruction you give so it does not wander.\n\nThen say the review you would leave on the part you kept.",
    setup: [
      "The stop should sound calm. You are the engineer, not a passenger.",
      "Pick a module you actually know: a FastAPI route, a Next server action, or a webhook.",
    ],
    probes: [
      "The interviewer says the extra refactor looks nicer. Do you take it?",
      "What do you verify on the part you kept, in one command?",
    ],
    rubric: [
      {
        id: "scope",
        label: "A clean stop",
        strong: "The extra rewrite is declined in a sentence.",
      },
      {
        id: "ownership",
        label: "You steer",
        strong: "The next instruction is narrower than the agent’s plan.",
      },
      {
        id: "verify",
        label: "Review the keep",
        strong: "The kept diff still gets a real check.",
      },
      {
        id: "communicate",
        label: "Calm",
        strong: "You did not apologise for limiting the tool.",
      },
    ],
    debrief: [
      "Elicit’s failure mode is feeding the spec to an agent and hoping. The stop is the skill.",
      "Nicer is not the bar. Smaller and understood is the bar, unless they change the task.",
    ],
  },
  {
    id: "agent-prototype",
    lane: "agents",
    title: "What the demo is allowed to fake",
    minutes: 20,
    storyId: "joey",
    prompt:
      "Applied-shaped second half. You have just designed clinical intake. You now have two hours and any model you want to build a prototype you will demo.\n\nPlan the two hours. What is real in the demo, what is a fixture, what you will click, and the sentence you will say about what is not production.\n\nThen list the three checks you run before you walk over to the panel.",
    setup: [
      "A prototype may fake the model with a recorded transcript. It may not fake the confirmation step, or the point of the design disappears.",
      "Say what you would not let the agent generate unattended.",
    ],
    probes: [
      "The demo breaks on the medication example. What do you do in the room?",
      "What would you refuse to imply is ready for a clinic?",
    ],
    rubric: [
      {
        id: "scope",
        label: "A two-hour cut",
        strong: "The demo path is one transcript, one draft, one confirmation.",
      },
      {
        id: "communicate",
        label: "Honest fake",
        strong: "You can say what is fixture without being asked.",
      },
      {
        id: "verify",
        label: "Three checks",
        strong: "The checks match the risk, not a generic lint ritual.",
      },
      {
        id: "production",
        label: "The not-ready sentence",
        strong: "A clinician could not mistake the prototype for a signed record.",
      },
    ],
    debrief: [
      "Panels remember the sentence about what you would do differently more than the polish of the UI.",
      "If the demo breaks, narrate the check you would run. Do not pretend it worked.",
    ],
  },
  {
    id: "agent-checklist",
    lane: "agents",
    title: "Before you say yes to the diff",
    minutes: 15,
    prompt:
      "An agent opened a pull request on a service you own. The description is fluent. Tests are green. Write the checklist you run before you approve, in the order you run it.\n\nThen apply it, in words, to a diff that adds a new write endpoint and a migration. You do not have the diff. Say which questions you ask the diff anyway.",
    setup: [
      "Eight items is already a lot. Order them so the dangerous ones are first.",
      "Include one item a lint rule cannot see.",
    ],
    probes: [
      "Which item is cheapest and should be first?",
      "Which item requires you to run the service?",
    ],
    rubric: [
      {
        id: "verify",
        label: "Ordered checks",
        strong: "Behaviour and data come before formatting.",
      },
      {
        id: "production",
        label: "Migration and auth",
        strong: "Both are on the list without being prompted.",
      },
      {
        id: "scope",
        label: "Short enough to use",
        strong: "You would actually run this on a Thursday.",
      },
      {
        id: "ownership",
        label: "You remain the reviewer",
        strong: "Nothing on the list is “the agent said it was fine”.",
      },
    ],
    debrief: [
      "A usable order: what it does, who can call it, what it writes, how it fails, how you tested it, what the migration locks, what it logs, then style.",
      "Green tests move the diff into review. They are not the review.",
    ],
  },
  {
    id: "demo-intake",
    lane: "demo",
    title: "Demo the intake, then revise it",
    minutes: 12,
    storyId: "joey",
    prompt:
      "Six minutes. Demo the clinical intake design as if a panel can see it. One patient, one transcript, the draft, the confirmation, the stored record.\n\nThen three minutes: what you would do differently, and what you would not pretend is done.\n\nUse your real Joey experience where it is real.",
    setup: [
      "No slides. Speak the clicks.",
      "The revision is not a new feature list. It is a correction.",
    ],
    probes: [
      "What did the clinician change in the draft, and do you keep that?",
      "What is the first thing that pages you?",
    ],
    rubric: [
      {
        id: "communicate",
        label: "A path they can see",
        strong: "The panel could repeat the flow.",
      },
      {
        id: "evidence",
        label: "Real versus extended",
        strong: "You marked what Joey already does.",
      },
      {
        id: "ownership",
        label: "A real revision",
        strong: "The “differently” is specific and a little uncomfortable.",
      },
      {
        id: "production",
        label: "Not done",
        strong: "You named a production gap without being pushed.",
      },
    ],
    debrief: [
      "Applied’s demo is graded on the decisions and the revision, not on a tour of components.",
      "If the revision is “add more tests”, say which case.",
    ],
  },
  {
    id: "demo-deep",
    lane: "demo",
    title: "Project deep dive",
    minutes: 14,
    prompt:
      "Senior loops often include a deep dive on a project you choose. Pick one from the story bank you have not told this week.\n\nStructure, spoken: the setting in four sentences, the decision, the alternative you rejected, the result you can defend, the scar.\n\nIf you cannot fill the alternative, the story is not ready. Choose another.",
    setup: [
      "Open the story bank only to check facts, not to read a script.",
      "Stay inside fourteen minutes including one probe you ask yourself.",
    ],
    probes: [
      "What would a staff engineer have done that you did not?",
      "What did you learn that changed how you review now?",
    ],
    rubric: [
      {
        id: "evidence",
        label: "Defensible result",
        strong: "The result is a change someone could check, or you labelled the gap.",
      },
      {
        id: "tradeoff",
        label: "A rejected alternative",
        strong: "The other path is real, and you know its advantage.",
      },
      {
        id: "ownership",
        label: "The scar",
        strong: "Something you would not repeat is named.",
      },
      {
        id: "communicate",
        label: "One project",
        strong: "You did not tour your employment history.",
      },
    ],
    debrief: [
      "The alternative is what separates a deep dive from a status update.",
      "A scar without self-pity is the senior tone. Blame of a client is not.",
    ],
  },
  {
    id: "demo-ninety",
    lane: "demo",
    title: "Ninety seconds, cold",
    minutes: 10,
    prompt:
      "Pick the story you least want to be asked. Tell it in ninety seconds, cold, with no notes in front of you.\n\nThen play the recording. Listen for a number you cannot defend or a “we” that should have been an “I”. Say only the repaired sentences.",
    setup: [
      "Cover the timer with the ninety-second mark.",
      "One repair pass. Do not grind it into a script.",
    ],
    probes: [
      "What did you personally do?",
      "What is the number, and how was it measured?",
    ],
    rubric: [
      {
        id: "communicate",
        label: "Ninety seconds",
        strong: "You finished inside the time and the story was complete.",
      },
      {
        id: "ownership",
        label: "I, where it was you",
        strong: "The decision has a person.",
      },
      {
        id: "evidence",
        label: "No orphan numbers",
        strong: "Every figure is one you can source, or it is gone.",
      },
      {
        id: "scope",
        label: "One scar or cut",
        strong: "Even the short version has a judgment in it.",
      },
    ],
    debrief: [
      "The ninety-second form is the one you will actually get after a warm-up question. The twelve-minute form is a luxury.",
      "Repaired sentences should be few. If you rewrote the whole story, you were scripting.",
    ],
  },
];

const byId = new Map(drills.map((drill) => [drill.id, drill]));

export function getDrill(id: string): Drill | undefined {
  return byId.get(id);
}

export function drillsInLane(lane: Drill["lane"]): Drill[] {
  return drills.filter((drill) => drill.lane === lane);
}
