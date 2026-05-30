// ============================================================
//  ENTREPRENEUR DNA - Shared Data
// ============================================================

const QUIZ_QUESTIONS = [
  {
    q: "When you start a new business venture, your very first focus is...",
    options: [
      { icon: "🔭", text: "Map out the 5-year vision & long-term market impact", dim: "V" },
      { icon: "💰", text: "Find the fastest path to first revenue", dim: "P" },
      { icon: "📊", text: "Research data and validate every assumption first", dim: "A" },
      { icon: "🔥", text: "Jump in and figure it out as you go", dim: "S" }
    ]
  },
  {
    q: "Within your team, you are best known as...",
    options: [
      { icon: "🎯", text: "The one who always hits every target", dim: "T" },
      { icon: "❤️", text: "The one who truly understands people", dim: "I" },
      { icon: "⚔️", text: "The one who never backs down from a fight", dim: "R" },
      { icon: "🤝", text: "The one who builds bridges between everyone", dim: "K" }
    ]
  },
  {
    q: "A new market opportunity appears. You...",
    options: [
      { icon: "🗺️", text: "Evaluate how it fits your 5-year strategic roadmap", dim: "V" },
      { icon: "⚡", text: "Move immediately before competitors do", dim: "P" },
      { icon: "📌", text: "Check if it aligns with your current KPIs", dim: "T" },
      { icon: "👥", text: "Ask your community and network what they think", dim: "I" }
    ]
  },
  {
    q: "Your greatest planning superpower is...",
    options: [
      { icon: "📐", text: "Building detailed systems with clear logic and data", dim: "A" },
      { icon: "🌊", text: "Adapting brilliantly and decisively in the moment", dim: "S" },
      { icon: "🏆", text: "Outsmarting and outmaneuvering your rivals", dim: "R" },
      { icon: "🌐", text: "Connecting people and building powerful ecosystems", dim: "K" }
    ]
  },
  {
    q: "What drives your most important business decisions?",
    options: [
      { icon: "🚀", text: "Building something that lasts for decades", dim: "V" },
      { icon: "📊", text: "Data, models, and battle-tested frameworks", dim: "A" },
      { icon: "🎯", text: "Clear milestones, metrics, and deliverables", dim: "T" },
      { icon: "⚔️", text: "Winning where everyone else has failed", dim: "R" }
    ]
  },
  {
    q: "When resources are tight, you prioritize...",
    options: [
      { icon: "💵", text: "Revenue-generating activities right now", dim: "P" },
      { icon: "💡", text: "Testing bold new ideas quickly and cheaply", dim: "S" },
      { icon: "❤️", text: "Keeping team morale and culture strong", dim: "I" },
      { icon: "🤝", text: "Leveraging partnerships to multiply impact", dim: "K" }
    ]
  },
  {
    q: "Your growth strategy is best described as...",
    options: [
      { icon: "🏗️", text: "Build a platform others can grow and profit from", dim: "V" },
      { icon: "💡", text: "Experiment fast, iterate, and scale what works", dim: "S" },
      { icon: "🎯", text: "Dominate one vertical completely before expanding", dim: "T" },
      { icon: "🌱", text: "Grow through community and deep collaboration", dim: "K" }
    ]
  },
  {
    q: "In a high-stakes negotiation, you naturally...",
    options: [
      { icon: "💰", text: "Focus on closing the best deal right now", dim: "P" },
      { icon: "📋", text: "Come prepared with detailed data and clear terms", dim: "A" },
      { icon: "👂", text: "Listen deeply to truly understand their needs", dim: "I" },
      { icon: "🦁", text: "Play to win - this is a competition", dim: "R" }
    ]
  },
  {
    q: "What kind of founder legacy excites you most?",
    options: [
      { icon: "🌍", text: "An empire that reshapes an entire industry", dim: "V" },
      { icon: "⚡", text: "Maximum impact and profit delivered right now", dim: "P" },
      { icon: "⚔️", text: "Proving you are the undisputed best in your space", dim: "R" },
      { icon: "🌱", text: "A thriving, loyal community built around your mission", dim: "K" }
    ]
  },
  {
    q: "When you discover a new market insight, you...",
    options: [
      { icon: "🔬", text: "Research it deeply before making any move", dim: "A" },
      { icon: "🚀", text: "Launch a quick test or MVP immediately", dim: "S" },
      { icon: "📌", text: "Convert it into a concrete action plan", dim: "T" },
      { icon: "💬", text: "Share it with people who could benefit most", dim: "I" }
    ]
  },
  {
    q: "When your team disagrees strongly, you...",
    options: [
      { icon: "🎙️", text: "Reconnect everyone back to the long-term vision", dim: "V" },
      { icon: "📊", text: "Bring in data and logic to settle the debate", dim: "A" },
      { icon: "❤️", text: "Make sure every voice is truly heard", dim: "I" },
      { icon: "🌐", text: "Build genuine consensus before moving forward", dim: "K" }
    ]
  },
  {
    q: "Your most natural way to create business value is...",
    options: [
      { icon: "⚡", text: "Executing fast on immediate opportunities", dim: "P" },
      { icon: "🌊", text: "Sensing market needs intuitively before others do", dim: "S" },
      { icon: "🎯", text: "Delivering consistent, measurable results", dim: "T" },
      { icon: "⚔️", text: "Outmaneuvering and outperforming every rival", dim: "R" }
    ]
  }
];

const ARCHETYPES = {
  VATR: {
    name: "The Empire Architect",
    tagline: "You build business kingdoms engineered to dominate for decades.",
    quote: '"Your margin is my opportunity." - Jeff Bezos',
    tags: ["#StrategicKing", "#VisionaryBuilder"],
    accent: "#1A8A6A",
    spectrum: { V: 85, A: 90, T: 80, R: 75 },
    strengths: ["Strategic long-term thinking", "Disciplined execution at scale", "Analytical rigor and precision", "Competitive intensity"],
    blindSpots: ["Can be inflexible when plans shift", "May move too slowly in fast markets", "Can overlook the human element"],
    planning: "Builds highly detailed 3–5 year roadmaps with exact metrics.",
    negotiation: "Data-driven, focused on long-term structural wins.",
    innovation: "Systematic R&D with methodical, structured rollout.",
    roles: ["Chief Executive Officer", "Chief Operating Officer"],
    collaborators: ["VAIK", "PSIK", "PSTR"],
    similar: [{ name: "Jeff Bezos", role: "CEO Amazon" }, { name: "Budi Hartono", role: "Founder Djarum Group" }],
    d30: ["Map your 3 core competitive advantages", "Build a KPI tracking dashboard", "Identify top 3 strategic threats for the year"],
    d60: ["Launch one major long-term strategic partnership", "Optimize operational efficiency by 15%", "Define your 2-year market positioning"],
    d90: ["Secure next funding or revenue milestone", "Build a succession plan for key leadership roles", "Document your scalable operating playbook"]
  },
  VATK: {
    name: "The Ecosystem Architect",
    tagline: "You realize your vision by designing collaborative business ecosystems.",
    quote: '"Our industry does not respect tradition. It only respects innovation." - Satya Nadella',
    tags: ["#MasterCollaborator", "#ConnectionExpert"],
    accent: "#1A8A6A",
    spectrum: { V: 85, A: 90, T: 80, K: 80 },
    strengths: ["Network and systems thinking", "Strategic diplomacy", "Long-term partnership building", "Analytical ecosystem design"],
    blindSpots: ["Can rely too heavily on partners", "Decision-making can be slow", "May struggle to say no"],
    planning: "Builds platforms designed to help all partners grow together.",
    negotiation: "Seeks win-win scenarios where all parties gain.",
    innovation: "Connects disparate dots to create new collaborative value.",
    roles: ["Head of Business Development", "Product Manager (Platform)"],
    collaborators: ["VSIR", "PATR", "PAIR"],
    similar: [{ name: "Satya Nadella", role: "CEO Microsoft" }, { name: "Anthony Salim", role: "CEO Salim Group" }],
    d30: ["Map your 5 most strategic potential partners", "Define your platform's value proposition", "Identify where you need collaborative leverage most"],
    d60: ["Launch 2 strategic partnerships with clear KPIs", "Create your ecosystem onboarding playbook", "Build a joint go-to-market with one partner"],
    d90: ["Establish your platform's network effect metrics", "Expand partner ecosystem by 3 new verticals", "Document your alliance management framework"]
  },
  VAIR: {
    name: "The Charismatic Commander",
    tagline: "You lead your team with a commanding vision and sharp battle strategy.",
    quote: '"Innovation distinguishes between a leader and a follower." - Steve Jobs',
    tags: ["#InspiringLeader", "#StrategicWarrior"],
    accent: "#1A8A6A",
    spectrum: { V: 80, A: 70, I: 75, R: 85 },
    strengths: ["Inspirational leadership", "Powerful communication", "Strong vision", "Team motivation"],
    blindSpots: ["Can be overly dominant", "Impatient with process", "Relies too heavily on charisma"],
    planning: "Paints a compelling big-picture narrative for the team to follow.",
    negotiation: "Uses persuasion, charisma, and vision to win deals.",
    innovation: "Centered on revolutionary user experience and product design.",
    roles: ["Visionary Strategist", "Sales & Growth Driver"],
    collaborators: ["PATR", "VATK", "PAIK"],
    similar: [{ name: "Steve Jobs", role: "Co-Founder Apple" }, { name: "Chairul Tanjung", role: "Founder CT Corp" }],
    d30: ["Define your non-negotiable vision statement", "Identify the 3 people who challenge your thinking best", "Build one system to catch the details you miss"],
    d60: ["Delegate operational ownership to a trusted COO", "Develop a team performance scoreboard", "Create a decision-making framework for when you're not there"],
    d90: ["Build leadership pipeline 2 levels below you", "Establish a culture of structured innovation", "Launch your biggest audacious bet of the year"]
  },
  VAIK: {
    name: "The Culture Catalyst",
    tagline: "You spark movements by building magnetic company cultures.",
    quote: '"Build a company culture so strong it feels like a cult." - Brian Chesky',
    tags: ["#CultureBuilder", "#CommunityMaster"],
    accent: "#1A8A6A",
    spectrum: { V: 75, A: 80, I: 85, K: 75 },
    strengths: ["Building communities", "High emotional intelligence", "Creating beloved brands", "Empathy at scale"],
    blindSpots: ["Hard to measure ROI on culture", "May ignore hard metrics", "Can be too idealistic"],
    planning: "Centers everything on company values and cultural initiatives.",
    negotiation: "Builds trust through shared values and long-term relationships.",
    innovation: "Solves problems by deeply understanding community needs.",
    roles: ["Head of Community", "Chief People Officer"],
    collaborators: ["VATR", "PSTR", "PATK"],
    similar: [{ name: "Bambang Sutantio", role: "Founder Cisarua Mountain Dairy" }, { name: "Brian Chesky", role: "CEO Airbnb" }],
    d30: ["Audit your current culture for gaps vs. vision", "Define 5 non-negotiable cultural principles", "Run your first all-hands storytelling session"],
    d60: ["Launch a team recognition and ritual program", "Create a culture onboarding experience for new hires", "Build community metrics into your OKRs"],
    d90: ["Establish an external brand ambassador program", "Launch your first community-led product initiative", "Measure and publish your culture health score"]
  },
  VSTR: {
    name: "The Game Changer",
    tagline: "You rewrite industry rules through radical vision and lightning execution.",
    quote: '"I\'m a disruptor. That\'s what I do." - Travis Kalanick',
    tags: ["#DisruptionKing", "#GasPedalFounder"],
    accent: "#8A6030",
    spectrum: { V: 90, S: 90, T: 85, R: 90 },
    strengths: ["Bold risk-taking", "Lightning-fast execution", "Extremely competitive", "Radical vision"],
    blindSpots: ["Can burn through resources too fast", "May create unnecessary enemies", "Impatient with rules and process"],
    planning: "Treats plans like blitzkrieg - rapid, decisive, overwhelming.",
    negotiation: "Aggressive and direct - plays to win, always.",
    innovation: "Total disruption - replace the existing with something 10x better.",
    roles: ["Founder/CEO (Early Stage)", "Head of Growth"],
    collaborators: ["PAIK", "PATR", "VAIK"],
    similar: [{ name: "Travis Kalanick", role: "Co-Founder Uber" }, { name: "Otto Toto Sugiri", role: "Founder DCI Indonesia" }],
    d30: ["Identify the one market rule you will break first", "Assemble your 'unfair advantage' stack", "Set a 90-day revenue shock target"],
    d60: ["Build a war chest or runway extension", "Hire the operator who balances your chaos", "Create your competitive intelligence system"],
    d90: ["Capture measurable market share from a major rival", "Build institutional infrastructure around your disruption", "Define your next 10x move"]
  },
  VSTK: {
    name: "The Platform Maestro",
    tagline: "You see where the world is going and build the stage for others to perform on.",
    quote: '"The biggest risk is not taking any risk." - Mark Zuckerberg',
    tags: ["#TechVisionaryLeader", "#ScaleUpMaster"],
    accent: "#8A6030",
    spectrum: { V: 85, S: 80, T: 80, K: 85 },
    strengths: ["Systems thinking", "Long-term vision", "Network effect understanding", "Patient platform building"],
    blindSpots: ["Slow to monetize", "Too technology-focused", "Hard to understand for traditional investors"],
    planning: "Builds technical foundations and platform rules first.",
    negotiation: "Offers strategic partnerships that create mutual ecosystems.",
    innovation: "Creates tools and APIs that enable others to innovate on top.",
    roles: ["Chief Product Officer", "CTO / Technical Founder"],
    collaborators: ["PSIR", "VAIK", "PSIK"],
    similar: [{ name: "Mark Zuckerberg", role: "CEO Meta" }, { name: "William Tanuwijaya", role: "Co-Founder Tokopedia" }],
    d30: ["Define your platform's core infrastructure layer", "Identify first 10 ecosystem participants to onboard", "Build your platform monetization model"],
    d60: ["Launch beta with 3 partner integrations", "Establish developer/partner documentation", "Define network effect measurement"],
    d90: ["Reach first ecosystem milestone (users, transactions, partners)", "Launch second platform layer or feature set", "Publish your platform roadmap publicly"]
  },
  VSIR: {
    name: "The Rockstar Founder",
    tagline: "You are the face of a revolution - personal brand as your greatest weapon.",
    quote: '"I think ordinary people can choose to be extraordinary." - Elon Musk',
    tags: ["#PersonalBrandKing", "#MovementMaker"],
    accent: "#8A6030",
    spectrum: { V: 95, S: 95, I: 90, R: 90 },
    strengths: ["Powerful personal brand", "Inspiring vision", "Exceptional fundraising ability", "Marketing and PR mastery"],
    blindSpots: ["Company too dependent on founder", "May overpromise timelines", "Dislikes being managed"],
    planning: "Sells the 'dream' to investors, employees, and customers.",
    negotiation: "Uses personal influence and magnetism to close deals.",
    innovation: "Bold, paradigm-shifting - challenges the impossible.",
    roles: ["Evangelist / Face of Company", "CEO (Disruptive Tech)"],
    collaborators: ["PATK", "PATR", "VAIR"],
    similar: [{ name: "Elon Musk", role: "CEO Tesla & X Corp" }, { name: "Nadiem Makarim", role: "Co-Founder Gojek" }],
    d30: ["Define your personal brand positioning statement", "Launch a weekly content series on your expertise", "Map your top 20 relationships to cultivate"],
    d60: ["Give a major industry talk or press feature", "Delegate day-to-day operations to a strong COO", "Build a leadership team that runs without you"],
    d90: ["Secure major funding or landmark partnership", "Launch the moonshot project you've been planning", "Build a brand that outlives any one product"]
  },
  VSIK: {
    name: "The Tribe Chief",
    tagline: "You build loyal tribes by leading with intuition, empathy, and community.",
    quote: '"Never give up. Today is hard, tomorrow will be worse, but the day after will be sunshine." - Jack Ma',
    tags: ["#TribeBuilder", "#MissionDriven"],
    accent: "#8A6030",
    spectrum: { V: 70, S: 75, I: 80, K: 70 },
    strengths: ["Emotional intelligence", "Community loyalty building", "Authentic communication", "Deep customer empathy"],
    blindSpots: ["Growth can be slow and organic", "Too emotionally driven in business decisions", "Struggles with technical/operational complexity"],
    planning: "Bottom-up planning, deeply rooted in community input.",
    negotiation: "Focused on long-term trust and shared values.",
    innovation: "Emerges from community pain points and lived experiences.",
    roles: ["Community-Led Growth Leader", "CEO (Direct-to-Consumer Brand)"],
    collaborators: ["PATR", "VSTK", "VATR"],
    similar: [{ name: "Jack Ma", role: "Co-Founder Alibaba" }, { name: "Sandiaga Uno", role: "Founder Saratoga Investama" }],
    d30: ["Map your most loyal 100 community members", "Run 5 deep listening sessions with your tribe", "Define your community's unifying mission statement"],
    d60: ["Launch a community-owned initiative or product", "Create rituals that reinforce tribe identity", "Build a community ambassador program"],
    d90: ["Establish metrics for community health and engagement", "Launch second community vertical or segment", "Publish your tribe's story and manifesto"]
  },
  PATR: {
    name: "The Operational Maestro",
    tagline: "You are the engine of the business - precision, efficiency, and results.",
    quote: '"We are here to make great products." - Tim Cook',
    tags: ["#EfficiencyKing", "#PrecisionFounder"],
    accent: "#7A5420",
    spectrum: { P: 85, A: 90, T: 95, R: 80 },
    strengths: ["Operational efficiency", "Financial management", "Analytical problem-solving", "Profitability focus"],
    blindSpots: ["Less visionary", "Can resist risky innovation", "Can be bureaucratic"],
    planning: "Detailed budgets, efficiency metrics, and bottom-line focus.",
    negotiation: "Hard, data-backed negotiation based on numbers.",
    innovation: "Process improvement to increase efficiency or reduce cost.",
    roles: ["Chief Operating Officer", "Chief Financial Officer"],
    collaborators: ["VAIR", "VSIR", "VSIK"],
    similar: [{ name: "Tim Cook", role: "CEO Apple" }, { name: "Prajogo Pangestu", role: "Founder Barito Pacific" }],
    d30: ["Conduct full operational efficiency audit", "Identify top 3 cost reduction opportunities", "Build your team's accountability dashboard"],
    d60: ["Implement one major process automation", "Launch financial forecasting and cash flow system", "Establish SOP library for all core functions"],
    d90: ["Achieve 15%+ improvement in operational KPI of choice", "Build a self-managing ops team", "Create quarterly business review cadence"]
  },
  PATK: {
    name: "The Alliance Architect",
    tagline: "You solve complex problems by building powerful strategic alliances.",
    quote: '"We\'re not in the business of playing it safe. We\'re in the business of creating a future." - Daniel Ek',
    tags: ["#DealMaker", "#StrategicConnector"],
    accent: "#7A5420",
    spectrum: { P: 80, A: 80, T: 85, K: 75 },
    strengths: ["Complex negotiation", "B2B network building", "Strategic thinking", "Legal and financial structure"],
    blindSpots: ["Can move too slowly due to too many negotiations", "May lose touch with end customer", "Structures can become fragile"],
    planning: "Looks like a complex flowchart of dependencies and agreements.",
    negotiation: "Master of multi-party complex negotiations.",
    innovation: "Industry restructuring or creating new business models via alliances.",
    roles: ["Head of Corporate Development", "CEO (Regulated Industry)"],
    collaborators: ["VSIR", "VAIR", "PSIR"],
    similar: [{ name: "Daniel Ek", role: "CEO Spotify" }, { name: "John Riady", role: "Director Lippo Group" }],
    d30: ["Map your strategic alliance opportunity landscape", "Identify top 5 potential alliance partners", "Create your deal framework and term sheet template"],
    d60: ["Initiate 3 serious alliance conversations", "Build your legal and deal management infrastructure", "Define mutual value creation metrics for each deal"],
    d90: ["Close first major strategic alliance", "Launch joint initiative with primary partner", "Build your alliance management playbook"]
  },
  PAIR: {
    name: "The Customer's Champion",
    tagline: "You live to solve customer problems and win markets through service and trust.",
    quote: '"We have to be the best in the world at what we do." - Howard Schultz',
    tags: ["#CustomerObsessed", "#MarketMaster"],
    accent: "#7A5420",
    spectrum: { P: 90, A: 85, I: 80, R: 70 },
    strengths: ["Deep customer empathy", "Building authentic brands", "Quality focus", "Deep user research"],
    blindSpots: ["May sacrifice profitability for perfection", "Hard to scale fast", "Can reject ideas that conflict with values"],
    planning: "Starts with deep customer research and insight mining.",
    negotiation: "Prioritizes quality and long-term value above short-term gains.",
    innovation: "Driven by unmet or underserved customer needs.",
    roles: ["Head of Product", "CEO (Values-Based Brand)"],
    collaborators: ["VSTR", "PATR", "PSTK"],
    similar: [{ name: "Irwan Hidayat", role: "Director Sido Muncul" }, { name: "Howard Schultz", role: "CEO Starbucks" }],
    d30: ["Run 10 in-depth customer interviews", "Map the complete customer journey end-to-end", "Identify top 3 underserved customer pain points"],
    d60: ["Launch customer advisory board", "Build NPS tracking and response system", "Redesign one customer experience touchpoint from scratch"],
    d90: ["Achieve measurable improvement in customer satisfaction", "Launch customer-co-created product or feature", "Publish your customer-first principles publicly"]
  },
  PAIK: {
    name: "The Collaboration Orchestrator",
    tagline: "You are the conductor - aligning talent and partners in perfect harmony.",
    quote: '"The future is not something to be predicted, it\'s something to be achieved." - Jensen Huang',
    tags: ["#TeamHarmonyLeader", "#CollaborativeGenius"],
    accent: "#7A5420",
    spectrum: { P: 75, A: 75, I: 85, K: 80 },
    strengths: ["Project management", "Cross-functional communication", "Team facilitation", "Creating harmony"],
    blindSpots: ["Trapped in 'committee management'", "Sacrifices speed for consensus", "Struggles in chaotic environments"],
    planning: "Includes every stakeholder - comprehensive and collaborative.",
    negotiation: "Acts as mediator, ensuring all sides feel genuinely heard.",
    innovation: "Collaborative innovation - ideas emerge from team brainstorming.",
    roles: ["Chief of Staff", "Chief Operating Officer"],
    collaborators: ["VSTR", "VAIR", "VSIR"],
    similar: [{ name: "Jensen Huang", role: "CEO Nvidia" }, { name: "Peter Sondakh", role: "Founder Rajawali Group" }],
    d30: ["Map all key stakeholder relationships and pain points", "Launch weekly cross-team sync ritual", "Identify top 3 collaboration bottlenecks to fix"],
    d60: ["Build a shared project management and comms system", "Run a cross-functional problem-solving session", "Create a collaboration health scorecard"],
    d90: ["Launch major cross-team initiative with measurable output", "Build a mentorship and knowledge-sharing program", "Document your collaboration operating system"]
  },
  PSTR: {
    name: "The Market Striker",
    tagline: "You spot market gaps and move at extraordinary speed to claim territory.",
    quote: '"High expectations are the key to everything." - Sam Walton',
    tags: ["#AlwaysClosing", "#MarketCapture"],
    accent: "#1A6A7A",
    spectrum: { P: 80, S: 85, T: 80, R: 85 },
    strengths: ["Lightning fast execution", "Sales focus", "Market adaptability", "Pragmatic thinking"],
    blindSpots: ["May sacrifice long-term quality for speed", "Reactively rather than proactively", "Can run out of steam"],
    planning: "Minimal - focus on MVP and rapid market validation.",
    negotiation: "Fast and transactional - focused on quick close.",
    innovation: "Market-opportunity-driven - first to capture, then refine.",
    roles: ["Sales / Growth Driver", "CEO (Lean Startup)"],
    collaborators: ["VAIK", "PATR", "PAIR"],
    similar: [{ name: "Sam Walton", role: "Co-Founder Walmart" }, { name: "Achmad Zaky", role: "Founder Bukalapak" }],
    d30: ["Identify your fastest-to-win market segment", "Launch a rapid 30-day revenue sprint", "Build your sales playbook and pitch scripts"],
    d60: ["Scale what worked in sprint 1 by 3x", "Hire first dedicated salesperson or growth hire", "Build a repeatable customer acquisition system"],
    d90: ["Hit a specific market share or revenue target", "Establish partnerships that accelerate distribution", "Build the team that owns growth without you"]
  },
  PSTK: {
    name: "The Opportunity Broker",
    tagline: "You connect supply and demand with uncanny intelligence to build business.",
    quote: '"Most entrepreneurial ideas will sound crazy, stupid and uneconomic, and then they\'ll turn out to be right." - Reed Hastings',
    tags: ["#OpportunityHunter", "#DealFlowMaster"],
    accent: "#1A6A7A",
    spectrum: { P: 85, S: 75, T: 75, K: 70 },
    strengths: ["Market dynamics insight", "Transaction intelligence", "Business model creation", "Spotting opportunity everywhere"],
    blindSpots: ["May lack 'soul' in the product", "Over-reliant on market efficiency", "Low brand loyalty"],
    planning: "Design of two-sided markets and transaction ecosystems.",
    negotiation: "Expert at setting fair commissions and deal structures.",
    innovation: "Reducing friction - making transactions faster and easier.",
    roles: ["Business Model Innovator", "CEO (Marketplace)"],
    collaborators: ["PAIR", "VSIK", "PATR"],
    similar: [{ name: "Djoko Susanto", role: "Founder Alfamart" }, { name: "Reed Hastings", role: "Co-Founder Netflix" }],
    d30: ["Map every friction point in your target transaction", "Identify both supply and demand pain points", "Build your first value proposition for both sides"],
    d60: ["Launch MVP marketplace with 10 supply + 10 demand partners", "Define your monetization model clearly", "Establish trust and verification framework"],
    d90: ["Achieve first 100 successful transactions", "Build loyalty and retention mechanisms", "Launch next vertical or adjacent category"]
  },
  PSIR: {
    name: "The Grassroots Gladiator",
    tagline: "You fight in the niche trenches, winning loyalty through grit and authenticity.",
    quote: '"Don\'t be intimidated by what you don\'t know. That can be your greatest strength." - Sara Blakely',
    tags: ["#GrittestFounder", "#NicheDominator"],
    accent: "#1A6A7A",
    spectrum: { P: 95, S: 90, I: 75, R: 95 },
    strengths: ["Extraordinary tenacity", "Building brands from scratch", "Authenticity and relatability", "Passionate selling"],
    blindSpots: ["Struggles to scale", "Resists external help", "Slow to adopt professional systems"],
    planning: "Day-by-day action focus, built on personal experience.",
    negotiation: "Storytelling and mission-driven - wins through trust.",
    innovation: "Personal experience - solving problems you've lived yourself.",
    roles: ["Founder/CEO (Bootstrapped)", "Brand Evangelist"],
    collaborators: ["VSTK", "PATR", "PATK"],
    similar: [{ name: "Kuncoro Wibowo", role: "Chairman Kawan Lama Group" }, { name: "Sara Blakely", role: "Founder Spanx" }],
    d30: ["Define your niche more precisely than anyone else has", "Launch a personal brand content series in your niche", "Identify 20 potential first true fans to convert"],
    d60: ["Build a micro-community around your niche mission", "Create your first scalable product from your expertise", "Establish media presence in your niche space"],
    d90: ["Hire your first operator to free yourself for growth", "Launch systematic outreach to 100 niche customers", "Document your unique competitive moat clearly"]
  },
  PSIK: {
    name: "The Rainmaker",
    tagline: "You conjure business opportunities seemingly from thin air through your network and intuition.",
    quote: '"Work like there is someone working 24 hours a day to take it all away from you." - Mark Cuban',
    tags: ["#InvestorMagnet", "#OpportunityRadar"],
    accent: "#1A6A7A",
    spectrum: { P: 80, S: 80, I: 80, K: 90 },
    strengths: ["Vast and valuable network", "Charisma and persuasion", "Spotting opportunities fast", "Deal closing instinct"],
    blindSpots: ["Can lose focus chasing too many opportunities", "Execution detail is not your strength", "May rely too much on personal relationships"],
    planning: "Your plan is a list of people to call.",
    negotiation: "A social game - you win through relationships and charm.",
    innovation: "Connecting the right people with the right ideas at the right moment.",
    roles: ["Head of Sales / Business Development", "Venture Partner / Angel Investor"],
    collaborators: ["PATR", "VATR", "PAIK"],
    similar: [{ name: "Mark Cuban", role: "Owner Dallas Mavericks" }, { name: "Erick Thohir", role: "Founder Mahaka Group" }],
    d30: ["Map your top 50 most valuable relationships", "Identify 5 deals or partnerships you can close this month", "Build your CRM and relationship tracking system"],
    d60: ["Launch a structured networking and outreach cadence", "Close 2 major deals or partnerships", "Build a referral network that works without you"],
    d90: ["Establish a deal flow pipeline that generates consistently", "Hire an operator to execute on opportunities you open", "Define your selection criteria for which deals to pursue"]
  }
};

// Compatibility: who works best with who
const COMPATIBILITY = {
  VATR: { top: ["VAIK","PSIK","PSTR"], rationale: "Need culture + rainmaker + market speed to execute your vision." },
  VATK: { top: ["VSIR","PATR","PAIR"], rationale: "Need a rockstar face, operational engine, and customer champion." },
  VAIR: { top: ["PATR","VATK","PAIK"], rationale: "Need process rigor, ecosystem thinking, and team harmony." },
  VAIK: { top: ["VATR","PSTR","PATK"], rationale: "Need a builder, market striker, and strategic dealmaker." },
  VSTR: { top: ["PAIK","PATR","VAIK"], rationale: "Need team harmony, operational grounding, and cultural glue." },
  VSTK: { top: ["PSIR","VAIK","PSIK"], rationale: "Need grassroots energy, cultural depth, and rainmaking ability." },
  VSIR: { top: ["PATK","PATR","VAIR"], rationale: "Need alliance builder, operations, and strategic command." },
  VSIK: { top: ["PATR","VSTK","VATR"], rationale: "Need operational backbone, platform thinking, and empire vision." },
  PATR: { top: ["VAIR","VSIR","VSIK"], rationale: "Need charismatic vision, rockstar brand, and community depth." },
  PATK: { top: ["VSIR","VAIR","PSIR"], rationale: "Need a brand face, commander, and grassroots executor." },
  PAIR: { top: ["VSTR","PATR","PSTK"], rationale: "Need disruption energy, ops engine, and opportunity brokering." },
  PAIK: { top: ["VSTR","VAIR","VSIR"], rationale: "Need game-changers and strong personalities to orchestrate." },
  PSTR: { top: ["VAIK","PATR","PAIR"], rationale: "Need culture, operations, and customer obsession to sustain growth." },
  PSTK: { top: ["PAIR","VSIK","PATR"], rationale: "Need customer champion, tribe leader, and operational anchor." },
  PSIR: { top: ["VSTK","PATR","PATK"], rationale: "Need platform thinking, operational scale, and strategic alliances." },
  PSIK: { top: ["PATR","VATR","PAIK"], rationale: "Need empire vision, operational rigor, and team orchestration." }
};
