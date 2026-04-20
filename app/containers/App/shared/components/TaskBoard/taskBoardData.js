const taskCards = [
  {
    id: 'nurse-injection-patient-a102',
    laneId: 'PLANNED',
    title: 'Injection to patient A102',
    expiryDateTime: '2026-04-21T08:30',
    description: 'Administer the scheduled antibiotic injection to patient A102 and record the dose in the chart.',
    assignedEmployee: 'Nurse Grace Wanjiru',
    tags: [
      { title: 'Clinical', color: 'white', bgcolor: '#0288D1' },
      { title: 'High Priority', color: 'white', bgcolor: '#8E24AA' },
    ]
  },
  {
    id: 'nurse-medication-patient-b215',
    laneId: 'PLANNED',
    title: 'Give medication to patient B215',
    expiryDateTime: '2026-04-21T09:00',
    description: 'Give the prescribed morning medication to patient B215 and monitor for immediate reactions.',
    assignedEmployee: 'Nurse Peter Maina',
    tags: [
      { title: 'Clinical', color: 'white', bgcolor: '#0288D1' },
      { title: 'Urgent', color: 'white', bgcolor: '#F44336' },
    ]
  },
  {
    id: 'nurse-dressing-patient-c118',
    laneId: 'PLANNED',
    title: 'Change dressing for patient C118',
    expiryDateTime: '2026-04-21T11:15',
    description: 'Clean and redress the post-operative wound for patient C118 before ward round.',
    assignedEmployee: 'Nurse Alice Kemunto',
    tags: [
      { title: 'Clinical', color: 'white', bgcolor: '#0288D1' },
    ]
  },
  {
    id: 'doctor-surgery-patient-d440',
    laneId: 'WIP',
    title: 'Planned surgery for patient D440',
    expiryDateTime: '2026-04-21T13:30',
    description: 'Review theatre checklist and lead the planned appendectomy for patient D440.',
    assignedEmployee: 'Dr. Miriam Njoroge',
    tags: [
      { title: 'Clinical', color: 'white', bgcolor: '#0288D1' },
      { title: 'High Priority', color: 'white', bgcolor: '#8E24AA' },
    ]
  },
  {
    id: 'doctor-consult-patient-e223',
    laneId: 'WIP',
    title: 'Planned surgery review for patient E223',
    expiryDateTime: '2026-04-21T15:00',
    description: 'Confirm pre-op clearance and obtain final consent before tomorrow morning surgery for patient E223.',
    assignedEmployee: 'Dr. Daniel Otieno',
    tags: [
      { title: 'Clinical', color: 'white', bgcolor: '#0288D1' },
      { title: 'Medium Priority', color: 'white', bgcolor: '#FF9800' },
    ]
  },
  {
    id: 'lab-result-patient-f552',
    laneId: 'BLOCKED',
    title: 'Await lab result for patient F552',
    expiryDateTime: '2026-04-19T10:00',
    description: 'Track the pending full blood count result for patient F552 before the clinician review.',
    assignedEmployee: 'Lab Technician Brian Kiptoo',
    tags: [
      { title: 'Clinical', color: 'white', bgcolor: '#0288D1' },
      { title: 'Urgent', color: 'white', bgcolor: '#F44336' },
    ]
  },
  {
    id: 'lab-result-patient-g601',
    laneId: 'BLOCKED',
    title: 'Await lab result for patient G601',
    expiryDateTime: '2026-04-19T11:45',
    description: 'Follow up on the crossmatch result for patient G601 and escalate any delay to pathology.',
    assignedEmployee: 'Lab Technician Mercy Akinyi',
    tags: [
      { title: 'Clinical', color: 'white', bgcolor: '#0288D1' },
    ]
  },
  {
    id: 'cleaner-theatre-turnover',
    laneId: 'PLANNED',
    title: 'Clean theatre room 2 after procedure',
    expiryDateTime: '2026-04-21T14:00',
    description: 'Complete terminal cleaning of theatre room 2 and restock consumables before the next case.',
    assignedEmployee: 'Cleaner Jane Atieno',
    tags: [
      { title: 'Non Clinical', color: 'white', bgcolor: '#388E3C' },
      { title: 'Medium Priority', color: 'white', bgcolor: '#FF9800' },
    ]
  },
  {
    id: 'it-fix-ward-printer',
    laneId: 'COMPLETED',
    title: 'Repair ward printer connectivity',
    expiryDateTime: '2026-04-18T16:30',
    description: 'Restore the nurse station printer connection so medication sheets can print normally.',
    assignedEmployee: 'IT Officer Kevin Mwangi',
    tags: [
      { title: 'Non Clinical', color: 'white', bgcolor: '#388E3C' },
      { title: 'Urgent', color: 'white', bgcolor: '#F44336' },
    ]
  },
  {
    id: 'security-visitor-control',
    laneId: 'COMPLETED',
    title: 'Verify after-hours visitor access',
    expiryDateTime: '2026-04-18T20:00',
    description: 'Check visitor log compliance and escort unregistered visitors out of the maternity wing.',
    assignedEmployee: 'Security Officer Moses Kariuki',
    tags: [
      { title: 'Non Clinical', color: 'white', bgcolor: '#388E3C' },
    ]
  },
];

const taskBoardData = {
  lanes: [
    {
      id: 'PLANNED',
      title: 'Planned Tasks',
      color: '#2096f3',
      label: '4/10',
      cards: taskCards.filter((task) => task.laneId === 'PLANNED'),
    },
    {
      id: 'WIP',
      title: 'Work In Progress',
      color: '#AB47BC',
      label: '2/10',
      cards: taskCards.filter((task) => task.laneId === 'WIP'),
    },
    {
      id: 'BLOCKED',
      title: 'Blocked',
      color: '#EC407A',
      label: '2/10',
      cards: taskCards.filter((task) => task.laneId === 'BLOCKED'),
    },
    {
      id: 'COMPLETED',
      title: 'Completed',
      color: '#43A047',
      label: '2/10',
      cards: taskCards.filter((task) => task.laneId === 'COMPLETED'),
    }
  ]
};

export default taskBoardData;