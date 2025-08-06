'use client';
import { useState } from 'react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Box, Card, CardContent, Typography, Button, ButtonGroup } from '@mui/material';

interface ChartData {
  period: string;
  monthlyRevenue: number;
  monthlyGrowthRate: number;
}

interface StockChartProps {
  data: ChartData[];
  title?: string;
}

// 自定义Tooltip组件
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const revenueData = payload.find((p: any) => p.dataKey === 'monthlyRevenue');
    const growthData = payload.find((p: any) => p.dataKey === 'monthlyGrowthRate');
    
    return (
      <Box
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          border: '1px solid #ccc',
          borderRadius: 1,
          padding: 2,
          boxShadow: 2,
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
          {label}
        </Typography>
        {revenueData && (
          <Typography variant="body2" sx={{ color: '#ffc658' }}>
            每月營收: {(revenueData.value * 1000).toLocaleString()}千元
          </Typography>
        )}
        {growthData && (
          <Typography variant="body2" sx={{ color: '#ff7300' }}>
            月營收年增率: {growthData.value}%
          </Typography>
        )}
      </Box>
    );
  }
  return null;
};

// 格式化Y轴数值 (单位：千元)
const formatYAxisValue = (value: number) => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}B`;
  } else if (value >= 1000) {
    return `${(value / 1000).toFixed(0)}M`;
  }
  return value.toLocaleString();
};

export default function StockChart({ data, title = "每月營收" }: StockChartProps) {
  const [chartType, setChartType] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <Card sx={{ m: 2, minHeight: 500 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold' }}>
            {title}
          </Typography>
          <ButtonGroup variant="contained" size="small">
            <Button 
              onClick={() => setChartType('monthly')}
              variant={chartType === 'monthly' ? 'contained' : 'outlined'}
            >
              每月數據
            </Button>
            <Button 
              onClick={() => setChartType('yearly')}
              variant={chartType === 'yearly' ? 'contained' : 'outlined'}
            >
              統計年度
            </Button>
          </ButtonGroup>
        </Box>

        <Box sx={{ width: '100%', height: 400 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={data}
              margin={{
                top: 20,
                right: 30,
                bottom: 20,
                left: 20,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="period" 
                tick={{ fontSize: 12 }}
                interval={0}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                yAxisId="revenue"
                orientation="left"
                tickFormatter={formatYAxisValue}
                tick={{ fontSize: 12 }}
              />
              <YAxis 
                yAxisId="growth"
                orientation="right"
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              <Bar
                yAxisId="revenue"
                dataKey="monthlyRevenue"
                fill="#ffc658"
                name="每月營收(千元)"
                radius={[2, 2, 0, 0]}
              />
              <Line
                yAxisId="growth"
                type="monotone"
                dataKey="monthlyGrowthRate"
                stroke="#ff7300"
                strokeWidth={2}
                name="每月營收年增率(%)"
                dot={{ fill: '#ff7300', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#ff7300', strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </Box>

        <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 16, height: 16, backgroundColor: '#ffc658' }} />
            <Typography variant="caption">每月營收</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 16, height: 2, backgroundColor: '#ff7300' }} />
            <Typography variant="caption">每月營收年增率(%)</Typography>
          </Box>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
          * 單月營收年增率 = (單月營收總和/去年同月營收總和 - 1) * 100%
        </Typography>
      </CardContent>
    </Card>
  );
}