import type { Metadata } from "next";
import LineChart from "./line-chart";

export const metadata: Metadata = {
  title: "Dashboard | Zero Dependency",
  description: "Overview of application metrics and activity.",
};

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard Page</h1>
      <p>Overview of application metrics and activity.</p>
      <LineChart />
    </div>
  );
}

