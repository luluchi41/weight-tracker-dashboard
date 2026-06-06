import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  LabelList
} from "recharts";

function WeightChart({ records }) {
  const chartData = records.map((item) => ({
    ...item,
    visitLabel: item.hasVisit ? "回診" : ""
  }));

  return (
    <LineChart width={700} height={300} data={chartData}>
      <XAxis dataKey="date" />
      <YAxis domain={[58, 61]} />

      <Tooltip />

      <Line
        type="monotone"
        dataKey="weight"
        strokeWidth={2}
      >
        <LabelList
          dataKey="visitLabel"
          position="top"
        />
      </Line>
    </LineChart>
  );
}

export default WeightChart;