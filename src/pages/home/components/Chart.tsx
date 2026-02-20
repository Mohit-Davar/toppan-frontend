import React, { useMemo, useRef, useState, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';
import { Download, Maximize, Minimize } from 'lucide-react';
import type { ChartProps } from '@/pages/home/types/chart';


const IconButton = ({
    onClick,
    icon,
    title,
}: {
    onClick: () => void;
    icon: React.ReactNode;
    title: string;
}) => (
    <button
        onClick={onClick}
        title={title}
        className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
    >
        {icon}
    </button>
);

const extractNumericData = (data: unknown[]): number[] =>
    data.map((point) => {
        if (Array.isArray(point)) return Number(point[1]);
        const val = Number(point);
        return isNaN(val) ? 0 : val;
    });

const calcMinMax = (values: number[]) => {
    if (values.length === 0) return { min: 0, max: 0 };
    let min = values[0];
    let max = values[0];
    for (const val of values) {
        if (val < min) min = val;
        if (val > max) max = val;
    }
    return { min, max };
};

export const DashboardChart = ({ title, options, height = '340px' }: ChartProps) => {
    const chartRef = useRef<ReactECharts>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);

    // Integrated resize observer and window listener
    useEffect(() => {
        const handleResize = () => {
            chartRef.current?.getEchartsInstance().resize();
        };

        window.addEventListener('resize', handleResize);
        const timer = setTimeout(handleResize, 100);

        if (isFullscreen) {
            document.documentElement.style.overflow = 'hidden';
        } else {
            document.documentElement.style.overflow = '';
        }

        return () => {
            window.removeEventListener('resize', handleResize);
            clearTimeout(timer);
            document.documentElement.style.overflow = '';
        };
    }, [isFullscreen]);


    const firstSeries = options?.series?.[0] ?? {};
    const seriesName = firstSeries.name ?? 'Value';
    const seriesColor =
        typeof (firstSeries as any).itemStyle?.color === 'string'
            ? (firstSeries as any).itemStyle.color
            : '#2563eb';

    const stats = useMemo(() => {
        const raw = firstSeries.data ?? [];
        return calcMinMax(extractNumericData(raw));
    }, [firstSeries.data]);

    const handleDownload = () => {
        const instance = chartRef.current?.getEchartsInstance();
        if (!instance) return;

        const url = instance.getDataURL({ type: 'png', pixelRatio: 2, backgroundColor: '#ffffff' });
        const link = document.createElement('a');
        link.href = url;
        link.download = `${title.replace(/\s+/g, '_')}.png`;
        link.click();
    };

    const chartOptions = useMemo(
        () => ({
            ...options,
            backgroundColor: 'transparent',
            tooltip: {
                trigger: 'axis' as const,
                backgroundColor: '#ffffff',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                textStyle: { color: '#0f172a' },
                ...options.tooltip,
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '10%',
                top: '40px',
                containLabel: true,
                ...options.grid,
            },
            xAxis: {
                type: 'category' as const,
                axisLine: { lineStyle: { color: '#cbd5e1' } },
                axisLabel: { color: '#64748b', fontSize: 10 },
                splitLine: { show: true, lineStyle: { color: '#f1f5f9' } },
                ...options.xAxis,
            },
            yAxis: {
                axisLine: { show: false },
                axisLabel: { color: '#64748b', fontSize: 10 },
                splitLine: { show: true, lineStyle: { color: '#f1f5f9' } },
                ...options.yAxis,
            },
            dataZoom: [
                { type: 'inside' as const, throttle: 50 },
            ],
        } as EChartsOption),
        [options],
    );

    return (
        <>
            {isFullscreen && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40" />
            )}

            <div
                className={`
                    bg-white border border-slate-200 rounded-xl p-4 md:p-6 shadow-sm transition-all
                    ${isFullscreen ? 'fixed inset-4 md:inset-10 z-50 flex flex-col' : 'relative'}
                `}
            >
                <header className="flex items-center justify-between mb-4">
                    <h3 className="text-[11px] md:text-sm font-bold text-slate-800 uppercase tracking-widest">
                        {title}
                    </h3>

                    <div className="flex gap-1 md:gap-2">
                        <IconButton
                            onClick={handleDownload}
                            icon={<Download size={16} />}
                            title="Download PNG"
                        />
                        <IconButton
                            onClick={() => setIsFullscreen((prev) => !prev)}
                            icon={isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
                            title="Toggle Fullscreen"
                        />
                    </div>
                </header>

                <div className="flex-1 min-h-0 w-full overflow-hidden">
                    <ReactECharts
                        ref={chartRef}
                        option={chartOptions}
                        style={{ height: '100%', minHeight: isFullscreen ? '400px' : height }}
                        notMerge={true}
                        lazyUpdate={true}
                    />
                </div>

                <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6 pt-4 border-t border-slate-50">
                    <div className="flex items-center gap-2">
                        <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: seriesColor }}
                        />
                        <span className="text-slate-500 font-bold text-[10px] md:text-xs uppercase tracking-tight">{seriesName}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 md:gap-4 text-[14px] md:text-[16px] font-bold uppercase tracking-widest">
                        <div className="flex items-center gap-1.5">
                            <span className="text-slate-400">Min:</span>
                            <span className="text-red-500 bg-red-50 px-1.5 py-0.5 rounded border border-red-100 font-mono">
                                {stats.min.toFixed(2)}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-slate-400">Max:</span>
                            <span className="text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100 font-mono">
                                {stats.max.toFixed(2)}
                            </span>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
};