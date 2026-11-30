import { useEffect, useState } from 'react'
import { parseCsv, getNumbers } from './csv'
import type { Csv } from './csv'
import { countDigits, percentages, benfordPercent } from './benford'
import Graph from './Graph'

function App() {
  const [csv, setCsv] = useState<Csv | null>(null)
  const [column, setColumn] = useState(0)

  function loadCsv(text: string) {
    const newCsv = parseCsv(text)
    setCsv(newCsv)
    setColumn(newCsv.header.length - 1)
  }

  useEffect(() => {
    fetch('data/co2-emise.csv')
      .then((res) => res.text())
      .then((text) => loadCsv(text))
  }, [])

  if (csv === null) {
    return (
      <main>
        <h1>Benfordův zákon</h1>
        <p>Načítám data...</p>
      </main>
    )
  }

  const numbers = getNumbers(csv.rows, column)
  const counts = countDigits(numbers)
  const percent = percentages(counts)

  let message = ''
  if (numbers.length === 0) {
    message = 'Ve vybraném sloupci nejsou žádná čísla. Vyberte jiný sloupec.'
  }

  const benford = []
  for (let i = 0; i < 9; i++) {
    benford.push(benfordPercent(i + 1))
  }

  const columnOptions = []
  for (let i = 0; i < csv.header.length; i++) {
    columnOptions.push(
      <option key={i} value={i}>
        {csv.header[i]}
      </option>
    )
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
            file.text().then((text) => loadCsv(text))
          }
        }}
      />
      <select
        value={column}
        onChange={(e) => setColumn(Number(e.target.value))}
      >
        {columnOptions}
      </select>
      {message !== '' && <p className="message">{message}</p>}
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
