export interface PhaseAction {
  ci?: string[];
  cmpgm?: string[];
  it?: string[];
  systemLeader?: string[];
  validator?: string[];
}

export interface Notification {
  email?: string;
  statusChange?: string;
  nextPhase?: string;
  manualCheck: string;
}

export interface Responsibility {
  role: string;
  roleColor: string;
  actions: string[];
  contact?: string;
}

export interface Outcome {
  status: string;
  meaning: string;
  whatHappens: string;
  icon: string;
  color: string;
}

export interface TroubleshootingItem {
  problem: string;
  solution: string;
  contactRole?: string;
}

export interface Resource {
  name: string;
  link: string;
}

export interface ExternalLinks {
  spw?: string;
  employeeCentral?: string;
  other?: Record<string, string>;
}

export interface Phase {
  id: string;
  name: string;
  order: number;
  color: string;
  overview: string;
  faqContent: string;
  description: string;
  actions: PhaseAction;
  notifications: Notification;
  responsibilities: Responsibility[];
  outcomes: Outcome[];
  troubleshooting: TroubleshootingItem[];
  meetings: string[];
  resources?: Resource[];
  externalLinks?: ExternalLinks;
}

export const phasesData: Record<string, Phase> = {
  intake: {
    id: 'intake',
    name: 'Submit',
    order: 1,
    color: 'bg-[#5D3A6E]',
    overview: `## **PHASE 1: SUBMIT**

### **Getting Started**
Submit your EHR Optimization Request via Request Portal > Technology > Electronic Health Record > EHR Change > Optimization Request. Only Informaticists, LIS, Rev Cycle Resources, or Governance Liaisons can submit requests.

**Key Actions:**
1. **Submit the Business Case** - System creates a REQ number and Submit Task
2. **Set up your workspace:**
   - **[Clinical Informaticist Only]** Create folder in Clinical Informatics > Initiatives
   - **[Clinical Informaticist Only]** Create and save CI Workbook copy in BOTH folders
   - Rename folders to "REQ####### Title" after submission
3. **Complete Business Case Documentation** - Document problem statement, proposed solution, and impact assessment
4. **Internal Review:** Update Status to "Approved" after your team reviews

**What Happens Next:** Submit Task closes automatically and Review Task opens.

**Key Players:** Requesting CI leads; Enterprise Leader approves`,
    faqContent: `## **PHASE 1: SUBMIT**

**Q: What do I need before starting a submission?**
A: Make sure you have:
- Your problem statement and proposed solution documented
- Service line identified (if applicable)
- Stakeholder information
- Access to Google Drive and ALM

---

## **STEP 1: Submit the Request in ALM**

**Q: How do I create a request?**
A: Go to Request Portal > Technology > Electronic Health Record > EHR Change > Optimization Request. Complete the form and click **Submit** (NOT "Save as Draft").

**Q: Who can submit an optimization request?**
A: Only these roles can submit:
- Informaticist
- LIS
- Rev Cycle Resource
- Governance Liaison

**Q: What information do I need for the submission form?**
A: Required fields:
- Service Line
- EHR system: Select applicable platform
- Requesting Region
- Governance Type: Full Governance or Governance Templated
- Short Description (becomes the title)
- Primary User Affected
- Primary Clinical Informaticist
- Care Setting: Acute, Ambulatory, or Both
- Impacted Solutions
- Business Case link
- Google Drive link
- Benefit Score

**Q: What happens when I click Submit?**
A: The system **automatically creates**:
- A Parent Demand with a REQ number (e.g., REQ0000123)
- A Submit Task with Status: **New**

---

## **STEP 2: Set Up Your Workspace**

**Q: What folders do I need to create?**
A: In Request Folder Shared Drive - name it with your title (e.g., "Valuables Policy Update")
- Create 5 subfolders:
  - 01_Submit
  - 02_Design
  - 03_Build_Test
  - 04_GoLive
  - 05_Closeout
- [Clinical Informaticist Only] Add the request folder in Clinical Informatics > Initiatives - name it with title and date (e.g., "Valuables Policy Update March 2023")
- [Clinical Informaticist Only] Create a copy of the CI Workbook template and save it in **both locations**: Clinical Informatics > Initiatives folder (REQ####### Title folder) and Request Folder Shared Drive (REQ####### Title folder) - so all team members can access it

**Q: When do I update the folder name with REQ number?**
A: After submission, update both folder names to: "REQ####### Title" (e.g., "REQ0000123 Valuables Policy Update")

---

## **STEP 3: Complete Business Case Documentation**

**Q: What is a Business Case and who creates it?**
A: The **Requesting Clinical Informaticist** creates the Business Case documentation. This should include:
- Request overview and executive summary
- Problem statement and clinical need
- Proposed solution
- Benefit score and expected outcomes
- Impact assessment
- Resource requirements
- Timeline estimate

Save these in the 01_Submit folder and link to them in the submission form.

**Q: [Clinical Informaticist Only] Who do I partner with to gather business case details?**
A: The **Clinical Informaticist** works with the **Enterprise Leader** to obtain information and complete the Business Case. Document your discussions in the CI Workbook.

---

## **STEP 4: Internal Review & Approval**

**Q: Who reviews the submission?**
A: The **Enterprise Leader** reviews the Business Case for completeness and business alignment.

**Q: What happens during the review?**
A: The Enterprise Leader may:
- Request clarifications or additional information
- Approve the request to move forward
- Ask you to update the Business Case if needed

**Q: What do I do during Internal Review?**
A: Update the Status to **Approved** when ready to move forward. This is the internal review by your informatics team.

**Q: Who updates submission status to Approved?**
A: The **Requesting Clinical Informaticist** (you) updates to Approved after internal review.

**Q: Where do I add notes about internal approval discussions?**
A: Add notes in the **Feedback Comments** section to track internal approval discussions.

---

## **What Happens Automatically After Approval**

**Q: What happens when Status changes to Approved?**
A: **Automatically**:
- Submit Task closes (Complete)
- Review Task opens with Status: New

**Q: What if we need more information during Submit?**
A: If Status is "Further Review Needed" from any later phase, the ticket moves back to Submit for review.

---

## **Tracking Your Request**

**Q: How do I track my request?**
A: In ALM:
1. Go to IT Portal > Workspaces > ALM
2. Search for your REQ number
3. Check the Submit list

**Q: How do I access ALM?**
A: IT Portal > Workspaces tab > ALM. Click the star icon to add to Favorites.

**Q: How do I view EHR Task Details?**
A: When opening a Demand or Demand task for the first time:
1. Click the three dots to the left of the Demand Task
2. Scroll down
3. Select **EHR** under View`,

    actions: {
      ci: [
        'Submit request via Request Portal > Technology > EHR Change > Optimization Request',
        'Create folder in Clinical Informatics > Initiatives',
        'Create CI Workbook copy from template',
        'Partner with Enterprise Leader to gather business case details',
        'Complete Business Case documentation and save in 01_Submit folder',
        'Complete submission form in ALM',
        'Receive REQ number and rename folder to "REQ####### Title"',
        'Update Status to "Approved" after Enterprise Leader review'
      ],
      systemLeader: [
        'Review Business Case for completeness and alignment',
        'Request clarifications if needed',
        'Approve request to move to Review'
      ]
    },

    notifications: {
      email: 'Confirmation email with REQ number sent automatically upon form submission',
      statusChange: 'Enterprise Leader updates Status to "Approved" in ALM when ready for Review',
      nextPhase: 'Review task automatically opens when Submit task status = Approved',
      manualCheck: 'Search your REQ number in ALM anytime to check current phase and status'
    },

    responsibilities: [
      {
        role: 'Clinical Informaticist (You)',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Submit request form',
          'Create all required folders and documentation',
          'Complete Business Case documentation',
          'Update Status to Approved after internal review',
          'Partner with Enterprise Leader for business context'
        ]
      },
      {
        role: 'Enterprise Leader',
        roleColor: 'text-[#8F939F]',
        actions: [
          'Reviews Business Case for completeness',
          'Validates scope and priority alignment',
          'Requests additional information if needed',
          'Approves request to proceed to Review'
        ]
      },
      {
        role: 'System (Automated)',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Creates REQ number upon submission',
          'Sends confirmation email',
          'Opens Review task when Status = Approved'
        ]
      }
    ],

    outcomes: [
      {
        status: 'Approved',
        meaning: 'Ready for governance review',
        whatHappens: 'Submit task closes as "Closed Complete" and Review task automatically opens',
        icon: '✅',
        color: 'text-[#00A3E0]'
      }
    ],

    troubleshooting: [
      {
        problem: 'Cannot find my REQ number',
        solution: 'Check your confirmation email. Search ALM by request title if email is missing. Contact IT Support if still unable to locate.',
        contactRole: 'IT Support'
      },
      {
        problem: 'Status stuck at "New" - not moving to Review',
        solution: 'Verify Enterprise Leader has approved. Check ALM to confirm Status = Approved. Follow up with Enterprise Leader if delayed.',
        contactRole: 'Enterprise Leader'
      },
      {
        problem: 'Missing required Business Case template',
        solution: 'Request access to template from leadership or check knowledge base for template location.',
        contactRole: 'Leadership'
      },
      {
        problem: 'Do not click "Save as Draft" warning',
        solution: 'Always click "Submit" when creating ALM request. "Save as Draft" causes tracking issues.',
        contactRole: null
      }
    ],

    meetings: ['Internal Review with Enterprise Leader'],

    resources: [
      { name: 'Business Case Template', link: '/templates/business-case' },
      { name: 'CI Workbook Template', link: '/templates/ci-workbook' },
      { name: 'Required Submission Fields Guide', link: '/guides/submission-fields' }
    ]
  },

  vetting: {
    id: 'vetting',
    name: 'Review',
    order: 2,
    color: 'bg-[#565658]',
    overview: `## **PHASE 2: GOVERNANCE REVIEW**

### **Review Meeting**
The Program Manager manages the Review process and presents your request to the Governance Review Committee.

**Key Actions:**
- **Requesting CI:** Be available for questions; respond to any information requests
- **[Program Manager Only]:** Updates Status to "Ready for Agenda" → presents at Review Meeting → updates Status based on decision
- If "Sponsorship Required" = Yes, an Approval Task is automatically created

**Possible Outcomes:** Ready for Design | Needs Approval | Further Review Needed | Dismissed

**What Happens Next:** Review closes and Design Task opens (Approval Task also opens if needed)

**Key Players:** Requesting CI available for questions; Program Manager presents and manages Review`,
    faqContent: `## **PHASE 2: GOVERNANCE REVIEW**

**Q: What is Governance Review?**
A: The Review task is used during the **Review Meeting** to evaluate requests for completeness, alignment, and priority. The Program Manager reviews all attached documentation, presents to the Review Committee, and updates ticket status.

**Q: Who manages the Review phase?**
A: The **Program Manager** manages the Review task. Documentation is visible to all informatics team members in Workspace.

**Q: What meeting is Review associated with?**
A: **Governance Review Meeting**

---

## **STEP 1: Prepare for Review**

**Q: What do I do when my request enters Review?**
A: As the **Requesting Clinical Informaticist**:
- Monitor for any additional information requests from the Program Manager
- Be available to answer questions
- Ensure all required documentation is attached to your Business Case

**Q: Do I need to attend the Review Meeting?**
A: Attendance is **optional** for the Requesting CI. The Program Manager will present your Business Case documentation. You may attend to answer questions if desired.

**Q: [Program Manager Only] How do I prepare requests for Review?**
A: The **Program Manager**:
- Reviews all attached required documentation
- Updates Status to **Ready for Agenda** once placed on the Review agenda
- Prepares to present the Business Case and supporting documentation

---

## **STEP 2: Review Meeting & Decision**

**Q: [Program Manager Only] What happens at the Review Meeting?**
A: The **Program Manager**:
- Presents the request using the Business Case documentation
- Facilitates discussion among Review Committee attendees
- Documents the Review decision in the task notes
- Determines if Service Line Sponsorship is required

**Q: [Program Manager Only] When do I set "Sponsorship Required" to Yes?**
A: Set **Sponsorship Required = Yes** during Review if the request requires Service Line approval. This automatically creates an Approval Task.

**Q: What does the Review Committee evaluate?**
A: The Review Committee considers:
- Business case completeness and clarity
- Alignment with organizational priorities
- Resource requirements and feasibility
- Impact assessment
- Whether Service Line approval is needed

---

## **STEP 3: Post-Review Actions**

**Q: [Program Manager Only] How do I update the status after Review?**
A: The **Program Manager** updates status based on Review decision:
- **Ready for Design** - Approved, moves forward to Design
- **Needs Approval** - Requires Service Line review first
- **Further Review Needed** - Returns to Requesting CI for more information
- **Dismissed** - Request rejected and closed

**Q: What are the possible outcomes of Review?**
A: Possible statuses are:
- **Ready for Design** - Request approved; Review closes and Design task opens
- **Needs Approval** - Creates an Approval Task for Service Line review before Design
- **Further Review Needed** - Reopens Submit task; request returns for additional information
- **Dismissed** - Request was rejected and is closed

**Q: What do I do if my request gets "Further Review Needed"?**
A: As the **Requesting Clinical Informaticist**:
- Review the feedback in the task notes
- Gather the requested additional information
- Update your Business Case documentation if necessary
- Work with your Enterprise Leader to address concerns
- Update Status back to **Approved** when ready to return to Review

---

## **What Happens Automatically After Review**

**Q: When does Review close?**
A: When Program Manager updates Status to **Ready for Design**, Review Task closes and **automatically opens**:
- **Design Task** (always)
- **Approval Task** (if Sponsorship Required = Yes)

**Q: Can Approval be created during Review?**
A: Yes, if "Sponsorship Required" is set to **Yes** during Review, an Approval Task is created immediately. The request may proceed to Design while awaiting Service Line approval, or wait for approval depending on organizational policy.

**Q: How do I know my request has been approved?**
A: When the status updates to "Ready for Design," the Review task is marked "Closed Complete" and a Design task is created.`,

    actions: {
      ci: [
        'Attend Review Meeting (optional, available for questions)',
        'Respond to any additional information requests',
        'Update Business Case documentation if "Further Review Needed"'
      ],
      cmpgm: [
        'Review Business Case for completeness',
        'Update Status to "Ready for Agenda" when ready for Review',
        'Present request at Review Meeting',
        'Document Review decision in task notes',
        'Update Status based on outcome (Ready for Design, Needs Approval, Further Review Needed, or Dismissed)',
        'Set "Sponsorship Required" = Yes if Service Line approval needed'
      ]
    },

    notifications: {
      email: 'Email notification when added to Review agenda (from Program Manager)',
      statusChange: 'After Review Meeting, status changes to: Ready for Design, Needs Approval, Further Review Needed, or Dismissed',
      nextPhase: 'If approved, Design task automatically opens. If Sponsorship Required = Yes, Approval task also opens.',
      manualCheck: 'Search your REQ number in ALM > ALL - EHR System > Review filter to check current status'
    },

    responsibilities: [
      {
        role: 'Program Manager (Lead)',
        roleColor: 'text-[#5D3A6E]',
        actions: [
          'Reviews request for completeness',
          'Adds to Review agenda',
          'Presents at Review Meeting',
          'Documents decision and updates status',
          'Sets Sponsorship flag if needed'
        ],
        contact: 'Change Management Team'
      },
      {
        role: 'Clinical Informaticist (Attendee)',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Attends Review Meeting (optional)',
          'Available to answer questions',
          'Responds to information requests if Further Review Needed'
        ]
      },
      {
        role: 'Review Committee',
        roleColor: 'text-[#8F939F]',
        actions: [
          'Reviews business case and alignment',
          'Validates scope and feasibility',
          'Determines priority and readiness',
          'Identifies if Service Line approval needed'
        ]
      }
    ],

    outcomes: [
      {
        status: 'Ready for Design',
        meaning: 'Approved - moving to Design phase',
        whatHappens: 'Review task closes, Design task opens automatically',
        icon: '✅',
        color: 'text-[#00A3E0]'
      },
      {
        status: 'Needs Approval',
        meaning: 'Requires Service Line approval',
        whatHappens: 'Approval task created for Service Line review before proceeding',
        icon: '🔄',
        color: 'text-[#7DE0A7]'
      },
      {
        status: 'Further Review Needed',
        meaning: 'Additional information required',
        whatHappens: 'Submit task reopens. CI provides missing details, then resubmits to Review.',
        icon: '⚠️',
        color: 'text-[#F3781E]'
      },
      {
        status: 'Dismissed',
        meaning: 'Request rejected at Review',
        whatHappens: 'Request closes permanently. No further action.',
        icon: '❌',
        color: 'text-[#5D3A6E]'
      }
    ],

    troubleshooting: [
      {
        problem: 'Did not receive Review agenda email',
        solution: 'Check ALM manually using REQ number. Verify Status = Ready for Agenda. Email notifications may be delayed. Check spam folder.',
        contactRole: 'Program Manager'
      },
      {
        problem: 'Status has not updated after Review Meeting',
        solution: 'Contact Program Manager. They update status after meeting. Check ALM for manual status check.',
        contactRole: 'Program Manager'
      },
      {
        problem: 'Not sure if Service Line Sponsorship is required',
        solution: 'Program Manager determines this at Review. If yes, Approval task will automatically open. Check task list in ALM.',
        contactRole: null
      }
    ],

    meetings: ['Governance Review Meeting']
  },

  prioritization: {
    id: 'prioritization',
    name: 'Prioritize',
    order: 3,
    color: 'bg-[#00615A]',
    overview: `## **PRIORITIZATION**

**Note:** Prioritization is now integrated into the Governance Review process. When your request is reviewed, the Review Committee evaluates priority alongside completeness and alignment.

**How Prioritization Works:**
- The Review Committee assesses request priority based on your Business Case
- Priority is determined by factors including: clinical impact, alignment with strategic goals, resource requirements, and urgency
- The committee decision includes both approval status and relative priority

**What Happens Next:** After Review approval, your request moves directly to Design (or Approve if Service Line sponsorship is required).

**Key Players:** Review Committee evaluates priority during Governance Review`,
    faqContent: `## **PRIORITIZATION**

**Q: How is my request prioritized?**
A: Prioritization is now integrated into the Governance Review Meeting. When the Review Committee evaluates your request, they consider priority alongside completeness and alignment with organizational goals.

**Q: What factors determine priority?**
A: The Review Committee considers:
- Clinical impact and patient safety implications
- Alignment with strategic initiatives
- Resource requirements and availability
- Urgency and time-sensitivity
- Scope of impact (department vs. enterprise-wide)

---

## **Understanding Priority in Review**

**Q: How is priority communicated?**
A: The Program Manager documents the committee's priority assessment in the task notes. This information helps inform resource allocation during the Design and Build phases.

**Q: Can I request higher priority?**
A: Your Business Case should clearly articulate the urgency and impact of your request. The Review Committee uses this information to assess priority. If circumstances change after submission, communicate with the Program Manager.

**Q: What if my request is approved but lower priority?**
A: Approved requests proceed to Design regardless of priority level. Priority may influence timeline and resource allocation during subsequent phases.

---

## **Next Steps After Review**

**Q: What happens after my request is prioritized and approved?**
A: When Review status is updated to **Ready for Design**, your request automatically moves to the Design phase. If Service Line approval is required, an Approval task will also be created.

**Q: How do I track my request's progress?**
A: Search your REQ number in ALM to check current phase and status.`,

    actions: {
      ci: [
        'Ensure Business Case clearly documents urgency and impact',
        'Be available to answer questions during Review',
        'Monitor request status in ALM'
      ],
      cmpgm: [
        'Document priority assessment during Review',
        'Communicate priority factors to requesting CI',
        'Update Status based on Review decision'
      ]
    },

    notifications: {
      email: 'Priority is communicated as part of Review Meeting outcomes',
      statusChange: 'Status updates during Governance Review process',
      nextPhase: 'When approved, Design task automatically opens',
      manualCheck: 'Search REQ number in ALM to check current status'
    },

    responsibilities: [
      {
        role: 'Clinical Informaticist (You)',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Documents urgency and impact in Business Case',
          'Available for questions during Review',
          'Reviews priority notes after Review'
        ]
      },
      {
        role: 'Program Manager',
        roleColor: 'text-[#5D3A6E]',
        actions: [
          'Documents priority assessment',
          'Communicates Review outcomes',
          'Updates status based on decision'
        ]
      },
      {
        role: 'Review Committee',
        roleColor: 'text-[#8F939F]',
        actions: [
          'Evaluates priority during Review',
          'Considers impact and alignment',
          'Makes approval and priority decisions'
        ]
      }
    ],

    outcomes: [
      {
        status: 'Ready for Design',
        meaning: 'Approved - proceeding to design',
        whatHappens: 'Review task closes, Design task opens',
        icon: '✅',
        color: 'text-[#00A3E0]'
      },
      {
        status: 'Further Review Needed',
        meaning: 'More information required',
        whatHappens: 'Submit task reopens. CI provides additional details.',
        icon: '⚠️',
        color: 'text-[#F3781E]'
      },
      {
        status: 'Dismissed',
        meaning: 'Request rejected at Review',
        whatHappens: 'Request closes permanently.',
        icon: '❌',
        color: 'text-[#5D3A6E]'
      },
      {
        status: 'Needs Approval',
        meaning: 'Requires Service Line approval',
        whatHappens: 'Approval task created for Service Line review',
        icon: '🔄',
        color: 'text-[#7DE0A7]'
      }
    ],

    troubleshooting: [
      {
        problem: 'Not sure about request priority',
        solution: 'Priority is determined during Governance Review based on your Business Case. Contact Program Manager for priority-related questions.',
        contactRole: 'Program Manager'
      },
      {
        problem: 'Status not updating after Review Meeting',
        solution: 'Contact Program Manager. They are responsible for post-Review status updates.',
        contactRole: 'Program Manager'
      },
      {
        problem: 'Want to request expedited priority',
        solution: 'Update your Business Case to clearly document urgency. Contact Program Manager to discuss expedited review.',
        contactRole: 'Program Manager'
      }
    ],

    meetings: ['Governance Review Meeting']
  },

  define: {
    id: 'define',
    name: 'Approve',
    order: 4,
    color: 'bg-[#953309]',
    overview: `## **PHASE 3: APPROVAL** (If Required)

### **Service Line Approval**
Secure Service Line approval before moving to design.

**Key Actions:**
1. **[Program Manager Only]:** Enters Primary Approval Body (which Service Line will review)
2. **Requesting CI:**
   - Secure agenda time with Service Line representative
   - Enter Primary Approval Agenda Date
   - Update Status to "Ready for Agenda"
   - Present to Service Line
   - Enter Primary Approval Approval Date after approval
3. **If multiple Service Line approvals needed:** Repeat for each Service Line group
4. **Update Status to "Approved"** ONLY after FINAL approval

**What Happens Next:** Approval closes and Design Task opens

**Key Players:** Requesting CI presents; Service Line approves; Program Manager tracks progress`,
    faqContent: `## **APPROVAL PHASE**

**Q: What is the Approval phase for?**
A: Approval is used when Service Line sponsorship is required. It allows **Service Lines** to review and approve the request before design begins.

**Q: When is Approval required?**
A: Approval is created when the Review Committee determines that Service Line sponsorship is required ("Sponsorship Required" = Yes during Governance Review).

**Q: What meeting is Approval associated with?**
A: **Service Line Approval Body Meeting(s)** - the specific committee that reviews practice changes (e.g., Critical Care Council, Cardiovascular Committee)

---

### **STEP 1: Program Manager Sets Up Approval**

**Q: [Program Manager Only] What do I do when a Approval task is created?**
A: The **Program Manager**:
- Enters the **Primary Approval Body** (which Service Line will review - e.g., Critical Care, Cardiovascular, etc.)
- Tracks Approval progress
- Coordinates if multiple Service Line approvals are needed

**Q: Who enters the Primary Approval Body?**
A: The **Program Manager** enters which Service Line will review (e.g., Critical Care, Cardiovascular, etc.)

---

### **STEP 2: Secure Service Line Agenda Time**

**Q: Who manages the Approval task?**
A: The **Requesting Clinical Informaticist** works with the Service Line representative to secure agenda time and present the request.

**Q: What do I do to get started with Approval?**
A: As the **Requesting Clinical Informaticist**:
- Work with your Service Line group representative to secure agenda time
- Update Status to **Ready for Agenda** once date is secured
- Enter the **Primary Approval Agenda Date** in the task

**Q: What are the Approval statuses I might use while scheduling?**
A: As the **Requesting Clinical Informaticist**, use:
- **In Progress** - While working with Approval to secure agenda time
- **Ready for Agenda** - Once agenda date is secured

---

### **STEP 3: Present to Service Line**

**Q: Do I present at Service Line?**
A: Yes, as the **Requesting Clinical Informaticist**, you work with the Service Line representative to present the request for approval.

**Q: Who attends Service Line meetings?**
A: Varies by service line - physicians, advanced practice providers, nurse leaders, pharmacists, etc.

**Q: What does Service Line approve?**
A: The **practice change and workflow** - not the EHR technical design.

---

### **STEP 4: Document Service Line Approval**

**Q: What do I do after Service Line approves?**
A: As the **Requesting Clinical Informaticist**:
- Enter the **Primary Approval Approval Date** once approved by the Service Line
- **DO NOT** update Status to "Approved" yet if multiple approval bodies are required

**Q: What if multiple Service Lines need to approve?**
A: As the **Requesting Clinical Informaticist**:
- Repeat Steps 2-4 for each required Service Line group:
  - Secure agenda time with the next Service Line
  - Present to that Service Line
  - Document approval date
- The **Program Manager** coordinates and tracks multiple Service Line approvals
- **ONLY** update Status to "Approved" after the **FINAL** approval from all required bodies

---

### **STEP 5: Complete Approval**

**Q: When do I update Status to "Approved"?**
A: As the **Requesting Clinical Informaticist**, update Status to **Approved** ONLY when:
- Single Service Line: After that Service Line approves
- Multiple Service Line: After the **FINAL** Service Line approves (all required approvals obtained)

**Q: What are the possible Approval outcomes?**
A: The **Requesting Clinical Informaticist** updates Status to:
- **Approved** - Service Line supports, moves to Design
- **Further Review Needed** - Reopens Intake for additional information
- **Dismissed** - Service Line does not support the change request (labeled as "Service Line denied enhancement" - Demand Closed)

---

### **What Happens Automatically After Approval**

**Q: When does Approval close?**
A: When Status is updated to **Approved**, Approval closes and **automatically opens** Design Task.

**Q: What if the Service Line rejects the request?**
A: If Status is updated to **Dismissed**, the Demand is closed and no further work proceeds.`,

    actions: {
      ci: [
        'Secure agenda time with Service Line group',
        'Enter Primary Approval Agenda Date in task',
        'Present request to Service Line meeting',
        'Enter Primary Approval Approval Date after Service Line approves',
        'Update Status to "Approved" only after FINAL approval if multiple bodies required',
        'If multiple approval bodies: repeat for each required Service Line group'
      ],
      cmpgm: [
        'Enters Primary Approval Body (which Service Line)',
        'Tracks Approval progress',
        'Coordinates if multiple Service Line approvals needed'
      ]
    },

    notifications: {
      statusChange: 'You update Status to "Approved" after Service Line approval',
      nextPhase: 'When Status = Approved, Approval task closes and you can proceed to Design',
      manualCheck: 'Check ALM Approval task for current status. If multiple Service Line approvals needed, track each separately.'
    },

    responsibilities: [
      {
        role: 'Clinical Informaticist (You - Lead)',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Secures agenda time with Service Line',
          'Presents request to Service Line',
          'Enters agenda and approval dates',
          'Updates Status to Approved after final approval',
          'Coordinates multiple Service Line approvals if needed'
        ]
      },
      {
        role: 'Service Line Representative',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Reviews clinical impact and alignment',
          'Provides sponsorship',
          'Approves or requests more information',
          'May identify additional stakeholders'
        ]
      },
      {
        role: 'Program Manager',
        roleColor: 'text-[#5D3A6E]',
        actions: [
          'Enters Primary Approval Body name',
          'Tracks Approval progress',
          'Supports with multiple approvals if needed'
        ]
      }
    ],

    outcomes: [
      {
        status: 'Approved',
        meaning: 'Service Line has approved',
        whatHappens: 'Approval task closes. You can proceed to Design phase.',
        icon: '✅',
        color: 'text-[#00A3E0]'
      },
      {
        status: 'Further Review Needed',
        meaning: 'Service Line requests additional information',
        whatHappens: 'Submit task reopens for more details. Re-present to Service Line after updates.',
        icon: '⚠️',
        color: 'text-[#F3781E]'
      },
      {
        status: 'Dismissed',
        meaning: 'Service Line does not support',
        whatHappens: 'Request closes permanently. No sponsorship.',
        icon: '❌',
        color: 'text-[#5D3A6E]'
      },
      {
        status: 'In Progress',
        meaning: 'Working to secure Service Line agenda time',
        whatHappens: 'CI continues coordinating with Service Line for meeting slot.',
        icon: '🔄',
        color: 'text-[#00A3E0]'
      }
    ],

    troubleshooting: [
      {
        problem: 'Cannot get on Service Line agenda',
        solution: 'Contact Service Line representative directly. Escalate to SCI leadership if urgency requires faster scheduling.',
        contactRole: 'Service Line Representative or SCI Leadership'
      },
      {
        problem: 'Multiple Service Lines need to approve - not sure when to update Status',
        solution: 'Only update Status to "Approved" after the FINAL approval. Track each Service Line approval in Work Notes.',
        contactRole: null
      },
      {
        problem: 'Service Line dismissed request - can I appeal?',
        solution: 'Discuss with SCI leadership. May need additional clinical evidence or stakeholder support.',
        contactRole: 'SCI Leadership'
      }
    ],

    meetings: ['Service Line (Service Line) Approval Body Meeting']
  },

  design: {
    id: 'design',
    name: 'Design',
    order: 5,
    color: 'bg-[#6F457D]',
    overview: `## **PHASE 4: DESIGN**

### **Design Task Opens**
Answer: "Is design already complete?" → **Design is Complete** OR **Design Session Needed**

---

### **EHR DESIGN PROCESS**

**Key Actions:**
1. **Update Status to "Ready for Agenda"** for Design Review
2. **If Design Session Needed:**
   - **[Program Manager Only]:** Updates Status to "Resources Needed" (opens participant window)
   - **Regional CIs and IT:** Add design participants
   - **Requesting CI:** Schedule design sessions after participant window closes
   - Update Status to "In Design"
3. **Conduct design sessions** (Requesting CI leads; IT participates)
4. **Complete design documentation:**
   - Design Document Link, Affected Applications
   - Validators, Finalized Design Summary
5. **Update Status to "Ready for Agenda"** + select "Design is Complete" for final Design Review
6. **[Program Manager Only]:** Facilitates approval → updates Status to "Complete"

**Meetings:** Design Review

---

### **Validators Identified**
During Design, Requesting CI identifies who will test the build in non-prod and production.

**What Happens Next:** Design closes and a Feature automatically opens in Phase: Build

**Key Players:** Requesting CI schedules/leads; Program Manager manages approvals; IT participates in design`,
    faqContent: `## **PHASE 4: DESIGN**

**Q: What happens during the Design phase?**
A: Design sessions are held to develop the technical solution for the EHR changes. The process generally includes:
- Reviewing EHR requirements
- Documenting current state and future state workflows
- Identifying affected applications
- Creating design documentation
- Obtaining design approvals

**Q: How is the Design task created?**
A: **Automatically created** when:
- Prioritization Status = Ready for Design (if no Approval needed), OR
- Approval Status = Approved

**Q: What's the first thing that happens in Design?**
A: The Design Task opens with Status: **New**. The **Requesting Clinical Informaticist** must answer: **"Is design already complete?"**

**Q: What does "Is design already complete?" mean?**
A: Select:
- **Design is Complete** - No sessions needed, go straight to documentation
- **Design Session Needed** - Need to schedule design sessions

---

## **EHR DESIGN PROCESS**

### **STEP 1: Indicate Design Status**

**Q: What do I do when the Design task opens?**
A: As the **Requesting Clinical Informaticist**:
- Answer "Is design already complete?"
  - Select **Design is Complete** OR **Design Session Needed**
- Update Status to **Ready for Agenda**

**Q: What meeting is Design associated with?**
A: **Design Review**

---

### **STEP 2: Design Review - Gather Participants**
**(If Design Session Needed)**

**Q: [Program Manager Only] What happens at the Design Review?**
A: The **Program Manager**:
- Reviews the Intake Slide with attendees
- Identifies need for design participants
- Updates Status to **Resources Needed** to open the participant window

**Q: What is the "Resources Needed" window?**
A: A period where Regional and IT leaders add participants to design sessions.

---

### **STEP 3: Participants Added**

**Q: Who adds design participants?**
A: During the **Resources Needed** window:
- **Regional CIs**: Add themselves as Design Participants for their region
- **IT Leaders**: Add Application Group and Assignee
- **Requesting CI**: Can add additional regional participants as needed

**Q: [Program Manager Only] What do I track during Resources Needed?**
A: The **Program Manager**:
- Tracks design progress
- Ensures participants are being added
- Supports with escalations if needed

---

### **STEP 4: Schedule Design Sessions**

**Q: Who schedules design sessions?**
A: The **Requesting Clinical Informaticist** schedules and facilitates design sessions in coordination with IT.

**Q: When can I schedule design sessions?**
A: As the **Requesting Clinical Informaticist**, wait for the "Resources Needed" window to close before scheduling design sessions.

**Q: What Status do I use when sessions are scheduled?**
A: Update Status to **In Design** once design sessions are scheduled.

---

### **STEP 5: Conduct Design Sessions**

**Q: Who leads the design discussion?**
A: The **Requesting Clinical Informaticist** leads the design discussion in all sessions.

**Q: Who participates in design sessions?**
A: Participants include:
- **Requesting CI** (leads discussion)
- **Regional participants** (added by regions)
- **IT Application Groups and Assignees**
- **SMEs** as needed

**Q: [IT Only] What is my role in design sessions?**
A: As **IT**:
- Participate in design sessions
- Provide technical guidance
- Complete technical design documentation
- Document application impacts

---

### **STEP 6: Complete Design Documentation**

**Q: What do I document after design sessions?**
A: As the **Requesting Clinical Informaticist**, complete:
- **Design Document Link**
- **Affected Applications** (based on design)
- **Validators** (identified during design)
- **Finalized Design Summary** (voting statement for approval)

**Q: How do I identify Validators?**
A: As the **Requesting Clinical Informaticist**, identify Validators during the Design phase based on who needs to test the build.

---

### **STEP 7: Design Approval**

**Q: How do I get design approved?**
A: As the **Requesting Clinical Informaticist**:
- Update Status to **Ready for Agenda** (to present at Design Review)
- Select "**Design is Complete**"
- Present design for approval at Design Review

**Q: [Program Manager Only] What happens at the Design Review?**
A: The **Program Manager**:
- Facilitates design approval discussion
- Documents all approvals in the Approval section
- If provider impact: coordinates additional design approvals from provider groups

**Q: Who approves designs?**
A:
- Design Review attendees approve
- If provider impact: additional design approvals needed from provider groups
- **Program Manager** documents all approvals

**Q: [Program Manager Only] When do I update Status to Complete?**
A: The **Program Manager** updates to **Complete** after all approvals are obtained.

---

## **VALIDATORS**

### **Who Are Validators?**

**Q: Who are Validators?**
A: Validators are identified during the Design phase by the **Primary Clinical Informaticist**. They are the people who will test the build to ensure it works as designed.

**Q: When are Validators identified?**
A: During the Design phase, based on who needs to validate the functionality.

---

### **Validator Responsibilities**

**Q: What do Validators do?**
A: Validators are responsible for:

**During Develop:**
- Receive email notification when Status = **Testing** (ready for non-prod validation)
- Complete testing in **Non-Prod** environment
- Add comments to **Work Notes** indicating validation is successful
- **Final validator**: Update Status to **Validated Successfully Non Prod**

**During Launch:**
- Receive email notification when Status = **Prod Validation** (ready for prod validation)
- Complete testing in **Production** environment
- Add comments to **Work Notes** indicating validation is successful
- **Final validator**: Update Status to **Validated Successfully Prod**

**Q: Who is the "final validator"?**
A: The last person to complete validation. This person updates the Status to move the request forward.

---

## **WHAT HAPPENS AUTOMATICALLY AFTER DESIGN**

**Q: What happens when Design Status = Complete?**
A: Design Task closes, Demand is complete, and a **Feature** is **automatically opened** with Phase: **Build**.

**Q: What is a Feature?**
A: Feature ticket is where IT builds the actual EHR changes. It's created automatically when Design is complete.

**Q: How do I find my Feature ticket?**
A: In ALM > Features List. Look for your REQ number.

**Q: What view should I use to see Feature information?**
A: Click the three dots next to Feature heading > View > **Release** (shows info relevant to Informatics)`,

    actions: {
      ci: [
        'Wait for "Resources Needed" window to close before scheduling design sessions',
        'Schedule design sessions in coordination with IT',
        'Lead design discussion in all sessions',
        'Document design decisions',
        'Identify and enter Validators',
        'Complete design approvals and signatures',
        'Update Status through design progression'
      ],
      cmpgm: [
        'Sets Status to "Resources Needed" to open participant window',
        'Tracks design progress',
        'Supports with escalations if needed'
      ],
      it: [
        'Regional CIs and IT add themselves as Design Participants during Resources Needed',
        'IT Leaders add Application Group and Assignee',
        'Participates in design sessions',
        'Completes technical design documentation'
      ],
      validator: [
        'Identified during Design phase by Primary CI',
        'Will be notified when build moves to Testing status',
        'Tests in non-prod environment',
        'Documents validation in Work Notes',
        'Final validator updates Status to "Validated Successfully Non Prod"'
      ]
    },

    notifications: {
      email: 'Regional CIs notified when Status = Resources Needed (window to add themselves as participants)',
      statusChange: 'Status progresses through: Resources Needed → Design Sessions → Signatures → Ready for Build',
      nextPhase: 'When design complete and approved, Build task opens',
      manualCheck: 'Check ALM Design task for current status.'
    },

    responsibilities: [
      {
        role: 'Clinical Informaticist (You - Lead)',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Schedules design sessions after Resources Needed closes',
          'Coordinates with IT on scheduling',
          'Leads all design discussions',
          'Documents design decisions',
          'Identifies validators',
          'Obtains design approvals'
        ]
      },
      {
        role: 'IT Applications Engineer',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Schedules design sessions',
          'Participates in design',
          'Completes technical design specs'
        ]
      },
      {
        role: 'IT Process Owner',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Reviews and approves design',
          'Coordinates with Applications Engineers'
        ]
      },
      {
        role: 'Regional Clinical Informaticists',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Add themselves as Design Participants during Resources Needed',
          'Attend design sessions for their region',
          'Provide regional workflow input'
        ]
      },
      {
        role: 'Validators',
        roleColor: 'text-[#7DE0A7]',
        actions: [
          'Selected by Primary CI during Design',
          'Test in non-prod when notified',
          'Test in prod after release',
          'Document validation results'
        ]
      }
    ],

    outcomes: [
      {
        status: 'Resources Needed',
        meaning: 'Window for participants to add themselves',
        whatHappens: 'Regional CIs and IT add themselves as Design Participants. Wait for window to close before scheduling sessions.',
        icon: '👥',
        color: 'text-[#00A3E0]'
      },
      {
        status: 'Design Sessions',
        meaning: 'Active design work in progress',
        whatHappens: 'Sessions scheduled and completed. Design documented.',
        icon: '🎨',
        color: 'text-[#7DE0A7]'
      },
      {
        status: 'Signatures',
        meaning: 'Design complete, awaiting approvals',
        whatHappens: 'Collecting required approvals from stakeholders.',
        icon: '✍️',
        color: 'text-[#8F939F]'
      },
      {
        status: 'Ready for Build',
        meaning: 'Design approved, ready for development',
        whatHappens: 'Design task closes, Build task opens.',
        icon: '✅',
        color: 'text-[#00A3E0]'
      }
    ],

    troubleshooting: [
      {
        problem: 'Cannot see Design Participants section',
        solution: 'Ensure Status = Resources Needed. Switch view from "Default" to "EHR" in ALM. Contact Program Manager if still missing.',
        contactRole: 'Program Manager'
      },
      {
        problem: 'No one signing up as Design Participants',
        solution: 'Follow up directly with regional CIs and IT leadership. May need to schedule sessions and invite manually.',
        contactRole: 'Regional CI Leadership'
      },
      {
        problem: 'Not sure who schedules design sessions',
        solution: 'Coordinate with IT Process Owner or Applications Engineer on scheduling.',
        contactRole: 'IT Process Owner'
      },
      {
        problem: 'Having trouble identifying validators',
        solution: 'Choose informaticists with: access to affected environment/domain, workflow knowledge, testing ability.',
        contactRole: null
      }
    ],

    meetings: ['Design Sessions']
  },

  develop: {
    id: 'develop',
    name: 'Build',
    order: 6,
    color: 'bg-[#00AE9D]',
    overview: `## **PHASE 5: DEVELOP & TEST**

### **Non-Prod Build & Testing**

**Key Actions:**
1. **[IT Analyst]:**
   - Builds in non-prod environment
   - Updates Status: Assigned → Building → Testing
   - Emails validators when Status = Testing
2. **Validators:**
   - Test in non-prod environment
   - Document results in Work Notes
   - Final validator updates Status to "Validated Successfully Non Prod"
3. **Requesting CI:**
   - Monitor build progress
   - Coordinate with IT on questions
   - Create education materials and change communication
4. **Update Status to "Ready for Release Planning"** (moves to Launch Phase)

**Key Players:** IT builds; Validators test; Requesting CI creates education

---

## **PHASE 5: DEPLOY (Production)**

### **Production Build & Testing**

**Key Actions:**
1. **[IT Process Owner]:** Assigns release date → updates Status to "Assigned Release"
2. **[IT Analyst]:**
   - Releases to production on release day
   - Updates Status: Building in Prod → Prod Validation
   - Emails validators
3. **Validators:**
   - Test in production environment
   - Document results in Work Notes
   - Final validator updates Status to "Validated Successfully Prod"

**Timeline:** Release date assigned after non-prod testing complete (estimates only until then)

**What Happens Next:** Enhancement is live!

**Key Players:** IT releases; Validators test in production`,
    faqContent: `## **PHASE 5: DEVELOP & TEST**

**Q: What happens during the Build & Test phase?**
A: IT builds the EHR changes in a **non-production environment**. The Primary Informaticist and Validators work primarily in the **O&M Optimization section** of the Feature. The phase includes:
- Building (IT)
- Testing in non-production
- Validation by informaticists
- Change Communication/Education materials
- Production release and validation

**Q: Who works on the Feature during Build & Test?**
A:
- **IT Analyst** - Builds the changes
- **IT Process Owner** - Manages resources and releases
- **Requesting CI and Validators** - Test and validate

**Q: What view should I use to see Feature information?**
A: Click the three dots next to Feature heading > View > **Release** (shows info relevant to Informatics)

---

## **BUILD PHASE - NON-PROD BUILD & TESTING**

### **STEP 1: IT Builds in Non-Prod**

**Q: What are the Build phase statuses?**
A: In order:
1. **Phase: Build** - Feature first opens here
2. **Status: Assigned** - IT resources confirmed, waiting for build
3. **Status: Building** - IT starts build in Non-Prod
4. **Status: Testing** - Ready for validation (validators emailed)
5. **Status: Validated Successfully Non Prod** - Testing complete

**Q: [IT Only] What do I do when the Feature opens?**
A: As the **IT Analyst**:
- Review the approved design documentation
- Complete build in **non-production environment**
- Update Status from **Assigned** to **Building** when build starts
- Update Status to **Testing** when ready for validation
- **Email validators** when Status = Testing

**Q: What do I do during the build phase?**
A: As the **Requesting Clinical Informaticist**:
- Monitor build progress in the Feature
- Coordinate with IT on any build questions
- Be available to clarify design decisions

---

### **STEP 2: Validators Test in Non-Prod**

**Q: What do I do when I receive a validation email?**
A: As a **Validator**:
- Complete your testing in **Non-Prod** environment
- Add comments to **Work Notes** indicating validation is successful
- If you're the **final validator**, update Status to **Validated Successfully Non Prod**

**Q: How do validators know when to test?**
A: Validators receive an **email notification** when the **IT Analyst** updates Status to **Testing**.

**Q: [IT Only] What do I do while validators are testing?**
A: As the **IT Analyst**:
- Support validators with build questions
- Review validation documentation in Work Notes
- Address any issues found during testing

**Q: Who is the "final validator"?**
A: The last person to complete validation. After all domains/markets are validated, this person updates the Status.

**Q: What does "Validated Successfully Non Prod" mean?**
A: This status indicates that all testing in the non-production environment has been completed successfully by all validators.

---

### **STEP 3: Create Education/Change Communication**

**Q: What happens after non-prod validation is complete?**
A: Work with IT Instructional Designers to create education materials and change communication documents.

**Q: What is Change Communication?**
A: A document created by the **Requesting Clinical Informaticist** describing the EHR changes for end users.

**Q: Who creates Change Communication?**
A: The **Requesting Clinical Informaticist** creates it and attaches in Google Drive.

**Q: Who creates education materials?**
A: **IT Instructional Designers** create tip sheets for EHR changes (addressing only EHR changes, not practice changes).

**Q: What is my role in education?**
A: As the **Requesting Clinical Informaticist**, work with IT Instructional Designers to ensure education materials are accurate and complete.

---

### **STEP 4: Ready for Release Planning**

**Q: Who updates Status to Ready for Release Planning?**
A: The **Requesting Clinical Informaticist** updates to **Ready for Release Planning** once:
- Validated Successfully Non Prod = complete
- Education/Change Communication = complete

**Q: What do I do after non-prod validation?**
A: As the **Requesting Clinical Informaticist**:
- Coordinate with IT on production release timing
- Ensure education materials are ready
- Update Status to **Ready for Release Planning**

**Q: What happens when Status = Ready for Release Planning?**
A: **Build Phase closes**, **Launch Phase opens** with Status: **Release Planning**.

---

## **DEPLOY PHASE - PRODUCTION BUILD & TESTING**

### **STEP 5: Release Planning**

**Q: What are the Launch phase statuses?**
A: In order:
1. **Status: Release Planning** - Waiting for release date
2. **Status: Assigned Release** - Release date assigned
3. **Status: Building in Prod** - Build moving to production
4. **Status: Prod Validation** - Ready for production testing (validators emailed)
5. **Status: Validated Successfully Prod** - Production validation complete

**Q: [IT Only] What do I do during Release Planning?**
A: As the **IT Process Owner**:
- Review the request for production readiness
- Assign a release date based on the release schedule
- Update Status to **Assigned Release** once release date is assigned

**Q: When will my change go to production?**
A: After IT assigns a release date. Timeline is an **estimate** until Non Prod testing is complete.

**Q: Can you provide a timeline for build completion?**
A: An estimate cannot be provided until **Non-Prod build has started**. You must work with IT to get an estimate for Non-Prod build completion. Timeline will be an estimate until Non-Prod testing is completed.

---

### **STEP 6: IT Builds in Production**

**Q: [IT Only] What do I do on release day?**
A: As the **IT Analyst**:
- Release build to production
- Update Status to **Building in Prod** on release day when starting production build
- Update Status to **Prod Validation** once build is complete
- **Email validators** to start production testing

---

### **STEP 7: Validators Test in Production**

**Q: What do I do for Prod Validation?**
A: As a **Validator**:
- Receive email notification when Status = **Prod Validation**
- Complete testing in **Production environment**
- Add comments to **Work Notes** indicating validation successful
- If you're the **final validator** for all domains/markets, update Status to **Validated Successfully Prod**

**Q: [IT Only] What do I do while validators test in production?**
A: As the **IT Analyst**:
- Support validators with any production questions
- Review validation documentation in Work Notes
- Address any issues found during production testing

---

### **STEP 8: COMPLETE!**

**Q: When is the ticket complete?**
A: When Status = **Validated Successfully Prod** - the EHR enhancement is now live and complete!

**Q: When does the EHR Enhancement become complete?**
A: When the final validator updates Status to "Validated Successfully Prod" after all domains are validated in production.

**Q: Who creates the training materials?**
A: SCI/DCIs/MCIs/Instructional Designers create education for EHR changes (tip sheets addressing only EHR changes, not practice changes).`,

    actions: {
      ci: [
        'Monitor build progress',
        'Coordinate with IT on build questions',
        'When Status = Testing: Notify validators to begin non-prod testing',
        'Review validation documentation in Work Notes',
        'After non-prod validation: Coordinate with IT on production release timing'
      ],
      it: [
        'Complete build in non-prod environment',
        'Update Status to "Testing" when ready for validation',
        'Support validators with build questions',
        'Release to production after validation complete',
        'Update Status to "Prod Validation" after prod release'
      ],
      validator: [
        'Receive email notification when Status = Testing',
        'Test build in non-prod environment',
        'Document validation results in Work Notes',
        'Final validator updates Status to "Validated Successfully Non Prod"',
        'After prod release: Test in production',
        'Final validator updates Status to "Validated Successfully Prod"'
      ]
    },

    notifications: {
      email: 'Validators receive email when Status = Testing (non-prod) and Status = Prod Validation (production)',
      statusChange: 'Status progresses: Building → Testing → Validated Successfully Non Prod → Prod Validation → Validated Successfully Prod',
      nextPhase: 'After prod validation complete, Launch/Close-out phase begins',
      manualCheck: 'Check ALM Build task for current status. Validators check Work Notes for testing instructions.'
    },

    responsibilities: [
      {
        role: 'IT Applications Engineer',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Builds enhancement in non-prod',
          'Updates Status to "Testing" when ready',
          'Supports validators with questions',
          'Releases to production after validation',
          'Updates Status to "Prod Validation"'
        ]
      },
      {
        role: 'Clinical Informaticist (You)',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Monitors build progress',
          'Confirms validators received notification',
          'Reviews validation documentation',
          'Coordinates production release timing',
          'Prepares for go-live communication'
        ]
      },
      {
        role: 'Validators',
        roleColor: 'text-[#7DE0A7]',
        actions: [
          'Tests in non-prod when Status = Testing',
          'Documents results in Work Notes',
          'Final validator updates to "Validated Successfully Non Prod"',
          'Tests in prod when Status = Prod Validation',
          'Final validator updates to "Validated Successfully Prod"'
        ]
      }
    ],

    outcomes: [
      {
        status: 'Building',
        meaning: 'IT is actively building in non-prod',
        whatHappens: 'Wait for IT to complete build and update Status to Testing',
        icon: '🔨',
        color: 'text-[#F3781E]'
      },
      {
        status: 'Testing',
        meaning: 'Ready for non-prod validation',
        whatHappens: 'Validators receive email. Begin testing in non-prod environment.',
        icon: '🧪',
        color: 'text-[#00A3E0]'
      },
      {
        status: 'Validated Successfully Non Prod',
        meaning: 'Non-prod testing passed',
        whatHappens: 'IT releases to production. Then updates Status to Prod Validation.',
        icon: '✅',
        color: 'text-[#00A3E0]'
      },
      {
        status: 'Prod Validation',
        meaning: 'Released to prod, ready for prod testing',
        whatHappens: 'Validators receive email. Begin testing in production environment.',
        icon: '🚀',
        color: 'text-[#7DE0A7]'
      },
      {
        status: 'Validated Successfully Prod',
        meaning: 'Production testing passed',
        whatHappens: 'Enhancement is live. Proceed to close-out activities.',
        icon: '✅',
        color: 'text-[#00A3E0]'
      }
    ],

    troubleshooting: [
      {
        problem: 'Validators did not receive notification',
        solution: 'Verify Status = Testing (or Prod Validation). Check validators are listed in task. Manually notify validators. Verify email addresses.',
        contactRole: 'IT Applications Engineer'
      },
      {
        problem: 'Not sure who is the "final validator" who updates Status',
        solution: 'Final validator is the LAST person to complete testing among all listed validators. All document in Work Notes; last one updates Status.',
        contactRole: null
      },
      {
        problem: 'Build failed validation - issues found',
        solution: 'Document issues in Work Notes. Coordinate with IT on fixes. IT will update build. Retest when Status returns to Testing.',
        contactRole: 'IT Applications Engineer'
      },
      {
        problem: 'Status stuck at Testing - validators not responding',
        solution: 'Follow up directly with validators. Escalate to validator leadership if no response. May need to identify backup validators.',
        contactRole: 'Validator Leadership'
      }
    ],

    meetings: []
  },

  deploy: {
    id: 'deploy',
    name: 'Launch',
    order: 7,
    color: 'bg-[#F47A4B]',
    overview: `## **PHASE 6: DEPLOY & CLOSE**

### **Go-Live Support & Close-Out**

**Key Actions:**
1. **Requesting CI:**
   - Create and distribute end-user communication
   - Coordinate go-live support
   - Monitor for issues post-release (intensive for 24-48 hours, active for 1-2 weeks)
   - Complete close-out documentation
   - Update final metrics and lessons learned
   - Close request when all activities complete
2. **[IT]:**
   - Monitor production stability
   - Support post-release issues
   - Complete technical close-out documentation

**Communication:** Notify Clinical/Operational leaders, Regional CI leaders, IT Leaders, End users, System policy team (if applicable)

**Key Players:** Requesting CI leads close-out; IT supports production stability`,
    faqContent: `## **PHASE 6: DEPLOY & CLOSE**

**Q: What happens during the Launch & Close phase?**
A: After production validation is complete, the enhancement goes live to end users. This phase includes:
- End-user communication and training
- Go-live support
- Post-release monitoring
- Issue tracking and resolution
- Close-out documentation
- Final metrics and lessons learned

**Q: When does Launch & Close start?**
A: After Status = **Validated Successfully Prod** (all production validation is complete)

---

## **STEP 1: End-User Communication & Training**

**Q: What communication do I need to create?**
A: As the **Requesting Clinical Informaticist**, create and distribute end-user communication about the change, including:
- What changed in the EHR
- When the change goes live
- How it impacts their workflow
- Who to contact with questions

**Q: Who needs to be informed during Launch?**
A: Communicate with:
- **Clinical/Operational leaders** - About practice changes
- **Regional Clinical Informatics leaders** - About EHR implementation
- **IT Leaders** - About build and support needs
- **Peers** - Clinical Informaticists working on similar initiatives
- **End users** - Before go-live about changes
- **Policy team** (if policy-related)

**Q: How do I communicate broadly?**
A:
- **Quarterly Informatics Webinar** - for broad announcements
- Coordinate with leadership for alternative methods if webinar timing doesn't work

**Q: When should I communicate?**
A:
- **Before go-live**: Confirm changes are coming and go-live date
- **At go-live**: Confirm changes are live
- **Post go-live**: Gather feedback, address issues

---

## **STEP 2: Go-Live Support**

**Q: What go-live support do I need to coordinate?**
A: As the **Requesting Clinical Informaticist**:
- Coordinate go-live support if needed (at-the-elbow support, super users, help desk briefing)
- Be available to answer questions on go-live day
- Work with regional teams to provide coverage
- Ensure escalation paths are clear

**Q: [IT Only] What is my role during go-live?**
A: As **IT**:
- Monitor production stability
- Be available for technical issues
- Support any post-release technical problems
- Escalate critical issues as needed

---

## **STEP 3: Post-Deployment Monitoring**

**Q: What do I monitor after release?**
A: As the **Requesting Clinical Informaticist**:
- Monitor for issues post-release
- Track user questions and feedback
- Identify any unexpected behaviors
- Document issues and resolutions
- Coordinate with IT on any technical problems

**Q: [IT Only] What do I monitor after release?**
A: As **IT**:
- Monitor production stability
- Track system performance
- Support any post-release issues
- Document technical issues and resolutions

**Q: How long should I monitor post-release?**
A: Typically monitor closely for:
- **First 24-48 hours**: Intensive monitoring
- **First 1-2 weeks**: Active monitoring and issue resolution
- **First month**: Periodic check-ins and metric tracking

---

## **STEP 4: Issue Resolution**

**Q: What if there's a production issue after go-live?**
A: Log an incident ticket through normal IT support channels. This is separate from the governance process.

**Q: Who supports post-release issues?**
A:
- **Technical issues**: IT supports and resolves
- **Workflow/training issues**: Requesting CI and regional informatics support
- **Critical issues**: Escalate through established channels

---

## **STEP 5: Close-Out Documentation**

**Q: What close-out documentation do I need to complete?**
A: As the **Requesting Clinical Informaticist**:
- Complete close-out documentation in the Feature/Demand
- Update final metrics (actual vs. expected outcomes)
- Document lessons learned
- Update the CI Workbook with final status
- Archive all documentation in Google Drive

**Q: [IT Only] What technical close-out do I need to complete?**
A: As **IT**:
- Complete technical close-out documentation
- Document final build specifications
- Archive technical documentation
- Update any technical knowledge bases

**Q: What goes in lessons learned?**
A: Document:
- What went well
- What could be improved
- Unexpected challenges and how they were resolved
- Recommendations for similar future projects
- Actual timeline vs. estimated timeline

---

## **STEP 6: Close the Request**

**Q: When can I close the request?**
A: As the **Requesting Clinical Informaticist**, close the request when:
- Production validation is complete
- End-user communication is distributed
- Go-live support is complete
- Post-release monitoring period is complete
- All issues are resolved or escalated
- Close-out documentation is complete
- Final metrics and lessons learned are documented

**Q: How do I close the request?**
A: Update the request status to indicate all activities are complete and close the Feature/Demand in ALM.

**Q: What happens after the request is closed?**
A: The EHR enhancement is fully implemented and the governance process is complete. The Feature/Demand remains in the system for historical tracking and reference.

---

## **COMMUNICATION TEMPLATES & RESOURCES**

**Q: Are there templates for communication?**
A: Yes, use Communication Templates as guides for:
- Before go-live communication
- During go-live updates
- After go-live follow-up

**Q: Where can I find additional documentation?**
A:
- Initiative Process Guidebook
- EHR Governance Process Steps
- Business Case Development Guide
- Regional EHR Resource Requests templates
- Communication Templates`,

    actions: {
      ci: [
        'Create and distribute end-user communication about the change',
        'Coordinate go-live support if needed',
        'Monitor for issues post-release',
        'Complete close-out documentation',
        'Update final metrics and lessons learned',
        'Close request when all activities complete'
      ],
      it: [
        'Monitors production stability',
        'Supports any post-release issues',
        'Completes technical close-out documentation'
      ]
    },

    notifications: {
      statusChange: 'Status = "Validated Successfully Prod" indicates release complete',
      manualCheck: 'Check ALM for close-out task. Verify all documentation complete before closing.',
      email: undefined,
      nextPhase: undefined
    },

    responsibilities: [
      {
        role: 'Clinical Informaticist (You - Lead)',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Creates end-user communication',
          'Distributes change notification',
          'Provides go-live support',
          'Monitors for issues',
          'Completes close-out documentation',
          'Closes request'
        ]
      },
      {
        role: 'IT Applications Engineer',
        roleColor: 'text-[#00A3E0]',
        actions: [
          'Monitors production',
          'Supports post-release issues',
          'Completes technical documentation'
        ]
      },
      {
        role: 'End Users',
        roleColor: 'text-[#8F939F]',
        actions: [
          'Receive change communication',
          'Adopt new enhancement',
          'Report any issues'
        ]
      }
    ],

    outcomes: [
      {
        status: 'Closed Complete',
        meaning: 'Enhancement successfully released and closed',
        whatHappens: 'Request lifecycle complete. Enhancement live in production.',
        icon: '✅',
        color: 'text-[#00A3E0]'
      }
    ],

    troubleshooting: [
      {
        problem: 'Post-release issues reported by users',
        solution: 'Document in Work Notes. Coordinate with IT for hotfix if critical. May require follow-up enhancement request.',
        contactRole: 'IT Applications Engineer'
      },
      {
        problem: 'Not sure what close-out documentation is required',
        solution: 'Check ALM close-out checklist. Typically: final communication, lessons learned, metrics. Contact Program Manager for guidance.',
        contactRole: 'Program Manager'
      }
    ],

    meetings: []
  }
};

export const roleColors: Record<string, string> = {
  ci: 'text-blue-600',
  cmpgm: 'text-[#5D3A6E]',
  it: 'text-green-600',
  systemLeader: 'text-gray-700',
  validator: 'text-purple-600'
};

export const roleNames: Record<string, string> = {
  ci: 'Clinical Informaticist',
  cmpgm: 'Program Manager',
  it: 'IT / Applications Engineer',
  systemLeader: 'Enterprise Leader',
  validator: 'Validator'
};
