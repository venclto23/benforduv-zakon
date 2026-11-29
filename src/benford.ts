export function firstDigit(n: number): number | null {
  let x = Math.abs(n)

  if (x === 0 || isNaN(x)) {
    return null
  }

  while (x >= 10) {
    x = x / 10
  }

  while (x < 1) {
    x = x * 10
  }

  return Math.floor(x)
}

export function countDigits(numbers: number[]): number[] {
  const counts = Array<number>(9).fill(0)

  for (let i = 0; i < numbers.length; i++) {
    const digit = firstDigit(numbers[i])
    if (digit !== null) {
      counts[digit - 1] = counts[digit - 1] + 1
    }
  }

  return counts
}

export function benfordPercent(digit: number): number {
  return Math.log10(1 + 1 / digit) * 100
}

export function percentages(counts: number[]): number[] {
  let total = 0
  for (let i = 0; i < counts.length; i++) {
    total = total + counts[i]
  }

  const result: number[] = []
  for (let i = 0; i < counts.length; i++) {
    if (total === 0) {
      result.push(0)
    } else {
      result.push((counts[i] / total) * 100)
    }
  }

  return result
}
