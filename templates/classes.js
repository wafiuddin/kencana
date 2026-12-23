export const classes = [
  {
    id: 1,
    workshop: 'Batik painting',
    studio: 'George Town',
    day: '04 Jun',
    booked: 14,
    seats: 16,
  },
  { id: 2, workshop: 'Pandan weaving', studio: 'Kuching', day: '07 Jun', booked: 8, seats: 12 },
  { id: 3, workshop: 'Wau making', studio: 'Kota Bharu', day: '12 Jun', booked: 10, seats: 10 },
  {
    id: 4,
    workshop: 'Woodblock printing',
    studio: 'George Town',
    day: '18 Jun',
    booked: 6,
    seats: 12,
  },
  { id: 5, workshop: 'Beadwork', studio: 'Kuching', day: '21 Jun', booked: 12, seats: 14 },
  { id: 6, workshop: 'Gasing carving', studio: 'Kota Bharu', day: '26 Jun', booked: 5, seats: 8 },
]

export const studios = Array.from(new Set(classes.map((row) => row.studio)), (label) => ({
  label,
  value: label,
}))
