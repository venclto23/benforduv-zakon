export type Csv = {
  header: string[]
  rows: string[][]
}

export function parseCsv(text: string): Csv {
  const lines = text.split('\n')
  const header = lines[0].trim().split(',')
  const rows: string[][] = []

  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() !== '') {
      rows.push(lines[i].trim().split(','))
    }
  }

  return { header: header, rows: rows }
}

export function getNumbers(rows: string[][], column: number): number[] {
  const numbers: number[] = []

  for (let i = 0; i < rows.length; i++) {
    const n = Number(rows[i][column])
    if (!isNaN(n) && rows[i][1] !== '') {
      numbers.push(n)
    }
  }

  return numbers
}
