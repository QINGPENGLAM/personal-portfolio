import { projectSchema } from './schemas'

export const projects = projectSchema.array().parse([
  {
    "id": "taskr-ai-planner",
    "slug": "taskr-ai-planner",
    "title": "Taskr AI Planning Assistant",
    "course": "EECS 498-016 \u00b7 Hackathon 1 \u00b7 University of Michigan",
    "shortDescription": "A terminal AI assistant that helps negotiate a realistic day, searches tasks and calendar events, and asks permission before making changes.",
    "fullOverview": "Built for EECS 498-016 Hackathon 1 on top of a course-provided Taskr application. The starter supplied task storage, calendar operations, conflict checks, a CLI, and a model-call interface. My implementation added AI categorization and a conversational planning assistant: it retrieves relevant records, discusses tradeoffs, and executes approved task or calendar changes. This page describes the Hackathon 1 work; course source is not published here.",
    "problem": "Turn an overloaded day into a feasible plan while keeping the user in control of changes and preserving unresolved work.",
    "role": "Developer \u00b7 AI integration",
    "directContributions": [
      "Implemented a fixed categorization workflow that validates model-returned task identities and categories before saving changes.",
      "Built a tool-calling assistant with filtered task and calendar retrieval instead of placing the complete task history in every model request.",
      "Implemented a shared Python approval gate for task and calendar writes, including denial feedback and an explicit bypass mode.",
      "Preserved conversation history across follow-up messages and returned actual tool errors to the model for recovery.",
      "Added a ten-round limit per user turn, one retry for model-call failures, and fake-model regression tests for assistant behavior."
    ],
    "technicalChallenges": [
      "Planning within a bounded model context",
      "Enforcing permission independently of model instructions",
      "Recovering from failed or denied changes"
    ],
    "solutions": [
      "Filtered retrieval through Python tools",
      "Central approval gate before store writes",
      "Tool-result feedback and bounded execution"
    ],
    "architecture": [
      "Terminal CLI and persistent conversation history",
      "Python-controlled model/tool loop and permission gate",
      "Course-provided Taskr storage and calendar foundation"
    ],
    "measurableResults": [
      "Ten model rounds maximum per user turn"
    ],
    "focusAreas": [
      "AI agents",
      "Human-in-the-loop systems"
    ],
    "technologies": [
      "Python",
      "LLM tool calling",
      "JSON",
      "iCalendar",
      "unittest"
    ],
    "screenshots": [],
    "githubUrl": null,
    "liveDemoUrl": null,
    "status": "completed",
    "date": "Hackathon 1",
    "landmark": {
      "type": "AI planning assistant",
      "position": [
        -2,
        0,
        8
      ],
      "cameraOffset": [
        4.5,
        3.5,
        5.2
      ],
      "accent": "#79d7b7"
    },
    "placeholders": []
  },
  {
    "id": "where-on-the-map",
    "slug": "where-on-the-map",
    "title": "Where on the Map?",
    "course": "EECS 498-008 \u00b7 Project 2 \u00b7 University of Michigan",
    "shortDescription": "A native iOS city-guessing game combining streamed AI hints, map interaction, and authorization before revealing the answer on the map.",
    "fullOverview": "Built as EECS 498-008 Project 2, extending the course tutorial architecture with a mystery-city game. A SwiftUI client exchanges streamed messages and tool results with a Python/Starlette backend. The model selects a city and judges guesses; application state tracks the round and guards map actions. This case study covers the project2 implementation, rather than the separate llmVec tutorial branch. It is a course-project overview with no public source or hosted demo linked.",
    "problem": "Coordinate model-driven gameplay, native map controls, and user authorization without letting stale responses or an unfinished action change the current round.",
    "role": "Developer \u00b7 iOS and backend integration",
    "directContributions": [
      "Extended the tutorial app with mystery-city selection, hints, guess handling, round state, and replay behavior.",
      "Integrated game-state reporting and map-recentering tools with the streamed conversation flow.",
      "Guarded map movement with the current winning action and a valid authorization ticket; giving up does not authorize map movement.",
      "Integrated the tutorial Google sign-in and protected ticket flow into winning map actions.",
      "Implemented app-scoped conversation clearing, a confirmation dialog, and reset to an idle game state.",
      "Added backend and native tool checks covering game state, clearing, and map-action behavior."
    ],
    "technicalChallenges": [
      "Synchronizing streamed model output with native game state",
      "Restricting map movement to an authorized current win",
      "Resetting a round without applying stale work"
    ],
    "solutions": [
      "Action identities and staged game-state reports",
      "Ticket checks tied to the current winning action",
      "Confirmed server clearing and explicit client reset"
    ],
    "architecture": [
      "SwiftUI and MapKit client extending the course tutorials",
      "Python/Starlette streaming backend with SQLite conversation records",
      "Model-selected city and game-state tools",
      "Google sign-in and protected authorization tickets"
    ],
    "measurableResults": [
      "Native game flow with guarded map actions"
    ],
    "focusAreas": [
      "AI agents",
      "Mobile development",
      "Human-in-the-loop systems"
    ],
    "technologies": [
      "Swift",
      "SwiftUI",
      "MapKit",
      "Python",
      "Starlette",
      "SQLite",
      "Server-Sent Events"
    ],
    "screenshots": [],
    "githubUrl": null,
    "liveDemoUrl": null,
    "status": "completed",
    "date": "Project 2 \u00b7 Fall 2026",
    "landmark": {
      "type": "AI map game",
      "position": [
        3,
        0,
        9
      ],
      "cameraOffset": [
        4.5,
        3.5,
        5.2
      ],
      "accent": "#74b9ff"
    },
    "placeholders": []
  },

  {
    "id": "personal-ai-assistant-platform",
    "slug": "personal-ai-assistant-platform",
    "title": "Personal AI Assistant Platform",
    "shortDescription": "A browser-based platform for private AI assistants with persistent chat, workspace files, and scheduled work.",
    "fullOverview": "Built for EECS 498-016 Hackathon 2, this full-stack platform lets users create named assistants, chat with them, browse their workspace files, and schedule tasks. Each assistant runs Codex app server in its own Docker container, coordinated by a Python/FastAPI backend with SQLite persistence. The public repository is a separate source snapshot of my implementation; the preview shows the local simulated runtime, not a deployed AI service.",
    "problem": "Users need an inspectable place for AI assistants to work over time, with clear ownership, durable files and conversations, and visible control over scheduled or interrupted work.",
    "role": "Developer",
    "directContributions": [
      "Built account and assistant management, persistent chat, workspace browsing, and scheduling across a React UI and FastAPI backend.",
      "Integrated the Python Codex SDK with per-assistant containers, streamed run activity, and Stop/Continue controls.",
      "Exposed backend MCP scheduling tools so agents can create jobs that users can inspect in the browser.",
      "Implemented ownership checks, durable run queues and events, file-path controls, and automated regression coverage."
    ],
    "technicalChallenges": [
      "Keeping account data and assistant workspaces separate",
      "Preserving conversations and queued work across interruptions",
      "Stopping agent commands and making cleanup visible",
      "Coordinating user-created and agent-created schedules"
    ],
    "solutions": [
      "Server-side ownership checks and scoped workspace access",
      "SQLite-backed runs, events, schedules, and saved history",
      "Explicit pause, interrupt, and container cleanup lifecycle",
      "Shared job service used by the browser API and agent MCP tools"
    ],
    "architecture": [
      "React and TypeScript browser UI",
      "Python/FastAPI API and ownership checks",
      "SQLite persistence and durable run/event records",
      "Per-assistant Docker containers running Codex app server",
      "Backend scheduler, run queue, and MCP scheduling tools"
    ],
    "measurableResults": [
      "303 backend tests passed in the public-copy verification",
      "3 frontend unit tests passed",
      "24 simulated desktop/mobile browser cases passed"
    ],
    "focusAreas": [
      "AI systems",
      "Backend",
      "Infrastructure",
      "Reliability"
    ],
    "technologies": [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "SQLite",
      "Docker",
      "Codex app server",
      "MCP",
      "Playwright"
    ],
    "screenshots": [
      "/project-previews/personal-ai-assistant-platform.webp"
    ],
    "screenshotAlt": "Personal AI Assistant Platform chat, workspace, and scheduling interface using simulated local test data.",
    "githubUrl": "https://github.com/QINGPENGLAM/personal-ai-assistant-platform",
    "liveDemoUrl": null,
    "status": "completed",
    "date": "November 2026",
    "landmark": {
      "type": "Assistant workspace",
      "position": [
        -12,
        0,
        5
      ],
      "cameraOffset": [
        4.8,
        3.8,
        5.8
      ],
      "accent": "#68d5c2"
    },
    "caseStudy": {
      "audience": "People who want a private assistant workspace with durable conversations, inspectable files, and scheduled tasks.",
      "constraints": [
        "The runtime uses Codex app server through the Python SDK.",
        "Users must not access another account’s assistants, jobs, runs, or files.",
        "Chat and scheduled jobs share an explicit run lifecycle with visible failures and Stop controls.",
        "The real runtime requires the supported Linux/Docker/XFS environment; the browser demo is simulated."
      ],
      "architectureNodes": [
        {
          "id": "browser",
          "label": "React workspace",
          "responsibility": "Presents accounts, assistants, chat, activity, files, and jobs.",
          "kind": "interface"
        },
        {
          "id": "api",
          "label": "FastAPI backend",
          "responsibility": "Authenticates requests, verifies ownership, and coordinates assistant services.",
          "kind": "service"
        },
        {
          "id": "sqlite",
          "label": "SQLite state",
          "responsibility": "Persists accounts, assistants, runs, events, and job schedules.",
          "kind": "data"
        },
        {
          "id": "scheduler",
          "label": "Scheduler and run queue",
          "responsibility": "Turns due jobs and chat requests into serialized assistant runs.",
          "kind": "worker"
        },
        {
          "id": "runtime",
          "label": "Containerized Codex app server",
          "responsibility": "Executes assistant turns in a per-assistant Docker workspace.",
          "kind": "model"
        },
        {
          "id": "mcp",
          "label": "MCP scheduling tools",
          "responsibility": "Allows an agent to create and inspect jobs through the backend job service.",
          "kind": "control"
        }
      ],
      "architectureEdges": [
        {
          "source": "browser",
          "target": "api",
          "label": "Authenticated browser requests"
        },
        {
          "source": "api",
          "target": "sqlite",
          "label": "Persist state and run events"
        },
        {
          "source": "api",
          "target": "scheduler",
          "label": "Queue chat and scheduled work"
        },
        {
          "source": "scheduler",
          "target": "runtime",
          "label": "Start and manage a turn"
        },
        {
          "source": "runtime",
          "target": "mcp",
          "label": "Agent scheduling calls"
        },
        {
          "source": "mcp",
          "target": "api",
          "label": "Scoped job operations"
        }
      ],
      "requestFlow": [
        "browser",
        "api",
        "sqlite",
        "scheduler",
        "runtime",
        "mcp"
      ],
      "decisions": [
        {
          "challenge": "A conversation can outlive a browser tab.",
          "decision": "Persist runs and ordered activity events in SQLite, and reconnect the UI to saved state.",
          "tradeoff": "Requires explicit replay, deduplication, and terminal-state handling.",
          "outcome": "The browser can reload and inspect existing chat, files, and run results."
        },
        {
          "challenge": "Agents and users both need to schedule work.",
          "decision": "Use a common job service with browser endpoints and backend MCP tools.",
          "tradeoff": "Tool calls need their own scoped authorization and run context.",
          "outcome": "Agent-created jobs are visible through the same browser job interface."
        },
        {
          "challenge": "An interrupt alone may leave a running command behind.",
          "decision": "Coordinate interrupt, pause state, and container cleanup rather than relying only on a UI cancel action.",
          "tradeoff": "Cleanup failures and uncertain states must be surfaced and can block subsequent work.",
          "outcome": "Stop and continuation behavior has regression coverage and a recorded manual live check."
        }
      ],
      "testing": [
        "Fresh public-copy verification: 303 backend tests and Ruff passed without real model calls.",
        "Fresh frontend verification: 3 unit tests, TypeScript/Vite build, and 24 simulated desktop/mobile browser cases passed.",
        "The original project records manual live acceptance for registration, assistant creation, real chat/file creation, persistence after reload, Stop preventing delayed writes, and an agent-created scheduled job.",
        "The full automated real-runtime suite is incomplete; check-project.sh --real deliberately exits 2. A simulated test pass does not certify Docker/XFS behavior or model availability."
      ],
      "reflection": {
        "learned": "An assistant platform needs durable state, observable execution, ownership enforcement, and explicit cleanup as much as it needs a model integration.",
        "next": []
      }
    },
    "placeholders": []
  },
  {
    id: 'devdoctor',
    slug: 'devdoctor',
    title: 'DevDoctor',
    shortDescription: 'A multi-tenant platform that turns software failures into diagnosed, validated, human-approved fixes.',
    fullOverview:
      'DevDoctor connects incident sources to an AI-assisted remediation workflow: failures are clustered, diagnoses are generated, candidate patches are tested in sandboxes, and approved changes become draft pull or merge requests.',
    problem: 'Engineering teams need a safer, traceable path from noisy failures to proposed fixes without bypassing human review.',
    role: 'Architect and developer',
    directContributions: [
      'Designed and built the multi-tenant incident-to-remediation workflow.',
      'Implemented ML lifecycle, serving, security, worker reliability, and recovery controls.',
      'Built an automated test suite covering the platform workflows.',
    ],
    technicalChallenges: ['Tenant isolation', 'Safe automated patching', 'Model serving reliability', 'Human approval boundaries'],
    solutions: ['PostgreSQL row-level security', 'Sandbox-validated patches', 'OIDC/SCIM access control', 'Durable workers and encrypted recovery'],
    architecture: ['FastAPI application layer', 'PostgreSQL persistence and tenant security', 'MLflow model lifecycle', 'Ray Serve inference', 'Containerized workers'],
    measurableResults: ['260+ automated tests', 'Integrates Sentry, GitHub, and GitLab failure sources'],
    focusAreas: ['AI systems', 'Backend', 'Infrastructure', 'Reliability'],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Ray Serve', 'MLflow', 'Docker'],
    screenshots: [],
    githubUrl: null,
    liveDemoUrl: null,
    status: 'active',
    date: 'June 2026 - Present',
    landmark: { type: 'Distributed AI core', position: [-5.2, 0, -0.8], cameraOffset: [4.8, 3.8, 5.8], accent: '#8f7cff' },
    caseStudy: {
      audience: 'Software teams that need a traceable path from incident signals to reviewed remediation proposals.',
      constraints: [
        'Tenant data and operations must remain isolated.',
        'Generated patches must not bypass sandbox validation or human approval.',
        'Long-running diagnosis and validation work must survive worker interruption.',
        'Model evaluation and serving need explicit lifecycle controls.',
      ],
      architectureNodes: [
        { id: 'sources', label: 'Failure sources', responsibility: 'Collects error and pipeline signals from Sentry, GitHub, and GitLab.', kind: 'source' },
        { id: 'api', label: 'FastAPI control plane', responsibility: 'Validates requests, enforces tenant context, and coordinates incident workflows.', kind: 'interface' },
        { id: 'incidents', label: 'Incident engine', responsibility: 'Clusters related failures and prepares diagnosis context.', kind: 'service' },
        { id: 'inference', label: 'Ray Serve inference', responsibility: 'Runs monitored model inference behind a controlled serving layer.', kind: 'model' },
        { id: 'mlflow', label: 'MLflow lifecycle', responsibility: 'Tracks model versions and evaluation evidence.', kind: 'control' },
        { id: 'postgres', label: 'PostgreSQL + RLS', responsibility: 'Stores workflow state while enforcing row-level tenant isolation.', kind: 'data' },
        { id: 'sandbox', label: 'Sandbox worker', responsibility: 'Generates and validates candidate changes in isolated execution.', kind: 'worker' },
        { id: 'approval', label: 'Human approval gate', responsibility: 'Requires an explicit review decision before any repository proposal.', kind: 'control' },
        { id: 'repository', label: 'Draft PR / MR', responsibility: 'Publishes an approved candidate as a reviewable draft change.', kind: 'destination' },
      ],
      architectureEdges: [
        { source: 'sources', target: 'api', label: 'failure event' },
        { source: 'api', target: 'incidents', label: 'validated tenant request' },
        { source: 'incidents', target: 'inference', label: 'diagnosis context' },
        { source: 'inference', target: 'sandbox', label: 'candidate remediation' },
        { source: 'sandbox', target: 'approval', label: 'validated patch' },
        { source: 'approval', target: 'repository', label: 'approved proposal' },
        { source: 'api', target: 'postgres', label: 'durable workflow state' },
        { source: 'mlflow', target: 'inference', label: 'versioned model' },
      ],
      requestFlow: ['sources', 'api', 'incidents', 'inference', 'sandbox', 'approval', 'repository'],
      decisions: [
        { challenge: 'Safe automation', decision: 'Keep sandbox validation and human approval as explicit workflow gates.', tradeoff: 'The process takes longer than fully automatic patching.', outcome: 'Repository changes remain reviewable Draft PRs or MRs instead of unreviewed writes.' },
        { challenge: 'Tenant isolation', decision: 'Enforce tenant boundaries in PostgreSQL with row-level security.', tradeoff: 'Authorization rules become part of the data model and require disciplined testing.', outcome: 'Tenant-scoped data access is enforced at the persistence layer.' },
        { challenge: 'Model operations', decision: 'Separate model lifecycle tracking in MLflow from serving in Ray Serve.', tradeoff: 'The platform operates more components than a single-process prototype.', outcome: 'Model versions, evaluation, autoscaling, and monitored inference have distinct responsibilities.' },
        { challenge: 'Workflow recovery', decision: 'Use durable workers and encrypted recovery controls for long-running work.', tradeoff: 'Recovery state and operational controls add implementation complexity.', outcome: 'Interrupted remediation workflows have an explicit recovery path.' },
      ],
      testing: [
        'The platform includes 260+ automated tests across its workflows.',
        'Candidate patches pass sandbox validation before they reach the approval gate.',
        'Access and recovery controls are treated as testable platform behavior, not documentation-only promises.',
      ],
      reflection: {
        learned: 'AI remediation becomes credible when safety boundaries, model lifecycle, tenant isolation, and recovery are designed as first-class product behavior.',
        next: [],
      },
    },
    placeholders: [],
  },
  {
    id: 'immich-ai-photo-search',
    slug: 'immich-ai-photo-search',
    title: 'Immich AI Photo Search',
    shortDescription: 'A full-stack photo intelligence platform for captioning, metadata extraction, and hybrid semantic search.',
    fullOverview:
      'The platform transforms uploaded media into a searchable knowledge base using vision-generated captions, semantic embeddings, EXIF metadata, and hybrid vector-keyword retrieval.',
    problem: 'Personal photo collections are difficult to search when filenames and folders do not describe the people, places, and events inside images.',
    role: 'Architect and developer',
    directContributions: [
      'Designed the asynchronous upload, conversion, indexing, and retrieval flow.',
      'Implemented automatic HEIC conversion, resumable AI indexing, graceful model fallbacks, and duplicate controls.',
      'Validated compatibility and recovery behavior against a mixed-image test set.',
    ],
    technicalChallenges: ['HEIC compatibility', 'Long-running indexing work', 'Model availability', 'Duplicate uploads'],
    solutions: ['Automatic conversion', 'Resumable asynchronous jobs', 'Graceful fallback paths', 'SHA-256 idempotency controls'],
    architecture: ['Node.js and Express application', 'Transformers.js vision pipeline', 'EXIF metadata extraction', 'Hybrid vector and keyword retrieval'],
    measurableResults: ['Recovered all 14 failed assets in a 19-image compatibility test', 'SHA-256 controls prevent duplicate ingestion'],
    focusAreas: ['AI systems', 'Full stack', 'Search', 'Reliability'],
    technologies: ['Node.js', 'Express', 'Transformers.js', 'Vector Search', 'EXIF', 'SHA-256'],
    screenshots: ['/project-previews/private-album-ai-search.svg'],
    githubUrl: 'https://github.com/QINGPENGLAM/project-0006-immich-ai-photo-search-mvp',
    liveDemoUrl: 'https://qingpenglam.github.io/project-0006-immich-ai-photo-search-mvp/',
    status: 'completed',
    date: 'Feb. 2026 - May 2026',
    landmark: { type: 'Search observatory', position: [-10.7, 0, -0.5], cameraOffset: [4.5, 3.5, 5.2], accent: '#43d9d0' },
    caseStudy: {
      audience: 'People who want to find photos by their visual content instead of relying on filenames and folders.',
      constraints: [
        'Mixed media collections include HEIC files that browser and model tooling may not accept directly.',
        'Vision indexing is long-running and must resume safely after interruption.',
        'Search must remain useful when an AI model is temporarily unavailable.',
        'Repeated uploads must not create duplicate indexed assets.',
      ],
      architectureNodes: [
        { id: 'client', label: 'Upload + search UI', responsibility: 'Accepts media and turns natural search intent into API requests.', kind: 'interface' },
        { id: 'express', label: 'Express API', responsibility: 'Coordinates upload, metadata, indexing, search, and deletion workflows.', kind: 'service' },
        { id: 'dedupe', label: 'SHA-256 gate', responsibility: 'Detects duplicate media before repeated processing.', kind: 'control' },
        { id: 'conversion', label: 'HEIC conversion', responsibility: 'Creates a compatible representation when source media needs conversion.', kind: 'worker' },
        { id: 'vision', label: 'Transformers.js', responsibility: 'Generates captions and semantic embeddings from compatible images.', kind: 'model' },
        { id: 'exif', label: 'EXIF extraction', responsibility: 'Preserves useful capture metadata alongside AI-generated meaning.', kind: 'worker' },
        { id: 'index', label: 'Hybrid search index', responsibility: 'Combines vector similarity with keyword and metadata retrieval.', kind: 'data' },
        { id: 'results', label: 'Search results', responsibility: 'Returns ranked, inspectable photo matches to the user.', kind: 'destination' },
      ],
      architectureEdges: [
        { source: 'client', target: 'express', label: 'media or query' },
        { source: 'express', target: 'dedupe', label: 'content digest' },
        { source: 'dedupe', target: 'conversion', label: 'unique media' },
        { source: 'conversion', target: 'vision', label: 'compatible image' },
        { source: 'conversion', target: 'exif', label: 'source metadata' },
        { source: 'vision', target: 'index', label: 'caption + embedding' },
        { source: 'exif', target: 'index', label: 'capture metadata' },
        { source: 'index', target: 'results', label: 'hybrid ranking' },
      ],
      requestFlow: ['client', 'express', 'dedupe', 'conversion', 'vision', 'index', 'results'],
      decisions: [
        { challenge: 'HEIC compatibility', decision: 'Convert unsupported HEIC assets automatically before AI processing.', tradeoff: 'Conversion adds work and requires careful source-file handling.', outcome: 'Previously failed media can enter the same indexing pipeline as compatible formats.' },
        { challenge: 'Interrupted indexing', decision: 'Model ingestion as resumable asynchronous work.', tradeoff: 'The UI must communicate partial progress and persistent job state.', outcome: 'Indexing can continue without restarting the entire collection.' },
        { challenge: 'Duplicate media', decision: 'Use SHA-256 content hashes as idempotency controls.', tradeoff: 'Every upload incurs a deterministic hashing step.', outcome: 'Repeated identical assets are rejected before duplicate ingestion.' },
        { challenge: 'Search resilience', decision: 'Combine semantic and keyword retrieval with graceful model fallbacks.', tradeoff: 'Ranking logic must reconcile several evidence sources.', outcome: 'Search retains a useful non-model path when AI inference is unavailable.' },
      ],
      testing: [
        'A 19-image mixed-format compatibility test exposed 14 failed assets before recovery work.',
        'Automatic conversion and fallback handling recovered all 14 failed assets in that test.',
        'Duplicate behavior is validated through deterministic SHA-256 content identity.',
      ],
      reflection: {
        learned: 'AI search quality depends as much on resilient ingestion, format compatibility, and idempotency as it does on the model itself.',
        next: [],
      },
    },
    placeholders: [],
  },
  {
    id: 'zelda-recreation',
    slug: 'zelda-recreation',
    title: 'The Legend of Zelda Recreation',
    course: 'EECS 494 – Introduction to Game Development · University of Michigan',
    shortDescription: 'A Unity team recreation of the first dungeon from the original The Legend of Zelda, with a custom P1 Gold level and mechanic.',
    fullOverview: 'Developed as a team project for EECS 494 at the University of Michigan, this recreation brings the first dungeon from the original The Legend of Zelda into Unity. It recreates the classic dungeon gameplay and includes a custom level and custom mechanic created for the final P1 Gold deliverable.',
    problem: 'Recreate the classic dungeon gameplay and create a custom level and mechanic for P1 Gold.',
    role: 'Team member · Gameplay development',
    directContributions: [
      'Implemented enemy behavior for Stalfos.',
      'Implemented Gel.',
      'Implemented Keese.',
      'Implemented Goriya and boomerang behavior.',
      'Implemented Aquamentus.',
      'Implemented Blade Trap behavior.',
      'Implemented Wallmaster.',
      'Implemented the bow room.',
      'Implemented staircase / room transition behavior.',
      'Worked on health and inventory UI.',
      'Worked on sword and sword-beam combat.',
      'Worked on dungeon interactions and room behavior.',
      'Implemented the Old Man room.',
      'Worked on the P1 Gold custom level/mechanic.',
    ],
    technicalChallenges: ['Recreating classic dungeon gameplay'],
    solutions: ['Enemy behavior, combat, and room interactions implemented in Unity'],
    architecture: ['Unity gameplay implemented in C#'],
    measurableResults: ['First dungeon recreation', 'Custom P1 Gold level and mechanic'],
    focusAreas: ['Game development'],
    technologies: ['Unity', 'C#', 'Git', 'GitHub'],
    screenshots: ['/project-previews/zelda-gameplay-1.png', '/project-previews/zelda-gameplay-2.png'],
    screenshotAlt: 'Zelda recreation gameplay: Link in a blue tiled dungeon room with a key.',
    githubUrl: null,
    liveDemoUrl: null,
    // Replace only with the public playable-build GitHub Release or ZIP asset URL.
    downloadUrl: 'https://github.com/QINGPENGLAM/zelda-p1-downloads/releases/download/v1.0/Zelda-P1-Game.zip',
    status: 'completed',
    date: 'P1 Gold',
    landmark: { type: 'Dungeon recreation', position: [-10.7, 0, 4.5], cameraOffset: [4.5, 3.5, 5.2], accent: '#43d9d0' },
    placeholders: [],
  },
  {
    id: 'modular-weapon-arena',
    relatedProject: { slug: 'zelda-recreation', label: 'Explore P1 Gold' },
    slug: 'modular-weapon-arena',
    title: 'Modular Weapon Arena Prototype',
    course: 'EECS 494 – Introduction to Game Development · University of Michigan',
    shortDescription: 'A top-down arena shooter built in Unity that explores modular weapon upgrades. Combine Fire or Ice with Split Shot or Pierce, then fight encounters designed around your choices.',
    fullOverview: 'The player uses one weapon throughout a nine-wave run. After wave three, choose Fire, Ice, Split Shot, or Pierce. After wave six, choose from the opposite category so each completed run has one element and one modifier. Enemy types and formations adapt to those choices, and the final three waves give players time to use their combination before victory. Losing all health ends the run; restarting resets health, waves, upgrades, enemies, and barrels.',
    problem: 'Make modular weapon choices clear through encounters that demonstrate each upgrade and combination.',
    role: 'Gameplay development',
    directContributions: [
      'Developed player movement, aiming, shooting, health, and restart behavior.',
      'Implemented independent element and modifier systems that upgrade the same weapon.',
      'Built adaptive encounters and nine-wave progression with upgrade selections after waves three and six.',
      'Implemented normal, fast, and shielded enemies, burn and slow effects, explosive barrels, and timed barrel respawning.',
      'Added the Pierce teaching barrier and enemy movement around it.',
      'Created player and enemy health bars, upgrade descriptions, the run HUD, spawn warnings, countdowns, arena spawn checks, and combat feedback.',
      'Used an event bus for victory and player-death events, and iterated on clarity, encounter behavior, and pacing using feedback and my own testing.',
    ],
    technicalChallenges: ['Demonstrating the purpose of each upgrade through encounter design.'],
    solutions: ['Adapt enemy types and formations to the selected element and modifier.'],
    architecture: ['Independent element and modifier systems change the same weapon.'],
    measurableResults: ['Nine-wave run', 'Two upgrade selections', 'Four weapon combinations'],
    focusAreas: ['Game development'],
    technologies: ['Unity', 'C#'],
    screenshots: ['/project-previews/p2-fire-gameplay.png', '/project-previews/p2-ice-gameplay.png'],
    screenshotAlt: 'Wave four with Fire selected, shielded enemies, and an explosion in the arena.',
    githubUrl: null,
    liveDemoUrl: null,
    // Combined Mac and Windows build-only release asset supplied by the user.
    downloadUrl: 'https://github.com/QINGPENGLAM/p2-game-downloads/releases/download/v1.0/P2Build.zip',
    status: 'completed',
    date: 'Project 2 Gold – Final Rapid Prototype',
    landmark: { type: 'Modular weapon arena', position: [-7.5, 0, 9], cameraOffset: [4.5, 3.5, 5.2], accent: '#f6b45b' },
    gameplay: {
      mechanics: [
        'One element + one modifier: Fire + Split Shot, Fire + Pierce, Ice + Split Shot, or Ice + Pierce. Both systems modify the same weapon independently.',
        'Fire burns regular enemies and ignites explosive barrels. Shielded enemies block direct bullets; with 20 shield HP and 10 explosion damage, two nearby explosions break the shield.',
        'Exploded barrels return at their original spawn position after ten seconds of game time. The timer pauses with the game, and old barrels are removed between waves.',
        'Ice temporarily slows enemies, with fast enemies introduced to make the effect visible.',
        'Split Shot fires three projectiles in a narrow fan. Fan formations demonstrate its wider coverage.',
        'Pierce passes through regular enemies, barrels, and the short teaching barrier present from the start. Ordinary shots stop at the barrier, and shields still block direct shots. Players and enemies can move around its ends.',
        'Waves 1–3 introduce basic combat; waves 4–6 demonstrate the first upgrade; waves 7–9 combine the element’s enemy types with the modifier’s formations. Clear wave nine to win.',
      ],
      controls: ['WASD: Move', 'Mouse: Aim', 'Left mouse button: Shoot; hold to fire repeatedly'],
      iteration: 'Peer feedback highlighted health visibility, upgrade clarity, spawn warnings, and time to enjoy combinations. My own testing found crowded upgrade labels and enemies getting stuck at the barrier. Revisions added health bars, clearer effects, a larger HUD, an improved upgrade layout, adjusted enemy movement, and a longer run.',
      buildNote: 'Staff reported unreliable shooting while moving in the Windows Gold Spike build. The Mac build worked in my testing at that stage; the new Windows build has not been confirmed to resolve the issue. Final desktop builds have not been independently verified.',
    },
    placeholders: [],
  },
  {
    id: 'dreamweaver',
    slug: 'dreamweaver',
    title: 'Dreamweaver',
    course: 'EECS 494 – Introduction to Game Development · University of Michigan',
    shortDescription: 'A first-person Unity game that follows a child making a birthday gift for Mom into adulthood, where catching a train and landing a job become tests of what the player will give up.',
    fullOverview: 'Dreamweaver is a team game by Yuyang (Alef) Liu, QingPeng Lam, and Mike Cai. A classmate wakes the player for evening study. Later, a message from Mom arrives on the way to a career fair. At the fair, the player records the pay and hours they want, waits in recruiter lines, and weighs each offer against those original expectations. The Gold release includes Windows and macOS builds.',
    problem: 'Connect distinct life stages while letting players experience the pressure of each one through play.',
    role: 'Team member · Gameplay programming',
    directContributions: [
      'Connected the birthday, classroom, metro, and office sequences through playable transitions, including the wake-up at the desk and the message from Mom.',
      'Built metro boarding around a crowd, a deadline, and a door signal the player can spot from the platform.',
      'Implemented career fair exploration and recruiter queues, including joining a line, advancing to the front, and leaving before an interview.',
      'Added optional skills interviews and job offers, with Unity tests covering interview progression and pause behavior.',
      'Implemented the office ending’s webcam reflection.',
    ],
    technicalChallenges: ['Hand off input and timers between dialogue, scene transitions, and timed gameplay.'],
    solutions: ['Pause the boarding countdown while the player reads the introductory message.'],
    architecture: ['Unity scenes for each chapter with shared session and transition logic in C#.'],
    measurableResults: ['Timed metro boarding', 'Recruiter queues and skills interviews', 'Windows and macOS Gold builds'],
    focusAreas: ['Game development'],
    technologies: ['Unity', 'C#', 'Git'],
    screenshots: ['/project-previews/dreamweaver-metro.webp', '/project-previews/dreamweaver-career-fair.webp'],
    screenshotAlt: 'Passengers crowd the metro platform during the boarding challenge in Dreamweaver.',
    githubUrl: null,
    liveDemoUrl: null,
    downloadUrl: 'https://github.com/QINGPENGLAM/dreamweaver-p3-downloads/releases/tag/gold',
    relatedProject: { slug: 'modular-weapon-arena', label: 'Explore Project 2' },
    status: 'completed',
    date: 'Project 3 Gold',
    landmark: { type: 'First-person narrative game', position: [-3.5, 0, 11], cameraOffset: [4.5, 3.5, 5.2], accent: '#b19ae8' },
    placeholders: [],
  },
])
