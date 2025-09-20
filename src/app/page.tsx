import { AppHeader } from '@/components/layout/app-header';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { StatCard } from '@/components/dashboard/stat-card';
import { AlertsTable } from '@/components/dashboard/alerts-table';
import { SensorChart } from '@/components/dashboard/sensor-chart';
import { dailySensorData, temperatureChartConfig, vibrationChartConfig } from '@/lib/mock-data';
import { Activity, AlertCircle, Thermometer, Waves } from 'lucide-react';

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <SidebarInset>
          <AppHeader />
          <main className="flex-1 space-y-6 p-4 md:p-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <StatCard
                title="Monitored Sensors"
                value="2"
                icon={Activity}
                description="kiln_temp_1, mill_vib_3"
              />
              <StatCard
                title="Critical Alerts (24h)"
                value="3"
                icon={AlertCircle}
                description="+2 since yesterday"
              />
              <StatCard
                title="Kiln Temperature"
                value="1389 °C"
                icon={Thermometer}
                description="Within normal range"
              />
              <StatCard
                title="Mill Vibration"
                value="45.2 mm/s"
                icon={Waves}
                description="High vibration detected"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <SensorChart
                    title="Kiln Temperature Trend"
                    description="Last 30 days of temperature readings."
                    data={dailySensorData}
                    dataKey="temperature"
                    chartConfig={temperatureChartConfig}
                    unit="°C"
                />
                <SensorChart
                    title="Mill Vibration Trend"
                    description="Last 30 days of vibration readings."
                    data={dailySensorData}
                    dataKey="vibration"
                    chartConfig={vibrationChartConfig}
                    unit="mm/s"
                />
            </div>
            <div>
              <AlertsTable />
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
