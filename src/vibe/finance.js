export const sampleMonth = 'June 2026'

export const transactions = [
  { day: 28, account: 'Northstar Studio', amount: 6400 },
  { day: 24, account: 'Orbit Design', amount: 4200 },
  { day: 19, account: 'Arc Software', amount: -1200 },
  { day: 16, account: 'Forma Labs', amount: 7800 },
  { day: 11, account: 'Field Office', amount: -2400 },
  { day: 9, account: 'Common Ground', amount: 5200 },
  { day: 5, account: 'Studio Supply', amount: -1800 },
  { day: 3, account: 'Mono Works', amount: 3200 },
]

export function transactionsFor(filter) {
  if (filter === 'expense') return transactions.filter(row => row.amount < 0)
  if (filter === 'income') return transactions.filter(row => row.amount > 0)
  return transactions
}

export function totalFor(rows) {
  return rows.reduce((total, row) => total + row.amount, 0)
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
export const formatMoney = amount => usd.format(amount)

export const totals = {
  income: totalFor(transactionsFor('income')),
  expenses: -totalFor(transactionsFor('expense')),
  cashFlow: totalFor(transactions),
}

let balance = 0
export const dailyBalances = Array.from({ length: 30 }, (_, index) => {
  const day = index + 1
  balance += totalFor(transactions.filter(row => row.day === day))
  return balance
})
