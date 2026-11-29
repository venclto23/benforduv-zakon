import { useEffect, useState } from 'react'
import { parseCsv, getNumbers } from './csv'
import type { Csv } from './csv'
import { countDigits, percentages, benfordPercent } from './benford'
import Graph from './Graph'

function App() {
  const [csv, setCsv] = useState<Csv | null>(null)

  useEffect(() => {
    fetch('data/co2-emise.csv')
      .then((res) => res.text())
      .then((text) => setCsv(parseCsv(text)))
  }, [])

  if (csv === null) {
    return (
      <main>
        <h1>Benfordův zákon</h1>
        <p>Načítám data...</p>
      </main>
    )
  }

  const numbers = getNumbers(csv.rows, 3)
  const counts = countDigits(numbers)
  const percent = percentages(counts)

  const benford = []
  for (let i = 0; i < 9; i++) {
    benford.push(benfordPercent(i + 1))
  }

  const tableRows = []
  for (let i = 0; i < 9; i++) {
    tableRows.push(
      <tr key={i}>
        <td>{i + 1}</td>
        <td>{counts[i]}</td>
        <td>{percent[i].toFixed(1)}</td>
        <td>{benford[i].toFixed(1)}</td>
      </tr>
    )
  }

  return (
    <main>
      <h1>Benfordův zákon</h1>
      <input
        type="file"
        accept=".csv"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) {
            file.text().then((text) => setCsv(parseCsv(text)))
          }
        }}
      />
      <Graph measured={percent} benford={benford} />
      <table>
        <thead>
          <tr>
            <th>Číslice</th>
            <th>Počet</th>
            <th>Naměřeno %</th>
            <th>Benford %</th>
          </tr>
        </thead>
        <tbody>{tableRows}</tbody>
      </table>
    </main>
  )
}

export default App
