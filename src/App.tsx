import { useEffect, useState } from 'react'
import { parseCsv, getNumbers } from './csv'
import type { Csv } from './csv'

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

  return (
    <main>
      <h1>Benfordův zákon</h1>
      <p>Sloupce: {csv.header.join(', ')}</p>
      <p>Radky: {csv.rows.length}</p>
      <p>Pocet cisel ve sloupci emissions_total: {numbers.length}</p>
      <p>Prvních 5 cisel: {numbers.slice(0, 5).join(', ')}</p>
    </main>
  )
}

export default App
