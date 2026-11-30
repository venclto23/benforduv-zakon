// https://recharts.github.io/en-US/
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'

type GraphProps = {
  measured: number[]
  benford: number[]
}

function Graph(props: GraphProps) {
  const data = []

  for (let i = 0; i < 9; i++) {
    data.push({
      digit: i + 1,
      measured: props.measured[i],
      benford: props.benford[i],
    })
  }

  return (
    <BarChart width={600} height={350} data={data}>
      <XAxis dataKey="digit" />
      <YAxis unit=" %" />
      <Tooltip />
      <Legend />
      <Bar dataKey="measured" name="Naměřeno" fill="seagreen" />
      <Bar dataKey="benford" name="Benford" fill="orange" />
    </BarChart>
  )
}

export default Graph
