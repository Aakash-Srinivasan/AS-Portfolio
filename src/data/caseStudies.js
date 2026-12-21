// Case studies follow one template: overview, problem statement, my
// contribution, technical challenges, solution approach, diagram, technologies,
// verified outcomes, and lessons learned.
//
// - `contribution` and `outcomes` list work I did, taken from my own account of
//   it. They contain no metrics because none have been verified.
// - `solution` and `code` describe the general technique in conceptual terms
//   with generic sample data. They do not expose proprietary implementation.
// - `boundaries` states what the page deliberately does not claim.

export const caseStudies = [
  {
    slug: "dynamic-ai-ui",
    title: "Dynamic AI-Driven Mobile Interfaces",
    summary:
      "Rendering structured AI responses as native mobile UI with validation, reusable components, and clear loading, error, and empty states.",
    project: "telemedix",
    tags: ["AI Integration", "Architecture"],
    overview:
      "Conversational clinical-support features return structured data from the backend. The mobile app turns that data into native interface elements instead of showing plain text.",
    problem:
      "AI responses vary in shape and content. Building one screen per response type does not scale, and an unexpected or partial response must never break the conversation screen.",
    contribution: [
      "Built the chat interface for AI-powered clinical decision support, including patient-specific and general conversations.",
      "Integrated the backend API and handled its responses.",
      "Implemented dynamic UI rendering from backend-supplied structured responses.",
      "Implemented loading, error, and empty states for each stage of a request.",
    ],
    challenges: [
      "Responses arrive in different structures depending on the question.",
      "Components must be shown conditionally based on response content.",
      "Conversation history must stay consistent across patient-specific and general chats.",
      "Responses must be validated before rendering.",
      "Presentation must stay separate from business logic.",
    ],
    solution: {
      intro:
        "The general technique is a contract between backend and app: a small set of known block types, validation at the boundary, and a registry that maps each type to a reusable component.",
      steps: [
        "Define a typed contract for each supported response block, such as text, list, and actions.",
        "Validate each payload before it reaches a component, and skip anything unrecognized instead of failing.",
        "Map block types to reusable components through a registry.",
        "Keep API calls and conversation state in hooks and services so components only receive props.",
        "Represent every request stage explicitly: idle, loading, success, empty, and error.",
      ],
    },
    diagram: {
      title: "Structured response rendering flow",
      steps: [
        { label: "User message", detail: "Sent through the API service layer" },
        { label: "Structured response", detail: "Backend returns typed blocks" },
        { label: "Validation", detail: "Unknown or malformed blocks are skipped" },
        { label: "Component registry", detail: "Block type maps to a component" },
        { label: "Native UI", detail: "Rendered with loading, error, and empty states" },
      ],
    },
    code: {
      label: "Conceptual example. Generic sample data, not production code.",
      language: "tsx",
      snippet: `type Block =
  | { type: "text"; content: string }
  | { type: "list"; title: string; items: string[] }
  | { type: "actions"; options: { id: string; label: string }[] };

const registry = {
  text: ({ content }) => <Text>{content}</Text>,
  list: ({ title, items }) => <ListBlock title={title} items={items} />,
  actions: ({ options }) => <ActionChips options={options} />,
};

function renderBlock(block: Block, index: number) {
  const Component = registry[block.type];
  // Unknown block types are skipped rather than crashing the screen.
  return Component ? <Component key={index} {...block} /> : null;
}`,
    },
    technologies: [
      "React Native",
      "TypeScript",
      "REST APIs",
      "Custom hooks",
      "Reusable component architecture",
    ],
    outcomes: [
      "Contributed AI-powered clinical decision support interfaces to TeleMedix.",
      "Delivered structured-response rendering with loading, error, and empty states.",
    ],
    boundaries: [
      "No accuracy, latency, or user-adoption figures are claimed.",
      "The code above is a conceptual illustration with generic data.",
    ],
    lessons: [
      "Treat backend-driven UI as a contract and validate it at the boundary.",
      "Unknown content should degrade quietly, not break the screen.",
      "Presentation components that only receive props are far easier to reuse and test.",
    ],
  },
  {
    slug: "mobile-security",
    title: "Securing a Healthcare Mobile Application",
    summary:
      "Biometric and PIN protection, secure storage, session and inactivity management, and security analysis of build artifacts.",
    project: "telemedix",
    tags: ["Security"],
    overview:
      "A healthcare app holds sensitive information on a device that can be lost, shared, or left unlocked. This case study covers the layered protections I worked on and how they were tested.",
    problem:
      "Protect data on the device and limit exposure from an unattended session, without making everyday use frustrating enough that people avoid the protections.",
    contribution: [
      "Implemented biometric authentication.",
      "Implemented PIN-based application protection.",
      "Worked on secure storage for sensitive values.",
      "Implemented session and inactivity management.",
      "Integrated JWT-based authentication.",
      "Performed mobile security testing with MobSF and worked on remediation and build artifact review.",
    ],
    challenges: [
      "Balancing strong protection against everyday usability, including a fallback when biometrics are unavailable.",
      "Keeping sensitive values out of ordinary storage.",
      "Deciding when a session should lock: on inactivity, on backgrounding, and on expiry.",
      "Turning static analysis output into prioritized, actionable fixes.",
    ],
    solution: {
      intro:
        "The general approach is defense in depth: several simple protections that each limit a different kind of exposure.",
      steps: [
        "Gate the app behind biometric authentication, with a PIN as the fallback.",
        "Keep tokens and other sensitive values in platform-backed secure storage rather than general-purpose storage.",
        "Track user activity and lock the session after a period of inactivity and when the app returns from the background.",
        "Attach and refresh JWT credentials in one API service layer so expiry is handled consistently.",
        "Run static security analysis on build artifacts, triage the results, remediate, and re-scan.",
      ],
    },
    diagram: {
      title: "Application protection flow",
      steps: [
        { label: "App launch", detail: "Locked by default" },
        { label: "Biometric or PIN", detail: "PIN is the fallback" },
        { label: "Secure storage", detail: "Credentials released after unlock" },
        { label: "Active session", detail: "JWT attached by the service layer" },
        { label: "Inactivity timer", detail: "Locks the session when it elapses" },
      ],
    },
    code: {
      label: "Conceptual example. Generic logic, not production code.",
      language: "tsx",
      snippet: `function useInactivityLock(timeoutMs: number, onLock: () => void) {
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const reset = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(onLock, timeoutMs);
  }, [timeoutMs, onLock]);

  useEffect(() => {
    reset();
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") reset(); // or lock immediately, per policy
    });
    return () => {
      clearTimeout(timer.current);
      sub.remove();
    };
  }, [reset]);

  return reset; // call on user interaction
}`,
    },
    technologies: [
      "React Native",
      "Biometric authentication",
      "Secure storage",
      "JWT",
      "MobSF",
    ],
    outcomes: [
      "Implemented biometric and PIN-based application protection.",
      "Implemented session and inactivity management.",
      "Performed mobile security testing with MobSF and worked on remediation.",
    ],
    boundaries: [
      "No specific vulnerabilities, findings, or incidents are disclosed.",
      "No formal compliance certification, such as HIPAA, is claimed.",
    ],
    lessons: [
      "Layered, simple protections are easier to reason about than one complex one.",
      "A protection users work around does not protect anything, so usability is part of security.",
      "Static analysis is most useful as a repeatable step in the build, not a one-time audit.",
    ],
  },
  {
    slug: "native-payment-integration",
    title: "Cross-Platform Native Payment Integration",
    summary:
      "Integrating a native payment SDK on iOS and Android, with wallet configuration, tokenization, backend coordination, and build troubleshooting.",
    project: "telemedix",
    tags: ["Native Integration"],
    overview:
      "Taking card and wallet payments in a React Native app means working with native SDKs and platform configuration on both iOS and Android, and coordinating with a backend that completes the charge.",
    problem:
      "Collect payment details without handling raw card data in application code, support card and wallet payment methods, and keep two native builds working with the added dependencies.",
    contribution: [
      "Integrated the Square native mobile SDK.",
      "Worked on card payment workflows.",
      "Worked on Google Pay and Apple Pay integration, including platform configuration.",
      "Handled payment tokenization.",
      "Coordinated with backend payment APIs.",
      "Troubleshot native dependency issues.",
    ],
    challenges: [
      "Native SDKs add Gradle and CocoaPods dependencies that can conflict with existing ones.",
      "Wallet payments need platform-level configuration in addition to code.",
      "Payment results must be handled consistently, including cancellation and failure.",
      "The app and backend must agree on exactly what is exchanged.",
    ],
    solution: {
      intro:
        "The general technique is to let the native SDK collect the sensitive details and return a one-time token, so the app only ever handles the token.",
      steps: [
        "Collect card or wallet details through the native SDK's own interface.",
        "Receive a payment token from the SDK instead of raw card data.",
        "Send the token and order details to the backend payment API, which completes the charge.",
        "Map each outcome, such as success, cancellation, and failure, to an explicit result the interface can show.",
        "Resolve native build problems per platform, aligning dependency versions and documenting the configuration.",
      ],
    },
    diagram: {
      title: "Tokenized payment flow",
      steps: [
        { label: "Payment screen", detail: "Card or wallet selected" },
        { label: "Native SDK", detail: "Collects details, returns a token" },
        { label: "Backend payment API", detail: "Receives token and order" },
        { label: "Payment service", detail: "Completes the charge" },
        { label: "Result handling", detail: "Success, cancel, or failure shown" },
      ],
    },
    code: {
      label: "Conceptual example. Generic names, not production code.",
      language: "ts",
      snippet: `type PaymentResult =
  | { status: "success"; receiptId: string }
  | { status: "cancelled" }
  | { status: "failed"; reason: string };

async function pay(orderId: string): Promise<PaymentResult> {
  const token = await paymentSdk.requestToken(); // SDK collects the details
  if (!token) return { status: "cancelled" };

  const response = await api.post("/payments", { orderId, token });
  return response.ok
    ? { status: "success", receiptId: response.data.receiptId }
    : { status: "failed", reason: response.error };
}`,
    },
    technologies: [
      "React Native",
      "Square native SDK",
      "Google Pay",
      "Apple Pay",
      "Gradle",
      "CocoaPods",
      "REST APIs",
    ],
    outcomes: [
      "Integrated a native payment SDK and handled the related Android and iOS configuration.",
      "Worked on tokenized card payment flow with backend coordination.",
      "Resolved native dependency problems encountered during integration.",
    ],
    boundaries: [
      "This page describes engineering work and does not state that any specific payment method is live in production.",
      "Apple Pay and Google Pay are described as integration and configuration work.",
    ],
    lessons: [
      "Let the SDK own sensitive data and keep the app working only with tokens.",
      "Model every payment outcome explicitly, including cancellation.",
      "Document native configuration as you go, because it is the part that is hardest to reconstruct later.",
    ],
  },
  {
    slug: "mobile-build-automation",
    title: "React Native QA Build Automation",
    summary:
      "Fastlane and GitHub Actions workflows for signed Android QA builds, with secure configuration and distribution setup.",
    project: "telemedix",
    tags: ["DevOps"],
    overview:
      "Testers need a recent, signed build whenever the team ships a change. This case study covers the workflow I set up to produce signed Android QA builds without manual steps.",
    problem:
      "Hand-built QA builds are slow, inconsistent between machines, and easy to sign incorrectly. The team needed a repeatable path from a commit to an installable build.",
    contribution: [
      "Configured Fastlane for the project.",
      "Built GitHub Actions workflows for the build.",
      "Set up signed Android QA build automation.",
      "Set up the Firebase App Distribution workflow.",
      "Troubleshot iOS and Android build problems across Xcode, CocoaPods, and Gradle.",
    ],
    challenges: [
      "Signing releases in CI without committing the keystore or its passwords.",
      "Keeping CI builds consistent with local builds.",
      "Failing early on lint, type, and test problems before spending time on a build.",
      "Producing artifacts that testers can actually install.",
    ],
    solution: {
      intro:
        "The general technique is a pipeline that checks quality first, then builds and signs with credentials supplied as encrypted secrets, then hands the artifact to a distribution step.",
      steps: [
        "Trigger the workflow from a push or manually.",
        "Install dependencies and run lint, TypeScript, and test checks before building.",
        "Provide the keystore and passwords as encrypted secrets and decode them only at build time.",
        "Use a Fastlane lane to build and sign the Android artifact.",
        "Publish the artifact and configure distribution to testers through Firebase App Distribution.",
      ],
    },
    diagram: {
      title: "QA build pipeline",
      steps: [
        { label: "Push or manual run", detail: "Starts the workflow" },
        { label: "Quality checks", detail: "Lint, TypeScript, and tests" },
        { label: "Fastlane build", detail: "Signed with secret credentials" },
        { label: "Build artifact", detail: "APK or AAB uploaded" },
        { label: "Distribution", detail: "Configured for testers" },
      ],
    },
    code: {
      label: "Conceptual workflow. Placeholder secret names, not a real configuration.",
      language: "yaml",
      snippet: `name: Android QA build
on: [workflow_dispatch]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint && npx tsc --noEmit && npm test
      - name: Decode keystore
        run: echo "$ANDROID_KEYSTORE_BASE64" | base64 -d > android/app/release.keystore
        env:
          ANDROID_KEYSTORE_BASE64: \${{ secrets.ANDROID_KEYSTORE_BASE64 }}
      - run: bundle exec fastlane android qa_build
        env:
          KEYSTORE_PASSWORD: \${{ secrets.KEYSTORE_PASSWORD }}`,
    },
    technologies: [
      "Fastlane",
      "GitHub Actions",
      "Gradle",
      "Firebase App Distribution",
      "ESLint",
      "TypeScript",
      "Jest",
    ],
    outcomes: [
      "Set up signed Android QA build automation with Fastlane and GitHub Actions.",
      "Set up the Firebase App Distribution workflow.",
    ],
    boundaries: [
      "Successful live automated distribution to testers is not claimed.",
      "The workflow above is a conceptual example with placeholder secret names.",
    ],
    lessons: [
      "Run the cheap checks first so a broken change fails in minutes, not after a full build.",
      "Treat signing credentials as secrets from the first commit.",
      "A build that runs the same way in CI and locally removes a whole class of surprises.",
    ],
  },
  {
    slug: "healthcare-data-management",
    title: "Handling Complex Healthcare Data",
    summary:
      "Rendering structured clinical records from EHR sources with pagination, filtering, validation, and tolerance for missing data.",
    project: "telemedix",
    tags: ["Healthcare", "Data"],
    overview:
      "Clinical records are structured, nested, and not always complete. This case study covers how I approached presenting electronic health record data on mobile.",
    problem:
      "Show long, structured records such as conditions, medications, allergies, procedures, and results in a way that stays readable, handles large volumes, and does not misrepresent data that is missing or inconsistent.",
    contribution: [
      "Worked on electronic health record retrieval workflows.",
      "Built CCDA-based medical data rendering and longitudinal record interfaces.",
      "Implemented pagination and data filtering.",
      "Worked on clinical data validation and handling of incomplete and inconsistent API responses.",
      "Validated clinical code mappings, including ICD-10 and CPT.",
    ],
    challenges: [
      "Records contain many optional and nested fields.",
      "Long lists need pagination and filtering to stay usable on a phone.",
      "Missing values must be shown as missing, not as a blank that reads as a valid result.",
      "Clinical codes must map to the right descriptions.",
    ],
    solution: {
      intro:
        "The general technique is to normalize each record once, at the boundary, and render it through reusable section components that treat absence as a first-class state.",
      steps: [
        "Fetch records in pages and keep paging and filter state in a dedicated hook.",
        "Normalize each section into a predictable shape, with explicit handling of null and unexpected values.",
        "Render conditions, medications, allergies, procedures, and results with the same reusable section component.",
        "Show an explicit empty or not-recorded state instead of an empty gap.",
        "Validate clinical code mappings against their expected descriptions.",
      ],
    },
    diagram: {
      title: "Record retrieval and rendering flow",
      steps: [
        { label: "Retrieval request", detail: "Paged request to the API" },
        { label: "Normalization", detail: "Null-safe, predictable shapes" },
        { label: "Filtering", detail: "Applied to the normalized list" },
        { label: "Section components", detail: "One reusable component per section" },
        { label: "Record viewer", detail: "Longitudinal view with empty states" },
      ],
    },
    code: {
      label: "Conceptual example. Entirely synthetic sample data.",
      language: "ts",
      snippet: `// Synthetic example. No real patient data.
const raw = { code: "E11.9", display: null, onset: undefined };

function normalizeCondition(item) {
  return {
    code: item?.code ?? null,
    display: item?.display ?? "Description not recorded",
    onset: item?.onset ?? null,
  };
}

normalizeCondition(raw);
// { code: "E11.9", display: "Description not recorded", onset: null }`,
    },
    technologies: [
      "React Native",
      "TypeScript",
      "REST APIs",
      "CCDA",
      "ICD-10",
      "CPT",
      "Reusable components",
    ],
    outcomes: [
      "Contributed medical record retrieval and longitudinal record viewing workflows.",
      "Built reusable section components for structured clinical data.",
      "Handled null and inconsistent API responses in record rendering.",
    ],
    boundaries: [
      "No real patient data is shown anywhere on this site. The example above is synthetic.",
      "No claim is made about the volume of records processed.",
    ],
    lessons: [
      "Normalize once at the boundary and let components assume a clean shape.",
      "In clinical data, showing that a value is missing is safer than hiding it.",
      "Reusable section components make a large record feel consistent and cheap to extend.",
    ],
  },
];

export const getCaseStudy = (slug) => caseStudies.find((c) => c.slug === slug);
