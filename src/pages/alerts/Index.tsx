import { DataTable } from '@/components/DataTable';
import type { ColumnDef } from '@tanstack/react-table';

interface AlarmData {
  timestamp: string;
  parameter: string;
  value: string;
}

// Generating mock data for demonstration
const PARAMETERS = [
  { name: 'Temperature', unit: '°C', min: 25, max: 45 },
  { name: 'Humidity', unit: '%RH', min: 20, max: 80 },
  { name: 'Differential Pressure', unit: 'Pa', min: -20, max: 100 },
];

const MOCK_DATA: AlarmData[] = Array.from({ length: 50 }).map((_, i) => {
  const param = PARAMETERS[Math.floor(Math.random() * PARAMETERS.length)];
  const value = (param.min + Math.random() * (param.max - param.min)).toFixed(0);
  const date = new Date(Date.now() - i * 30 * 60 * 1000);
  return {
    timestamp: date.toISOString(),
    parameter: param.name,
    value: `${value}${param.unit}`,
  };
});

export const AlertsPage = () => {
  const columns: ColumnDef<AlarmData>[] = [
    {
      header: 'Timestamp',
      accessorKey: 'timestamp',
      cell: ({ getValue }) => {
        const date = new Date(getValue<string>());
        return (
          <div className="flex flex-col gap-0.5">
            <span className="text-slate-900 font-semibold tracking-tight">
              {date.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}
            </span>
            <span className="text-slate-400 text-[11px] font-medium uppercase tracking-wider">
              {date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
            </span>
          </div>
        );
      }
    },
    {
      header: 'Parameter',
      accessorKey: 'parameter',
      enableSorting: false
    },
    {
      header: 'Value',
      accessorKey: 'value',
      enableSorting: false
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-[1400px] mx-auto">
        <DataTable
          title="Alerts"
          columns={columns}
          data={MOCK_DATA}
        />
      </div>
    </div>
  );
};
