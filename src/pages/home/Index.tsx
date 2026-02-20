import { useState, useEffect } from 'react';
import { Barometer, Temp, HumidityWidget } from '@/pages/home/components/Widgets';
import { DashboardChart } from '@/pages/home/components/Chart';
import { Thermometer, Droplets, Gauge } from 'lucide-react';

// Mock data generator
const createMockData = () => {
    const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`);
    const tempData = Array.from({ length: 24 }, () => (30 + Math.random() * 10).toFixed(2));
    const humidityData = Array.from({ length: 24 }, () => (30 + Math.random() * 10).toFixed(2));
    const differentialPressureData = Array.from({ length: 24 }, () => (Math.random() * 10 - 5).toFixed(2));

    return {
        times: hours,
        tempData,
        humidityData,
        differentialPressureData,
    };
};

export const HomePage = () => {
    const [data] = useState(createMockData());
    const [currentHumidity, setCurrentHumidity] = useState(44.86);
    const [currentTemp, setCurrentTemp] = useState(23.62);
    const [currentDifferentialPressure, setCurrentDifferentialPressure] = useState(11.36);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentHumidity(prev => {
                const next = prev + (Math.random() - 0.5) * 1;
                return Math.min(Math.max(next, 0), 100);
            });
            setCurrentTemp(prev => {
                const next = prev + (Math.random() - 0.5) * 0.2;
                return parseFloat(next.toFixed(2));
            });
            setCurrentDifferentialPressure(prev => {
                const next = prev + (Math.random() - 0.5) * 2;
                return parseFloat(next.toFixed(2));
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const tempChartOptions = {
        tooltip: { trigger: 'axis' as const },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'category' as const, boundaryGap: false, data: data.times },
        yAxis: { type: 'value' as const, min: 20, max: 80 },
        series: [{
            name: 'Temperature',
            type: 'line' as const,
            data: data.tempData,
            smooth: true,
            symbol: 'circle',
            showSymbol: true,
            symbolSize: 8,
            itemStyle: { color: '#3b82f6' },
            areaStyle: { color: 'rgba(59, 130, 246, 0.1)' },
            tooltip: {
                valueFormatter: (value: any) => value + ' °C'
            }
        }]
    };

    const humidityChartOptions = {
        tooltip: { trigger: 'axis' as const },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'category' as const, boundaryGap: false, data: data.times },
        yAxis: { type: 'value' as const, min: 0, max: 100 },
        series: [{
            name: 'Humidity',
            type: 'line' as const,
            data: data.humidityData,
            smooth: true,
            symbol: 'circle',
            showSymbol: true,
            symbolSize: 8,
            itemStyle: { color: '#3b82f6' },
            areaStyle: { color: 'rgba(59, 130, 246, 0.1)' },
            tooltip: {
                valueFormatter: (value: any) => value + ' %RH'
            }
        }]
    };

    const pressureChartOptions = {
        tooltip: { trigger: 'axis' as const },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'category' as const, boundaryGap: false, data: data.times },
        yAxis: { type: 'value' as const, min: -10, max: 10 },
        series: [{
            name: 'Pressure',
            type: 'line' as const,
            data: data.differentialPressureData,
            smooth: true,
            symbol: 'circle',
            showSymbol: true,
            symbolSize: 8,
            itemStyle: { color: '#3b82f6' },
            areaStyle: { color: 'rgba(59, 130, 246, 0.1)' },
            tooltip: {
                valueFormatter: (value: any) => value + ' Pa'
            }
        }]
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-inter">
            <main className="flex-1 p-6 space-y-6 max-w-[1600px] mx-auto w-full">
                {/* Top Metrics Row - 3 Boxes */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 min-h-[300px] flex flex-col">
                        <header className="flex items-center gap-2 mb-2">
                            <Droplets size={16} className="text-blue-500" />
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Humidity</h3>
                        </header>
                        <div className="flex-1 flex items-center justify-center min-h-0">
                            <HumidityWidget value={currentHumidity} title="%" />
                        </div>
                    </div>

                    <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 min-h-[300px] flex flex-col">
                        <header className="flex items-center gap-2 mb-2">
                            <Thermometer size={16} className="text-orange-500" />
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Temperature</h3>
                        </header>
                        <div className="flex-1 flex items-center justify-center min-h-0">
                            <Temp value={currentTemp} />
                        </div>
                    </div>

                    <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 min-h-[300px] flex flex-col">
                        <header className="flex items-center gap-2 mb-2">
                            <Gauge size={16} className="text-slate-500" />
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Differential Pressure</h3>
                        </header>
                        <div className="flex-1 flex items-center justify-center min-h-0">
                            <Barometer value={currentDifferentialPressure} title="Pa" />
                        </div>
                    </div>
                </div>

                {/* Vertical Charts Section - One per row */}
                <div className="flex flex-col gap-6">
                    <DashboardChart title="Humidity" options={humidityChartOptions} />
                    <DashboardChart title="Temperature" options={tempChartOptions} />
                    <DashboardChart title="Differential Pressure" options={pressureChartOptions} />
                </div>
            </main>
        </div>
    );
};
