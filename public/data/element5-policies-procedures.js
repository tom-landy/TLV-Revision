/* Element 5: Policies and Procedures. Based on the TLV Element 5 revision workbook. */
(function () {
  var WORKBOOK = { type: "docx", title: "Element 5 workbook (Word, answers at the back)", url: "files/element5-policies-procedures-workbook.docx" };

  window.TLV_CONTENT.subjects.push({
    id: "element-5",
    title: "Element 5: Policies and Procedures",
    colour: "#8250df",
    topics: [
      {
        id: "5.1",
        title: "5.1 Developing policies and procedures",
        summary: "Policies versus procedures, why organisations have them, how they are developed, and related law.",
        // Timed card sort games: [card text, index of the correct option, why]
        sorts: [
          {
            id: "policy-or-procedure",
            title: "Policy or Procedure?",
            intro: "Does the card state WHAT the organisation commits to (policy), or describe HOW a task is done step by step (procedure)?",
            options: ["Policy", "Procedure"],
            seconds: 30,
            cards: [
              ["All employees have the right to work free from bullying and harassment.", 0, "States a commitment and a standard, not a method."],
              ["A checklist HR completes on a new employee's first day.", 1, "An ordered set of steps HR follows."],
              ["We are committed to reaching net zero carbon emissions by 2035.", 0, "A statement of intent and a standard."],
              ["A 6-step process for raising a formal grievance.", 1, "Step by step: it tells staff how to raise a grievance."],
              ["If you discover a fire: raise the alarm, leave by the nearest exit, go to assembly point B, and report to the fire marshal.", 1, "Ordered steps for what to do and when."],
              ["The company will protect the personal data of its customers and staff in line with UK GDPR.", 0, "States what the organisation commits to and why (UK GDPR). Legal compliance."],
              ["Staff may work from home for up to two days a week where their role allows.", 0, "Sets the rule and its limits, not the steps to apply it. A non-mandatory policy."],
              ["To book annual leave: submit a request on the HR system at least two weeks ahead. Your manager approves or declines it within three working days.", 1, "The steps and timescales for booking leave."],
              ["The charity will treat every volunteer with respect and give them the training and support they need.", 0, "A commitment by a not-for-profit organisation."],
              ["Before lifting a load over 25 kg: assess the load, ask for help or use a trolley, bend your knees and keep the load close to your body.", 1, "Step-by-step safe lifting. It supports the health and safety policy."],
              ["Dividends will be paid to shareholders twice a year, subject to board approval.", 0, "A PLC's dividend policy. It states the standard, not the method."],
              ["If a customer complains: listen, apologise, record it on the complaints log, and pass it to a manager within 24 hours.", 1, "Ordered steps with a time limit."],
              ["All staff are expected to dress smartly and wear their name badge when meeting customers.", 0, "A dress code: a non-mandatory rule stating the standard expected."],
              ["To request a reasonable adjustment: complete the request form, meet your line manager within five working days, attend an Occupational Health assessment, then receive the decision in writing.", 1, "The steps that deliver the duty to make reasonable adjustments (Equality Act 2010). The equality and diversity policy sits behind it."],
              ["We will not tolerate discrimination against anyone because of a protected characteristic.", 0, "A commitment (Equality Act 2010). Legal compliance and equality."],
              ["If you suspect a data breach: tell the Data Protection Officer immediately and do not delete anything. The DPO reports it to the ICO within 72 hours if required.", 1, "Ordered steps with a deadline. It sits under the data protection policy."],
              ["The council will respond to every Freedom of Information request within 20 working days.", 0, "Tricky one. It states a standard the council commits to. The steps for handling a request would be the procedure. A deadline alone does not make something a procedure."],
              ["Every visitor must sign in at reception, wear a visitor badge and be accompanied at all times.", 1, "Tricky one. It reads like a rule, but it is the steps every visitor follows. The commitment behind it (keeping people safe) would be the security or safeguarding policy."]
            ]
          }
          ,{
            id: "scenarios",
            title: "Policy, Procedure or Both?",
            intro: "Read the scenario. Does the organisation need a policy (what it commits to), a procedure (how a task is done), or both?",
            options: ["Policy", "Procedure", "Both"],
            seconds: 60,
            reason: "Your reason: which purpose does it serve (consistent workflows, equality, formalisation or legal compliance), and one feature it should include?",
            stretch: "Choose one scenario and draft the first three lines of the actual policy or procedure, in professional language. Write the document itself, not a description of it.",
            cards: [
              ["A restaurant chain receives its first disability discrimination complaint.", 1, "A complaints or grievance procedure for responding to it, plus a check of the equality and diversity policy. Purpose: legal compliance (Equality Act 2010) and equality. Include a set time to respond and a named person who investigates. A complaint usually needs a procedure: how to respond."],
              ["A sole trader takes on their first member of staff.", 2, "A health and safety policy, plus basic procedures such as accident reporting. Purpose: legal compliance (Health and Safety at Work Act 1974). A written H&S policy is legally required from five employees, but good practice from the first. Include who is responsible for health and safety and how accidents are reported."],
              ["A charity receives a data subject access request.", 1, "A subject access request procedure, under the data protection policy. Purpose: legal compliance (UK GDPR). Include: respond within one month and verify the person's identity first."],
              ["A school introduces a new safeguarding requirement.", 2, "Update the safeguarding policy and write the procedure for reporting a concern. Purpose: legal compliance. Include a named Designated Safeguarding Lead and the steps for reporting a concern. A new legal duty often needs both."],
              ["A logistics firm lets office staff work from home for the first time.", 0, "A remote working policy first, setting who is eligible and the standards expected. A procedure for requesting it can follow. Purpose: consistent workflows and equality (the same rules for everyone). Include eligibility criteria and data security rules at home."],
              ["A warehouse worker is injured lifting a heavy box, and there is no record of how the accident was handled.", 1, "An accident reporting procedure. Purpose: legal compliance (HASAWA, and RIDDOR for serious injuries) and formalisation. Include: record it in the accident book within 24 hours and review the cause."],
              ["A social enterprise café starts taking card payments and collecting customers' email addresses for a loyalty scheme.", 2, "A data protection policy and a procedure for collecting and storing customer data. Purpose: legal compliance (UK GDPR). Include: customers give consent before joining the loyalty scheme, and the café does not store card details."],
              ["A large retailer finds that each of its stores handles customer refunds differently.", 1, "A single refunds procedure for all stores. Purpose: consistent workflows and equality (every customer treated the same). Include the steps staff follow and what proof of purchase is needed."]
            ]
          }
        ],
        resources: [
          {
            type: "notes",
            title: "Key points",
            body: "Policies and procedures\n- Policy: sets out corporate values and rules. Senior managers are responsible. Example: health and safety policy.\n- Procedure: details how to carry out a specific task, used by individuals for repetitive work, with a start point and target end point. Example: fire evacuation procedure.\n\nA good policy\n- Is written in plain language.\n- Avoids specialist acronyms.\n- Has clear headings.\n- Has version controls.\n- Explains its purpose.\n\nKey terms\n- Version control: records when a policy was approved, who approved it and when it is next due for review.\n- Formalisation: every member of the workforce completes the same task in the same way.\n- Workflow: accurate and timely completion of required tasks, monitored by managers.\n- RIDDOR: Reporting of Injuries, Diseases and Dangerous Occurrences Regulations (2013), monitored by the HSE. Includes reporting all work-related deaths.\n\nWhy have policies\n- Help the business operate successfully.\n- Support consistent workflows.\n- Uphold equality.\n- Protect the business from being prosecuted.\n\nTypes of policy\n- Mandatory: required by law (e.g. health and safety for businesses with five or more employees).\n- Non-mandatory: not required by law (e.g. hybrid working).\n- Focus: for-profit organisations focus policies on maximising profit; not-for-profit on raising money to improve others' lives; philanthropic organisations on CSR.\n\nDeveloping a policy (workbook order)\n1. Identify the need.\n2. Write the policy.\n3. Test the procedure and hold an initial meeting.\n4. Consult unions, staff and the board.\n5. Issue for final approval.\n6. Formally implement.\nReview policies regularly, because laws change, to stay relevant and to reflect best practice."
          },
          WORKBOOK
        ],
        cards: [
          ["Policy", "Sets out corporate values and rules; senior managers are responsible. e.g. health and safety policy."],
          ["Procedure", "How to carry out a specific task, step by step. e.g. fire evacuation procedure."],
          ["Version control", "Records when a policy was approved, who approved it and when it is next due for review."],
          ["Formalisation", "Making sure every member of the workforce completes a task the same way."],
          ["Workflow", "The accurate and timely completion of required tasks, monitored by managers."],
          ["Mandatory policy", "Required by law, e.g. a written health and safety policy with five or more employees."],
          ["Non-mandatory policy", "Not required by law, e.g. a hybrid working policy."],
          ["RIDDOR", "Reporting of Injuries, Diseases and Dangerous Occurrences Regulations (2013); monitored by the HSE."],
          ["Why review policies", "Laws change, to stay relevant to the business, to reflect best practice."]
        ],
        questions: [
          { type: "order", q: "Put the policy development steps in order, as the workbook gives them.", items: ["Identify the need for the policy", "Write the policy", "Test the procedure and hold an initial meeting", "Consult with unions, staff and the board", "Issue for final approval", "Formally implement the policy"], explanation: "" },
          { type: "sort", q: "Does each statement describe a policy or a procedure?", categories: ["Policy", "Procedure"], items: [["Sets out values and rules", 0], ["Senior managers are responsible for it", 0], ["Has version controls and explains its purpose", 0], ["Step-by-step fire evacuation", 1], ["Used for repetitive tasks", 1], ["Has a start point and a target end point", 1]], explanation: "" },
          { type: "match", q: "Match each term to its description.", pairs: [["Policy", "Sets out corporate values and rules"], ["Procedure", "Order of steps for a repetitive task"], ["Version control", "When a policy was approved and is due for review"], ["Formalisation", "Everyone completes the same task in the same way"], ["Workflow", "Accurate and timely completion of tasks, monitored by managers"]], explanation: "" },
          { type: "type", q: "Which organisation monitors compliance with RIDDOR? Give its initials.", accept: ["hse", "health and safety executive"], explanation: "The Health and Safety Executive (HSE)." },
          { q: "What is the main difference between a policy and a procedure?", options: ["A policy details how to complete a task; a procedure states the business values", "A policy sets out values and rules; a procedure details how to carry out a specific task", "Policies are written by employees; procedures are written by managers", "There is no difference between a policy and a procedure"], answer: 1, explanation: "Policy = values and rules. Procedure = how to do a task." },
          { q: "Which of the following is a characteristic of a policy?", options: ["It must identify the starting point and target end point of a task", "It should be used by individuals for repetitive work", "It must have clear headings, version controls and explain its purpose", "It replaces the need for any procedures in the workplace"], answer: 2, explanation: "A and B describe procedures." },
          { q: "Which organisation type focuses its policies and procedures on maximising profit for owners and shareholders?", options: ["Not-for-profit", "Philanthropic", "Social enterprise", "For-profit"], answer: 3, explanation: "For-profit." },
          { q: "The Equality Act 2010 protects people from discrimination based on how many protected characteristics?", options: ["Five", "Seven", "Nine", "Twelve"], answer: 2, explanation: "Nine." },
          { q: "Under health and safety law, a business must have a written health and safety policy once it employs at least how many people?", options: ["2", "5", "10", "50"], answer: 1, explanation: "Five or more employees." },
          { q: "What does RIDDOR stand for?", options: ["Reporting of Injuries, Diseases and Dangerous Occurrences Regulations", "Regulation of Illness, Disability and Dangerous Occupational Risks", "Recording of Incidents, Deaths, Diseases and Organisational Risks", "Reporting of Industrial Disasters and Dangerous Operational Results"], answer: 0, explanation: "Reporting of Injuries, Diseases and Dangerous Occurrences Regulations." },
          { q: "True or false: policies are written in plain, understandable language and should avoid specialist acronyms.", options: ["True", "False"], answer: 0, explanation: "True." },
          { q: "True or false: a procedure should identify the starting point and target end point of a task.", options: ["True", "False"], answer: 0, explanation: "True." },
          { q: "True or false: non-mandatory policies must be followed by all employees by law.", options: ["True", "False"], answer: 1, explanation: "False. Non-mandatory policies are not required by law." },
          { q: "True or false: the sickness policy details the company's approach to sick pay.", options: ["True", "False"], answer: 0, explanation: "True." },
          { q: "True or false: philanthropic organisations focus their policies on maximising profit.", options: ["True", "False"], answer: 1, explanation: "False. They focus on CSR." },
          { q: "True or false: the HSE monitors compliance with RIDDOR 2013, which includes reporting all work-related deaths.", options: ["True", "False"], answer: 0, explanation: "True." },
          { q: "True or false: version controls record when a policy was approved, who approved it and when it is next due for review.", options: ["True", "False"], answer: 0, explanation: "True." },
          { q: "True or false: a hybrid working policy is an example of a non-mandatory policy.", options: ["True", "False"], answer: 0, explanation: "True." },
          { q: "Which term means 'used by individuals for repetitive tasks, detailing the order of steps'?", options: ["Policy", "Procedure", "Version control", "Workflow"], answer: 1, explanation: "Procedure." },
          { q: "Which term means 'ensures every member of the workforce completes the same task in the same way'?", options: ["Formalisation", "Workflow", "Version control", "Policy"], answer: 0, explanation: "Formalisation." },
          { q: "Which term means 'the accurate and timely completion of required tasks monitored by managers'?", options: ["Procedure", "Workflow", "Formalisation", "Cascading"], answer: 1, explanation: "Workflow." },
          { q: "Policies and procedures protect businesses from being ______.", options: ["consulted", "prosecuted", "formalised", "cascaded"], answer: 1, explanation: "Prosecuted." },
          { q: "When new policies are introduced, there should be a period of ______ with unions, staff and the board.", options: ["cascading", "consultation", "equality", "formalisation"], answer: 1, explanation: "Consultation." },
          { q: "Policies should be regularly reviewed to ensure they uphold ______ in the workplace.", options: ["equality", "mandatory", "board", "prosecuted"], answer: 0, explanation: "Equality." },
          { q: "All processes should be ______ so that every member of the workforce completes tasks in the same way.", options: ["cascaded", "formalised", "consulted", "mandatory"], answer: 1, explanation: "Formalised." },
          { q: "What is the first step in developing a new policy?", options: ["Write the policy", "Identify the need for the policy (e.g. change in legislation)", "Consult with unions, staff and the board", "Formally implement the policy"], answer: 1, explanation: "First identify why the policy is needed." },
          { q: "What is the last step in developing a new policy?", options: ["Issue the policy for final approval", "Test the procedure", "Formally implement the policy", "Write the policy"], answer: 2, explanation: "Formal implementation comes last, after final approval." },
          { q: "In the workbook's policy development order, what comes straight before issuing the policy for final approval?", options: ["Identify the need", "Consult with unions, staff and the board", "Formally implement", "Write the policy"], answer: 1, explanation: "Identify, write, test, consult, issue for approval, implement." }
        ],
        practice: [
          { q: "Give examples of what the Health and Safety at Work Act 1974 requires employers to do.", marks: 4, answer: "Suggested answers:\n- Provide training and instructions so employees can work safely.\n- Make sure facilities exist to handle equipment and chemicals safely.\n- Manage health and safety risks in the workplace.\n- Maintain a safe and healthy working environment.\n- Review and revise policies regularly." },
          { q: "Explain the difference between a policy and a procedure. Give ONE example of each.", marks: 4, answer: "Policy: sets out values and rules, e.g. health and safety policy (1 + 1).\n\nProcedure: details how to complete a specific task in order, e.g. fire evacuation procedure (1 + 1)." },
          { q: "Explain the purpose of having policies and procedures in an organisation.", marks: 3, answer: "- They enable the business to operate successfully (1).\n- They support consistent workflows (1).\n- They protect the business from being prosecuted (1)." },
          { q: "Describe how the development of policies differs between a for-profit organisation and a not-for-profit organisation.", marks: 4, answer: "- For-profit: policies focus on maximising profit for owners and shareholders (1).\n- Not-for-profit: policies focus on how to raise money to improve the lives of others, e.g. through volunteering (1).\n- Both must comply with legal requirements (1).\n\nUp to 4 marks." },
          { q: "Explain why policies and procedures need to be reviewed regularly.", marks: 3, answer: "- Legislation changes (1).\n- To ensure they stay relevant to the current business (1).\n- To ensure they reflect best practice (1)." },
          { q: "A new employee is confused about why their organisation has so many policies. Discuss the importance of policies and procedures, referring to at least THREE different purposes.", marks: 9, answer: "Band descriptors:\n- 7 to 9: detailed, well-structured discussion of 3+ purposes (consistent workflows, maintaining equality, legal compliance, protection from prosecution). Specific examples. Evaluative throughout.\n- 4 to 6: good range of points, mostly developed. Some reference to legal obligations and practical benefits.\n- 1 to 3: lists purposes with limited development or explanation." }
        ]
      },
      {
        id: "5.2",
        title: "5.2 Key Performance Indicators (KPIs)",
        summary: "Strategic, financial and operational KPIs, cascading, RAG ratings, logic models and reviewing KPIs.",
        resources: [
          {
            type: "notes",
            title: "Key points",
            body: "Types of KPI\n- Strategic KPIs: measure overall success against strategic objectives (e.g. achieve market leadership in the region within 3 years, increase customer base by 7%).\n- Financial KPIs: measure success in money terms (e.g. increase annual revenue by 15% over 2 years).\n- Operational KPIs: measure the work of managers, teams and individuals (e.g. products produced in summer months, quality control).\n- High-level KPIs: set at a strategic level across the organisation (e.g. increase annual turnover).\n- Low-level KPIs: set for an individual or team (e.g. weekly sales target of £5,000).\n\nTools and terms\n- Cascading: passing KPI information down from managers until everyone who needs it has it.\n- RAG rating: Red (major issue), Amber (concern), Green (on track).\n- Cost-effect analysis: compares the cost of an activity with how well it achieves the outcome.\n- Process flow analysis: identifies the parts of a process and puts them in order.\n- Logic model: a graph of resources, actions and outcomes.\n- Metrics: quantitative information used to measure progress.\n\nReviewing KPIs\nKPIs can be reviewed weekly, monthly, quarterly or annually. A KPI that is no longer relevant should be removed or replaced."
          },
          WORKBOOK
        ],
        cards: [
          ["KPI", "Key Performance Indicator: a measure of progress towards an objective."],
          ["Strategic KPI", "Measures overall success against strategic objectives, e.g. market leadership in 3 years."],
          ["Financial KPI", "Measures success in money terms, e.g. increase revenue by 15%."],
          ["Operational KPI", "Measures the work of managers, teams and individuals, e.g. quality control."],
          ["High-level KPI", "Set at strategic level across the organisation, e.g. increase annual turnover."],
          ["Low-level KPI", "Set for an individual or team, e.g. weekly sales target of £5,000."],
          ["Cascading", "Passing KPI information down until everyone who needs it has it."],
          ["RAG rating", "Red (major issue), Amber (concern), Green (on track)."],
          ["Logic model", "Shows the relationship between resources, actions and outcomes."],
          ["Metrics", "Quantitative information used to measure progress against goals."]
        ],
        questions: [
          { type: "sort", q: "Is each KPI strategic, financial or operational?", categories: ["Strategic", "Financial", "Operational"], items: [["Achieve market leadership in the region within 3 years", 0], ["Increase customer base by 7%", 0], ["Increase annual revenue by 15% over 2 years", 1], ["Total products produced in summer months", 2], ["Quality control of products", 2]], explanation: "" },
          { type: "match", q: "Match each KPI method to its description.", pairs: [["Cost-effect analysis", "Compares an activity's cost with how well it meets the outcome"], ["Process flow analysis", "Identifies the parts of a process and puts them in order"], ["Logic model", "A graph of resources, actions and outcomes"], ["RAG rating", "Red, amber, green traffic light system"], ["Cascading", "Sharing KPI information down through all levels"]], explanation: "" },
          { type: "type", q: "In a RAG rating, which colour means a KPI is on track?", accept: ["green"], explanation: "Green. Amber is a concern; red is a major issue." },
          { q: "Which type of KPI measures the organisation's overall success against its strategic objectives?", options: ["Operational KPI", "Financial KPI", "Strategic KPI", "Quantitative KPI"], answer: 2, explanation: "Strategic KPI." },
          { q: "What does 'RAG rating' stand for in the context of KPIs?", options: ["Revenue, Assets, Growth", "Red, Amber, Green: a traffic light system to identify issues", "Review, Analyse, Generate", "Report, Adjust, Goal"], answer: 1, explanation: "Red, Amber, Green." },
          { q: "Which of the following BEST describes 'cascading' in the context of KPIs?", options: ["Reducing the number of KPIs each year", "Passing information from one group to another until everyone who needs it has received it", "Setting KPIs only at board level", "Measuring KPIs using financial data only"], answer: 1, explanation: "Cascading passes information down through the organisation." },
          { q: "A 'high-level KPI' is designed to:", options: ["Set individual sales targets for team members", "Measure KPIs at a strategic level across the whole organisation, e.g. increasing annual turnover", "Report on weekly departmental outputs only", "Track the number of sick days taken by employees"], answer: 1, explanation: "High-level = strategic, organisation-wide." },
          { q: "A business uses cost-effect analysis when setting KPIs. This means it:", options: ["Records all costs in a spreadsheet", "Compares the cost of an activity with its effectiveness to meet the required outcome", "Adds all KPIs together to form one overall score", "Asks all employees to review their own performance"], answer: 1, explanation: "Cost compared with effectiveness." },
          { q: "True or false: financial KPIs measure the work of managers, teams and individuals.", options: ["True", "False"], answer: 1, explanation: "False. That describes operational KPIs." },
          { q: "True or false: KPIs can be reviewed weekly, monthly, quarterly or annually.", options: ["True", "False"], answer: 0, explanation: "True." },
          { q: "True or false: a logic model shows the relationship between resources, actions and outcomes of an activity.", options: ["True", "False"], answer: 0, explanation: "True." },
          { q: "True or false: low-level KPIs are designed to meet the aims and objectives of the business for an individual or team.", options: ["True", "False"], answer: 0, explanation: "True." },
          { q: "True or false: a KPI should never be changed once it has been set.", options: ["True", "False"], answer: 1, explanation: "False. KPIs should be reviewed and may stop being relevant." },
          { q: "True or false: metrics refers to quantitative information that can be used to measure progress against goals.", options: ["True", "False"], answer: 0, explanation: "True." },
          { q: "'Achieve market leadership in the region within 3 years' is which type of KPI?", options: ["Strategic", "Financial", "Operational"], answer: 0, explanation: "Strategic." },
          { q: "'Increase annual revenue by 15% over 2 years' is which type of KPI?", options: ["Strategic", "Financial", "Operational"], answer: 1, explanation: "Financial." },
          { q: "'Quality control of products' is which type of KPI?", options: ["Strategic", "Financial", "Operational"], answer: 2, explanation: "Operational." },
          { q: "'Increase customer base by 7%' is which type of KPI, according to the workbook?", options: ["Strategic", "Financial", "Operational"], answer: 0, explanation: "Strategic." },
          { q: "Which method identifies the components of a process and places them in order?", options: ["Cost-effect analysis", "Process flow analysis", "Logic model", "RAG rating"], answer: 1, explanation: "Process flow analysis." },
          { q: "Which method shows the stages of an activity in a graph: resources, actions and outcomes?", options: ["Logic model", "Cascading", "Process flow analysis", "RAG rating"], answer: 0, explanation: "Logic model." },
          { q: "A KPI is no longer relevant to the current business. What should happen?", options: ["Keep it unchanged", "Remove or replace it with one that reflects current goals", "Rate it green", "Cascade it to all staff"], answer: 1, explanation: "Remove or replace it." }
        ],
        practice: [
          { q: "For each KPI review result, say what it suggests and what action to take: (a) positive change in the right direction, (b) no change, objective not being met in reality, (c) KPI no longer relevant.", marks: 6, answer: "Suggested answers:\n- Positive change: the objective is being met; continue the current approach or set a more stretching target.\n- No change / not met in reality: the KPI measurement may not reflect reality; investigate the measurement method.\n- No longer relevant: remove or replace the KPI with one that reflects current business goals." },
          { q: "Explain what is meant by 'cascading' KPIs and why it is important for a business.", marks: 3, answer: "- Cascading = sharing KPI information from the top down until everyone who needs it has received it (1).\n- Important because managers at each level can share targets with their staff (1).\n- Ensures alignment across the whole organisation (1)." },
          { q: "Describe the difference between a high-level KPI and a low-level KPI. Give an example of each.", marks: 4, answer: "High-level KPI: set at strategic level, e.g. increase annual turnover (1 + 1).\n\nLow-level KPI: set for an individual or team, e.g. achieve a weekly sales target of £5,000 (1 + 1)." },
          { q: "Explain how performance monitoring processes are used to measure the achievement of KPIs.", marks: 4, answer: "- Performance monitoring is linked to HR (1).\n- Annual employee performance reviews highlight successes and training needs (1).\n- KPIs are reviewed regularly: weekly, monthly, quarterly or annually (1).\n- Outcomes are shared in formal meetings (1)." },
          { q: "Explain what a RAG rating is and how a business uses it.", marks: 3, answer: "- RAG = Red, Amber, Green traffic light system (1).\n- Lets the business identify red (major issue), amber (concern) and green (on track) areas (1).\n- Enables early action before problems escalate (1)." },
          { q: "A business wants to introduce a new system of KPIs for its sales department. Discuss how it should develop, track and report these KPIs, and explain how this will help improve performance.", marks: 9, answer: "Band descriptors:\n- 7 to 9: comprehensive discussion covering development (identifying objectives, setting strategic, financial and operational KPIs), tracking (RAG rating, cascading, metrics) and reporting (formal meetings, performance reviews). Clear links to improved performance with specific examples.\n- 4 to 6: good coverage of development and at least one tracking or reporting method. Some evaluative comment.\n- 1 to 3: basic description of KPIs with limited discussion of tracking or reporting." }
        ]
      }
    ]
  });
})();
