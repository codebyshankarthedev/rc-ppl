export type GovernmentHoliday = {
  date: string
  name: string
  category: 'National' | 'Religious' | 'State'
}

export const governmentHolidays: GovernmentHoliday[] = [
  { date: '2026-01-26', name: 'Republic Day', category: 'National' },
  { date: '2026-03-03', name: 'Holi', category: 'Religious' },
  { date: '2026-03-20', name: 'Eid-ul-Fitr', category: 'Religious' },
  { date: '2026-04-03', name: 'Good Friday', category: 'Religious' },
  { date: '2026-04-14', name: 'Dr. B.R. Ambedkar Jayanti', category: 'National' },
  { date: '2026-05-01', name: 'Labour Day', category: 'National' },
  { date: '2026-05-27', name: 'Bakrid / Eid al-Adha', category: 'Religious' },
  { date: '2026-06-26', name: 'Muharram', category: 'Religious' },
  { date: '2026-08-15', name: 'Independence Day', category: 'National' },
  { date: '2026-08-27', name: 'Ganesh Chaturthi', category: 'Religious' },
  { date: '2026-09-05', name: 'Milad-un-Nabi', category: 'Religious' },
  { date: '2026-10-02', name: 'Gandhi Jayanti', category: 'National' },
  { date: '2026-10-20', name: 'Dussehra', category: 'Religious' },
  { date: '2026-11-08', name: 'Diwali', category: 'Religious' },
  { date: '2026-11-24', name: 'Guru Nanak Jayanti', category: 'Religious' },
  { date: '2026-12-25', name: 'Christmas', category: 'Religious' },
]
