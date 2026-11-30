import Papa from 'papaparse'

export type Csv = {
  header: string[]
  rows: string[][]
}

export function parseCsv(text: string): Csv {
  const result = Papa.parse<string[]>(text, { skipEmptyLines: true })

  if (result.data.length === 0) {
    return { header: [], rows: [] }
  }

  const header = result.data[0]
  const rows: string[][] = []

  for (let i = 1; i < result.data.length; i++) {
    rows.push(result.data[i])
  }

  return { header: header, rows: rows }
}

export function getNumbers(rows: string[][], column: number): number[] {
  const numbers: number[] = []

  for (let i = 0; i < rows.length; i++) {
    const n = Number(rows[i][column])
    if (!isNaN(n) && rows[i][column] !== '') {
      numbers.push(n)
    }
  }

  return numbers
}
