import { course, department, M, Q } from '../helpers.js';

export default department('CSBS', [
  course('business-communication', 'Business Communication', 'Communication', 'Beginner', 20,
    'Communicate clearly at work: the communication process, business writing, presentations, meetings and cross-cultural communication.',
    ['communication', 'business writing', 'presentations', 'email', 'soft skills'],
    [
      M('Fundamentals of Communication', 20, 'The communication process, barriers and channels.', `
        Communication is the process of sending and receiving messages to create shared understanding. In business it drives coordination, decision-making, customer relationships and leadership.

        The communication process:
        1. A sender has an idea and encodes it into a message (words, visuals, gestures).
        2. The message travels through a channel (face-to-face, email, phone, video call, report).
        3. The receiver decodes and interprets it.
        4. Feedback shows whether the message was understood.
        Noise, anything that distorts the message, can occur at any stage.

        Barriers to communication:
        - Physical: distance, poor connections, background noise.
        - Semantic: jargon, ambiguous words, language differences.
        - Psychological: assumptions, emotions, stress, prejudice and selective perception.
        - Organisational: long hierarchies, information overload, unclear roles.
        - Cultural: different norms for directness, hierarchy and time.

        Directions of communication in organisations: downward (instructions and policies), upward (reports, feedback and suggestions), horizontal (coordination between peers) and diagonal (across departments and levels). The informal "grapevine" spreads information quickly but can carry rumours.

        Non-verbal communication (body language, eye contact, facial expressions, gestures, posture, tone and personal space) often carries more emotional meaning than words. Active listening means giving full attention, avoiding interruptions, asking clarifying questions and paraphrasing to confirm understanding.

        The 7 Cs of effective communication: clear, concise, concrete, correct, coherent, complete and courteous. Choosing the right channel matters: sensitive or complex issues deserve richer channels like face-to-face conversation; routine updates suit email or chat.`),
      M('Business Writing and Email', 25, 'Planning, structure and style of emails, letters, memos and reports.', `
        Business writing should help busy readers understand and act quickly.

        Planning:
        - Identify the purpose (inform, request, persuade) and the reader (their knowledge, needs and likely reaction).
        - Gather information and organise it logically.
        - Use the direct approach (main point first) for routine and positive messages, and the indirect approach (context and reasons before the decision) for bad news or persuasion.

        Style:
        - Use plain language, short sentences and active voice ("The team completed the audit" rather than "The audit was completed by the team").
        - Prefer specific facts over vague statements, and avoid jargon unless the reader shares it.
        - Use a "you" attitude, focusing on the reader's benefits.
        - Use headings, bullet points and white space so text is easy to scan.
        - Proofread carefully for spelling, grammar, names and numbers.

        Email etiquette:
        - Write a clear, specific subject line ("Approval needed: Q3 travel budget by Friday").
        - Keep one topic per email, state any action or deadline early, and close with a clear next step.
        - Use appropriate greetings and sign-offs, and be careful with "Reply all", tone and humour.
        - Never send confidential information carelessly, and pause before sending emotional messages.

        Other formats:
        - Business letters (formal, for external parties) with standard parts: letterhead, date, inside address, salutation, body, complimentary close and signature.
        - Memos for internal announcements.
        - Reports: informal short reports and formal reports with title page, executive summary, introduction, findings, conclusions, recommendations and appendices. The executive summary should stand alone, since many readers read only that.
        - Proposals, minutes of meetings, résumés and cover letters.`),
      M('Presentations and Public Speaking', 25, 'Planning, structuring, designing slides and delivering presentations.', `
        Presentations persuade, inform and build credibility.

        Planning:
        - Define the objective: what should the audience know, feel or do afterwards?
        - Analyse the audience: their knowledge, interests, concerns and expectations.
        - Research and select the most relevant content; less is often more.

        Structure:
        - Opening: grab attention with a question, story, surprising fact or problem; state the purpose and preview the main points.
        - Body: three to five main points arranged logically (chronological, problem–solution, cause–effect or comparison), each supported with evidence, examples and data.
        - Closing: summarise key points, give a clear call to action and finish memorably. Leave time for questions.

        Visual aids:
        - Slides support the speaker; they are not a script. Use one idea per slide, short phrases rather than paragraphs, readable fonts (at least 24 pt), high contrast and relevant images.
        - Charts should be simple, labelled and highlight the key insight.
        - Avoid reading slides aloud.

        Delivery:
        - Rehearse aloud, timing the talk.
        - Make eye contact, use natural gestures and movement, and vary pace, pitch and volume. Pauses add emphasis.
        - Manage nervousness through preparation, breathing and focusing on the message rather than yourself.
        - Handle questions by listening fully, repeating or rephrasing the question, answering briefly and honestly, and offering to follow up if you do not know.

        Virtual presentations require testing technology, looking at the camera, engaging the audience with polls and questions, and keeping energy high. Storytelling makes data memorable by connecting it to people and outcomes.`),
      M('Meetings, Negotiation and Teamwork', 25, 'Running effective meetings, negotiating and communicating in teams.', `
        Meetings are expensive: their cost is the combined time of all participants. Effective meetings need:
        - a clear purpose and a decision on whether a meeting is necessary at all;
        - the right participants only;
        - an agenda circulated in advance, with topics, owners and timings;
        - a facilitator who starts and ends on time, keeps discussion on track, involves quieter members and manages dominant ones;
        - recorded decisions and action items with owners and deadlines, shared promptly as minutes.

        Group discussions (also used in recruitment) assess clarity, listening, logical reasoning, teamwork and leadership. Contribute relevant points, build on others' ideas, support claims with examples and help the group reach conclusions.

        Negotiation reaches agreements between parties with different interests:
        - Distributive (win–lose) negotiation divides a fixed value, like price haggling.
        - Integrative (win–win) negotiation creates value by exploring interests and trading on issues valued differently.
        - Principled negotiation (Fisher and Ury, "Getting to Yes"): separate people from the problem, focus on interests, not positions, generate options for mutual gain and use objective criteria.
        - Know your BATNA (best alternative to a negotiated agreement), which sets your walk-away point, and estimate theirs.
        - Prepare thoroughly, listen actively, ask open questions and document agreements.

        Teamwork communication:
        - Tuckman's stages of team development: forming, storming, norming, performing (and adjourning).
        - Psychological safety, where members feel safe to speak up and admit mistakes, is a key driver of high-performing teams.
        - Give feedback that is specific, timely and focused on behaviour, not personality (for example, the situation–behaviour–impact model).
        - Resolve conflicts by addressing issues early, listening to all sides and seeking collaborative solutions.`),
      M('Intercultural and Digital Communication', 20, 'Communicating across cultures and through digital channels.', `
        Global business brings together people from different cultures, which affects how messages are sent and understood.

        Cultural dimensions:
        - High-context cultures (such as India, Japan and many Middle Eastern countries) rely on implicit meaning, relationships and non-verbal cues; low-context cultures (such as Germany and the USA) prefer explicit, direct communication.
        - Hofstede's dimensions: power distance, individualism versus collectivism, uncertainty avoidance, masculinity versus femininity, long-term orientation and indulgence.
        - Attitudes to time vary: monochronic cultures value punctuality and one task at a time; polychronic cultures are more flexible and relationship-focused.
        - Differences in greetings, gestures, eye contact, personal space, dress and gift-giving can cause misunderstandings.

        Good practice: research the other culture, avoid stereotypes, use simple language without idioms or slang, confirm understanding, be patient and respectful, and adapt while staying authentic. India's own diversity of languages and regional cultures makes these skills valuable even within the country.

        Digital communication:
        - Choose channels deliberately: instant messaging for quick coordination, email for documented communication, video calls for discussion and relationship building, and collaboration tools (Slack, Microsoft Teams, shared documents) for teamwork.
        - Respect time zones and working hours; set expectations for response times.
        - Write messages that are clear without tone of voice, because written text is easily misread.
        - Maintain a professional online presence on platforms such as LinkedIn.
        - Protect privacy and security: be wary of phishing, verify requests for money or data, and follow company policies.
        - In video meetings, mute when not speaking, use good lighting and a neutral background, and look at the camera.`),
    ],
    [
      Q('Fundamentals of Communication', 'In the communication process, what confirms that a message was understood?', ['Encoding', 'Noise', 'Feedback', 'Channel'], 2, 'Feedback closes the loop.'),
      Q('Fundamentals of Communication', 'Jargon that the receiver does not understand is which kind of barrier?', ['Physical', 'Semantic', 'Organisational', 'Psychological'], 1, 'Semantic barriers relate to the meaning of words.'),
      Q('Business Writing and Email', 'When is the indirect approach preferred?', ['Routine requests', 'Delivering bad news or persuading', 'Good news', 'Meeting invitations'], 1, 'Giving reasons first softens bad news.'),
      Q('Business Writing and Email', 'Which sentence uses active voice?', ['The report was written by Priya.', 'Priya wrote the report.', 'The report has been written.', 'Writing of the report was done.'], 1, 'Active voice puts the doer first.'),
      Q('Presentations and Public Speaking', 'What is the main role of slides in a presentation?', ['A script to read aloud', 'To support the speaker with key points and visuals', 'To include every detail', 'To replace the speaker'], 1, 'Slides support, not replace, the speaker.'),
      Q('Presentations and Public Speaking', 'What should a presentation’s closing include?', ['New unrelated topics', 'A summary and a clear call to action', 'Only thank you', 'Detailed raw data'], 1, 'Summarise and tell the audience what to do next.'),
      Q('Meetings, Negotiation and Teamwork', 'What does BATNA stand for?', ['Best Agreement To Negotiate Always', 'Best Alternative To a Negotiated Agreement', 'Basic Approach To New Accounts', 'Business Agenda To Note Actions'], 1, 'Your BATNA sets your walk-away point.'),
      Q('Meetings, Negotiation and Teamwork', 'Which is the correct order of Tuckman’s team stages?', ['Norming, forming, storming, performing', 'Forming, storming, norming, performing', 'Storming, forming, performing, norming', 'Performing, norming, storming, forming'], 1, 'Forming → storming → norming → performing.'),
      Q('Intercultural and Digital Communication', 'High-context cultures rely heavily on…', ['Explicit written contracts only', 'Implicit meaning, relationships and non-verbal cues', 'Speed of communication', 'Avoiding all meetings'], 1, 'Context and relationships carry much of the meaning.'),
      Q('Intercultural and Digital Communication', 'Why should written digital messages be extra clear?', ['They are expensive', 'They lack tone of voice and can be misread', 'They are always formal', 'They are automatically translated'], 1, 'Without tone and body language, text is easily misinterpreted.'),
    ]),

  course('financial-management-and-accounting', 'Financial Management & Accounting', 'Finance', 'Intermediate', 28,
    'Accounting principles and statements, ratio analysis, time value of money, capital budgeting, cost of capital and working capital.',
    ['accounting', 'financial statements', 'capital budgeting', 'npv', 'ratio analysis'],
    [
      M('Accounting Principles and the Accounting Cycle', 25, 'The accounting equation, double entry, journals, ledgers and trial balance.', `
        Accounting identifies, records, classifies and summarises financial transactions and communicates the results to users such as owners, managers, lenders, investors and tax authorities.

        Branches: financial accounting (external reporting), cost accounting (product costs) and management accounting (information for decisions).

        Key concepts and principles:
        - Business entity: the business is separate from its owners.
        - Going concern: the business will continue operating.
        - Accrual: revenues and expenses are recorded when earned or incurred, not when cash moves.
        - Matching: expenses are matched with the revenues they help generate.
        - Consistency, prudence (conservatism), materiality, historical cost and money measurement.
        In India, companies follow Indian Accounting Standards (Ind AS), converged with IFRS.

        The accounting equation: Assets = Liabilities + Owner's equity. Every transaction keeps it balanced.

        Double-entry bookkeeping records each transaction with equal debits and credits:
        - Assets and expenses increase with debits; liabilities, equity and income increase with credits.
        - Traditional rules: for personal accounts, debit the receiver and credit the giver; for real accounts, debit what comes in and credit what goes out; for nominal accounts, debit expenses and losses and credit incomes and gains.

        The accounting cycle:
        1. Analyse transactions from source documents (invoices, receipts).
        2. Record them in the journal (book of original entry) and special books such as the cash book.
        3. Post to ledger accounts.
        4. Prepare a trial balance to check that total debits equal total credits. It does not catch every error, such as errors of omission or compensating errors.
        5. Make adjusting entries (accrued and prepaid expenses, depreciation, provisions).
        6. Prepare financial statements and close the books.

        Accounting software such as Tally and ERP systems automate these steps, and GST compliance is integrated in India.`),
      M('Financial Statements and Ratio Analysis', 30, 'Income statement, balance sheet, cash flow statement and key ratios.', `
        Financial statements summarise a company's performance and position.

        - The income statement (profit and loss account) reports revenue, expenses and profit over a period: revenue − cost of goods sold = gross profit; − operating expenses = operating profit (EBIT); − interest and tax = net profit.
        - The balance sheet shows assets, liabilities and equity at a point in time. Assets are non-current (property, plant and equipment, intangibles) and current (inventory, receivables, cash). Liabilities are non-current (long-term loans) and current (payables, short-term borrowings).
        - The cash flow statement shows cash from operating, investing and financing activities. Profit is not cash: a profitable company can fail if it runs out of cash.
        - Notes and the auditor's report give essential context.

        Ratio analysis interprets the statements:
        - Liquidity: current ratio = current assets/current liabilities (around 2 is traditionally comfortable); quick (acid-test) ratio excludes inventory.
        - Solvency (leverage): debt–equity ratio, and interest coverage = EBIT/interest.
        - Profitability: gross and net profit margins, return on assets (ROA), return on equity (ROE) and return on capital employed (ROCE).
        - Efficiency (turnover): inventory turnover, receivables turnover and days sales outstanding, and asset turnover.
        - Market: earnings per share (EPS), price–earnings (P/E) ratio and dividend yield.

        The DuPont analysis breaks ROE into net profit margin × asset turnover × equity multiplier, showing whether returns come from profitability, efficiency or leverage.

        Ratios are meaningful only when compared with past years (trend analysis), competitors and industry benchmarks. Common-size statements express items as percentages of revenue or total assets. Limitations include accounting policy differences, inflation and window dressing.`),
      M('Time Value of Money and Capital Budgeting', 30, 'Compounding, discounting, annuities and investment appraisal techniques.', `
        A rupee today is worth more than a rupee in the future, because it can be invested to earn a return, and because of inflation and risk. This is the time value of money.

        - Future value: FV = PV(1 + r)ⁿ. ₹10,000 invested at 10% for 3 years grows to ₹13,310.
        - Present value: PV = FV/(1 + r)ⁿ. Discounting brings future cash flows to today's value.
        - Annuities are equal periodic payments; their present value uses PVIFA = [1 − (1 + r)^(−n)]/r. Loan EMIs are calculated as annuities.
        - A perpetuity pays forever: PV = C/r.
        - The rule of 72 estimates doubling time: 72/interest rate (72/8 = 9 years).
        - Effective annual rate accounts for more frequent compounding.

        Capital budgeting evaluates long-term investments such as new machines, plants or products:
        - Payback period: the time to recover the initial investment. Simple but ignores the time value of money and cash flows after payback; discounted payback improves it.
        - Accounting rate of return: average profit/average investment; ignores time value.
        - Net present value (NPV): the present value of future cash flows minus the initial investment, discounted at the cost of capital. Accept projects with NPV > 0. NPV directly measures value added to shareholders and is the theoretically preferred method.
        - Internal rate of return (IRR): the discount rate at which NPV = 0. Accept if IRR exceeds the cost of capital. IRR can mislead with non-conventional cash flows (multiple IRRs) or when ranking mutually exclusive projects of different sizes.
        - Profitability index = PV of inflows/initial investment, useful under capital rationing.

        Relevant cash flows are incremental, after-tax cash flows; sunk costs are ignored, opportunity costs are included and depreciation matters only for its tax shield. Sensitivity and scenario analysis address risk.`),
      M('Cost of Capital and Capital Structure', 25, 'Sources of finance, cost of debt and equity, WACC and leverage.', `
        Firms raise long-term finance from several sources:
        - Equity shares, giving ownership and residual claims, with no fixed obligation.
        - Preference shares, with fixed dividends and priority over equity.
        - Debt: debentures, bonds and term loans with fixed interest and repayment obligations.
        - Retained earnings, the profits reinvested in the business.
        - Others: venture capital, private equity, leasing and, for start-ups, angel investors.
        Short-term finance includes trade credit, bank overdrafts, cash credit and commercial paper.

        The cost of capital is the minimum return investors require, used as the discount rate in capital budgeting.
        - Cost of debt after tax: Kd = interest rate × (1 − tax rate). Interest is tax-deductible, making debt cheaper.
        - Cost of preference shares: preference dividend/net proceeds.
        - Cost of equity is the highest because shareholders bear the most risk. It can be estimated by the dividend growth model, Ke = D₁/P₀ + g, or the capital asset pricing model (CAPM): Ke = Rf + β(Rm − Rf), where Rf is the risk-free rate, β the stock's systematic risk and Rm − Rf the market risk premium.
        - Weighted average cost of capital: WACC = Σ(weight × cost of each source), using market-value weights where possible.

        Leverage magnifies results:
        - Operating leverage arises from fixed operating costs: a small change in sales causes a larger change in EBIT.
        - Financial leverage arises from fixed interest costs: changes in EBIT cause larger changes in earnings per share.
        - Combined leverage = operating × financial leverage.

        Capital structure theories ask whether the debt–equity mix affects firm value. Modigliani and Miller argued that, without taxes, it does not; with taxes, debt adds value through the interest tax shield. The trade-off theory balances tax benefits against bankruptcy costs; the pecking order theory says firms prefer internal funds, then debt, then equity.`),
      M('Working Capital and Financial Markets', 25, 'Managing cash, receivables, inventory and payables, and the Indian financial system.', `
        Working capital management ensures that a firm has enough liquidity for daily operations without tying up excessive funds.

        - Gross working capital is total current assets; net working capital = current assets − current liabilities.
        - The operating cycle runs from buying raw materials to collecting cash from customers: inventory period + receivables period. The cash conversion cycle subtracts the payables period. A shorter cycle frees cash.

        Components:
        - Cash management balances liquidity against returns, using cash budgets to forecast surpluses and shortfalls; surplus cash is invested in short-term instruments.
        - Receivables management sets credit policies (credit standards, credit period, discounts for early payment and collection efforts) to balance higher sales against bad debts and financing costs. Factoring sells receivables for immediate cash.
        - Inventory management uses EOQ, reorder levels, ABC analysis and just-in-time systems to balance carrying costs against stock-outs.
        - Payables management uses trade credit wisely without damaging supplier relationships.

        Working capital financing approaches: matching (hedging) short-term needs with short-term finance, conservative (more long-term finance, lower risk but higher cost) and aggressive (more short-term finance, higher risk). Banks finance working capital through cash credit, overdrafts and bill discounting.

        The Indian financial system:
        - Regulators: the Reserve Bank of India (banking, monetary policy and repo rate), SEBI (securities markets), IRDAI (insurance) and PFRDA (pensions).
        - Money markets for short-term funds (treasury bills, commercial paper, certificates of deposit, call money).
        - Capital markets: the primary market for new issues (IPOs) and the secondary market for trading on stock exchanges (NSE and BSE), with indices such as the Nifty 50 and Sensex.
        - Financial intermediaries: banks, NBFCs, mutual funds and insurance companies.
        - Digital payments such as UPI have transformed transactions in India.`),
    ],
    [
      Q('Accounting Principles and the Accounting Cycle', 'What is the accounting equation?', ['Assets = Liabilities − Equity', 'Assets = Liabilities + Equity', 'Equity = Assets + Liabilities', 'Revenue = Assets'], 1, 'Assets are financed by liabilities and owners’ equity.'),
      Q('Accounting Principles and the Accounting Cycle', 'Which principle records revenue when earned rather than when cash is received?', ['Cash basis', 'Accrual', 'Going concern', 'Business entity'], 1, 'Accrual accounting recognises revenue when earned.'),
      Q('Financial Statements and Ratio Analysis', 'Which statement shows a company’s position at a point in time?', ['Income statement', 'Balance sheet', 'Cash flow statement', 'Budget'], 1, 'The balance sheet is a snapshot of assets, liabilities and equity.'),
      Q('Financial Statements and Ratio Analysis', 'What does the current ratio measure?', ['Profitability', 'Liquidity', 'Market value', 'Efficiency only'], 1, 'Current assets/current liabilities measures short-term liquidity.'),
      Q('Time Value of Money and Capital Budgeting', 'What is the future value of ₹10,000 at 10% compounded annually for 2 years?', ['₹11,000', '₹12,000', '₹12,100', '₹13,310'], 2, '10,000 × 1.1² = ₹12,100.'),
      Q('Time Value of Money and Capital Budgeting', 'A project should be accepted if its NPV is…', ['Negative', 'Zero or positive', 'Equal to the investment', 'Below payback'], 1, 'Positive NPV adds value; zero earns exactly the required return.'),
      Q('Cost of Capital and Capital Structure', 'Why is debt usually the cheapest source of finance?', ['Lenders take more risk', 'Interest is tax-deductible and lenders bear lower risk', 'It has no repayment', 'It gives ownership'], 1, 'Tax deductibility and priority claims lower the cost of debt.'),
      Q('Cost of Capital and Capital Structure', 'In CAPM, what does beta measure?', ['Total risk', 'Systematic (market) risk', 'Interest rate', 'Dividend yield'], 1, 'Beta measures sensitivity to market movements.'),
      Q('Working Capital and Financial Markets', 'How is the cash conversion cycle calculated?', ['Inventory + receivables − payables periods', 'Receivables − inventory periods', 'Payables + inventory periods', 'Sales/assets'], 0, 'CCC = inventory period + receivables period − payables period.'),
      Q('Working Capital and Financial Markets', 'Which body regulates securities markets in India?', ['RBI', 'SEBI', 'IRDAI', 'NITI Aayog'], 1, 'SEBI regulates capital markets.'),
    ]),

  course('marketing-management', 'Marketing Management', 'Marketing', 'Beginner', 24,
    'Understand customers and markets: segmentation, targeting and positioning, the marketing mix, branding and digital marketing.',
    ['marketing', 'stp', 'marketing mix', 'branding', 'digital marketing'],
    [
      M('Marketing Concepts and Environment', 20, 'Needs, wants, value, marketing orientations and environmental analysis.', `
        Marketing is the process of creating, communicating and delivering value to customers and managing customer relationships profitably.

        Core concepts:
        - Needs are basic human requirements (food, belonging); wants are needs shaped by culture and personality (a dosa, a smartphone brand); demand is wants backed by purchasing power.
        - Customer value is the difference between perceived benefits and costs. Satisfaction depends on whether performance meets expectations; delighted customers become loyal and recommend the brand.
        - Exchange, markets and relationships: marketing builds long-term relationships, since retaining customers usually costs far less than acquiring new ones. Customer lifetime value captures the long-term worth of a customer.

        Marketing management orientations have evolved:
        - Production concept: focus on efficiency and availability.
        - Product concept: focus on quality and features (risking "marketing myopia").
        - Selling concept: aggressive selling and promotion.
        - Marketing concept: identify customer needs and satisfy them better than competitors.
        - Societal and holistic marketing: consider society's long-term welfare, sustainability, ethics and all stakeholders.

        The marketing environment:
        - The microenvironment: the company, suppliers, intermediaries, customers, competitors and publics.
        - The macroenvironment, analysed with PESTEL: political, economic, social, technological, environmental and legal factors. In India, examples include GST, rising disposable incomes, a young population, smartphone and UPI adoption, and growing rural markets.

        SWOT analysis matches internal strengths and weaknesses with external opportunities and threats. Porter's five forces (rivalry, threat of new entrants, substitutes, buyer power and supplier power) assess industry attractiveness. Marketing research gathers data through surveys, interviews, observation, experiments and analytics to support decisions.`),
      M('Consumer Behaviour and STP', 25, 'Buying decision process, segmentation, targeting and positioning.', `
        Understanding consumers is the foundation of marketing.

        Factors influencing consumer behaviour:
        - Cultural: culture, subculture (region, religion, language) and social class.
        - Social: family, reference groups, influencers and roles.
        - Personal: age, life-cycle stage, occupation, income, lifestyle and personality.
        - Psychological: motivation (Maslow's hierarchy), perception, learning, beliefs and attitudes.

        The buying decision process:
        1. Problem (need) recognition.
        2. Information search (personal, commercial, public and experiential sources, increasingly online reviews).
        3. Evaluation of alternatives.
        4. Purchase decision, influenced by others' attitudes and unexpected factors.
        5. Post-purchase behaviour, including satisfaction or cognitive dissonance.
        High-involvement purchases (cars, houses) involve extensive decision-making; low-involvement purchases (soap, biscuits) are habitual. Business (B2B) buying involves buying centres with several roles.

        Segmentation, targeting and positioning (STP):
        - Segmentation divides a market into groups with similar needs: geographic (region, urban or rural), demographic (age, gender, income, education), psychographic (lifestyle, values, personality) and behavioural (usage rate, benefits sought, loyalty, occasions). Segments should be measurable, accessible, substantial, differentiable and actionable.
        - Targeting selects segments to serve: undifferentiated (mass) marketing, differentiated marketing (several segments with different offers), concentrated (niche) marketing and micromarketing (local or individual).
        - Positioning establishes a distinctive place for the brand in the target customers' minds relative to competitors. Positioning statements define the target, the frame of reference, the point of difference and reasons to believe. Perceptual maps visualise positions, and differentiation can be based on product, service, people, channel or image.`),
      M('Product and Price Decisions', 25, 'Product levels, product life cycle, new products and pricing strategies.', `
        The marketing mix (4 Ps) is the set of tools a firm uses to implement its positioning: product, price, place and promotion. Services add people, process and physical evidence (7 Ps).

        Product decisions:
        - Product levels: core benefit (the need satisfied), actual product (features, design, quality, brand, packaging) and augmented product (warranty, delivery, installation, after-sales service).
        - Classifications: consumer products (convenience, shopping, specialty and unsought) and industrial products.
        - Product mix decisions involve width (number of product lines), length, depth and consistency.
        - The product life cycle (PLC) has introduction (low sales, high costs), growth (rising sales and competitors), maturity (peak sales, intense competition, the longest stage) and decline. Strategies change at each stage, from building awareness to defending share or harvesting.
        - New product development: idea generation, screening, concept development and testing, business analysis, product development, test marketing and commercialisation. Diffusion of innovation classifies adopters as innovators, early adopters, early majority, late majority and laggards.

        Pricing decisions:
        - Factors: objectives, costs, demand and price elasticity, competition, perceived value and regulations.
        - Methods: cost-plus pricing, target return pricing, value-based pricing (based on customer perceived value) and competition-based (going-rate) pricing.
        - New product strategies: skimming (high initial price for early adopters, as with premium smartphones) and penetration (low price to gain share quickly, as with Jio's mobile data launch).
        - Tactics: psychological pricing (₹499), discounts, bundling, dynamic pricing (airlines, ride-hailing), freemium models and geographical pricing.
        Price elasticity of demand measures how quantity responds to price; elastic demand rewards price cuts with large volume increases.`),
      M('Place and Promotion', 25, 'Distribution channels, retailing, and integrated marketing communications.', `
        Place (distribution) makes products available where and when customers want them.

        Marketing channels:
        - Direct channels (manufacturer to consumer, as with company websites and D2C brands) and indirect channels with intermediaries: manufacturer → wholesaler → retailer → consumer. Indian FMCG companies use distributors and stockists to reach millions of small kirana shops.
        - Intermediaries add value by reducing the number of transactions, holding inventory, providing credit and market information, and breaking bulk.
        - Distribution intensity: intensive (as many outlets as possible, for soft drinks), selective (some outlets, for appliances) and exclusive (few outlets, for luxury brands).
        - Omnichannel retailing integrates physical stores, e-commerce (Amazon, Flipkart), quick commerce apps and social commerce into a seamless experience.
        - Logistics (warehousing, inventory and transport) and supply chain management deliver efficiently.

        Promotion communicates value and persuades. Integrated marketing communications (IMC) coordinate all tools to deliver a consistent message:
        - Advertising: paid, mass communication through TV, print, radio, outdoor and digital media.
        - Sales promotion: short-term incentives such as discounts, coupons, contests and free samples.
        - Personal selling: face-to-face selling, important in B2B and high-value products.
        - Public relations: building goodwill and managing reputation through publicity, events and sponsorships.
        - Direct and digital marketing.

        Communication models: AIDA (attention, interest, desire, action) guides message design. Communication objectives and budgets are set by methods such as percentage of sales, competitive parity and objective-and-task. Push strategies promote to intermediaries; pull strategies create consumer demand that pulls products through channels.`),
      M('Branding and Digital Marketing', 25, 'Brand equity, brand strategies, digital channels and marketing analytics.', `
        A brand is a name, term, symbol or design that identifies a seller's products and differentiates them from competitors. Strong brands command loyalty and premium prices.

        Brand equity is the added value a brand gives a product. Keller's customer-based brand equity model builds from brand identity (salience) to meaning (performance and imagery), responses (judgements and feelings) and relationships (resonance). Aaker's model includes brand awareness, perceived quality, brand associations and loyalty.

        Brand strategies:
        - Line extensions (new flavours or sizes) and brand extensions (the brand entering new categories, as Tata does).
        - Multibrands in one category (as Hindustan Unilever does with several soap brands) and new brands.
        - Co-branding and licensing.
        - Brand positioning, brand personality and consistent brand identity across touchpoints.

        Digital marketing uses online channels to reach and engage customers:
        - Search engine optimisation (SEO) improves organic visibility; search engine marketing (pay-per-click ads) buys visibility.
        - Social media marketing on platforms such as Instagram, YouTube, LinkedIn and WhatsApp, with influencer marketing.
        - Content marketing builds trust with useful articles, videos and guides.
        - Email marketing and marketing automation nurture leads.
        - Performance marketing pays for measurable outcomes such as clicks or sales.
        - Mobile marketing is especially important in India's mobile-first market.

        Digital marketing is measurable. Key metrics include reach, impressions, click-through rate (CTR), cost per click (CPC), conversion rate, customer acquisition cost (CAC), return on ad spend (ROAS), customer lifetime value (CLV) and churn. The marketing funnel (awareness → consideration → conversion → loyalty → advocacy) guides strategy, and A/B testing compares versions of ads or pages.

        Ethics and regulation matter: honest advertising (ASCI guidelines in India), privacy and consent under the Digital Personal Data Protection Act, and avoiding manipulative "dark patterns".`),
    ],
    [
      Q('Marketing Concepts and Environment', 'Which framework analyses political, economic, social, technological, environmental and legal factors?', ['SWOT', 'PESTEL', 'BCG matrix', 'AIDA'], 1, 'PESTEL scans the macroenvironment.'),
      Q('Marketing Concepts and Environment', 'Focusing so much on the product that customer needs are ignored is called…', ['Marketing myopia', 'Segmentation', 'Positioning', 'Branding'], 0, 'Marketing myopia confuses the product with the need it serves.'),
      Q('Consumer Behaviour and STP', 'Segmenting by lifestyle and values is…', ['Geographic', 'Demographic', 'Psychographic', 'Behavioural'], 2, 'Psychographic segmentation uses lifestyle, values and personality.'),
      Q('Consumer Behaviour and STP', 'What is positioning?', ['Selecting segments', 'Creating a distinctive place for the brand in target customers’ minds', 'Dividing the market', 'Setting prices'], 1, 'Positioning defines how customers perceive the brand versus competitors.'),
      Q('Product and Price Decisions', 'Which product life cycle stage is usually the longest?', ['Introduction', 'Growth', 'Maturity', 'Decline'], 2, 'Most products spend the longest time in maturity.'),
      Q('Product and Price Decisions', 'Setting a low initial price to gain market share quickly is…', ['Skimming', 'Penetration pricing', 'Cost-plus pricing', 'Premium pricing'], 1, 'Penetration pricing builds share rapidly.'),
      Q('Place and Promotion', 'Which distribution intensity suits soft drinks?', ['Exclusive', 'Selective', 'Intensive', 'None'], 2, 'Convenience goods need maximum availability.'),
      Q('Place and Promotion', 'What does AIDA stand for?', ['Advertising, Investment, Demand, Action', 'Attention, Interest, Desire, Action', 'Awareness, Information, Decision, Analysis', 'Attention, Information, Delivery, Advocacy'], 1, 'AIDA guides persuasive communication.'),
      Q('Branding and Digital Marketing', 'Using an established brand name to enter a new product category is…', ['Line extension', 'Brand extension', 'Multibranding', 'Co-branding'], 1, 'Brand extensions leverage existing equity in new categories.'),
      Q('Branding and Digital Marketing', 'What does CTR measure?', ['Cost per sale', 'The share of people who click after seeing an ad', 'Customer retention', 'Revenue growth'], 1, 'Click-through rate = clicks/impressions.'),
    ]),

  course('operations-research', 'Operations Research', 'Decision Science', 'Advanced', 30,
    'Quantitative decision-making: linear programming, transportation and assignment problems, network models, queues and decision theory.',
    ['operations research', 'linear programming', 'simplex', 'transportation problem', 'queuing theory'],
    [
      M('Introduction and Linear Programming Formulation', 25, 'OR methodology and formulating linear programmes.', `
        Operations research (OR) applies scientific and mathematical methods to decision-making, helping organisations allocate scarce resources optimally. It began in the Second World War for military logistics and is now used in production planning, logistics, finance, scheduling, telecommunications and healthcare.

        The OR approach:
        1. Define the problem and objectives.
        2. Build a mathematical model of the system.
        3. Collect data and solve the model.
        4. Validate the model and solution.
        5. Implement and monitor.

        Linear programming (LP) optimises a linear objective function subject to linear constraints. Every LP has:
        - Decision variables: the quantities to decide, such as units of each product to make.
        - An objective function to maximise (profit) or minimise (cost).
        - Constraints representing limited resources (machine hours, materials, labour, demand).
        - Non-negativity restrictions.

        Example: a factory makes chairs (x) and tables (y). Profit is ₹500 per chair and ₹800 per table. Each chair needs 2 hours of carpentry and each table 4 hours, with 100 hours available; each chair needs 3 hours of finishing and each table 2 hours, with 90 hours available.
        Maximise Z = 500x + 800y
        subject to 2x + 4y ≤ 100, 3x + 2y ≤ 90, x, y ≥ 0.

        Assumptions of LP: proportionality, additivity, divisibility (variables can be fractional; otherwise integer programming is needed), certainty of coefficients and non-negativity.

        Applications include product mix, blending (animal feed, petroleum), diet problems, portfolio selection, workforce scheduling, advertising media selection and refinery planning.`),
      M('Solving LP: Graphical and Simplex Methods', 30, 'Graphical solution, simplex algorithm, special cases, duality and sensitivity.', `
        Graphical method, for two variables:
        - Plot each constraint as a line and shade the feasible side; the intersection of all is the feasible region, a convex polygon.
        - The optimal solution lies at a corner point (vertex) of the feasible region. Evaluate the objective at each corner, or slide an iso-profit line until it last touches the region.
        In the chairs and tables example, the corners include (0, 25), (20, 15) and (30, 0). Z at (20, 15) = 500×20 + 800×15 = ₹22,000, the maximum.

        The simplex method, developed by George Dantzig, solves LPs with many variables:
        - Convert inequalities to equations by adding slack variables (for ≤) or subtracting surplus variables and adding artificial variables (for ≥ and =).
        - Start at a basic feasible solution and move to adjacent corner points that improve the objective.
        - The entering variable has the most negative coefficient in the objective row (for maximisation); the leaving variable is chosen by the minimum ratio test, which keeps the solution feasible.
        - Stop when no further improvement is possible (all objective row coefficients are non-negative for maximisation).
        - The Big-M and two-phase methods handle artificial variables.

        Special cases: alternative optima (an objective line parallel to a binding constraint), unbounded solutions (the objective can increase indefinitely), infeasibility (no point satisfies all constraints) and degeneracy.

        Duality: every LP (primal) has a dual. The optimal values of both are equal. Dual variables are shadow prices, the change in the objective per unit increase in a resource. For example, if an extra carpentry hour adds ₹150 to profit, the business should pay at most ₹150 for it.

        Sensitivity analysis studies how the optimum changes with objective coefficients or resource availability. Solvers such as Excel Solver, LINGO and Python libraries handle real problems with thousands of variables.`),
      M('Transportation and Assignment Problems', 30, 'Special LP structures for shipping goods and allocating tasks.', `
        Transportation problems find the least-cost way to ship goods from sources (factories) with given supplies to destinations (warehouses) with given demands, where unit shipping costs are known.

        - A balanced problem has total supply equal to total demand; otherwise a dummy source or destination with zero cost is added.
        - A basic feasible solution has m + n − 1 occupied cells for m sources and n destinations.

        Initial solution methods:
        - North-west corner rule: simple but ignores costs.
        - Least cost method: allocates to the cheapest cells first.
        - Vogel's approximation method (VAM): calculates penalties (the difference between the two lowest costs in each row and column) and allocates where the penalty is highest. It usually gives a near-optimal start.

        Optimality testing: the modified distribution (MODI or u–v) method computes ui and vj for occupied cells (ui + vj = cij) and opportunity costs for empty cells. If any empty cell has a negative reduced cost, the solution can be improved by reallocating along a closed loop (the stepping-stone path). Degeneracy, with fewer than m + n − 1 occupied cells, is handled by adding a tiny allocation ε.

        Assignment problems assign n jobs to n workers (or machines) one-to-one to minimise total cost or time, or maximise profit. The Hungarian method:
        1. Subtract the row minimum from each row, then the column minimum from each column.
        2. Cover all zeros with the minimum number of lines.
        3. If the number of lines equals n, an optimal assignment exists among the zeros.
        4. Otherwise, subtract the smallest uncovered value from uncovered cells, add it at line intersections and repeat.
        Unbalanced problems add dummy rows or columns; maximisation problems are converted by subtracting each value from the largest; prohibited assignments get a very high cost.

        The travelling salesman problem, visiting each city once with minimum distance, looks similar but is much harder.`),
      M('Network Models and Game Theory', 25, 'Shortest path, minimal spanning tree, maximal flow and games.', `
        Many problems can be modelled as networks of nodes connected by arcs.

        - Shortest path problem: find the shortest route from a source to a destination, as in route planning and network routing. Dijkstra's algorithm labels nodes with tentative distances and permanently fixes the closest unvisited node at each step; it requires non-negative arc lengths.
        - Minimal spanning tree: connect all nodes with minimum total length and no cycles, for example laying cables, pipelines or roads. Kruskal's algorithm adds the shortest arcs that do not form cycles; Prim's algorithm grows the tree from a starting node.
        - Maximal flow problem: find the maximum flow from a source to a sink through arcs with capacity limits, such as traffic, water or data networks. The Ford–Fulkerson algorithm repeatedly finds augmenting paths. The max-flow min-cut theorem states that maximum flow equals the capacity of the minimum cut separating source and sink.
        - Project scheduling with CPM and PERT is also a network model.

        Game theory analyses competitive situations where each player's outcome depends on others' choices.
        - A two-person zero-sum game: one player's gain is the other's loss, shown in a payoff matrix.
        - The maximin principle (the row player maximises the minimum gain) and the minimax principle (the column player minimises the maximum loss). If maximin equals minimax, the game has a saddle point, and both players use pure strategies; that value is the value of the game.
        - Without a saddle point, players use mixed strategies (probabilities of choosing each strategy), found algebraically for 2 × 2 games, graphically for 2 × n games or by linear programming in general.
        - Dominance rules remove strategies that are always worse, simplifying the matrix.

        Non-zero-sum games such as the prisoner's dilemma model cooperation and competition, and the Nash equilibrium is a set of strategies where no player benefits by changing alone.`),
      M('Queuing Theory, Simulation and Decision Analysis', 30, 'Waiting line models, Monte Carlo simulation and decisions under uncertainty.', `
        Queuing (waiting line) theory analyses systems where customers wait for service: bank counters, call centres, toll plazas, hospitals and computer servers. The goal is to balance the cost of providing service against the cost of waiting.

        Components: arrival process (often Poisson, with mean rate λ), service process (often exponential, with mean rate µ), number of servers, queue discipline (usually first come first served) and system capacity. Kendall's notation describes models, such as M/M/1 for Poisson arrivals, exponential service and one server.

        For the M/M/1 model (with λ < µ):
        - Utilisation ρ = λ/µ.
        - Average number in the system Ls = λ/(µ − λ); in the queue Lq = λ²/(µ(µ − λ)).
        - Average time in the system Ws = 1/(µ − λ); in the queue Wq = λ/(µ(µ − λ)).
        - Little's law: L = λW, which holds for almost any queuing system.
        Example: if customers arrive at 8 per hour and are served at 10 per hour, ρ = 0.8 and Ws = 1/(10 − 8) = 0.5 hours. As utilisation approaches 100%, waiting times grow sharply, which is why systems need spare capacity. Multi-server models (M/M/s) are used for staffing decisions.

        Simulation imitates a real system with a model to study its behaviour when analytical solutions are too complex. Monte Carlo simulation uses random numbers to sample from probability distributions (such as daily demand or service times) and repeats many trials to estimate outcomes and risks. Applications include inventory policies, queues, project risk and financial risk.

        Decision theory:
        - Decisions under uncertainty without probabilities: maximax (optimistic), maximin (pessimistic), minimax regret, Hurwicz (weighted optimism) and Laplace (equal probabilities) criteria.
        - Decisions under risk with probabilities: choose the alternative with the highest expected monetary value (EMV). The expected value of perfect information (EVPI) is the most one should pay for perfect forecasts.
        - Decision trees show sequential decisions and chance events, solved by rolling back from the end.`),
    ],
    [
      Q('Introduction and Linear Programming Formulation', 'Which is NOT an assumption of linear programming?', ['Proportionality', 'Additivity', 'Divisibility', 'Exponential growth'], 3, 'LP assumes linear relationships, not exponential ones.'),
      Q('Introduction and Linear Programming Formulation', 'In an LP model, limited resources are represented by…', ['The objective function', 'Constraints', 'Decision variables only', 'Shadow prices'], 1, 'Constraints model resource limits.'),
      Q('Solving LP: Graphical and Simplex Methods', 'Where does the optimal solution of an LP lie?', ['At the centre of the feasible region', 'At a corner point of the feasible region', 'Outside the region', 'Anywhere randomly'], 1, 'Linear objectives reach extremes at vertices.'),
      Q('Solving LP: Graphical and Simplex Methods', 'What does a shadow price represent?', ['The cost of a product', 'The change in objective per unit increase in a resource', 'The number of constraints', 'The slack value'], 1, 'Dual values show the marginal worth of resources.'),
      Q('Transportation and Assignment Problems', 'How many occupied cells does a non-degenerate basic solution have for 3 sources and 4 destinations?', ['7', '6', '12', '5'], 1, 'm + n − 1 = 3 + 4 − 1 = 6.'),
      Q('Transportation and Assignment Problems', 'Which method solves assignment problems?', ['Simplex only', 'Hungarian method', 'Dijkstra’s algorithm', 'Monte Carlo'], 1, 'The Hungarian method efficiently finds optimal assignments.'),
      Q('Network Models and Game Theory', 'Which algorithm finds a minimal spanning tree?', ['Dijkstra’s', 'Kruskal’s', 'Ford–Fulkerson', 'Simplex'], 1, 'Kruskal’s adds shortest arcs that do not form cycles.'),
      Q('Network Models and Game Theory', 'A game has a saddle point when…', ['Maximin equals minimax', 'All payoffs are zero', 'Players cooperate', 'There are three players'], 0, 'Then both players use pure strategies.'),
      Q('Queuing Theory, Simulation and Decision Analysis', 'With λ = 8/hr and µ = 10/hr in an M/M/1 queue, what is the average time in the system?', ['0.1 hr', '0.5 hr', '0.8 hr', '2 hr'], 1, 'Ws = 1/(µ − λ) = 1/2 hour.'),
      Q('Queuing Theory, Simulation and Decision Analysis', 'What does Little’s law state?', ['L = λW', 'L = µ/λ', 'W = λ/µ', 'ρ = λµ'], 0, 'Average number = arrival rate × average time.'),
    ]),

  course('business-analytics', 'Business Analytics', 'Analytics', 'Intermediate', 28,
    'Turn data into decisions: descriptive statistics, data visualisation, predictive modelling, forecasting and prescriptive analytics.',
    ['business analytics', 'statistics', 'regression', 'dashboards', 'forecasting'],
    [
      M('Introduction to Business Analytics', 20, 'Types of analytics, the analytics process and data-driven decision-making.', `
        Business analytics uses data, statistical analysis, models and technology to gain insight and support better business decisions.

        Types of analytics, in increasing value and complexity:
        - Descriptive analytics: what happened? Reports, dashboards and summary statistics, such as monthly sales by region.
        - Diagnostic analytics: why did it happen? Drill-down, segmentation and correlation, such as finding that a sales drop came from one product in one region.
        - Predictive analytics: what will happen? Forecasting and machine learning, such as predicting which customers will churn.
        - Prescriptive analytics: what should we do? Optimisation and simulation, such as setting prices or inventory levels to maximise profit.

        The analytics process (similar to CRISP-DM):
        1. Understand the business problem and define measurable objectives.
        2. Identify and collect relevant data.
        3. Clean and prepare the data, which often takes most of the time.
        4. Explore the data and build models.
        5. Evaluate results against business goals.
        6. Communicate insights and deploy solutions, then monitor them.

        Data sources include transaction systems (ERP, CRM, point-of-sale), web and app analytics, social media, sensors and external sources such as government data. Data types are structured (tables) and unstructured (text, images); variables are categorical (nominal, ordinal) or numerical (interval, ratio).

        Organisations use analytics in marketing (customer segmentation, campaign effectiveness), finance (fraud detection, credit scoring), operations (demand forecasting, supply chain optimisation), HR (attrition prediction) and strategy. Indian examples include e-commerce recommendation engines, UPI fraud detection and dynamic pricing in ride-hailing.

        Analytics only creates value when insights lead to action, which requires clear communication, business understanding and a data-driven culture.`),
      M('Descriptive Statistics and Data Preparation', 25, 'Summarising data, distributions and cleaning data.', `
        Descriptive statistics summarise data so patterns become visible.

        Measures of central tendency:
        - Mean (average): sensitive to outliers.
        - Median (middle value): robust to outliers, so it is preferred for skewed data such as incomes and house prices.
        - Mode (most frequent value): useful for categorical data.

        Measures of dispersion:
        - Range, variance and standard deviation (the typical distance from the mean).
        - Interquartile range (IQR = Q3 − Q1), the spread of the middle 50%, robust to outliers.
        - The coefficient of variation (standard deviation/mean) compares variability across different scales.

        Shape: skewness (asymmetry; income data is typically right-skewed, with mean above median) and kurtosis (tail heaviness). The normal distribution is bell-shaped; about 68% of values fall within one standard deviation of the mean, 95% within two and 99.7% within three. Z-scores standardise values.

        Relationships: covariance and the correlation coefficient r (from −1 to +1) measure linear association. Correlation does not imply causation: ice cream sales and drowning incidents both rise in summer because of a third factor, temperature.

        Data preparation:
        - Handle missing values by deletion, imputation with mean, median or mode, or model-based imputation, after understanding why data is missing.
        - Detect and treat outliers using box plots, the 1.5 × IQR rule or z-scores; investigate whether they are errors or genuine.
        - Remove duplicates, fix inconsistent formats (dates, units, spelling) and validate ranges.
        - Transform variables (log transformations for skewed data, normalisation and standardisation), encode categorical variables (one-hot encoding) and create new features.

        Tools range from spreadsheets (Excel, with pivot tables) to SQL for querying databases and Python (pandas) or R for larger analyses.`),
      M('Data Visualisation and Dashboards', 25, 'Choosing charts, design principles and building dashboards.', `
        Visualisation turns numbers into insight that people can grasp quickly.

        Choosing the right chart:
        - Comparison across categories: bar charts (horizontal bars for long labels). Sort bars to make ranking obvious.
        - Trends over time: line charts.
        - Part-to-whole: stacked bars, or pie charts only for a few categories; treemaps for hierarchies.
        - Distribution: histograms and box plots.
        - Relationships between two variables: scatter plots, with bubble size for a third variable.
        - Geographic patterns: maps.
        - Single key figures: KPI cards with comparisons to targets or previous periods.

        Design principles:
        - Start with the question the audience needs answered and highlight the key message.
        - Maximise the data–ink ratio (Edward Tufte): remove clutter such as heavy gridlines, 3D effects and unnecessary decoration.
        - Start bar chart axes at zero to avoid exaggerating differences.
        - Use colour purposefully: one highlight colour to draw attention, consistent colours for categories, and colour-blind-friendly palettes.
        - Label clearly with titles that state the insight ("Online sales grew 35% in Q2"), axis labels and units.
        - Avoid misleading visuals such as truncated axes, distorted areas and cherry-picked time ranges.

        Dashboards bring together key metrics for monitoring and decision-making:
        - Strategic dashboards for executives track high-level KPIs; operational dashboards monitor real-time activity; analytical dashboards support exploration.
        - Place the most important information top-left, group related metrics, provide filters and drill-down, and keep it to one screen.
        - Choose KPIs that are aligned with objectives, measurable and actionable.

        Tools include Excel, Power BI, Tableau, Looker Studio and Python libraries (matplotlib, seaborn, Plotly). Data storytelling combines visuals, narrative and context to move the audience to action.`),
      M('Predictive Analytics: Regression and Classification', 30, 'Linear and logistic regression, classification models and evaluation.', `
        Predictive analytics uses historical data to predict future outcomes.

        Simple linear regression models a relationship y = β₀ + β₁x + ε, such as sales as a function of advertising spend. The least squares method chooses coefficients that minimise the sum of squared errors.
        - β₁ is the expected change in y for a one-unit change in x.
        - R² (coefficient of determination) is the proportion of variation in y explained by the model, from 0 to 1.
        - p-values test whether coefficients differ significantly from zero.

        Multiple regression uses several predictors: y = β₀ + β₁x₁ + β₂x₂ + …. Adjusted R² penalises unnecessary variables. Watch for multicollinearity (highly correlated predictors), check residual plots for patterns, and use dummy variables for categories. Regression assumes linearity, independence of errors, constant variance and roughly normal residuals.

        Classification predicts categories, such as whether a customer will churn or a transaction is fraudulent:
        - Logistic regression models the probability of an outcome using the logistic (sigmoid) function; coefficients relate to odds ratios.
        - Decision trees split data with simple rules and are easy to explain; random forests and gradient boosting combine many trees for higher accuracy.
        - k-nearest neighbours and naive Bayes are other common methods.

        Model evaluation:
        - Split data into training and test sets (or use cross-validation) to measure performance on unseen data and detect overfitting, where a model memorises noise.
        - For regression: mean absolute error (MAE), root mean squared error (RMSE) and MAPE.
        - For classification: the confusion matrix gives accuracy, precision (of predicted positives, how many are real), recall (of real positives, how many were caught) and F1 score. Accuracy can mislead with imbalanced data: if 1% of transactions are fraud, predicting "no fraud" always is 99% accurate but useless. ROC curves and AUC summarise performance across thresholds.

        Clustering (such as k-means) is an unsupervised method that groups similar customers for segmentation.`),
      M('Forecasting and Prescriptive Analytics', 25, 'Time series forecasting, optimisation, simulation and ethics.', `
        Forecasting predicts future values of a time series such as monthly demand or website traffic.

        Time series components: trend (long-term direction), seasonality (regular patterns within a year, such as festive-season sales around Diwali), cycles (longer economic fluctuations) and random variation.

        Methods:
        - Naive forecasts and moving averages.
        - Exponential smoothing: simple (level only), Holt's method (level and trend) and Holt–Winters (level, trend and seasonality).
        - ARIMA models capture autocorrelation in data.
        - Regression with time and seasonal dummy variables, or with causal drivers such as price and promotions.
        - Machine learning methods for complex patterns with many drivers.
        Accuracy is measured with MAE, RMSE and MAPE on holdout periods. Forecasts should come with ranges, because uncertainty grows with the horizon.

        Prescriptive analytics recommends actions:
        - Optimisation (linear and integer programming) finds the best decisions subject to constraints, such as product mix, workforce scheduling, delivery routes and marketing budget allocation. Excel Solver and Python libraries such as PuLP solve such models.
        - Simulation (Monte Carlo) evaluates decisions under uncertainty, showing the distribution of possible outcomes rather than a single estimate.
        - What-if, scenario and sensitivity analyses test how decisions perform as assumptions change.

        Big data and AI extend analytics with large-scale data processing (Hadoop, Spark, cloud data warehouses), real-time analytics and generative AI assistants for analysis.

        Ethics and governance:
        - Protect privacy and comply with laws such as India's Digital Personal Data Protection Act, 2023: collect data with consent, use it for stated purposes and secure it.
        - Check models for bias that could discriminate unfairly, for example in lending or hiring.
        - Be transparent about model limitations and keep humans accountable for decisions.
        - Ensure data quality and documentation so results can be trusted and reproduced.`),
    ],
    [
      Q('Introduction to Business Analytics', 'Which type of analytics answers “What should we do?”', ['Descriptive', 'Diagnostic', 'Predictive', 'Prescriptive'], 3, 'Prescriptive analytics recommends actions.'),
      Q('Introduction to Business Analytics', 'Which step often takes the most time in analytics projects?', ['Presenting results', 'Data cleaning and preparation', 'Choosing colours', 'Buying software'], 1, 'Preparing data typically consumes most effort.'),
      Q('Descriptive Statistics and Data Preparation', 'Which measure of central tendency is best for skewed income data?', ['Mean', 'Median', 'Mode', 'Range'], 1, 'The median is robust to extreme values.'),
      Q('Descriptive Statistics and Data Preparation', 'A correlation coefficient of −0.9 indicates…', ['No relationship', 'A strong negative linear relationship', 'A weak positive relationship', 'Causation'], 1, 'Values near −1 show strong negative linear association.'),
      Q('Data Visualisation and Dashboards', 'Which chart best shows a trend over time?', ['Pie chart', 'Line chart', 'Scatter plot', 'Treemap'], 1, 'Line charts show change over continuous time.'),
      Q('Data Visualisation and Dashboards', 'Why should bar chart axes start at zero?', ['It looks nicer', 'To avoid exaggerating differences between bars', 'Software requires it', 'To save space'], 1, 'Bar length encodes value; truncated axes distort comparisons.'),
      Q('Predictive Analytics: Regression and Classification', 'What does R² measure in regression?', ['The slope', 'The proportion of variation in y explained by the model', 'The number of variables', 'The error count'], 1, 'R² ranges from 0 to 1.'),
      Q('Predictive Analytics: Regression and Classification', 'Why can accuracy be misleading for fraud detection?', ['Fraud data is small', 'With imbalanced classes, always predicting the majority gives high accuracy', 'Accuracy is always low', 'Fraud cannot be predicted'], 1, 'Precision and recall reveal performance on the rare class.'),
      Q('Forecasting and Prescriptive Analytics', 'Which method handles level, trend and seasonality?', ['Simple moving average', 'Simple exponential smoothing', 'Holt–Winters', 'Naive forecast'], 2, 'Holt–Winters includes seasonal components.'),
      Q('Forecasting and Prescriptive Analytics', 'Which technique evaluates decisions under uncertainty using random sampling?', ['Linear regression', 'Monte Carlo simulation', 'Bar charts', 'Pivot tables'], 1, 'Monte Carlo runs many random trials.'),
    ]),

  course('it-project-management', 'IT Project Management', 'Project Management', 'Intermediate', 24,
    'Deliver IT projects successfully: project life cycle, scope, schedule, cost, risk, agile methods and stakeholder management.',
    ['project management', 'agile', 'scrum', 'risk management', 'pmbok'],
    [
      M('Project Management Fundamentals', 20, 'Projects, the project life cycle, roles and why IT projects fail.', `
        A project is a temporary endeavour undertaken to create a unique product, service or result. It has a defined start and end, unlike ongoing operations. IT projects include developing software, implementing ERP systems, migrating to the cloud and building networks.

        Project management applies knowledge, skills, tools and techniques to meet project requirements. The Project Management Institute's PMBOK Guide is a widely used framework, and PRINCE2 is popular in the UK and government projects.

        The triple constraint (iron triangle) links scope, time and cost; quality sits in the middle. Changing one affects the others: adding features (scope) usually needs more time or money.

        The project life cycle:
        1. Initiation: define the business case, objectives and stakeholders; create the project charter, which authorises the project and names the project manager.
        2. Planning: define scope, schedule, budget, quality, resources, communication, risk and procurement plans.
        3. Execution: carry out the work, manage the team and stakeholders.
        4. Monitoring and controlling: track progress, manage changes and take corrective action (this runs throughout).
        5. Closing: obtain acceptance, hand over deliverables, release resources and record lessons learned.

        Roles: the sponsor (provides funding and support), the project manager (accountable for delivery), the team, stakeholders and, in IT, product owners, business analysts, developers, testers and operations staff. Organisational structures (functional, matrix and projectised) affect the project manager's authority.

        Why IT projects fail: unclear requirements, scope creep, poor estimation, lack of executive support, weak communication, inadequate testing, unrealistic deadlines, technology risks and resistance to change. Studies such as the Standish Group's CHAOS reports have found that many IT projects are late, over budget or deliver less than planned, which shows the value of disciplined project management.`),
      M('Scope, Schedule and Cost Management', 30, 'Requirements, WBS, estimation, scheduling and earned value.', `
        Scope management defines and controls what is and is not included in the project.
        - Collect requirements through interviews, workshops, surveys, prototypes and observation; document them with acceptance criteria and a requirements traceability matrix.
        - The scope statement describes deliverables, exclusions, assumptions and constraints.
        - The work breakdown structure (WBS) decomposes deliverables into smaller work packages that can be estimated, assigned and tracked. The 100% rule says the WBS must include all the work, and only the work.
        - Scope creep (uncontrolled growth) is prevented by formal change control: change requests are assessed for impact on time, cost and quality and approved by a change control board.

        Schedule management:
        - Define activities, sequence them with dependencies (finish-to-start being the most common), estimate durations and develop the schedule.
        - The critical path method (CPM) identifies the longest path and activities with zero float. Schedules are compressed by crashing (adding resources) or fast-tracking (overlapping activities, which adds risk).
        - Gantt charts and milestones communicate the schedule; tools include MS Project, Jira and Smartsheet.

        Estimation techniques: expert judgement, analogous (top-down, from similar projects), parametric (using rates such as cost per function point), bottom-up (summing work packages) and three-point estimates (PERT: (O + 4M + P)/6). In software, story points and planning poker are used in agile teams. Estimates are uncertain early (the cone of uncertainty) and improve as the project progresses.

        Cost management: estimate costs, set the budget (cost baseline plus contingency and management reserves) and control costs.

        Earned value management (EVM) integrates scope, schedule and cost:
        - Planned value (PV), earned value (EV, the budgeted cost of work actually done) and actual cost (AC).
        - Schedule variance SV = EV − PV; cost variance CV = EV − AC.
        - Schedule performance index SPI = EV/PV; cost performance index CPI = EV/AC. Values below 1 indicate delay or overspending.
        - Estimate at completion EAC = BAC/CPI (budget at completion divided by CPI).`),
      M('Agile and Scrum', 30, 'The agile manifesto, Scrum framework, Kanban and scaling agile.', `
        Traditional (waterfall) project management plans everything up front and moves through sequential phases: requirements, design, development, testing and deployment. It suits projects with stable, well-understood requirements but struggles when requirements change, because working software arrives late.

        Agile approaches deliver working software in short iterations, adapting to feedback. The Agile Manifesto (2001) values:
        - individuals and interactions over processes and tools;
        - working software over comprehensive documentation;
        - customer collaboration over contract negotiation;
        - responding to change over following a plan.
        Its twelve principles include early and continuous delivery, welcoming changing requirements, frequent delivery, daily collaboration with business people, sustainable pace and regular reflection.

        Scrum is the most popular agile framework:
        - Roles (accountabilities): the product owner (maximises value, owns and prioritises the product backlog), the Scrum Master (coaches the team, facilitates events, removes impediments) and the developers (self-managing, cross-functional, typically up to about ten people).
        - Events: the sprint (a fixed time box of one to four weeks), sprint planning (selecting backlog items and a sprint goal), the daily scrum (15 minutes to inspect progress and plan the day), the sprint review (demonstrating the increment to stakeholders) and the sprint retrospective (improving how the team works).
        - Artefacts: the product backlog (ordered list of work, often as user stories: "As a student, I want to see my quiz rank so that I can track my progress"), the sprint backlog and the increment, which must meet the definition of done.
        - Velocity (story points completed per sprint) and burndown charts track progress.

        Kanban visualises work on a board (To do, In progress, Done), limits work in progress (WIP) and optimises flow, measuring lead time and cycle time. It suits support and operations teams.

        Scaling frameworks (SAFe, LeSS) coordinate many agile teams. DevOps extends agile into continuous integration and deployment. Hybrid approaches combine predictive planning for some parts with agile delivery for others.`),
      M('Risk, Quality and Procurement Management', 25, 'Identifying and responding to risks, ensuring quality and managing vendors.', `
        Risk management deals with uncertain events that could affect project objectives, positively (opportunities) or negatively (threats).

        Process:
        1. Plan risk management.
        2. Identify risks through brainstorming, checklists, expert interviews, SWOT and assumption analysis. Common IT risks include unclear requirements, key staff leaving, new technology, integration problems, security vulnerabilities, vendor delays and data migration issues.
        3. Qualitative analysis rates probability and impact, using a probability–impact matrix to prioritise.
        4. Quantitative analysis (for major risks) uses expected monetary value, decision trees and Monte Carlo simulation.
        5. Plan responses. For threats: avoid (change the plan to remove the risk), transfer (insurance, fixed-price contracts), mitigate (reduce probability or impact, such as prototyping or extra testing) and accept (with contingency reserves). For opportunities: exploit, share, enhance and accept.
        6. Monitor risks through a risk register with owners, triggers and status, reviewed regularly.

        Quality management ensures deliverables meet requirements and are fit for use:
        - Quality planning defines standards and metrics (defect density, performance, availability, usability).
        - Quality assurance improves processes (code reviews, standards, audits); quality control inspects deliverables (testing at unit, integration, system and user acceptance levels).
        - The cost of quality includes prevention and appraisal costs (cost of conformance) and internal and external failure costs (cost of non-conformance). Fixing defects early is far cheaper than after release.
        - Frameworks include ISO 9001, CMMI (Capability Maturity Model Integration, widely used by Indian IT companies) and Six Sigma.

        Procurement management handles buying products and services from outside:
        - Make-or-buy analysis, statements of work, requests for proposal (RFP) and vendor selection criteria.
        - Contract types: fixed-price (risk on the seller), time and materials (flexible, risk on the buyer) and cost-reimbursable.
        - Service level agreements (SLAs) define performance standards such as uptime and response times, with penalties.
        - Managing outsourcing and offshore vendors is central to the Indian IT services industry.`),
      M('Stakeholders, Communication and Teams', 20, 'Stakeholder engagement, communication planning, leadership and change management.', `
        Projects succeed or fail through people.

        Stakeholder management:
        - Identify everyone who affects or is affected by the project: sponsors, users, managers, IT operations, security, vendors and regulators.
        - Analyse their interest and influence with a power–interest grid: manage closely those with high power and high interest, keep satisfied those with high power and low interest, keep informed those with low power and high interest, and monitor the rest.
        - Plan engagement to move stakeholders from unaware or resistant towards supportive, and track this in a stakeholder register.

        Communication management:
        - A communication plan states who needs what information, when, in what format and through which channel: status reports, dashboards, steering committee meetings, demos and newsletters.
        - The number of communication channels grows quickly with team size: n(n − 1)/2. A team of 10 has 45 channels, which is why small teams communicate more easily.
        - Report honestly, including bad news early, using RAG (red–amber–green) status indicators.

        Team management and leadership:
        - Build the team, clarify roles with a RACI matrix (responsible, accountable, consulted, informed), and develop it through training and team building.
        - Motivation theories (Maslow, Herzberg's hygiene and motivators, McGregor's Theory X and Theory Y) and situational leadership guide management style. Servant leadership is central in agile teams.
        - Manage conflict through collaborating (problem-solving), compromising, smoothing, forcing or withdrawing, preferring collaboration where possible.
        - Distributed and remote teams across time zones need clear working agreements, overlapping hours and good collaboration tools.

        Change management helps users adopt new systems, since technically successful IT projects can still fail if people do not use them. Kotter's eight steps and the ADKAR model (awareness, desire, knowledge, ability and reinforcement) guide organisational change through communication, training, involving users early and celebrating quick wins.`),
    ],
    [
      Q('Project Management Fundamentals', 'Which document formally authorises a project?', ['WBS', 'Project charter', 'Risk register', 'Gantt chart'], 1, 'The charter authorises the project and names the project manager.'),
      Q('Project Management Fundamentals', 'What does the triple constraint link?', ['People, process, tools', 'Scope, time and cost', 'Risk, quality, vendors', 'Planning, execution, closing'], 1, 'Changing scope, time or cost affects the others.'),
      Q('Scope, Schedule and Cost Management', 'What is scope creep?', ['Planned scope', 'Uncontrolled growth of scope without approval', 'A scheduling tool', 'A cost estimate'], 1, 'It is prevented by formal change control.'),
      Q('Scope, Schedule and Cost Management', 'If EV = ₹80,000 and AC = ₹100,000, what is CPI?', ['0.8', '1.25', '20,000', '−20,000'], 0, 'CPI = EV/AC = 0.8, meaning overspending.'),
      Q('Agile and Scrum', 'Who prioritises the product backlog in Scrum?', ['Scrum Master', 'Product owner', 'Developers', 'Project sponsor'], 1, 'The product owner orders the backlog to maximise value.'),
      Q('Agile and Scrum', 'How long is the daily scrum?', ['5 minutes', '15 minutes', '1 hour', 'A full day'], 1, 'The daily scrum is time-boxed to 15 minutes.'),
      Q('Risk, Quality and Procurement Management', 'Buying insurance against a project risk is which response?', ['Avoid', 'Transfer', 'Mitigate', 'Accept'], 1, 'Transfer shifts the impact to a third party.'),
      Q('Risk, Quality and Procurement Management', 'Which contract type places most cost risk on the seller?', ['Time and materials', 'Fixed-price', 'Cost-reimbursable', 'Cost plus fee'], 1, 'The seller absorbs overruns in fixed-price contracts.'),
      Q('Stakeholders, Communication and Teams', 'How many communication channels does a team of 10 have?', ['10', '20', '45', '90'], 2, 'n(n − 1)/2 = 10 × 9/2 = 45.'),
      Q('Stakeholders, Communication and Teams', 'In a RACI matrix, what does “A” stand for?', ['Assigned', 'Accountable', 'Approved', 'Available'], 1, 'Accountable is the person who owns the outcome.'),
    ]),

  course('fundamentals-of-economics', 'Fundamentals of Economics', 'Economics', 'Beginner', 24,
    'Microeconomics and macroeconomics for engineers and managers: demand and supply, market structures, national income, money and policy.',
    ['economics', 'demand and supply', 'market structures', 'gdp', 'monetary policy'],
    [
      M('Basic Economic Concepts', 20, 'Scarcity, opportunity cost, economic systems and the production possibility frontier.', `
        Economics studies how individuals, businesses and societies make choices about using scarce resources to satisfy unlimited wants.

        Core ideas:
        - Scarcity: resources (land, labour, capital and entrepreneurship) are limited compared with wants, so choices must be made.
        - Opportunity cost: the value of the next best alternative given up. If you spend an evening studying instead of working a paid shift, the lost wages are part of the cost.
        - Trade-offs and thinking at the margin: rational decisions compare marginal benefits with marginal costs.
        - Incentives shape behaviour, as when subsidies encourage solar panel installation.

        Microeconomics studies individual consumers, firms and markets (prices, production, competition). Macroeconomics studies the whole economy (GDP, inflation, unemployment, growth, government policy).

        Positive economics describes what is ("raising fuel taxes reduces fuel use"); normative economics prescribes what ought to be ("fuel taxes should be raised").

        The production possibility frontier (PPF) shows the maximum combinations of two goods an economy can produce with its resources and technology:
        - Points on the curve are efficient; points inside indicate unemployment or inefficiency; points outside are currently unattainable.
        - Its bowed-out shape reflects increasing opportunity cost, since resources are not equally suited to all uses.
        - Economic growth, from more resources or better technology, shifts the PPF outward.

        Economic systems answer what, how and for whom to produce:
        - Market economies rely on prices and private ownership.
        - Command economies rely on central planning.
        - Mixed economies combine both. India is a mixed economy that has moved towards market orientation since the 1991 liberalisation, privatisation and globalisation reforms.

        Specialisation and trade based on comparative advantage (lower opportunity cost) let everyone consume more than they could alone.`),
      M('Demand, Supply and Elasticity', 25, 'Laws of demand and supply, market equilibrium and elasticity.', `
        Markets bring buyers and sellers together, and prices coordinate their decisions.

        Demand:
        - The law of demand: other things equal, as price rises, quantity demanded falls, giving a downward-sloping demand curve. Reasons include the substitution effect and the income effect.
        - A change in price moves along the curve. Other factors shift the whole curve: income (normal goods demand rises with income; inferior goods demand falls), prices of related goods (substitutes such as tea and coffee; complements such as cars and petrol), tastes, expectations and the number of buyers.

        Supply:
        - The law of supply: as price rises, quantity supplied rises, giving an upward-sloping supply curve.
        - Supply shifts with input costs, technology, taxes and subsidies, prices of related products, expectations and the number of sellers.

        Equilibrium occurs where quantity demanded equals quantity supplied. Above the equilibrium price there is a surplus, which pushes prices down; below it there is a shortage, which pushes prices up. For example, a poor monsoon reduces the supply of onions, shifting supply left and raising prices.

        Government interventions: price ceilings (maximum prices, such as rent control) cause shortages if set below equilibrium; price floors (such as minimum support prices for crops) cause surpluses if set above it. Taxes and subsidies shift curves.

        Elasticity measures responsiveness:
        - Price elasticity of demand = % change in quantity demanded/% change in price. Demand is elastic (above 1) for goods with close substitutes, luxuries and long time horizons; inelastic (below 1) for necessities such as salt, medicines and petrol in the short run.
        - For elastic demand, a price cut raises total revenue; for inelastic demand, a price rise raises revenue.
        - Income elasticity distinguishes normal and inferior goods, and cross elasticity identifies substitutes (positive) and complements (negative).
        - Price elasticity of supply depends on how easily production can be expanded.`),
      M('Production, Costs and Market Structures', 30, 'Production functions, cost curves and competition from perfect to monopoly.', `
        Firms combine inputs to produce output.

        Production:
        - In the short run, at least one input (such as factory size) is fixed. The law of diminishing marginal returns says that adding more of a variable input (workers) to a fixed input eventually yields smaller increases in output.
        - In the long run, all inputs are variable. Returns to scale may be increasing (doubling inputs more than doubles output), constant or decreasing.

        Costs:
        - Fixed costs (rent, machinery) do not change with output; variable costs (materials, wages) do. Total cost = fixed + variable.
        - Average cost = total cost/output; marginal cost is the additional cost of one more unit. The marginal cost curve cuts the average cost curve at its minimum point.
        - Economies of scale (bulk buying, specialisation, spreading fixed costs) lower long-run average costs; diseconomies of scale (coordination problems) raise them.
        - Economic profit subtracts opportunity costs as well as accounting costs.

        Profit is maximised where marginal revenue equals marginal cost (MR = MC).

        Market structures:
        - Perfect competition: many firms selling identical products, free entry and exit and perfect information. Firms are price takers, and in the long run they earn only normal profit. Agricultural markets come close.
        - Monopoly: a single seller with high barriers to entry (patents, control of resources, economies of scale, government licences). The monopolist sets a higher price and lower output than under competition, causing deadweight loss. Natural monopolies such as electricity distribution are often regulated.
        - Monopolistic competition: many firms selling differentiated products, such as restaurants and clothing brands, with some pricing power and heavy advertising.
        - Oligopoly: a few large interdependent firms, such as telecom operators, airlines and cement makers. They may compete on price or collude (cartels, which are illegal). Game theory explains their strategic behaviour. In India, the Competition Commission of India (CCI) prevents anti-competitive practices.`),
      M('National Income, Inflation and Unemployment', 25, 'Measuring GDP, business cycles, inflation and unemployment.', `
        Macroeconomics measures and explains the performance of the whole economy.

        Gross domestic product (GDP) is the market value of all final goods and services produced within a country in a year. It is measured by:
        - The expenditure method: GDP = C + I + G + (X − M), consumption, investment, government spending and net exports. Consumption is the largest component of India's GDP.
        - The income method: wages, rent, interest and profits.
        - The value-added (production) method: summing value added in agriculture, industry and services. Services make up the largest share of India's GDP.

        Related measures: GNP (adds net income from abroad), net domestic product (subtracts depreciation) and per capita income (national income/population). Nominal GDP uses current prices; real GDP adjusts for inflation using a base year, so real growth shows changes in actual output. GDP does not capture income distribution, unpaid work, environmental damage or well-being, so measures such as the Human Development Index complement it. India's National Statistical Office publishes GDP estimates.

        Business cycles are fluctuations in economic activity: expansion, peak, contraction (recession) and trough.

        Inflation is a sustained rise in the general price level.
        - In India it is measured by the Consumer Price Index (CPI), the basis for the RBI's inflation target of 4% (with a band of 2–6%), and the Wholesale Price Index (WPI).
        - Demand-pull inflation comes from excess demand; cost-push inflation from rising input costs such as oil prices.
        - Inflation erodes purchasing power, hurts people on fixed incomes and savers, and creates uncertainty; deflation is also harmful because it discourages spending.

        Unemployment types: frictional (between jobs), structural (skills mismatched with jobs, often due to technology), cyclical (from recessions) and seasonal (common in agriculture). India also faces disguised unemployment and underemployment. The Periodic Labour Force Survey measures employment in India.`),
      M('Money, Banking and Economic Policy', 25, 'Money and banking, monetary and fiscal policy, and international trade.', `
        Money serves as a medium of exchange, unit of account, store of value and standard of deferred payment. The money supply includes currency and bank deposits; India now also has digital payments through UPI and the RBI's pilot of a digital rupee.

        Banks accept deposits and make loans. Through fractional reserve banking, they create money: an initial deposit, partly lent out, ends up as deposits in other banks, multiplying the money supply (the money multiplier).

        The central bank, the Reserve Bank of India (RBI), issues currency, regulates banks, manages foreign exchange and conducts monetary policy. The Monetary Policy Committee sets the policy repo rate (the rate at which the RBI lends to banks) to target inflation.
        - Contractionary (tight) policy raises interest rates to reduce borrowing, spending and inflation.
        - Expansionary (easy) policy lowers rates to encourage borrowing and growth.
        - Other tools include the cash reserve ratio (CRR), statutory liquidity ratio (SLR) and open market operations (buying or selling government securities).

        Fiscal policy uses government spending and taxation:
        - Expansionary fiscal policy (more spending, lower taxes) boosts demand during slowdowns, with a multiplier effect on output.
        - Contractionary fiscal policy cools an overheating economy.
        - The Union Budget sets spending and revenue. Direct taxes include income tax and corporate tax; indirect taxes include GST, introduced in 2017 to unify India's indirect taxes.
        - The fiscal deficit (government borrowing need) is managed under fiscal responsibility targets; high deficits can raise interest rates and crowd out private investment.

        International trade and finance:
        - Comparative advantage explains gains from trade; tariffs and quotas protect domestic industries but raise prices.
        - The balance of payments records a country's transactions with the world: the current account (trade in goods and services, remittances, where India is a leading recipient) and the capital account (investment flows such as FDI).
        - Exchange rates between the rupee and other currencies are largely market-determined, with RBI intervention to reduce volatility. A weaker rupee helps exporters but makes imports such as oil more expensive.`),
    ],
    [
      Q('Basic Economic Concepts', 'What is opportunity cost?', ['The price paid in money', 'The value of the next best alternative given up', 'Total cost of production', 'A tax'], 1, 'Opportunity cost is the best alternative forgone.'),
      Q('Basic Economic Concepts', 'A point inside the production possibility frontier indicates…', ['Unattainable output', 'Inefficient use of resources', 'Maximum efficiency', 'Economic growth'], 1, 'Resources are unemployed or misallocated.'),
      Q('Demand, Supply and Elasticity', 'If the price of coffee rises, demand for tea (a substitute) will…', ['Fall', 'Rise', 'Stay the same', 'Become zero'], 1, 'Consumers switch to the substitute.'),
      Q('Demand, Supply and Elasticity', 'For a good with inelastic demand, raising its price will…', ['Reduce total revenue', 'Increase total revenue', 'Have no effect on revenue', 'Make demand elastic'], 1, 'Quantity falls proportionally less than price rises.'),
      Q('Production, Costs and Market Structures', 'At what output does a firm maximise profit?', ['Where AC is lowest', 'Where MR = MC', 'Where price is highest', 'Where fixed cost is zero'], 1, 'Profit is maximised where marginal revenue equals marginal cost.'),
      Q('Production, Costs and Market Structures', 'A market with a few large interdependent firms is…', ['Perfect competition', 'Monopoly', 'Oligopoly', 'Monopolistic competition'], 2, 'Oligopolies have few firms whose decisions affect each other.'),
      Q('National Income, Inflation and Unemployment', 'In the expenditure method, GDP equals…', ['C + I + G + (X − M)', 'Wages + rent', 'C − I + G', 'Exports only'], 0, 'Consumption, investment, government spending and net exports.'),
      Q('National Income, Inflation and Unemployment', 'Unemployment caused by a mismatch between skills and available jobs is…', ['Frictional', 'Structural', 'Seasonal', 'Cyclical'], 1, 'Structural unemployment comes from changing economic structures.'),
      Q('Money, Banking and Economic Policy', 'To control high inflation, the RBI is likely to…', ['Lower the repo rate', 'Raise the repo rate', 'Print more money', 'Reduce CRR'], 1, 'Higher rates reduce borrowing and spending.'),
      Q('Money, Banking and Economic Policy', 'Which tax unified India’s indirect taxes in 2017?', ['Income tax', 'GST', 'Corporate tax', 'Customs duty'], 1, 'Goods and Services Tax replaced many indirect taxes.'),
    ]),

  course('design-thinking', 'Design Thinking', 'Innovation', 'Beginner', 20,
    'A human-centred approach to solving problems: empathise, define, ideate, prototype and test, with tools for teams.',
    ['design thinking', 'empathy', 'ideation', 'prototyping', 'innovation'],
    [
      M('What Is Design Thinking?', 20, 'Principles, mindsets and the design thinking process.', `
        Design thinking is a human-centred, iterative approach to creative problem-solving. Popularised by IDEO and the Stanford d.school, it is used to design products, services, processes and even policies.

        It balances three lenses of innovation:
        - Desirability: do people actually want it?
        - Feasibility: can it be built with available technology and skills?
        - Viability: can it be sustainable as a business?
        The best solutions sit where all three overlap.

        The five-stage process (Stanford d.school model):
        1. Empathise: understand users deeply.
        2. Define: frame the right problem.
        3. Ideate: generate many possible solutions.
        4. Prototype: build quick, cheap representations of ideas.
        5. Test: learn from users and refine.
        The stages are not strictly linear; teams loop back as they learn. The UK Design Council's Double Diamond describes the same rhythm: discover and define (diverging to explore the problem, then converging on a focus), then develop and deliver (diverging on solutions, then converging on what works).

        Mindsets of design thinkers:
        - Human-centredness: start with people's needs, not technology.
        - A bias towards action: build to think, rather than only discussing.
        - Embracing ambiguity and being comfortable not knowing the answer at the start.
        - Radical collaboration across disciplines.
        - Learning from failure: fail early and cheaply to succeed sooner.
        - Show, don't tell: use stories, sketches and prototypes.

        Examples: the "Embrace" infant warmer designed for low-cost use in developing countries, redesigned hospital experiences, and India's UPI, which made payments simple for everyone. Design thinking complements analytical thinking; it is especially useful for complex, poorly defined ("wicked") problems.`),
      M('Empathise: Understanding Users', 25, 'Research methods, interviewing, observation and empathy maps.', `
        Empathy is the foundation of design thinking: understanding people's experiences, motivations and pain points from their perspective, setting aside your own assumptions.

        Methods:
        - In-depth interviews: open-ended conversations about people's experiences. Ask "why?" repeatedly to uncover underlying motivations, ask about specific past events ("Tell me about the last time you…"), listen more than you speak, and look for stories, emotions and contradictions between what people say and do.
        - Observation: watch people in their real environment, such as students studying for exams or shopkeepers managing stock, noticing workarounds and frustrations.
        - Immersion: experience the situation yourself, such as using a service as a customer.
        - Extreme users: people at the edges, such as heavy users, non-users or elderly users, often reveal needs that typical users also have but do not express.
        - Surveys and data can complement, but not replace, these qualitative methods.

        Good interviewing practice: prepare a guide but stay flexible, avoid leading questions ("Don't you think this is confusing?"), avoid yes/no questions, embrace silence, record with permission and capture direct quotes.

        Synthesising what you learn:
        - Empathy maps capture what users say, think, do and feel.
        - Journey maps show the steps of an experience with emotions and pain points at each step, highlighting opportunities.
        - Personas summarise patterns into representative user profiles with goals and frustrations.
        - Affinity diagrams cluster observations on sticky notes into themes.

        Insights are non-obvious discoveries about why people behave as they do, such as "Students don't skip revision because they are lazy; they skip it because they cannot tell what they have forgotten." Strong insights inspire better solutions.`),
      M('Define and Ideate', 25, 'Framing problems with POV statements and HMW questions, and generating ideas.', `
        Define: turn research into a clear, actionable problem statement focused on users.

        - A point-of-view (POV) statement combines a user, a need and an insight: "A first-year engineering student needs a quick way to find which topics they are weak in, because they waste revision time re-reading what they already know."
        - Good problem statements are human-centred, broad enough for creative freedom and narrow enough to be manageable. Avoid embedding a solution in the problem ("needs an app" is a solution, not a need).
        - "How might we…?" (HMW) questions reframe the problem as an opportunity: "How might we help students see their weak topics at a glance?" Generate several HMWs at different levels of scope.
        - The 5 Whys technique digs from symptoms to root causes.

        Ideate: generate a wide range of possible solutions before choosing.

        Brainstorming rules (IDEO):
        - Defer judgement; criticism kills creativity.
        - Encourage wild ideas; they can be tamed later.
        - Build on the ideas of others ("yes, and…").
        - Stay focused on the topic.
        - One conversation at a time.
        - Be visual.
        - Go for quantity, since more ideas raise the chance of good ones.

        Other ideation techniques:
        - Brainwriting: everyone writes ideas silently first, which avoids domination by loud voices.
        - SCAMPER: substitute, combine, adapt, modify, put to another use, eliminate and reverse.
        - Analogies: how would another industry solve this?
        - Worst possible idea: invert bad ideas into good ones.
        - Mind mapping and "crazy eights" (eight sketches in eight minutes).

        Selecting ideas: converge using dot voting, an impact–effort matrix or criteria such as desirability, feasibility and viability. Keep a few bold ideas alongside safe ones, since breakthroughs often start as unusual ideas.`),
      M('Prototype and Test', 25, 'Building quick prototypes and learning from user testing.', `
        Prototype: build to think and learn. A prototype is any tangible representation of an idea that users can interact with: a sketch, a paper model, a storyboard, a role-play, a clickable mock-up or a simple working version.

        Principles:
        - Start low-fidelity: paper prototypes and sketches are fast and cheap, and users feel free to criticise them. Increase fidelity as ideas mature.
        - Prototype to answer specific questions: "Will students understand this progress chart?" Build only what is needed to answer them.
        - Don't fall in love with your prototype; it is a learning tool, not the final product.
        - Create multiple prototypes to compare alternatives.

        Types of prototypes:
        - Storyboards showing a user's experience step by step.
        - Paper interfaces and wireframes; clickable digital prototypes in tools such as Figma.
        - Physical mock-ups made from cardboard and foam.
        - Role-playing and service blueprints for services.
        - "Wizard of Oz" prototypes, where a person secretly performs functions that would later be automated, testing demand before building technology.
        - Minimum viable products (MVPs) for real-world testing.

        Test: put prototypes in front of real users and learn.
        - Let users experience the prototype with minimal explanation; observe what they do and where they struggle.
        - Ask them to think aloud, and ask open questions afterwards ("What did you expect to happen?").
        - Use a feedback capture grid: things they liked, criticisms, questions raised and new ideas.
        - Test with several users, look for patterns and decide whether to iterate, pivot or proceed.
        Testing often sends teams back to earlier stages: redefining the problem, ideating again or building new prototypes. Each loop reduces risk before large investments.`),
      M('Applying Design Thinking in Organisations', 20, 'Design sprints, business models, scaling innovation and limitations.', `
        Design thinking becomes powerful when embedded in how organisations work.

        Design sprints (developed at Google Ventures) compress the process into five days:
        - Monday: map the problem and pick a target.
        - Tuesday: sketch competing solutions.
        - Wednesday: decide on the best and storyboard it.
        - Thursday: build a realistic prototype.
        - Friday: test with five users.
        Sprints answer critical business questions quickly without building full products.

        Connecting to business:
        - The Business Model Canvas maps customer segments, value propositions, channels, customer relationships, revenue streams, key resources, activities, partners and cost structure.
        - The Value Proposition Canvas matches customer jobs, pains and gains with product features, pain relievers and gain creators.
        - Lean Startup principles (build–measure–learn) complement design thinking with experiments and validated learning.
        - Agile development turns tested concepts into working software iteratively.

        Building a design-thinking culture:
        - Leadership support and permission to experiment and fail.
        - Cross-functional teams that include engineers, designers, business people and users.
        - Dedicated spaces and time for collaboration, and visible work on walls or digital whiteboards.
        - Measuring outcomes such as customer satisfaction, adoption and time to market.

        Applications go beyond products: designing better public services, healthcare experiences, education, social innovation and internal processes such as employee onboarding. Indian examples include frugal innovation ("jugaad" refined into systematic, low-cost design) in healthcare devices and financial inclusion.

        Limitations and criticisms: design thinking can become superficial "post-it note theatre" without deep research or follow-through; it does not replace domain expertise, technical rigour or business strategy; and it must consider ethics, inclusivity and unintended consequences. Used well, it combines empathy with experimentation to reduce the risk of building things nobody wants.`),
    ],
    [
      Q('What Is Design Thinking?', 'Which three lenses do innovative solutions balance?', ['Speed, cost, scale', 'Desirability, feasibility, viability', 'Marketing, sales, finance', 'Design, code, test'], 1, 'The best solutions are desirable, feasible and viable.'),
      Q('What Is Design Thinking?', 'What is the first stage of the Stanford design thinking process?', ['Define', 'Ideate', 'Empathise', 'Test'], 2, 'Design thinking starts by understanding users.'),
      Q('Empathise: Understanding Users', 'Which is a good interview question?', ['Don’t you think this is confusing?', 'Tell me about the last time you prepared for an exam.', 'Would you use our app? Yes or no?', 'Do you like it?'], 1, 'Open questions about real past experiences reveal behaviour.'),
      Q('Empathise: Understanding Users', 'What does an empathy map capture?', ['Revenue and costs', 'What users say, think, do and feel', 'Project schedule', 'Code structure'], 1, 'Empathy maps organise observations about users.'),
      Q('Define and Ideate', 'What is the purpose of “How might we…?” questions?', ['To criticise ideas', 'To reframe problems as opportunities for ideation', 'To schedule meetings', 'To estimate costs'], 1, 'HMW questions open up creative solution spaces.'),
      Q('Define and Ideate', 'Which is a rule of brainstorming?', ['Criticise each idea immediately', 'Defer judgement and go for quantity', 'Only managers speak', 'Choose the first idea'], 1, 'Deferring judgement encourages more and bolder ideas.'),
      Q('Prototype and Test', 'Why start with low-fidelity prototypes?', ['They look professional', 'They are fast, cheap and invite honest feedback', 'They are final products', 'Users prefer them forever'], 1, 'Rough prototypes enable quick learning.'),
      Q('Prototype and Test', 'What is a “Wizard of Oz” prototype?', ['A fantasy story', 'A person secretly performs functions that would later be automated', 'A 3D printed model', 'A finished app'], 1, 'It tests concepts before building technology.'),
      Q('Applying Design Thinking in Organisations', 'How long does a Google Ventures design sprint take?', ['One day', 'Five days', 'One month', 'One year'], 1, 'A sprint runs Monday to Friday.'),
      Q('Applying Design Thinking in Organisations', 'Which tool maps value propositions, customers, channels and revenue streams?', ['Gantt chart', 'Business Model Canvas', 'Fishbone diagram', 'Bar chart'], 1, 'The Business Model Canvas summarises a business model on one page.'),
    ]),

  course('enterprise-systems-erp', 'Enterprise Systems (ERP)', 'Enterprise Systems', 'Intermediate', 24,
    'How ERP systems integrate business processes: modules, data, implementation, CRM and SCM, and cloud ERP.',
    ['erp', 'sap', 'business processes', 'crm', 'supply chain'],
    [
      M('Introduction to Enterprise Systems', 20, 'Information silos, integration and what ERP systems do.', `
        Organisations run many business processes: selling products, buying materials, manufacturing, paying employees and accounting. Historically, each department used its own separate system, creating information silos: data was duplicated, inconsistent and hard to share, and processes crossing departments were slow and error-prone.

        Enterprise resource planning (ERP) systems integrate core business processes in a single software suite with a common, centralised database. When a sales order is entered, inventory, production planning, finance and delivery all see the same information immediately.

        Benefits:
        - A single source of truth with consistent data across the organisation.
        - Streamlined, standardised processes and fewer manual handovers.
        - Real-time visibility for management through reports and dashboards.
        - Better control, compliance and audit trails, such as GST and statutory reporting in India.
        - Scalability as the business grows and expands to new locations.

        Challenges: high cost and long implementation times, organisational resistance to change, the need to adapt processes to the software, and dependence on the vendor.

        History: ERP evolved from inventory control systems in the 1960s, to material requirements planning (MRP) in the 1970s, manufacturing resource planning (MRP II) in the 1980s and ERP in the 1990s, followed by web-based and cloud ERP.

        Leading ERP vendors include SAP (S/4HANA), Oracle (Fusion Cloud ERP, NetSuite), Microsoft Dynamics 365, Infor and Workday (HR and finance). Open-source options such as Odoo and ERPNext, and Indian products such as Tally (for small businesses) and Ramco, serve smaller companies.

        Enterprise systems also include customer relationship management (CRM), supply chain management (SCM), human capital management (HCM) and business intelligence (BI), which increasingly connect with or form part of ERP suites.`),
      M('Business Processes and ERP Modules', 30, 'Order-to-cash, procure-to-pay, plan-to-produce and the modules supporting them.', `
        ERP systems are organised around business processes that cross departmental boundaries.

        Order-to-cash (sales and distribution):
        1. Pre-sales activities (inquiries and quotations).
        2. Sales order creation, with availability and credit checks.
        3. Picking, packing and delivery from the warehouse.
        4. Billing (invoice), which posts revenue and receivables in finance.
        5. Receiving customer payment.

        Procure-to-pay (materials management and purchasing):
        1. Purchase requisition raised by a department.
        2. Selection of vendors and requests for quotation.
        3. Purchase order issued to the vendor.
        4. Goods receipt, which updates inventory.
        5. Invoice verification using three-way matching of the purchase order, goods receipt and vendor invoice.
        6. Payment to the vendor.

        Plan-to-produce (production planning): demand forecasting, sales and operations planning, master production scheduling, material requirements planning (MRP) based on bills of materials and routings, production orders, shop floor execution and goods receipt of finished products.

        Record-to-report (finance and controlling): the general ledger, accounts payable and receivable, asset accounting, bank reconciliation, cost centre and profit centre accounting, product costing, budgeting and financial statements.

        Hire-to-retire (human capital management): recruitment, onboarding, organisation structure, time and attendance, payroll (with statutory deductions such as provident fund and professional tax in India), performance management, training and exit.

        Other modules include quality management, plant maintenance, warehouse management, project systems and analytics.

        Key ERP concepts:
        - Master data: relatively stable data such as customers, vendors, materials, employees and the chart of accounts. Its quality is critical, since errors spread to every transaction.
        - Transaction data records events such as orders and invoices.
        - Organisational structure (company codes, plants, storage locations, sales organisations) is configured to mirror the business.
        - Integration points automatically post accounting entries when logistics events occur.`),
      M('ERP Implementation', 30, 'Life cycle, approaches, change management and critical success factors.', `
        Implementing ERP is a major organisational change, not just a software installation.

        Selection:
        - Define requirements and business goals, evaluate vendors through RFPs, demonstrations and reference visits, and compare total cost of ownership (licences or subscriptions, implementation services, hardware or cloud costs, training, customisation and ongoing support).
        - Select an implementation partner with relevant industry experience.

        Implementation life cycle (similar to SAP's Activate methodology):
        1. Project preparation: governance, team, scope, plan and budget.
        2. Business blueprint (or fit-to-standard workshops): document current (as-is) processes and design future (to-be) processes, identifying gaps between business requirements and standard ERP functionality.
        3. Realisation: configure the system, develop necessary extensions, interfaces, reports and forms (RICEFW objects) and test.
        4. Final preparation: data migration from legacy systems (cleansing, mapping, loading and validation), integration and user acceptance testing, training and cutover planning.
        5. Go-live and hypercare support.
        6. Ongoing support and continuous improvement.

        Gaps can be handled by changing business processes to fit the software (preferred, to use best practices), configuring options, or customising the software (costly and complicates upgrades, so it should be minimised).

        Go-live strategies:
        - Big bang: all modules and sites switch at once; quicker but risky.
        - Phased: by module or location; lower risk but longer, with temporary interfaces.
        - Parallel: old and new systems run together; safe but expensive and demanding.
        - Pilot: one site goes live first.

        Critical success factors: top management support, clear business objectives, a strong project manager and team including business users, effective change management and training, data quality, realistic scope and timelines, minimal customisation and good vendor and partner relationships. Many famous ERP failures, with delayed shipments and financial losses, were caused by poor planning, testing and change management rather than the software itself.`),
      M('CRM, SCM and Extended Enterprise Systems', 25, 'Customer relationship management, supply chain management and integration.', `
        Beyond the ERP core, enterprise systems extend to customers and suppliers.

        Customer relationship management (CRM) manages interactions with current and potential customers:
        - Operational CRM automates customer-facing processes: sales force automation (leads, opportunities, pipeline and forecasts), marketing automation (campaigns, segmentation, email and lead scoring) and customer service (cases, tickets, knowledge bases, call centres and self-service portals).
        - Analytical CRM analyses customer data to understand behaviour, segment customers, predict churn and measure customer lifetime value.
        - Collaborative CRM shares customer information across channels and partners.
        - Leading systems include Salesforce, Microsoft Dynamics 365, HubSpot, Zoho CRM (an Indian company) and SAP Customer Experience.
        A single customer view helps provide consistent service across stores, websites, apps and call centres.

        Supply chain management (SCM) coordinates the flow of materials, information and money from suppliers through manufacturing and distribution to customers:
        - Planning: demand planning, supply planning, inventory optimisation and sales and operations planning.
        - Execution: procurement, warehouse management systems (WMS), transportation management systems (TMS) and order fulfilment.
        - The bullwhip effect, where small changes in customer demand cause increasingly large swings in orders upstream, is reduced by sharing demand information and collaboration, such as vendor-managed inventory.
        - Supplier relationship management (SRM) and e-procurement manage suppliers and purchasing.

        Integration technologies connect systems inside and outside the organisation: electronic data interchange (EDI), application programming interfaces (APIs), middleware and enterprise service buses, and integration platforms (iPaaS). In India, GST e-invoicing and e-way bills require ERP systems to integrate with government portals.

        Business intelligence and analytics tools draw on data warehouses fed by these systems to provide reports, dashboards and predictive insights across the extended enterprise.`),
      M('Cloud ERP and Emerging Trends', 20, 'Deployment models, cloud ERP, security and future trends.', `
        ERP deployment models:
        - On-premise: software runs on the company's own servers. It offers control and customisation but needs large upfront investment, in-house IT staff and complex upgrades.
        - Cloud (SaaS) ERP: the vendor hosts and maintains the software, delivered over the internet on a subscription basis. Benefits include lower upfront costs, faster implementation, automatic updates, scalability and access from anywhere. Multi-tenant public cloud ERP (such as SAP S/4HANA Cloud Public Edition, Oracle Fusion and NetSuite) emphasises standard processes; private cloud and hosted options allow more control.
        - Hybrid: some modules on-premise and others in the cloud, integrated together, such as a two-tier ERP with a global core ERP and lighter cloud ERP for subsidiaries.

        Considerations for cloud ERP include data security and privacy (encryption, access controls, certifications, data residency and compliance with India's data protection law), vendor reliability and service level agreements, integration with existing systems, limits on customisation and long-term subscription costs.

        Security and controls in enterprise systems: role-based access control, segregation of duties (so that no one person can, for example, both create a vendor and approve payments to it, which prevents fraud), audit logs, backup and disaster recovery.

        Emerging trends:
        - In-memory databases (such as SAP HANA) enable real-time analytics on transactional data.
        - Artificial intelligence and machine learning automate tasks such as invoice matching, demand forecasting, anomaly detection and conversational assistants; robotic process automation (RPA) handles repetitive work.
        - Internet of Things integration feeds machine and sensor data into maintenance and production modules.
        - Mobile ERP apps, low-code platforms for extensions, and composable ERP built from modular, interoperable components.
        - Sustainability reporting modules track carbon emissions and ESG metrics.

        ERP skills, combining business process knowledge with technology, remain in high demand, and many Indian IT services companies are major ERP implementation partners worldwide.`),
    ],
    [
      Q('Introduction to Enterprise Systems', 'What is the core feature of an ERP system?', ['Separate databases per department', 'A common, centralised database integrating business processes', 'Only accounting', 'Email management'], 1, 'ERP integrates processes on a single database.'),
      Q('Introduction to Enterprise Systems', 'ERP evolved from which earlier system?', ['CRM', 'MRP and MRP II', 'Social media', 'Spreadsheets only'], 1, 'Material and manufacturing resource planning preceded ERP.'),
      Q('Business Processes and ERP Modules', 'In procure-to-pay, three-way matching compares…', ['Quote, contract, payment', 'Purchase order, goods receipt and vendor invoice', 'Sales order, delivery, invoice', 'Budget, actual, forecast'], 1, 'Matching ensures you pay only for what was ordered and received.'),
      Q('Business Processes and ERP Modules', 'Customer, vendor and material records are examples of…', ['Transaction data', 'Master data', 'Log data', 'Temporary data'], 1, 'Master data is relatively stable reference data.'),
      Q('ERP Implementation', 'Which go-live strategy switches all modules and sites at once?', ['Phased', 'Parallel', 'Big bang', 'Pilot'], 2, 'Big bang is faster but riskier.'),
      Q('ERP Implementation', 'Why should ERP customisation be minimised?', ['It is illegal', 'It is costly and complicates upgrades', 'Users dislike it', 'It speeds up go-live too much'], 1, 'Custom code increases cost and upgrade effort.'),
      Q('CRM, SCM and Extended Enterprise Systems', 'Which CRM type analyses customer data to predict churn?', ['Operational CRM', 'Analytical CRM', 'Collaborative CRM', 'Payroll CRM'], 1, 'Analytical CRM uses data to understand customers.'),
      Q('CRM, SCM and Extended Enterprise Systems', 'What is the bullwhip effect?', ['Fast delivery', 'Small demand changes causing growing order swings upstream', 'A sales technique', 'A pricing model'], 1, 'Information distortion amplifies variability up the supply chain.'),
      Q('Cloud ERP and Emerging Trends', 'What is a key advantage of cloud (SaaS) ERP?', ['Requires large upfront hardware', 'Lower upfront cost and automatic updates', 'Unlimited customisation', 'No internet needed'], 1, 'The vendor hosts and maintains the system.'),
      Q('Cloud ERP and Emerging Trends', 'What does segregation of duties prevent?', ['Fast processing', 'One person controlling conflicting steps, enabling fraud', 'Cloud access', 'Reporting'], 1, 'Separating duties reduces fraud and error risk.'),
    ]),

  course('innovation-and-entrepreneurship', 'Innovation & Entrepreneurship', 'Entrepreneurship', 'Beginner', 22,
    'Turn ideas into ventures: opportunity recognition, business models, lean startup, funding, legal basics and the Indian startup ecosystem.',
    ['entrepreneurship', 'startups', 'innovation', 'business model', 'funding'],
    [
      M('Entrepreneurship and Innovation', 20, 'Who entrepreneurs are, types of innovation and the entrepreneurial mindset.', `
        Entrepreneurship is the process of identifying opportunities and mobilising resources to create value through new ventures, products or services, while bearing risk.

        Types of entrepreneurs and ventures:
        - Small business and lifestyle entrepreneurs build stable local businesses.
        - Scalable startup entrepreneurs aim for rapid growth through innovation, often with venture funding.
        - Social entrepreneurs address social or environmental problems, such as affordable healthcare or clean energy.
        - Intrapreneurs innovate within established organisations.

        The entrepreneurial mindset includes opportunity-seeking, comfort with uncertainty, resilience after failure, resourcefulness, a bias towards action and learning from customers. Effectuation (Saras Sarasvathy) describes how expert entrepreneurs start with the means they have, set affordable losses, form partnerships and leverage surprises, rather than predicting the future.

        Innovation is the successful implementation of new ideas that create value. Types:
        - Product, process, business model, marketing and organisational innovation.
        - Incremental innovation improves existing offerings; radical innovation creates something fundamentally new.
        - Disruptive innovation (Clayton Christensen) starts with simpler, cheaper offerings for overlooked customers and gradually moves upmarket, displacing incumbents, as digital cameras did to film and as smartphones did to many devices.
        - Frugal innovation creates affordable solutions with limited resources, a strength of Indian innovators.

        Sources of innovation include unexpected events, changing demographics, new knowledge and technology, industry changes and problems people face daily.

        Entrepreneurs drive economic growth, employment and competition. India has one of the world's largest startup ecosystems, with Startup India, the Atal Innovation Mission and incubators at institutions such as IITs and IIMs supporting new ventures, and successful examples in fintech, e-commerce, edtech and software-as-a-service.`),
      M('Opportunity Recognition and Validation', 25, 'Finding problems worth solving, market sizing and customer discovery.', `
        Successful ventures start with problems worth solving rather than ideas looking for a use.

        Finding opportunities:
        - Look for pain points in your own experience, your industry or your community.
        - Observe trends: technology (AI, mobile, IoT), demographics, regulation and changing behaviour (such as digital payments in India).
        - Notice inefficiencies, underserved customers and expensive or complicated solutions.

        Evaluating opportunities:
        - Is the problem real, frequent and painful enough that people will pay for a solution?
        - Market size: the total addressable market (TAM, the whole demand), serviceable addressable market (SAM, the part your business model can reach) and serviceable obtainable market (SOM, what you can realistically capture). Estimate both top-down (from industry data) and bottom-up (customers × price), which is usually more credible.
        - Competition and alternatives, including what customers do today (often spreadsheets, manual work or doing nothing).
        - Your unfair advantage: team skills, technology, network, data or distribution.
        - Timing: why now?

        Customer discovery (Steve Blank): "get out of the building" and talk to potential customers to test assumptions before building.
        - Interview to understand problems, not to pitch solutions. "The Mom Test" (Rob Fitzpatrick) advises asking about customers' lives and past behaviour rather than opinions about your idea, since people are polite about ideas.
        - Look for evidence of commitment: time, money or reputation, such as pre-orders or pilot agreements.

        Validation experiments test riskiest assumptions cheaply: landing pages measuring sign-ups, explainer videos, concierge services delivered manually, pre-sales and crowdfunding campaigns.

        Problem–solution fit means you have identified a real problem and a solution customers want. Product–market fit, when a product satisfies strong market demand, shows in organic growth, retention and customers who would be very disappointed without the product.`),
      M('Business Models and Lean Startup', 25, 'Lean canvas, revenue models, MVPs and unit economics.', `
        A business model describes how a venture creates, delivers and captures value.

        Tools:
        - The Business Model Canvas has nine blocks: customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partners and cost structure.
        - The Lean Canvas (Ash Maurya), adapted for startups, replaces some blocks with problem, solution, key metrics and unfair advantage.

        Common revenue models:
        - Product sales and transaction fees.
        - Subscriptions (software as a service, streaming).
        - Freemium, offering a free basic version with paid premium features.
        - Marketplace commissions (taking a percentage of transactions between buyers and sellers).
        - Advertising, licensing, and usage-based pricing.

        The Lean Startup method (Eric Ries) treats a startup as a series of experiments under extreme uncertainty:
        - Build–measure–learn loop: build a minimum viable product (MVP), the smallest version that tests a key hypothesis; measure customer behaviour with actionable metrics; and learn whether to persevere or pivot.
        - Pivots change one element of the strategy, such as customer segment, problem, solution or revenue model, based on what was learned. Many successful companies began with different ideas.
        - Avoid vanity metrics (total downloads, page views) in favour of actionable metrics such as activation, retention and conversion rates, tracked in cohorts. The AARRR "pirate metrics" framework covers acquisition, activation, retention, revenue and referral.

        Unit economics checks whether each customer is profitable:
        - Customer acquisition cost (CAC) is the sales and marketing cost to win one customer.
        - Customer lifetime value (LTV or CLV) is the gross profit a customer generates over the relationship.
        - A healthy business usually needs LTV of at least about three times CAC, with CAC recovered within about a year.
        - Gross margin, churn rate and burn rate (monthly cash spent) and runway (months until cash runs out) are critical metrics for startups.`),
      M('Funding and Financial Planning', 25, 'Bootstrapping, angels, venture capital, government schemes and pitching.', `
        Startups need money to build products, hire teams and grow, and different sources suit different stages.

        Funding sources:
        - Bootstrapping: funding from personal savings and early revenue. It keeps control and discipline but limits speed.
        - Friends and family: early, informal money; agree terms clearly to protect relationships.
        - Grants and government schemes in India: the Startup India Seed Fund Scheme, Fund of Funds for Startups through SIDBI, state startup policies, and support from the Department of Science and Technology and BIRAC for deep-tech and biotech. Recognition by DPIIT gives tax and compliance benefits.
        - Incubators and accelerators (such as those at IITs, T-Hub and Y Combinator) provide mentoring, networks, office space and sometimes seed capital in exchange for equity.
        - Angel investors are wealthy individuals or networks (such as Indian Angel Network) who invest in early-stage startups.
        - Venture capital (VC) firms invest larger amounts from pooled funds in high-growth startups in rounds (seed, Series A, B, C…), expecting very high returns from a few successes, since most investments fail.
        - Debt, such as bank loans, MUDRA loans for micro-enterprises and venture debt; crowdfunding; and revenue-based financing.

        Key concepts:
        - Valuation: pre-money value + investment = post-money value. Investors' ownership = investment/post-money value. If an investor puts ₹2 crore into a startup valued at ₹8 crore pre-money, the post-money value is ₹10 crore and the investor owns 20%.
        - Dilution reduces founders' percentage ownership with each round, though the value of their stake can grow.
        - Instruments: equity, convertible notes and compulsorily convertible preference shares (CCPS), common in India; term sheets set terms such as liquidation preference, board seats and anti-dilution rights.
        - Employee stock option plans (ESOPs) attract and retain talent.

        Financial planning: build a financial model projecting revenue, costs, cash flow and funding needs; plan for an 18–24 month runway after each raise.

        A pitch deck tells the story in about 10–15 slides: problem, solution, market size, product, business model, traction, competition, go-to-market strategy, team, financials and the funding ask with its planned use.`),
      M('Launching and Growing a Venture', 20, 'Legal setup, IP, go-to-market, team building and scaling.', `
        Turning a validated idea into a lasting business involves legal, operational and growth decisions.

        Legal structure in India:
        - Sole proprietorship: simple, but the owner has unlimited personal liability.
        - Partnership and limited liability partnership (LLP): an LLP gives limited liability with flexible management.
        - Private limited company: separate legal entity with limited liability, able to issue shares to investors; the preferred structure for funded startups. Incorporation is done online through the Ministry of Corporate Affairs.
        Registrations include PAN, GST (above turnover thresholds), shops and establishment licences and sector-specific licences.

        Founders' agreements should cover roles, equity split, vesting (typically four years with a one-year cliff, so departing founders do not keep unearned equity), intellectual property assignment and decision-making.

        Intellectual property (IP):
        - Patents protect inventions (20 years); trademarks protect brand names and logos; copyright protects software code, content and designs; trade secrets protect confidential know-how.
        - Startups in India receive fee concessions and fast-tracked patent examination.
        - Use non-disclosure agreements carefully, and make sure IP created by employees and contractors belongs to the company.

        Go-to-market strategy defines target customers, positioning, pricing, channels (direct sales, online, partners and marketplaces) and marketing tactics (content, social media, referrals and performance marketing). Start with a beachhead market, a focused segment you can dominate, before expanding.

        Building the team and culture: hire people who complement the founders' skills, share the mission and thrive in uncertainty; culture forms early and is hard to change.

        Scaling: grow when product–market fit and unit economics are proven. Systems, processes, management layers and hiring must scale too. Common causes of startup failure include no market need, running out of cash, the wrong team, competition, pricing and cost problems, and premature scaling.

        Ethics and responsibility matter: honest dealings with customers and investors, data privacy, fair treatment of employees and compliance build trust and long-term value.`),
    ],
    [
      Q('Entrepreneurship and Innovation', 'Which type of innovation starts with simpler, cheaper offerings and moves upmarket, displacing incumbents?', ['Incremental', 'Disruptive', 'Process', 'Sustaining'], 1, 'Christensen’s disruptive innovation targets overlooked customers first.'),
      Q('Entrepreneurship and Innovation', 'An employee who innovates within a large company is an…', ['Investor', 'Intrapreneur', 'Auditor', 'Angel'], 1, 'Intrapreneurs act entrepreneurially inside organisations.'),
      Q('Opportunity Recognition and Validation', 'Which market size is the portion you can realistically capture?', ['TAM', 'SAM', 'SOM', 'GDP'], 2, 'Serviceable obtainable market is the realistic share.'),
      Q('Opportunity Recognition and Validation', 'According to “The Mom Test”, what should customer interviews focus on?', ['Pitching your idea', 'Customers’ past behaviour and problems', 'Asking if they like your idea', 'Discussing prices only'], 1, 'Past behaviour is more reliable than polite opinions.'),
      Q('Business Models and Lean Startup', 'What is an MVP?', ['Most valuable player', 'The smallest version of a product that tests a key hypothesis', 'The final product', 'A marketing plan'], 1, 'Minimum viable products enable fast learning.'),
      Q('Business Models and Lean Startup', 'A healthy LTV to CAC ratio is typically at least…', ['0.5', '1', '3', '0.1'], 2, 'LTV of about 3× CAC indicates sustainable acquisition.'),
      Q('Funding and Financial Planning', 'An investor puts ₹2 crore into a startup valued at ₹8 crore pre-money. What stake does the investor get?', ['10%', '20%', '25%', '80%'], 1, 'Post-money ₹10 crore; 2/10 = 20%.'),
      Q('Funding and Financial Planning', 'What is bootstrapping?', ['Raising venture capital', 'Funding a startup with personal savings and revenue', 'Taking a bank loan only', 'Going public'], 1, 'Bootstrapping relies on own funds and early revenue.'),
      Q('Launching and Growing a Venture', 'Which legal structure is preferred by funded startups in India?', ['Sole proprietorship', 'Private limited company', 'Partnership without registration', 'Trust'], 1, 'Private limited companies can issue shares and limit liability.'),
      Q('Launching and Growing a Venture', 'What does founder equity vesting prevent?', ['Paying taxes', 'Departing founders keeping unearned equity', 'Hiring employees', 'Raising funds'], 1, 'Vesting releases equity over time as founders contribute.'),
    ]),
]);
