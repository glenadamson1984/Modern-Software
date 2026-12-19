export const engagements = {
  loweconex: {
    product: 'Conex OS',
    heading: 'Which store needs an engineer first?',
    example: 'Imagine a facilities team starting a shift with alarms from dozens of stores. Several warnings might come from the same fault. An engineer needs to know which piece of equipment is affected, how urgent the problem is and whether somebody is already dealing with it.',
    steps: [
      ['Bring different systems together', 'One store might have separate systems for refrigeration, heating and ventilation, alongside electricity meters and individual sensors. Conex OS connects to those existing systems so a facilities team can see what is happening across buildings without checking each controller in turn.'],
      ['Find the fault behind the alarms', 'A rise in cabinet temperature is a symptom. The software analyses readings and alarms to help isolate the equipment involved and prioritise faults. The operator can focus on the issues that warrant attention and investigate them remotely.'],
      ['Follow the repair through', 'Where a maintenance system is connected, the team can raise a work order and follow its progress in Conex OS. Staff can check the equipment readings again after the work, giving them a way to see whether the original problem has settled.']
    ],
    insight: 'The same information serves two very different decisions. An estate manager needs to spot a pattern across many sites. A technician needs the detail for one asset. Consistent controls and navigation help people move between those views without losing track of the fault.',
    reference: 'https://loweconex.com/our-platform/fault-detection-diagnostics/',
    referenceLabel: 'How LoweConex handles fault detection'
  },
  sensoteq: {
    product: 'Sensoteq Analytix',
    heading: 'What changed inside the machine?',
    example: 'Picture a motor driving a production line. It still runs, but its vibration is rising. A maintenance engineer needs to decide whether that reading is unusual for this motor and whether to inspect it during the next planned stop.',
    steps: [
      ['See the equipment in operation', 'Sensoteq’s wireless sensors measure conditions such as vibration and temperature. Analytix brings the readings into a cloud dashboard. A maintenance team can review the machines it monitors and identify which ones need a closer look.'],
      ['Compare today with the machine’s history', 'An isolated reading tells only part of the story. Stored measurements let an engineer compare recent behaviour with earlier periods. A single spike followed by normal readings raises a different question from a steady increase over several weeks.'],
      ['Get the right person involved', 'Teams can configure email or text alerts for abnormal readings. An engineer can use the trend charts and equipment reports to explain the change to colleagues and decide what to inspect, even when the machine is at another site.']
    ],
    insight: 'The useful detail depends on who is looking. A supervisor may need to see which machines have changed since the last shift. A specialist needs the underlying history to investigate why. Both views depend on the interface and cloud services agreeing on which sensor, machine and time period the data describes.',
    reference: 'https://www.sensoteq.com/',
    referenceLabel: 'Explore Sensoteq’s wireless sensors'
  },
  terraquest: {
    product: 'Northern Ireland Planning Portal',
    heading: 'One proposal, three different journeys',
    example: 'Imagine a homeowner planning a kitchen extension. Their agent needs to submit the proposal, a council officer needs to review it and a neighbour wants to see what is planned. Each person approaches the same application with a different question.',
    steps: [
      ['Submitting a planning application', 'A homeowner or agent can register, start an application online and supply the details of the proposed work. Plans, maps, drawings and supporting documents give the planning authority the information it needs to consider the proposal.'],
      ['Getting the proposal to the planning team', 'The public submission service connects to the system used by the participating authorities. Staff receive the application in their internal system, where they can work with the submitted information. The portal also provides a route for consultees to respond to requests for their views.'],
      ['Following an application or decision', 'A neighbour can search the online Planning Register for published applications and decisions, including available planning history for a site. With an account they can track an ongoing application or submit a comment. The online register contains only part of the official record.']
    ],
    insight: 'Replacing an established service also meant keeping older records accessible. The new portal launched on 5 December 2022. The Department explains that documents transferred from the previous system are available as ZIP downloads, while newer uploads can be accessed individually. For someone researching a property, the history can span both systems.',
    reference: 'https://www.terraquest.co.uk/news-and-insights/terraquest-awarded-contract-to-deliver-the-regional-planning-it-system-for-northern-ireland',
    referenceLabel: 'Read TerraQuest’s account of the replacement project'
  }
};
