export const shiftTypeOptions = [
  'Normal Rotation',
  'All Night Shift',
  'Emergency Cover',
  'Unavailable Spots',
];

export const shiftEmployeeOptions = [
  'Nurse Grace Wanjiru',
  'Dr. Miriam Njoroge',
  'Lab Technician Brian Kiptoo',
  'Nurse Peter Maina',
];

export const shiftTypeColorMap = {
  'Normal Rotation': '2096F3',
  'All Night Shift': '43A047',
  'Emergency Cover': 'AB47BC',
  'Unavailable Spots': 'EC407A',
};

const eventData = [
  {
    id: 0,
    title: 'Normal Rotation',
    shiftType: 'Normal Rotation',
    employeeName: 'Nurse Grace Wanjiru',
    start: new Date(2026, 3, 20, 7, 0, 0),
    end: new Date(2026, 3, 20, 15, 0, 0),
    hexColor: shiftTypeColorMap['Normal Rotation']
  },
  {
    id: 1,
    title: 'All Night Shift',
    shiftType: 'All Night Shift',
    employeeName: 'Dr. Miriam Njoroge',
    start: new Date(2026, 3, 21, 19, 0, 0),
    end: new Date(2026, 3, 22, 7, 0, 0),
    hexColor: shiftTypeColorMap['All Night Shift']
  },
  {
    id: 2,
    title: 'Emergency Cover',
    shiftType: 'Emergency Cover',
    employeeName: 'Lab Technician Brian Kiptoo',
    start: new Date(2026, 3, 22, 12, 0, 0),
    end: new Date(2026, 3, 22, 18, 0, 0),
    hexColor: shiftTypeColorMap['Emergency Cover']
  },
  {
    id: 3,
    title: 'Unavailable Spots',
    shiftType: 'Unavailable Spots',
    employeeName: 'Nurse Peter Maina',
    allDay: true,
    start: new Date(2026, 3, 23),
    end: new Date(2026, 3, 23),
    hexColor: shiftTypeColorMap['Unavailable Spots']
  },
  {
    id: 4,
    title: 'Normal Rotation',
    shiftType: 'Normal Rotation',
    employeeName: 'Dr. Miriam Njoroge',
    start: new Date(2026, 3, 24, 8, 0, 0),
    end: new Date(2026, 3, 24, 16, 0, 0),
    hexColor: shiftTypeColorMap['Normal Rotation']
  },
  {
    id: 5,
    title: 'Emergency Cover',
    shiftType: 'Emergency Cover',
    employeeName: 'Nurse Grace Wanjiru',
    start: new Date(2026, 3, 25, 14, 0, 0),
    end: new Date(2026, 3, 25, 22, 0, 0),
    hexColor: shiftTypeColorMap['Emergency Cover']
  },
];

export default eventData;