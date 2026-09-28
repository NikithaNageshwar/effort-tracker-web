"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface DonutChartProps {
  data: { label: string; hours: number }[];
}

// The dataviz skill's validated categorical order (fixed, never cycled).
// Only used here, capped at 6 slices by the caller - identity by color
// alone is mitigated by the always-on legend and direct % labels below.
const CATEGORICAL = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300"];

export default function DonutChart({ data }: DonutChartProps) {
  if (data.length === 0) {
    return null;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="hours"
          nameKey="label"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          label={({ name, percent }) => `${name} ${Math.round((percent ?? 0) * 100)}%`}
        >
          {data.map((entry, index) => (
            <Cell key={entry.label} fill={CATEGORICAL[index % CATEGORICAL.length]} stroke="#fcfcfb" strokeWidth={2} />
          ))}
        </Pie>
        <Legend verticalAlign="bottom" height={36} />
        <Tooltip
          formatter={(value) => [`${value} h`, "Hours"]}
          contentStyle={{ borderRadius: 8, borderColor: "#e1e0d9" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
