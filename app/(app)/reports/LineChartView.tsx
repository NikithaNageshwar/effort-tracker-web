"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface LineChartViewProps {
  data: { label: string; hours: number }[];
}

// A trend over time (hours by week) reads better as a line than as bars -
// same palette/anatomy as SimpleBarChart: one validated blue, solid
// hairline gridlines, no dual axis.
export default function LineChartView({ data }: LineChartViewProps) {
  if (data.length === 0) {
    return null;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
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
        <Line
          type="monotone"
          dataKey="hours"
          stroke="#2a78d6"
          strokeWidth={2}
          dot={{ r: 4, fill: "#2a78d6" }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
