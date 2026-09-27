"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface SimpleBarChartProps {
  data: { label: string; hours: number }[];
}

// One series (hours) per chart, so no legend is needed - the card title
// above each chart already says what's plotted. Colors and mark specs
// follow the dataviz skill's reference palette/anatomy: a single validated
// blue, solid hairline gridlines (never dashed), thin capped bars with a
// rounded top edge and a square baseline.
export default function SimpleBarChart({ data }: SimpleBarChartProps) {
  if (data.length === 0) {
    return null;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
        <CartesianGrid stroke="#e1e0d9" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 12, fill: "#898781" }}
          axisLine={{ stroke: "#c3c2b7" }}
          tickLine={false}
        />
        <YAxis tick={{ fontSize: 12, fill: "#898781" }} axisLine={{ stroke: "#c3c2b7" }} tickLine={false} />
        <Tooltip
          formatter={(value) => [`${value} h`, "Hours"]}
          contentStyle={{ borderRadius: 8, borderColor: "#e1e0d9" }}
        />
        <Bar dataKey="hours" fill="#2a78d6" radius={[4, 4, 0, 0]} maxBarSize={24} />
      </BarChart>
    </ResponsiveContainer>
  );
}
