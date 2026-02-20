import { useRef, useEffect } from 'react';
import { Chart } from "react-google-charts";
// @ts-expect-error Library Error
import Thermometer from "react-thermometer-component";
import { RadialGauge } from 'canvas-gauges';

export const Barometer = ({ value, title }: { value: number; title: string }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full w-full">
            <Chart
                height={200}
                width={200}
                chartType="Gauge"
                loader={<div>Loading...</div>}
                data={[
                    ["Label", "Value"],
                    [title, Number(value)]
                ]}
                options={{
                    redFrom: 7,
                    redTo: 10,
                    yellowFrom: 5,
                    yellowTo: 7,
                    minorTicks: 5,
                    min: -10,
                    max: 10
                }}
            />
        </div>
    );
};

export const Temp = ({ value }: { value: number }) => {
    return (
        <div className="flex flex-col items-center justify-center gap-4 h-full w-full">
            <Thermometer
                theme="light"
                value={value}
                max="50"
                steps="1"
                format="°C"
                size="normal"
            />
        </div>
    );
};

export const HumidityWidget = ({ value, title }: { value: number; title: string }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const gaugeRef = useRef<RadialGauge | null>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        gaugeRef.current = new RadialGauge({
            renderTo: canvasRef.current,
            width: 220,
            height: 220,

            units: '%RH',
            title: title,

            minValue: 0,
            maxValue: 100,

            // Clean ticks like ThingsBoard
            majorTicks: ['0', '20', '40', '60', '80', '100'],
            minorTicks: 4,
            strokeTicks: false,

            // Subtle humidity zones
            highlights: [
                { from: 0, to: 30, color: 'rgba(59, 130, 246, 0.15)' },   // dry (blue)
                { from: 30, to: 70, color: 'rgba(16, 185, 129, 0.15)' },  // comfort (green)
                { from: 70, to: 100, color: 'rgba(239, 68, 68, 0.15)' }   // high (red)
            ],

            // Flat modern plate
            colorPlate: '#ffffff',
            colorMajorTicks: '#64748b',
            colorMinorTicks: '#cbd5e1',
            colorTitle: '#64748b',
            colorUnits: '#94a3b8',
            colorNumbers: '#0f172a',

            // Arc styling
            colorNeedle: '#2563eb',
            colorNeedleEnd: '#2563eb',

            borderShadowWidth: 0,
            borders: false,

            // Needle styling
            needleType: 'line',
            needleWidth: 3,
            needleCircleSize: 8,
            needleCircleOuter: false,
            needleCircleInner: true,
            colorNeedleCircleInner: '#2563eb',

            // Value box styling
            valueBox: true,
            valueInt: 1,
            valueDec: 0,
            colorValueText: '#0f172a',
            colorValueBoxBackground: '#f8fafc',
            colorValueBoxRect: '#e2e8f0',
            colorValueBoxRectEnd: '#e2e8f0',

            // Animation
            animationDuration: 800,
            animationRule: 'linear'
        }).draw();


        return () => {
            if (gaugeRef.current) {
                gaugeRef.current.destroy();
            }
        };
    },);

    useEffect(() => {
        if (gaugeRef.current) {
            gaugeRef.current.value = value;
        }
    }, [value]);

    return (
        <div className="flex flex-col items-center justify-center h-full w-full overflow-hidden">
            <canvas ref={canvasRef} />
        </div>
    );
};
