"use client";

import { useEffect, useRef } from "react";
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  Legend,
  LinearScale,
  Tooltip,
  type ChartConfiguration,
} from "chart.js";
import {
  categoryComparison,
  prepScenarios,
  roundComparison,
} from "@/lib/data";

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
);

const ink = "#e9ebdf";
const muted = "#cbccc4";
const faint = "#b6b8af";
const hairline = "#2e2f2d";
const outline = "#8b867f";
const raised = "#242424";

Chart.defaults.color = faint;
Chart.defaults.borderColor = hairline;
Chart.defaults.font.family = "Space Grotesk, sans-serif";
Chart.defaults.font.size = 11;

function ChartCanvas({
  config,
  label,
  short,
}: {
  config: ChartConfiguration;
  label: string;
  short?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const chart = new Chart(canvas, {
      ...config,
      options: {
        ...config.options,
        animation: reduceMotion ? false : { duration: 220 },
      },
    });
    return () => chart.destroy();
  }, [config]);

  return (
    <div className={short ? "chart-frame chart-frame-short" : "chart-frame"}>
      <canvas ref={canvasRef} aria-label={label} />
    </div>
  );
}

const groupedOptions = {
  indexAxis: "y" as const,
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: { color: muted, boxWidth: 10, boxHeight: 10, padding: 16 },
    },
    tooltip: {
      backgroundColor: raised,
      titleColor: ink,
      bodyColor: muted,
      borderColor: hairline,
      borderWidth: 1,
      padding: 12,
    },
  },
  scales: {
    x: {
      beginAtZero: true,
      ticks: {
        color: faint,
        callback: (value: string | number) => `${value}%`,
      },
      grid: { color: hairline },
      border: { color: hairline },
    },
    y: {
      ticks: { color: faint, autoSkip: false },
      grid: { color: hairline },
      border: { color: hairline },
    },
  },
};

const categoryConfig: ChartConfiguration = {
  type: "bar",
  data: {
    labels: categoryComparison.map((row) => row.label),
    datasets: [
      {
        label: "6+ share",
        data: categoryComparison.map((row) => Number(row.sixPct.toFixed(1))),
        backgroundColor: ink,
        borderWidth: 0,
        barPercentage: 0.72,
        categoryPercentage: 0.68,
      },
      {
        label: "8+ share",
        data: categoryComparison.map((row) => Number(row.eightPct.toFixed(1))),
        backgroundColor: outline,
        borderWidth: 0,
        barPercentage: 0.72,
        categoryPercentage: 0.68,
      },
    ],
  },
  options: groupedOptions,
};

const roundsConfig: ChartConfiguration = {
  type: "bar",
  data: {
    labels: roundComparison.map((row) => row.label),
    datasets: [
      {
        label: "6+ share",
        data: roundComparison.map((row) => Number(row.sixPct.toFixed(1))),
        backgroundColor: ink,
        borderWidth: 0,
        barPercentage: 0.72,
        categoryPercentage: 0.68,
      },
      {
        label: "8+ share",
        data: roundComparison.map((row) => Number(row.eightPct.toFixed(1))),
        backgroundColor: outline,
        borderWidth: 0,
        barPercentage: 0.72,
        categoryPercentage: 0.68,
      },
    ],
  },
  options: groupedOptions,
};

const prepColors = ["#e9ebdf", "#cbccc4", "#b6b8af", "#8b867f", "#666a68", "#433e38"];

const prepConfig: ChartConfiguration = {
  type: "bar",
  data: {
    labels: prepScenarios.map((row) => row.scenario),
    datasets: [
      { label: "JS/TS", data: prepScenarios.map((row) => row.js), backgroundColor: prepColors[0] },
      { label: "React + MC", data: prepScenarios.map((row) => row.react), backgroundColor: prepColors[1] },
      { label: "FE System Design", data: prepScenarios.map((row) => row.design), backgroundColor: prepColors[2] },
      { label: "DSA", data: prepScenarios.map((row) => row.dsa), backgroundColor: prepColors[3] },
      { label: "Ownership", data: prepScenarios.map((row) => row.ownership), backgroundColor: prepColors[4] },
      { label: "Other", data: prepScenarios.map((row) => row.other), backgroundColor: prepColors[5] },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: muted, boxWidth: 10, boxHeight: 10, padding: 16 },
      },
      tooltip: {
        backgroundColor: raised,
        titleColor: ink,
        bodyColor: muted,
        borderColor: hairline,
        borderWidth: 1,
        padding: 12,
      },
    },
    scales: {
      x: {
        stacked: true,
        ticks: { color: faint },
        grid: { color: hairline },
        border: { color: hairline },
      },
      y: {
        stacked: true,
        beginAtZero: true,
        max: 100,
        ticks: {
          color: faint,
          callback: (value: string | number) => `${value}%`,
        },
        grid: { color: hairline },
        border: { color: hairline },
      },
    },
  },
};

export function CategoryChart() {
  return (
    <ChartCanvas
      config={categoryConfig}
      label="Category share comparison between 6+ and 8+"
    />
  );
}

export function RoundsChart() {
  return (
    <ChartCanvas
      config={roundsConfig}
      label="Interview round family comparison"
    />
  );
}

export function PrepChart() {
  return (
    <ChartCanvas
      config={prepConfig}
      label="Preparation allocation by target scenario"
      short
    />
  );
}
