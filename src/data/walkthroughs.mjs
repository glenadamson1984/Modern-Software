export const walkthroughs = {
  terraquest: {
    title: 'Follow a kitchen extension',
    subject: '12 Alder Lane · DEMO 024',
    accent: '#c5eb99',
    steps: [
      {tab:'Applicant', title:'What’s changing at the property?', text:'A homeowner wants more space for a kitchen. The hatched area marks the proposed extension. Their agent submits the site plan and drawings with the application.', action:'View the council file', metric:'12 m²', label:'Proposed extension', facts:[['Building','Existing house'],['Proposal','Single storey']]},
      {tab:'Council', title:'What has the agent supplied?', text:'The planning officer opens the file and checks that the drawings and location plan refer to the same plot. The dashed boundary shows the land included in this example.', action:'View the public register', metric:'3 files', label:'Documents received', facts:[['Location plan','Received'],['Plans & elevations','Received']]},
      {tab:'Neighbour', title:'What will change next door?', text:'A neighbour opens the published plans to see how close the extension comes to their garden. They can use an account to follow the application or leave a comment.', action:'Start again', metric:'2 m', label:'Gap to side boundary', facts:[['Register','Published'],['Decision','Pending']]}
    ]
  },
  loweconex: {
    title: 'Investigate a refrigeration alarm',
    subject: 'Harbour Road · Cabinet 04',
    accent: '#87e6ed',
    steps: [
      {tab:'Alert',title:'Which cabinet needs attention?',text:'Three cabinets report to the same store. Two are holding steady, but Cabinet 04 is getting warmer. The operator opens its recent readings to see when the change started.',action:'Inspect readings',metric:'8.2°C',label:'Cabinet 04 · latest reading',facts:[['Cabinet 02','3.1°C'],['Cabinet 03','3.4°C']],values:[3.2,3.1,3.3,3.2,4.1,5.3,6.8,8.2],axis:['08:00','09:45']},
      {tab:'Investigation',title:'A spike or a persistent fault?',text:'The next four readings stay high while the neighbouring cabinets remain steady. The operator groups the repeated alerts into one maintenance request for the affected cabinet.',action:'Check after repair',metric:'8.6°C',label:'Cabinet 04 · latest reading',facts:[['Repeated alerts','4'],['Work order','WO-024']],values:[4.1,5.3,6.8,8.2,8.4,8.3,8.6,8.6],axis:['09:00','10:45']},
      {tab:'Follow-up',title:'Did the repair resolve the issue?',text:'After the engineer’s visit, readings return to the earlier range. The operator checks the trend against the work order before closing the case.',action:'Start again',metric:'3.2°C',label:'Cabinet 04 · latest reading',facts:[['Work order','WO-024'],['Review','Complete']],values:[8.6,8.5,7.9,6.2,4.7,3.5,3.3,3.2],axis:['12:00','13:45']}
    ]
  },
  sensoteq: {
    title: 'Read the vibration of a motor',
    subject: 'Packing line · Motor 07',
    accent: '#ffc486',
    steps: [
      {tab:'Baseline',title:'What does normal look like?',text:'An engineer reviews a week of readings while the line is running at its usual load. Small daily changes give a reference for comparing this motor with itself.',action:'Compare next week',metric:'1.9 mm/s',label:'Last vibration reading',facts:[['Sample period','Week 1'],['Peak','2.2 mm/s']],values:[1.8,2.1,2,1.9,2.2,2,1.9],axis:['Monday','Sunday']},
      {tab:'Change',title:'Is the pattern repeating?',text:'The second week ends with several rising readings. The line supervisor can see the change at a glance. The engineer checks the operating conditions before deciding what to investigate.',action:'Review the inspection',metric:'5.8 mm/s',label:'Last vibration reading',facts:[['Sample period','Week 2'],['Peak','5.8 mm/s']],values:[2.1,2.3,2.5,3.1,3.8,4.9,5.8],axis:['Monday','Sunday']},
      {tab:'Inspection',title:'What happened after the stop?',text:'The team inspects the motor during a planned stop. The next week’s readings move back towards the original baseline. The chart shows the change, while the engineer’s inspection establishes the cause.',action:'Start again',metric:'2.0 mm/s',label:'Last vibration reading',facts:[['Sample period','Week 3'],['Peak','2.6 mm/s']],values:[2.6,2.3,2.1,2.2,2,1.9,2],axis:['Monday','Sunday']}
    ]
  }
};
