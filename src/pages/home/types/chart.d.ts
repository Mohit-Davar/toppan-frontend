import type {
    EChartsOption, LineSeriesOption, XAXisComponentOption,
    YAXisComponentOption,
} from 'echarts';

export type TimeSeriesOption = EChartsOption & {
    series: LineSeriesOption[];
    xAxis: XAXisComponentOption;
    yAxis: YAXisComponentOption;
};

export type ChartProps = {
    title: string;
    options: TimeSeriesOption;
    height?: string;
}