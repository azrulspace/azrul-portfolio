import React from 'react'
import { dailyBalances, formatMoney, sampleMonth, totalFor, totals, transactions, transactionsFor } from './finance.js'
import { ledgerly } from './projects.js'
import './ledgerly.css'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'income', label: 'Income' },
  { id: 'expense', label: 'Expense' },
]

function transactionUrl(filter = 'all') {
  const query = new URLSearchParams({ view: 'transactions' })
  if (filter !== 'all') query.set('filter', filter)
  return `${ledgerly.demoPath}?${query}`
}

function CashBalance() {
  const maximum = Math.max(...dailyBalances)
  const points = dailyBalances.map((balance, index) =>
    `${index * 640 / (dailyBalances.length - 1)},${112 - balance / maximum * 100}`,
  ).join(' ')
  return (
    <section className="ledger-chart" aria-labelledby="cash-balance-title">
      <h2 id="cash-balance-title">Cash balance</h2>
      <svg viewBox="0 0 640 120" preserveAspectRatio="none" role="img" aria-label={`Running sample cash balance from zero to ${formatMoney(totals.cashFlow)} through June`}>
        {[12, 45, 78, 112].map(y => <line key={y} x1="0" x2="640" y1={y} y2={y} stroke="#e1e2eb" />)}
        <polygon points={`0,112 ${points} 640,112`} fill="#eee9ff" />
        <polyline points={points} fill="none" stroke="#654cf1" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="ledger-dates" aria-hidden="true"><span>Jun 1</span><span>Jun 10</span><span>Jun 20</span><span>Jun 30</span></div>
    </section>
  )
}

function TransactionTable({ rows, title }) {
  return (
    <section className="ledger-transactions" aria-labelledby="ledger-table-title">
      <h2 id="ledger-table-title">{title}</h2>
      <table aria-labelledby="ledger-table-title">
        <thead><tr><th scope="col">Account</th><th scope="col">Date</th><th scope="col">Type</th><th scope="col">Amount</th></tr></thead>
        <tbody>
          {rows.map(({ day, account, amount }) => (
            <tr key={account}>
              <th scope="row">{account}</th>
              <td>Jun {day}</td>
              <td><span className={`ledger-type ${amount < 0 ? 'is-expense' : 'is-income'}`}>{amount < 0 ? 'Expense' : 'Income'}</span></td>
              <td>{amount > 0 && '+'}{formatMoney(amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default function LedgerlyDemo() {
  const params = new URLSearchParams(window.location.search)
  const isTransactions = params.get('view') === 'transactions'
  const filter = filters.find(option => option.id === params.get('filter')) || filters[0]
  const rows = transactionsFor(filter.id)

  return (
    <main id="main" className="ledger-demo">
      <div className="ledger-app">
        <aside className="ledger-sidebar">
          <a className="ledger-back" href={ledgerly.path}>← Project detail</a>
          <div className="ledger-logo"><span className="ledger-icon" aria-hidden="true"><i /><i /><i /></span>Ledgerly</div>
          <p>Studio workspace</p>
          <nav aria-label="Ledgerly screens">
            <a href={ledgerly.demoPath} aria-current={!isTransactions ? 'page' : undefined}>Overview</a>
            <a href={transactionUrl()} aria-current={isTransactions ? 'page' : undefined}>Transactions</a>
          </nav>
        </aside>
        <div className="ledger-main">
          <div className="ledger-context"><span>Studio finances</span><span className="ledger-sample">Sample data</span></div>
          <div className="ledger-content">
            <div className="ledger-heading">
              <div>
                <h1>{isTransactions ? 'Transactions' : 'Finance Overview'}</h1>
                <p>{isTransactions ? 'Review the entries behind your monthly totals.' : 'A snapshot of your studio finances.'}</p>
              </div>
              <p className="ledger-period">{sampleMonth}</p>
            </div>

            {isTransactions ? (
              <>
                <nav className="ledger-filters" aria-label="Filter transactions">
                  {filters.map(({ id, label }) => <a key={id} href={transactionUrl(id)} aria-current={filter.id === id ? 'true' : undefined}>{label}</a>)}
                </nav>
                <p className="ledger-result">
                  {rows.length} sample transactions <span aria-hidden="true">·</span>{' '}
                  <strong>{formatMoney(filter.id === 'expense' ? -totalFor(rows) : totalFor(rows))}</strong> {filter.id === 'all' ? 'net cash flow' : `total ${filter.id === 'expense' ? 'expenses' : 'income'}`}
                </p>
                <TransactionTable rows={rows} title="Monthly transactions" />
              </>
            ) : (
              <>
                <div className="ledger-stats">
                  <a href={transactionUrl('income')}><span>Total income</span><strong>{formatMoney(totals.income)}</strong></a>
                  <a href={transactionUrl('expense')}><span>Total expenses</span><strong>{formatMoney(totals.expenses)}</strong></a>
                  <a href={transactionUrl()}><span>Net cash flow</span><strong>{formatMoney(totals.cashFlow)}</strong></a>
                </div>
                <CashBalance />
                <TransactionTable rows={transactions.slice(0, 3)} title="Recent transactions" />
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
