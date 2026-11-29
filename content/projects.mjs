import { documentsByProject } from './documents.mjs';

export const projects = [
  {
    "slug": "apollo",
    "title": "Apollo Learning Management System",
    "shortTitle": "Apollo LMS",
    "eyebrow": "Systems analysis & design",
    "period": "Apr — Jun 2026",
    "context": "Academic team project",
    "team": "5 members",
    "role": "Team Lead · Business Analyst",
    "roles": [
      "ba",
      "product",
      "pm"
    ],
    "featured": true,
    "summary": "Shaping five connected LMS functions through stakeholder discovery, system-wide planning, wireframes and a shared base mockup.",
    "takeaway": "A coherent system needs a shared direction across its functions, from operational discovery to the screens the team designs.",
    "tools": [
      "Interviews",
      "BRD",
      "BPMN",
      "User stories",
      "Figma",
      "Data modeling"
    ],
    "visual": "apollo",
    "metrics": [
      {
        "value": "5",
        "label": "team members"
      },
      {
        "value": "5",
        "label": "functional areas in the design"
      },
      {
        "value": "A+",
        "label": "course grade"
      }
    ],
    "problem": "Classroom operations span attendance, staff scheduling, homework and progress, notifications, and learning resources. Separate tools and handoffs make it difficult to maintain a consistent view across these activities. The project proposed a unified LMS, with attendance discrepancies between teachers and teaching assistants providing one concrete example of the coordination problem.",
    "contribution": [
      "Led a five-member team, conducted surveys and collected operational information to shape the scope and plan for all five functional areas.",
      "Directly interviewed a teaching assistant. Prepared additional questions for management and teaching staff; a TA relayed the questions and returned notes of their answers.",
      "Established the overall system direction and work allocation before teammates developed the detailed functions assigned to them.",
      "Created wireframes for the entire Apollo system and the shared base mockup used as the foundation for the team’s detailed designs.",
      "Documented business requirements and AS-IS/TO-BE processes, with detailed specification work on integrated attendance and reconciliation."
    ],
    "sections": [
      {
        "id": "discovery",
        "title": "Start with the operational handoff",
        "body": [
          "The TA interview provided a grounded view of daily classroom operations, courses and coordination. Additional management and teacher responses added perspectives beyond that primary interview.",
          "The analysis connected fragmented communication and parallel attendance entry to a clear system requirement: reconcile conflicting records before releasing a final status to parents."
        ],
        "bullets": [
          "Direct interview: Teaching Assistant.",
          "Indirect follow-up: management and teaching staff, through the TA.",
          "Supporting methods in the team report: process observation and review of existing tools."
        ]
      },
      {
        "id": "solution",
        "title": "Shape all five functional areas",
        "body": [
          "I planned and shaped the full five-function scope before the team divided detailed work by function. My involvement therefore covered the system as a whole, alongside a deeper specification focus on attendance.",
          "The map below shows the five functional areas. They share a common LMS design direction; the map represents functional scope rather than a sequence in which every user must complete the functions."
        ],
        "diagram": "apollo",
        "modules": [
          {
            "title": "Integrated attendance",
            "detail": "Separate teacher and TA inputs, reconciliation of conflicting entries and a final status for communication to parents."
          },
          {
            "title": "Staff work scheduling",
            "detail": "A proposed automated scheduling function for teaching and support work, considered alongside classroom operations."
          },
          {
            "title": "Homework & progress",
            "detail": "A dedicated area for homework and learner progress, bringing academic follow-up into the overall LMS scope."
          },
          {
            "title": "Smart notifications",
            "detail": "A communication function within the shared system, including the final attendance information produced after reconciliation."
          },
          {
            "title": "Digital learning resources",
            "detail": "A learning-resource area included in the system-wide information structure, wireframes and base mockup."
          }
        ]
      },
      {
        "id": "design-handoff",
        "title": "Build a common design foundation",
        "body": [
          "I created the system-wide wireframes and base mockup before teammates expanded the functions allocated to them. This gave the group a common starting point for the overall screen structure and interface direction.",
          "The work moved from discovery and scope planning to a shared system design, then to function-level detail. The Figma artifact shows the collaborative design output; my contribution includes the foundation across all five areas rather than only the attendance screens."
        ]
      },
      {
        "id": "requirements",
        "title": "Make the expected behavior explicit",
        "body": [
          "The attendance specification pairs user stories with acceptance criteria and supporting process models. The examples below summarize documented requirements; they describe the proposed system rather than a production implementation."
        ],
        "criteria": [
          "Show the live class and separate teacher/TA attendance entries.",
          "Accept Present, Absent or Late as attendance states.",
          "Validate that each learner has an attendance state and the submission is within the permitted time window.",
          "Flag mismatches for reconciliation before communicating the final status."
        ],
        "diagram": "apollo-attendance"
      },
      {
        "id": "outcome",
        "title": "What the project delivered",
        "body": [
          "A documented system proposal and Figma prototype, supported by business requirements, AS-IS/TO-BE analysis, user stories, diagrams and a data model. The course result was A+.",
          "The next validation step would be task-based testing of the reconciliation flow with staff. Operational time savings and reductions in attendance errors were goals; they were not measured deployment results."
        ]
      }
    ],
    "links": [
      {
        "label": "View Figma design",
        "href": "https://www.figma.com/design/V9MiBHdaMCGCk0aRe8eSy1/Apollo?node-id=195-2"
      }
    ],
    "evidence": [
      "Figma system design: system-wide wireframes, shared base mockup and detailed team screens across five functions."
    ],
    "scope": "Academic systems analysis and prototype; operational impact remains to be evaluated with users."
  },
  {
    "slug": "finassist",
    "title": "FINASSIST",
    "shortTitle": "FINASSIST",
    "eyebrow": "Multi-agent AI · financial decision support",
    "period": "Jul 2025 — Sep 2026",
    "context": "Collaborative academic research",
    "team": "Research team",
    "role": "Team Lead · Business Analyst · System Design",
    "roles": [
      "ba",
      "product",
      "pm",
      "research"
    ],
    "featured": true,
    "summary": "Defining how financial data, agent reasoning, risk checks and human review fit into one decision-support system.",
    "takeaway": "A useful AI report should answer the reader’s decision questions, with a traceable path back to its inputs.",
    "tools": [
      "Functional specification",
      "System architecture",
      "Data contracts",
      "LLMs",
      "AI agents",
      "Research"
    ],
    "visual": "finassist",
    "metrics": [
      {
        "value": "BA",
        "label": "requirements & system design"
      },
      {
        "value": "Accepted",
        "label": "Sustainability in Economics, Business and Law conference · awaiting publication"
      }
    ],
    "problem": "Financial analysis brings together structured indicators, company information and market news. A multi-agent workflow needs clear responsibilities and data contracts, while its report must remain useful to the person making the final decision.",
    "contribution": [
      "Worked directly as the business analyst and planned the team’s work.",
      "Designed and revised the system architecture and functional specifications.",
      "Specified agent responsibilities, input/output structures and a shared JSON envelope for data passed between stages.",
      "Reviewed report outputs and documented changes to make them more useful for back-office decision support."
    ],
    "sections": [
      {
        "id": "definition",
        "title": "Translate a research idea into a system",
        "body": [
          "The BA document separates data preparation, financial analysis, multi-agent debate, risk validation, explainability and the user-facing review layer.",
          "Each stage has an explicit purpose, expected input and output. This gives the research and implementation team a shared description of what the system should do, beyond a list of AI tools."
        ]
      },
      {
        "id": "architecture",
        "title": "Define the boundaries between agents",
        "body": [
          "The documented flow moves from API data through cleaning, feature engineering and statistical summaries to an LLM insight generator. A researcher debate produces a proposal, followed by an ML-based risk check and an explanation layer for human review.",
          "This architecture provides a shared functional specification for the team, with explicit handoffs and a human review layer."
        ],
        "diagram": "finassist",
        "image": {
          "src": "finassist-architecture.png",
          "alt": "Architecture diagram from the FINASSIST BA document showing data preparation, agent debate, risk evaluation and explanation before back-office review.",
          "caption": "Original architecture artifact from my BA documentation. Open it to inspect the stage-level detail."
        }
      },
      {
        "id": "contracts",
        "title": "Use a shared data contract",
        "body": [
          "The common JSON envelope carries the sender, receiver, timestamp, payload type and versioned schema. The payload changes by stage, while the wrapper keeps the handoff consistent.",
          "Specifying these contracts makes it clearer what downstream agents should receive and helps the team reason about traceability and changes."
        ],
        "code": "{\n  \"envelope\": {\n    \"id\": \"<uuid>\",\n    \"from_agent\": \"statistical_summary\",\n    \"to_agent\": \"analyst_llm\",\n    \"schema_version\": \"v1\",\n    \"payload_type\": \"statistical_report\",\n    \"timestamp\": \"<timestamp>\",\n    \"payload\": { }\n  }\n}",
        "codeCaption": "A shortened specification example, not a live API response."
      },
      {
        "id": "iteration",
        "title": "Review the output from the user’s perspective",
        "body": [
          "My notes identify an important gap: a technically detailed report can still leave management questions unanswered. The documented revision asks for overall asset condition, the main risk, strategic orientation and whether there are clear conditions for action.",
          "Other review notes flag sections that point readers elsewhere without providing the promised information, and debate summaries that need clearer agreement, disagreement and rationale. These are concrete examples of requirements refinement based on output review."
        ]
      },
      {
        "id": "design-decisions",
        "title": "Connect architecture to a reviewable decision",
        "body": [
          "The specification needs to do two jobs: make the responsibilities between stages clear to the implementation team, and make the final report useful to its reader. The shared envelope addresses the first by making each handoff identifiable; the output review notes address the second by asking what decision the report actually supports.",
          "My architecture revisions and review notes connect these levels. A technically complete agent response still needs an understandable summary of asset condition, risk, strategic orientation and conditions for action before it can support human review."
        ]
      },
      {
        "id": "outcome",
        "title": "Completed research, accepted paper",
        "body": [
          "The project ran from July 2025 to September 2026 and completed faculty-level scientific research. The FINASSIST paper has been accepted for the Sustainability in Economics, Business and Law conference and is awaiting publication.",
          "My contribution centers on business analysis, team planning, system design and architecture refinement. The BA document and manuscript provide complementary evidence: one explains the functional system and revisions, while the other presents the collaborative research."
        ]
      }
    ],
    "links": [],
    "evidence": [
      "FINASSIST BA document and architecture revision notes.",
      "Sustainability in Economics, Business and Law accepted manuscript and conference abstract listing the research team."
    ],
    "scope": "Completed academic research; accepted manuscript awaiting publication. Performance, availability and model targets in the specification are proposed requirements, not measured production results.",
    "status": "Accepted · awaiting publication"
  },
  {
    "slug": "folmare",
    "title": "FOLMARÉ — HairCare Insight",
    "shortTitle": "FOLMARÉ",
    "eyebrow": "E-commerce · business requirements & testing",
    "period": "Sep — Nov 2026",
    "context": "Web development & ML coursework",
    "team": "Collaborative course projects",
    "role": "Business Analyst · Tester",
    "roles": [
      "ba",
      "product",
      "da",
      "ds",
      "ae",
      "testing"
    ],
    "featured": true,
    "summary": "Mapping customer and admin journeys, validating an e-commerce prototype and contributing to its data and forecasting work.",
    "takeaway": "A working shopping flow and a useful forecast both need explicit assumptions and observable checks.",
    "tools": [
      "User flows",
      "Use cases",
      "Functional testing",
      "Data preparation",
      "Baseline modeling",
      "MySQL Workbench"
    ],
    "visual": "folmare",
    "metrics": [
      {
        "value": "80/80",
        "label": "functional cases passed in the team test record"
      },
      {
        "value": "55/60",
        "label": "chatbot test questions met expectations"
      }
    ],
    "problem": "The project connects a customer storefront, administrative workflows and a forecasting exercise. The challenge is to describe what each user should be able to do, validate the prototype and keep the limits of its simulated data clear.",
    "contribution": [
      "Built user flows and use cases for customer and admin journeys.",
      "Performed testing and documented the test and evaluation sections of the Web report.",
      "Contributed to database design, data collection and preparation, and baseline work across the Web/ML coursework."
    ],
    "sections": [
      {
        "id": "journeys",
        "title": "Connect customer and admin journeys",
        "body": [
          "The team prototype covers discovery, product details, cart and checkout alongside order and inventory management. My documented Web contribution focuses on customer/admin flows, use cases and testing.",
          "The Hair Quiz uses IF–THEN rules, while the storefront chatbot recognizes topics to guide customers through common questions."
        ],
        "image": {
          "src": "folmare-storefront.png",
          "alt": "FOLMARÉ storefront prototype with product search, shopping navigation and a Hair Quiz section.",
          "caption": "Team storefront prototype. My contribution was analysis and testing; interface implementation was collaborative.",
          "crop": true
        }
      },
      {
        "id": "testing",
        "title": "Make the verification visible",
        "body": [
          "The test workbook records 80 functional cases, a 60-question chatbot check, responsive observations, Lighthouse runs and outstanding issues.",
          "The report records 80/80 functional cases passing and 55/60 chatbot questions meeting expectations within the documented test set. This made the remaining chatbot and mobile performance work visible to the team."
        ]
      },
      {
        "id": "data",
        "title": "Keep the Web and ML scopes explicit",
        "body": [
          "The Web prototype uses simulated operational data. The separate ML/admin project explores sales forecasting and replenishment using retail transaction data mapped to a HairCare catalog.",
          "The ML documentation uses time-ordered evaluation and comparisons with simple baselines. My contribution included data preparation and baseline work within the team. Short retrospective test windows, mapped product labels and horizon-dependent errors remain important evaluation limits.",
          "I also used MySQL Workbench in the Machine Learning project. This database work sits alongside my contribution to data collection, preparation and baseline modeling, with final deliverables produced collaboratively."
        ],
        "image": {
          "src": "folmare-inventory.png",
          "alt": "Inventory management screen from the FOLMARÉ prototype test evidence.",
          "caption": "Inventory workflow captured in the team testing evidence."
        }
      },
      {
        "id": "traceability",
        "title": "Carry a user journey into verification",
        "body": [
          "The customer and admin flows provide the structure for checking the prototype: what the user is trying to accomplish, which screens and actions are involved, and what the system should show at the end. My use-case and testing work connects these descriptions with observable results in the test workbook.",
          "The evidence separates different kinds of checks. Functional cases cover expected application behavior; the chatbot question set checks response quality; responsive observations and Lighthouse runs highlight interface and performance issues. Passing one set does not imply that the others are complete."
        ]
      },
      {
        "id": "outcome",
        "title": "What the prototype demonstrates",
        "body": [
          "The work provides an inspectable example of requirements, user flows, a functioning team prototype and structured verification. Course results were A+ for Web development and A for Machine Learning.",
          "No live customer study or commercial sales impact is claimed. Next steps include resolving recorded chatbot and mobile performance issues, and evaluating forecasting on new data."
        ]
      }
    ],
    "links": [
      {
        "label": "Visit team website",
        "href": "https://ml-web-phi.vercel.app/"
      }
    ],
    "evidence": [
      "Web project contribution sheet and report.",
      "Functional testing workbook and original screenshots.",
      "ML report and technical documentation."
    ],
    "scope": "Academic prototype with simulated/mapped operational data. Web and ML are related coursework streams with distinct implementations."
  },
  {
    "slug": "bi9",
    "title": "Highlands Coffee — BI9",
    "shortTitle": "Highlands Coffee · BI9",
    "eyebrow": "Business intelligence competition",
    "period": "Jun — Jul 2025",
    "context": "Business Intelligence Season 9",
    "team": "3 members",
    "role": "Team Lead · Data Analysis",
    "roles": [
      "da",
      "ds",
      "ae",
      "pm"
    ],
    "featured": false,
    "summary": "Bringing data quality, customer segmentation, churn analysis and business dashboards into one competition case.",
    "takeaway": "A dashboard becomes more useful when its metric definitions and customer context are clear.",
    "tools": [
      "Power BI",
      "Python",
      "Excel",
      "Data modeling",
      "Customer segmentation"
    ],
    "visual": "bi9",
    "metrics": [
      {
        "value": "Top 12",
        "label": "Business Intelligence Season 9"
      },
      {
        "value": "3",
        "label": "team members"
      }
    ],
    "problem": "The competition asked the team to make sense of multiple customer and brand datasets, assess data quality and use the evidence to analyze competitive positioning and churn for Highlands Coffee.",
    "contribution": [
      "Led the team’s problem framing and approach to the case.",
      "Worked on cleaning and preparing data, visualizing findings and the customer segmentation/churn modeling work.",
      "Helped turn the analysis into a coherent report and business recommendations."
    ],
    "sections": [
      {
        "id": "foundation",
        "title": "Create a reliable analytical foundation",
        "body": [
          "The report begins with data quality and preparation before moving into data modeling. It also describes a role-based data access strategy, showing attention to how different users should consume information.",
          "Relating customer, brand and usage information is an important step before presenting segment or churn comparisons."
        ],
        "diagram": "bi9"
      },
      {
        "id": "analysis",
        "title": "Connect customer behavior and brand context",
        "body": [
          "The case covers competitive positioning, customer segmentation, churn analysis and dashboard outputs. Python supports the modeling work, while Power BI and Excel support visual analysis and reporting.",
          "The segmentation and churn outputs are treated as competition analyses rather than a deployed retention system."
        ]
      },
      {
        "id": "reflection",
        "title": "Interpret model results with care",
        "body": [
          "The supplied churn code and report are useful evidence of the modeling exercise. Before reusing performance figures, the preprocessing/split sequence and imbalanced-class evaluation need a fresh review.",
          "I therefore foreground the analytical workflow, deliverables and competition outcome here, without presenting a historical accuracy number as an independently validated result."
        ]
      },
      {
        "id": "decision-path",
        "title": "Structure the case around business questions",
        "body": [
          "The report connects three levels of analysis: the quality and structure of the available data, the customer and competitive patterns it can describe, and the implications for the brand. Keeping these levels connected helps the dashboard communicate the reasoning behind a recommendation.",
          "As team lead, I helped bring preparation, visualization, segmentation and churn work into one narrative. The report is the main entry point for reviewing that narrative; its analysis should be read alongside the dataset and modeling limitations rather than as a live operating dashboard."
        ]
      },
      {
        "id": "outcome",
        "title": "Competition outcome",
        "body": [
          "The team placed in the Top 12 of Business Intelligence Season 9. The evidence set includes the report, a Power BI file, input data and Python analysis scripts.",
          "The next improvement would be a reproducible pipeline, explicit KPI definitions and a refreshed evaluation of the churn model."
        ]
      }
    ],
    "links": [],
    "evidence": [
      "BI9 team report, Power BI workbook and analysis scripts.",
      "Top 12 competition certificate."
    ],
    "scope": "Business intelligence competition case using customer and brand datasets."
  },
  {
    "slug": "pensilia",
    "title": "Pensilia — Digital Marketing Analytics",
    "shortTitle": "Pensilia",
    "eyebrow": "Multi-channel marketing analysis",
    "period": "May — Jun 2026",
    "context": "Digital Marketing Analytics coursework",
    "team": "4 members",
    "role": "Team Lead · Data Analysis",
    "roles": [
      "da",
      "ae",
      "pm"
    ],
    "featured": false,
    "summary": "Comparing three brands across social platforms and reviews to turn scattered engagement data into recommendations.",
    "takeaway": "The same engagement number can mean different things across platforms; define the comparison before drawing the conclusion.",
    "tools": [
      "Python",
      "Apify",
      "Data preparation",
      "Visualization",
      "Benchmarking"
    ],
    "visual": "pensilia",
    "metrics": [
      {
        "value": "13,320",
        "label": "raw records reported by the team"
      },
      {
        "value": "3",
        "label": "brands compared"
      },
      {
        "value": "4",
        "label": "platforms / sources"
      }
    ],
    "problem": "Pensilia’s public digital activity needed to be understood in context: which channels and content patterns generated engagement, how it compared with Kangnam and Nam An, and what customer reviews suggested about brand perception.",
    "contribution": [
      "Led the project and worked on data collection, cleaning, visualization and analysis.",
      "Analyzed public social data from TikTok, Facebook and Instagram, together with Google Maps reviews.",
      "Contributed to competitor benchmarking, customer insight synthesis and recommendations for the final report."
    ],
    "sections": [
      {
        "id": "sources",
        "title": "Bring the sources into a comparable structure",
        "body": [
          "The final report describes 13,320 raw records: 10,336 social content records and 2,984 Google Maps reviews. The sources cover three brands, with uneven volumes and observation windows.",
          "Processing work includes flattening nested TikTok data, standardizing timestamps, preparing derived engagement measures and bringing records into a shared brand/platform schema."
        ],
        "diagram": "pensilia"
      },
      {
        "id": "insight",
        "title": "Look beyond posting volume",
        "body": [
          "The analysis compares content volume, engagement patterns, content types and review language. One Instagram output shows that Pensilia represented a small share of observed engagement compared with the two competitors.",
          "This suggests questions about content and channel efficiency. It does not by itself establish customer acquisition, revenue or return on marketing spend."
        ],
        "image": {
          "src": "pensilia-engagement.png",
          "alt": "Original Instagram engagement-share chart: Kangnam 77.8%, Nam An 17.5%, Pensilia 4.7% in the project dataset.",
          "caption": "Original project chart. Shares refer to observed Instagram engagement in the collected dataset, not market share or revenue."
        }
      },
      {
        "id": "recommendations",
        "title": "Turn the comparison into recommendations",
        "body": [
          "The team report combines channel performance and customer review analysis to propose marketing improvements. Recommendations should be read alongside each platform’s metric definitions and the public-data limits.",
          "The work produced analysis and a proposed strategy; there is no claim that the clinic implemented it or that business outcomes were measured afterward."
        ]
      },
      {
        "id": "comparison-design",
        "title": "Define what a fair comparison can show",
        "body": [
          "The shared brand/platform structure makes cross-source exploration possible, but source volumes and observation windows differ. Engagement share describes the collected activity on that platform; review language adds a separate view of the customer experience.",
          "My collection, cleaning and visualization work supported the team’s comparison of Pensilia, Kangnam and Nam An. Recommendations combine these views to identify content and channel questions for the brand. This was a Digital Marketing Analytics course project, with the final report carrying the full method and context."
        ]
      },
      {
        "id": "outcome",
        "title": "A documented analytical case",
        "body": [
          "The project earned A+ in Digital Marketing Analytics. Its evidence includes raw/processed data, Python scripts, analysis tables and visual outputs.",
          "A useful next step would be a compact KPI dictionary and a consistent final snapshot, so readers can reproduce each headline number from the same dataset version."
        ]
      }
    ],
    "links": [],
    "evidence": [
      "Final marketing analytics report.",
      "Project handover notes, Python scripts and original Instagram chart."
    ],
    "scope": "Academic analysis of public data. Engagement measures are not verified sales, ROI or causal impact."
  },
  {
    "slug": "spot-etf",
    "title": "Spot Bitcoin ETFs — Market Structure & Liquidity",
    "shortTitle": "Spot ETF research",
    "eyebrow": "Fintech–Blockchain Hackathon V",
    "period": "Jul 2026",
    "context": "Research case & team presentation",
    "team": "Team Inventory",
    "role": "Data Sourcing · Power BI Analysis",
    "roles": [
      "da",
      "research"
    ],
    "featured": false,
    "summary": "Sourcing financial data and building Power BI charts to explain the market-structure questions behind Spot ETFs.",
    "takeaway": "A clear chart separates an observed market pattern from the causal story we might be tempted to tell about it.",
    "tools": [
      "Power BI",
      "Raw data sourcing",
      "Chart design",
      "Written analysis",
      "Financial research"
    ],
    "visual": "etf",
    "metrics": [
      {
        "value": "Third Prize",
        "label": "Group A · Research"
      },
      {
        "value": "I & II",
        "label": "analysis sections I contributed to"
      }
    ],
    "problem": "The case asked how Spot ETFs affect market microstructure, liquidity allocation and risk-management behavior as traditional financial institutions participate in digital asset markets.",
    "contribution": [
      "Sourced raw data for Parts I and II of the team analysis.",
      "Used Power BI to create charts and explore patterns in the data.",
      "Wrote the accompanying analysis to help the team explain the evidence in its case and presentation."
    ],
    "sections": [
      {
        "id": "question",
        "title": "Translate a broad question into observable patterns",
        "body": [
          "My sections focused on the Spot ETF overview and second-order effects of institutional participation. The work combined raw data collection, visual exploration and written interpretation.",
          "The charts include cumulative flows, volume with a seven-day comparison and the distribution of reported holdings across investors. This was a research and presentation case; my contribution did not involve coding an analytical system."
        ]
      },
      {
        "id": "charts",
        "title": "Show both the level and the variation",
        "body": [
          "A cumulative-flow view helps summarize the longer trajectory, while daily volume alongside a seven-day series makes short-term variation visible. Looking at both keeps a single headline total from standing in for the whole story."
        ],
        "image": {
          "src": "etf-flow.png",
          "alt": "Original Power BI cumulative-flow chart from the Spot ETF case, covering the period shown in the team analysis.",
          "caption": "Power BI chart from my analysis contribution. This is a historical project artifact, not a current market-data feed."
        }
      },
      {
        "id": "interpretation",
        "title": "Keep the interpretation within the evidence",
        "body": [
          "The written analysis discusses liquidity and institutional participation. A descriptive change in volume or flows does not independently prove that ETFs caused every market change, and a high cumulative inflow does not imply stable daily inflows.",
          "That distinction matters when turning market charts into a presentation: the narrative should make the observed pattern understandable without overstating its explanatory power."
        ],
        "image": {
          "src": "etf-volume.png",
          "alt": "Original Power BI time-series chart comparing trading volume and a seven-day volume series.",
          "caption": "Original volume visualization used in the research case."
        }
      },
      {
        "id": "analytical-contribution",
        "title": "From sourced data to presentation evidence",
        "body": [
          "For Parts I and II, I handled the path from finding raw data to building Power BI charts and writing the interpretation. The charts were selected to support the case question, including how flows accumulate, how trading volume varies and how reported holdings are distributed.",
          "The written analysis gives the visual evidence context so it can be used in the team presentation. My work was descriptive analysis and research communication; the broader discussion of market structure and institutional risk management was assembled as a team case."
        ]
      },
      {
        "id": "outcome",
        "title": "Research and presentation outcome",
        "body": [
          "Team Inventory won Third Prize in Group A (Research) of the fifth inter-university Fintech–Blockchain Hackathon.",
          "The supplied evidence includes the analysis document, presentation, infographic and a team case website. My credited work is data sourcing, Power BI charts and the analysis for Parts I and II."
        ]
      }
    ],
    "links": [
      {
        "label": "Visit team case website",
        "href": "https://vietetf-ready.vercel.app/"
      }
    ],
    "evidence": [
      "Detailed analysis document, Parts I and II, and original Power BI chart images.",
      "Inventory presentation and award certificate."
    ],
    "scope": "Historical academic/competition research. Charts are project artifacts and the case describes research work, not investment recommendations."
  },
  {
    "slug": "circle-k",
    "title": "Circle K — Retail & Supply Chain MIS Proposal",
    "shortTitle": "Circle K MIS",
    "eyebrow": "Business process & systems proposal",
    "period": "Jan — Mar 2026",
    "context": "Management Information Systems coursework",
    "team": "5 members",
    "role": "Team Lead · Business Analysis",
    "roles": [
      "ba",
      "product",
      "pm"
    ],
    "featured": false,
    "summary": "Framing retail operational problems and proposing connected CRM, inventory and checkout improvements.",
    "takeaway": "A system proposal should connect each technology choice to a specific operational problem.",
    "tools": [
      "Fact-finding",
      "Process analysis",
      "MIS",
      "Draw.io",
      "Solution design"
    ],
    "visual": "circle-k",
    "metrics": [
      {
        "value": "3",
        "label": "proposed solution modules"
      },
      {
        "value": "A+",
        "label": "MIS course grade"
      }
    ],
    "problem": "The team explored retail and supply-chain operations to understand where fragmented information and manual work could be addressed through a more integrated management information system.",
    "contribution": [
      "Led the team’s direction and project work.",
      "Guided fact-finding through surveys, interviews and problem research.",
      "Helped shape the proposed solution and connect the problem analysis to its modules."
    ],
    "sections": [
      {
        "id": "discovery",
        "title": "Move from fact-finding to a bounded proposal",
        "body": [
          "The work starts with understanding operations and the current information flow before proposing system changes. My role centered on directing the team’s investigation and helping frame the solution.",
          "The final coursework proposal connects the observed operational questions to three complementary system modules."
        ]
      },
      {
        "id": "solution",
        "title": "Connect three solution modules",
        "body": [
          "The proposed design combines a cloud-native CRM concept for the CK Club ecosystem, an AI-assisted inventory system and a Scan & Go concept with heatmap analytics.",
          "Together these modules address customer information, inventory decisions and the in-store journey. Their expected benefits remain hypotheses for validation."
        ],
        "diagram": "circle-k"
      },
      {
        "id": "proposal-logic",
        "title": "Give each module a business purpose",
        "body": [
          "The CRM proposal addresses the customer-information side of retail operations; inventory planning addresses the information needed for stock decisions; Scan & Go and heatmaps address the in-store experience. The proposal connects these areas instead of presenting three unrelated technology ideas.",
          "My team-lead and analysis work focused on that connection: directing fact-finding, framing the operational questions and shaping the solution presented in the report. The evidence supports a coursework design proposal, with implementation and pilot evaluation still outside its scope."
        ]
      },
      {
        "id": "outcome",
        "title": "A foundation for a focused pilot",
        "body": [
          "The course project earned A+. Its artifacts include the report and a presentation of the proposed integrated system.",
          "A next step would be to narrow the proposal to one pilot workflow, confirm stakeholder priorities and define a measurable acceptance plan before implementation."
        ]
      }
    ],
    "links": [],
    "evidence": [
      "MIS report and Group 06 presentation."
    ],
    "scope": "Academic system-improvement proposal. No deployed CRM, checkout or inventory impact is claimed."
  },
  {
    "slug": "training-center",
    "title": "Training Center Management System",
    "shortTitle": "Training center database",
    "eyebrow": "Database & business rules",
    "period": "Jan — Mar 2026",
    "context": "Database coursework",
    "team": "5 members",
    "role": "Team Lead · Business Rules & Data Design",
    "roles": [
      "ba",
      "ae",
      "pm"
    ],
    "featured": false,
    "summary": "Turning training-center business rules into an ERD, logical model, data dictionary and a connected desktop prototype.",
    "takeaway": "The meaning of a relationship matters as much as the table that stores it.",
    "tools": [
      "ERD",
      "Logical data model",
      "Business rules",
      "SSMS",
      "Python",
      "Qt Designer"
    ],
    "visual": "database",
    "metrics": [
      {
        "value": "A+",
        "label": "Database course grade"
      }
    ],
    "problem": "The project needed a coherent way to represent the entities, relationships and workflows of a language training center, then connect that design to a working interface.",
    "contribution": [
      "Led the team’s initial idea and implementation direction.",
      "Identified business rules, system requirements and workflow logic.",
      "Produced BA/data documentation including an ERD, logical diagram, workflow, business-rule descriptions and data dictionary."
    ],
    "sections": [
      {
        "id": "model",
        "title": "Make business rules part of the data design",
        "body": [
          "The individual deliverables connect requirements and business rules to conceptual and logical models. The data dictionary records how fields should be understood and used.",
          "The emphasis is on how an operational rule becomes a relationship or constraint, so the database structure has a clear business interpretation."
        ],
        "diagram": "database"
      },
      {
        "id": "prototype",
        "title": "Connect the model to a team prototype",
        "body": [
          "The team built a Qt Designer interface connected to a database managed through SQL Server tools. My contribution centered on direction, requirements and database design.",
          "The prototype provides a concrete context for reviewing workflows and data integrity against the documented business rules."
        ]
      },
      {
        "id": "model-to-documentation",
        "title": "Make the design explainable to the team",
        "body": [
          "The ERD describes the conceptual relationships, while the logical model turns those relationships into a database structure. The data dictionary adds field-level meaning, and the workflow documentation keeps the model connected to the center’s operations.",
          "In the five-member team, my work joined the initial direction, business rules and these BA/data artifacts. The connected desktop prototype is the team output that makes the design concrete; the report lets a reviewer inspect both the proposed structure and how the group used it."
        ]
      },
      {
        "id": "outcome",
        "title": "A documented foundation",
        "body": [
          "The project earned A+ in Database coursework. The supplied report captures the design and prototype.",
          "Useful next steps include pairing business rules with explicit validation queries and documenting a clean, reproducible database setup."
        ]
      }
    ],
    "links": [],
    "evidence": [
      "Database project final report and individual BA/data deliverables."
    ],
    "scope": "Academic database design and collaborative desktop prototype."
  },
  {
    "slug": "bach-hoa-xanh",
    "title": "Bách Hóa Xanh — Black-Box Testing",
    "shortTitle": "Bách Hóa Xanh testing",
    "eyebrow": "Individual software testing project",
    "period": "Jan — Feb 2026",
    "context": "Software Testing coursework",
    "team": "Individual project",
    "role": "Test Design · Execution · Reporting",
    "roles": [
      "ba",
      "testing"
    ],
    "featured": false,
    "summary": "Designing and executing a focused set of UI tests for core e-commerce journeys with Katalon Recorder.",
    "takeaway": "A passing test is meaningful only when its expected result and tested scope are clear.",
    "tools": [
      "Katalon Recorder",
      "Test scenarios",
      "Test cases",
      "Excel",
      "Black-box testing"
    ],
    "visual": "testing",
    "metrics": [
      {
        "value": "15",
        "label": "test cases in the report"
      },
      {
        "value": "5",
        "label": "functional areas"
      },
      {
        "value": "A",
        "label": "Software Testing course grade"
      }
    ],
    "problem": "The individual assignment explored how to turn observable e-commerce behavior into test scenarios, concrete inputs, expected outcomes and an execution record.",
    "contribution": [
      "Studied Katalon Recorder and defined the test scenarios and cases.",
      "Executed the black-box UI tests and recorded expected versus actual results.",
      "Wrote the report and described both the results and the limits of the tested scope."
    ],
    "sections": [
      {
        "id": "scope",
        "title": "Define five observable journeys",
        "body": [
          "The test scope covers product search, product details, add-to-cart behavior, category navigation, and product sorting/filtering.",
          "The report describes 15 cases, including valid and invalid search input, repeated add-to-cart actions and combinations of brand filtering and price sorting."
        ]
      },
      {
        "id": "execution",
        "title": "Record what was expected and observed",
        "body": [
          "The execution record pairs each expected result with an actual observation and a status. Katalon Recorder supports repeatable browser actions and checks.",
          "Dynamic site content and interactions such as hover behavior or pop-ups required attention beyond simply recording the happy path."
        ],
        "diagram": "testing"
      },
      {
        "id": "test-design",
        "title": "Use contrasting inputs to test observable behavior",
        "body": [
          "The cases go beyond a single successful shopping path: valid and invalid search inputs check how the interface responds to different queries; repeated cart actions explore repeated user behavior; filtering and sorting cases examine combined controls.",
          "I documented the expected outcome before comparing it with the actual result. This makes the execution record useful to another reader: the status is tied to a specific input and observation, with the report and workbook providing the detailed evidence."
        ]
      },
      {
        "id": "outcome",
        "title": "Describe the limits of a passing result",
        "body": [
          "The report records all scoped cases passing, and the course grade was A. This is an individual coursework exercise on a public website.",
          "The scope does not establish security, performance or full regression coverage. The report identifies additional negative cases and multi-session behavior as future work."
        ]
      }
    ],
    "links": [],
    "evidence": [
      "Individual testing report and scenario/case/execution workbook."
    ],
    "scope": "Coursework UI testing. No employment relationship with Bách Hóa Xanh or comprehensive quality certification is implied."
  },
  {
    "slug": "blockchain-research",
    "title": "Blockchain & AI for Fraud Detection",
    "shortTitle": "Blockchain & AI research",
    "eyebrow": "Published academic research · ESG",
    "period": "Jan — Jun 2025",
    "context": "Collaborative journal paper",
    "team": "Co-authored research",
    "role": "Co-author · Literature Review & Research Support",
    "roles": [
      "research"
    ],
    "featured": false,
    "summary": "Supporting research on blockchain and AI for transaction fraud detection in the open metaverse through an ESG perspective.",
    "takeaway": "Research communication needs the same care as analysis: traceable references, precise claims and understandable visuals.",
    "tools": [
      "Literature review",
      "Research writing",
      "Reference checking",
      "Visualization review"
    ],
    "visual": "research",
    "metrics": [
      {
        "value": "Published",
        "label": "HaUI Journal of Science and Technology"
      },
      {
        "value": "Jun 2025",
        "label": "volume 61 · issue 6"
      }
    ],
    "problem": "The paper investigates the intersection of blockchain, AI, transaction fraud detection and ESG in the open metaverse. The collaborative research required a structured literature foundation and clear presentation of its findings.",
    "contribution": [
      "Conducted literature review and collected references to support the study.",
      "Supported research writing and editing.",
      "Reviewed the accuracy and clarity of data visualizations."
    ],
    "sections": [
      {
        "id": "literature",
        "title": "Build the literature foundation",
        "body": [
          "My work focused on finding and organizing relevant references, supporting the manuscript and checking the presentation of visual evidence.",
          "The paper is a collaborative research output, with my individual contribution focused on literature, writing support and visualization review."
        ]
      },
      {
        "id": "research-communication",
        "title": "Support a traceable research narrative",
        "body": [
          "The literature work supports a study that crosses several domains: transaction fraud, blockchain, AI, the open metaverse and ESG. My contribution was to help establish and communicate that foundation through reference collection, literature review and manuscript support.",
          "I also reviewed the clarity and accuracy of visualizations. The published article is the evidence for the research outcome and co-authorship; the contribution described here remains focused on literature, writing and visual review."
        ]
      },
      {
        "id": "publication",
        "title": "Published research outcome",
        "body": [
          "The paper was published in the Journal of Science and Technology, Hanoi University of Industry, volume 61, issue 6, June 2025.",
          "The official English title is “The Application of Blockchain and AI in Transaction Fraud Detection in the Open Metaverse: An ESG Perspective.”"
        ]
      }
    ],
    "links": [
      {
        "label": "Read journal article",
        "href": "https://vjol.info.vn/dhcnhn/vi/article/view/127005/"
      },
      {
        "label": "View DOI",
        "href": "https://doi.org/10.57001/huih5804.2025.234"
      }
    ],
    "evidence": [
      "Published paper listing Nguyen Thi Phuong Thao as a co-author."
    ],
    "scope": "Co-authored research; individual contribution is literature review, writing/editing support and visualization review."
  },
  {
    "slug": "duty-scheduling",
    "title": "BI Lab — Duty Scheduling",
    "shortTitle": "Internal duty scheduling",
    "eyebrow": "Internal initiative · project snapshot",
    "period": "BI Lab activities",
    "context": "Internal team tool",
    "team": "BI Lab team",
    "role": "Management · Business Analysis",
    "roles": [
      "ba",
      "pm"
    ],
    "featured": false,
    "summary": "Coordinating an internal Apps Script initiative to automate duty scheduling.",
    "takeaway": "Internal tools need clear operational requirements and someone to connect the work.",
    "tools": [
      "Requirements",
      "Team coordination",
      "Google Apps Script (team implementation)"
    ],
    "visual": "scheduling",
    "metrics": [],
    "problem": "The lab team developed an internal scheduling initiative to support duty assignment.",
    "contribution": [
      "Contributed through management and business analysis.",
      "Coordinated the team responsible for the Apps Script implementation."
    ],
    "sections": [
      {
        "id": "scope",
        "title": "My role in the initiative",
        "body": [
          "This is an example of internal tool delivery within my Technology & Research division responsibilities. The team used Apps Script for duty scheduling.",
          "My contribution focused on managing the work and supporting business analysis, with coding carried out by team members."
        ]
      },
      {
        "id": "delivery-context",
        "title": "Connect an operational need with team delivery",
        "body": [
          "Duty assignment is an internal coordination task, so the starting point was the lab’s scheduling need. The team used Google Apps Script for the tool, while my contribution was to support analysis and organize the work within my division responsibilities.",
          "This initiative illustrates my project-management contribution alongside academic research and event work: connecting the purpose of an internal tool with the members building it. The technical implementation was carried out by teammates."
        ]
      }
    ],
    "links": [],
    "evidence": [
      "BI Lab initiative: duty scheduling with Google Apps Script."
    ],
    "scope": "Internal team project · management and business analysis contribution."
  },
  {
    "slug": "research-tracking",
    "title": "Research Activity Tracking",
    "shortTitle": "Research activity tracking",
    "eyebrow": "Internal initiative · project snapshot",
    "period": "BI Lab activities",
    "context": "Internal team application",
    "team": "BI Lab team",
    "role": "Management · Business Analysis",
    "roles": [
      "ba",
      "pm"
    ],
    "featured": false,
    "summary": "Supporting a team application for university research activity statistics through analysis and coordination.",
    "takeaway": "A shared view of research activity starts with agreeing on what needs to be recorded.",
    "tools": [
      "Requirements",
      "Coordination",
      "Research operations"
    ],
    "visual": "research-tracking",
    "metrics": [],
    "problem": "The internal initiative focused on an application for research activity statistics for the university.",
    "contribution": [
      "Participated in the management and business analysis of the team initiative.",
      "Coordinated work with the members implementing the application."
    ],
    "sections": [
      {
        "id": "scope",
        "title": "An internal team contribution",
        "body": [
          "This project is part of the internal applications work described in my BI Lab experience. The focus was research activity statistics.",
          "My role was management and business analysis, connecting the purpose of the application with the team’s delivery work."
        ]
      },
      {
        "id": "information-purpose",
        "title": "Keep the information purpose visible",
        "body": [
          "The application’s purpose was to support university research activity statistics. My management and analysis role connected that reporting purpose with the team developing the application, as part of BI Lab’s internal tool work.",
          "This project complements my research-writing responsibilities: one involves producing research outputs, while this initiative concerns organizing information about research activity. The application was a collaborative team implementation."
        ]
      }
    ],
    "links": [],
    "evidence": [
      "BI Lab initiative: research activity statistics application."
    ],
    "scope": "Internal team project · management and business analysis contribution."
  },
  {
    "slug": "course-information",
    "title": "Course Information for New Students",
    "shortTitle": "Course information website",
    "eyebrow": "Internal initiative · project snapshot",
    "period": "BI Lab activities",
    "context": "Team information website",
    "team": "BI Lab team",
    "role": "Management · Business Analysis",
    "roles": [
      "ba",
      "product",
      "pm"
    ],
    "featured": false,
    "summary": "Coordinating a website that introduces course information to incoming students.",
    "takeaway": "Useful information starts with the questions its audience is trying to answer.",
    "tools": [
      "Business analysis",
      "Information structure",
      "Team coordination"
    ],
    "visual": "course-information",
    "metrics": [],
    "problem": "The team worked on a course information website to introduce courses to new students.",
    "contribution": [
      "Contributed as a manager and business analyst within the internal initiative.",
      "Worked through team coordination; did not directly code the website."
    ],
    "sections": [
      {
        "id": "scope",
        "title": "Supporting a student-facing information tool",
        "body": [
          "The website belongs to the internal initiatives carried out alongside research, workshops and training in BI Lab.",
          "My role centered on management and business analysis, supporting a team website aimed at incoming students."
        ]
      },
      {
        "id": "audience-and-delivery",
        "title": "Connect audience, design and implementation",
        "body": [
          "The intended audience is incoming students looking for course information. My role was management and business analysis: supporting the direction and information structure, then coordinating with teammates responsible for implementing the website.",
          "The Figma link provides a design artifact and the team website provides a way to explore the delivered information experience. Together they give a reviewer more context for the initiative than a description alone, while the implementation remains credited to the team."
        ]
      }
    ],
    "links": [
      {
        "label": "View Figma design",
        "href": "https://www.figma.com/design/SqbauxVhCmVgMRloV990lF/K26?node-id=0-1&t=HWwfHht133C6qOsL-1"
      },
      {
        "label": "Visit team website",
        "href": "https://uel-tech-space.vercel.app"
      }
    ],
    "evidence": [
      "BI Lab initiative: course information website for new students.",
      "Shared Figma design and the team’s published course information website."
    ],
    "scope": "Internal team project · management and business analysis contribution."
  }
].map(project => ({ ...project, documents: documentsByProject[project.slug] || [] }));
