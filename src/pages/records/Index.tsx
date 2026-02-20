import { DataTable } from '@/components/DataTable';
import type { ColumnDef } from '@tanstack/react-table';

interface RecordData {
  timestamp: string;
  temperature: number;
  humidity: number;
  pressure: number;
}

// Generating mock data for demonstration
const MOCK_DATA: RecordData[] = Array.from({ length: 50 }).map((_, i) => {
  const date = new Date(Date.now() - i * 15 * 60 * 1000);
  return {
    timestamp: date.toISOString(),
    temperature: 20 + Math.random() * 5,
    humidity: 40 + Math.random() * 20,
    pressure: 10 + Math.random() * 10,
  };
});

export const RecordsPage = () => {
  const columns: ColumnDef<RecordData>[] = [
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
      },
    },
    {
      header: 'Temperature',
      accessorKey: 'temperature',
      cell: ({ getValue }) => `${getValue<number>().toFixed(2)} °C`,
      enableSorting: false,
    },
    {
      header: 'Humidity',
      accessorKey: 'humidity',
      cell: ({ getValue }) => `${getValue<number>().toFixed(2)} %`,
      enableSorting: false,
    },
    {
      header: 'Differential Pressure',
      accessorKey: 'pressure',
      cell: ({ getValue }) => `${getValue<number>().toFixed(2)} Pa`,
      enableSorting: false,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-[1400px] mx-auto">
        <DataTable
          title="Records"
          columns={columns}
          data={MOCK_DATA}
        />
      </div>
    </div>
  );
};
