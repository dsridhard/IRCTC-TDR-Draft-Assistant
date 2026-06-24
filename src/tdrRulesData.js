// src/tdrRulesData.js

export const TDR_RULES = [
  {
    major_condition: "Train Delayed > 3 Hours",
    sub_conditions: [
      { 
        sub_id: "TD_01", 
        text: "Train running late by more than 3 hours and passenger did not travel", 
        is_eligible: true, 
        email_template: "Dear IRCTC Support,\n\nMy train {{trainNo}} was running late by more than 3 hours at my boarding station. As per rules, I opted not to undertake the journey.\n\nPNR Number: {{pnrNo}}\nPassengers:\n{{passengers}}\n\nKindly process the full refund.\n\nRegards,\n{{primaryUser}}" 
      },
      { 
        sub_id: "TD_02", 
        text: "Train delayed, but passenger traveled in a lower class coach", 
        is_eligible: false, 
        reason: "Please select the 'Differed Coach / Lower Class' situation on the main dashboard for this specific operational scenario." 
      }
    ]
  },
  {
    major_condition: "Train Cancelled / Diverted",
    sub_conditions: [
      { 
        sub_id: "TC_01", 
        text: "Train cancelled by Railways due to accidents, breaches, or floods", 
        is_eligible: true, 
        email_template: "Dear IRCTC Support,\n\nI am writing to request a full refund via TDR as Train No: {{trainNo}} was cancelled completely by Indian Railways.\n\nPNR Number: {{pnrNo}}\nPrimary Passenger: {{primaryUser}}\n\nCo-Passengers list:\n{{passengers}}\n\nKindly process the refund to the original source account.\n\nRegards,\n{{primaryUser}}" 
      },
      { 
        sub_id: "TC_02", 
        text: "Train diverted and passenger did not travel", 
        is_eligible: true, 
        email_template: "Dear IRCTC Support,\n\nThis is a request for a refund via TDR because Train No: {{trainNo}} was diverted from its canonical route, and I chose not to travel.\n\nPNR Number: {{pnrNo}}\nPassengers:\n{{passengers}}\n\nRegards,\n{{primaryUser}}" 
      }
    ]
  },
  {
    major_condition: "AC Failure in Coach",
    sub_conditions: [
      { 
        sub_id: "AC_01", 
        text: "AC Failure in AC Class coach (Passenger traveled without AC)", 
        is_eligible: true, 
        email_template: "Dear IRCTC Support,\n\nI am filing this TDR regarding an AC Failure encountered during my trip on Train {{trainNo}}. The cool air provision was offline for the duration of travel.\n\nPNR: {{pnrNo}}\nPassengers affected:\n{{passengers}}\n\nRegards,\n{{primaryUser}}" 
      }
    ]
  },
  {
    major_condition: "Differed Coach / Lower Class",
    sub_conditions: [
      { 
        sub_id: "LC_01", 
        text: "Passenger accommodated in lower class and traveled", 
        is_eligible: true, 
        email_template: "Dear IRCTC Support,\n\nI am applying for a refund of the fare difference. I held an upper class ticket for Train {{trainNo}}, but due to railway operational constraints, I was accommodated in a lower class coach.\n\nPNR: {{pnrNo}}\nPassengers:\n{{passengers}}\n\nKindly credit the difference amount back.\n\nRegards,\n{{primaryUser}}" 
      }
    ]
  },
  {
    major_condition: "Partially Travelled / Discharged",
    sub_conditions: [
      { 
        sub_id: "PT_01", 
        text: "Passenger discharged at intermediate station due to sudden illness", 
        is_eligible: true, 
        email_template: "Dear IRCTC Support,\n\nThis TDR application is filed on medical grounds. The passenger had to be discharged at an intermediate station on Train {{trainNo}} due to sudden illness.\n\nPNR: {{pnrNo}}\nPassengers:\n{{passengers}}\n\nRegards,\n{{primaryUser}}" 
      }
    ]
  },
  {
    major_condition: "Clerical / Personal Errors",
    sub_conditions: [
      { 
        sub_id: "PR_01", 
        text: "Passenger missed the train due to personal delay", 
        is_eligible: false, 
        reason: "As per official IRCTC refund guidelines, missing a train due to personal delay or arriving late at the platform does not qualify for a TDR refund once the chart is prepared." 
      }
    ]
  }
];