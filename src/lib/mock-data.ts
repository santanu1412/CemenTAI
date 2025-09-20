import type { ChartConfig } from "@/components/ui/chart";

export const getDailySensorData = (days = 30) => {
  const data = [];
  let temp = 1100;
  let vib = 10;
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    // Simulate some daily fluctuation
    temp += (Math.random() - 0.5) * 50;
    vib += (Math.random() - 0.5) * 4;

    // Simulate an anomaly
    if (i > 10 && i < 15) {
      temp += 150;
      vib += 10;
    } else {
        temp = Math.max(1050, temp - (temp - 1100) * 0.1); // Drift back to mean
        vib = Math.max(8, vib - (vib - 10) * 0.1); // Drift back to mean
    }

    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      temperature: Math.round(temp),
      vibration: Math.round(vib * 10) / 10,
    });
  }
  return data;
}

export const dailySensorData = getDailySensorData();

export const temperatureChartConfig = {
  temperature: {
    label: "Temperature",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export const vibrationChartConfig = {
    vibration: {
      label: "Vibration",
      color: "hsl(var(--chart-2))",
    },
} satisfies ChartConfig;
