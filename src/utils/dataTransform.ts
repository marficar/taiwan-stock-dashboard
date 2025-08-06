import { StockMonthRevenue } from '../services/api';

// 图表数据接口
export interface ChartData {
  period: string;
  monthlyRevenue: number;
  monthlyGrowthRate: number;
}

// 表格数据接口
export interface TableData {
  period: string;
  monthlyRevenue: number;
  monthlyGrowthRate: number;
}

/**
 * 转换API数据为图表所需格式
 * @param apiData - 来自API的月营收数据
 * @returns 图表组件所需的数据格式
 */
export const transformToChartData = (apiData: StockMonthRevenue[]): ChartData[] => {
  if (!apiData || apiData.length === 0) return [];

  // 按日期排序
  const sortedData = [...apiData].sort((a, b) => a.date.localeCompare(b.date));

  // 创建一个Map来存储去年同月的数据，用于计算年增率
  const revenueMap = new Map<string, number>();
  
  // 第一轮：收集所有月份数据
  sortedData.forEach((item) => {
    // 直接从API的date字段解析，格式为 "YYYY-MM-DD"
    const [year, month] = item.date.split('-');
    const yearMonth = `${year}-${month}`;
    revenueMap.set(yearMonth, item.revenue);
  });

  const result = sortedData.map((item) => {
    // 格式化日期为 YYYYMM
    const dateParts = item.date.split('-');
    if (dateParts.length < 2) {
      console.error('Invalid date format:', item.date);
      return {
        period: 'Invalid',
        monthlyRevenue: 0,
        monthlyGrowthRate: 0,
      };
    }
    
    const year = dateParts[0];
    const month = dateParts[1];
    const formattedPeriod = `${year}${month}`;
    
    // 计算年增率：与去年同月比较
    const currentYear = parseInt(year);
    const previousYear = currentYear - 1;
    const previousYearMonth = `${previousYear}-${month}`;
    const previousYearRevenue = revenueMap.get(previousYearMonth);
    
    let growthRate = 0;
    if (previousYearRevenue && previousYearRevenue > 0) {
      growthRate = ((item.revenue - previousYearRevenue) / previousYearRevenue) * 100;
    }

    return {
      period: formattedPeriod,
      monthlyRevenue: item.revenue / 1000, // 转换为千元单位
      monthlyGrowthRate: Number(growthRate.toFixed(2)),
    };
  });
  
  return result;
};

/**
 * 转换API数据为表格所需格式
 * @param apiData - 来自API的月营收数据
 * @returns 表格组件所需的数据格式
 */
export const transformToTableData = (apiData: StockMonthRevenue[]): TableData[] => {
  return transformToChartData(apiData);
};

/**
 * 计算年增率
 * @param current - 当前月营收
 * @param previous - 去年同月营收
 * @returns 年增率百分比
 */
export const calculateYearOverYearGrowth = (current: number, previous: number): number => {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
};

/**
 * 格式化数字为千分位格式
 * @param value - 数值
 * @returns 格式化后的字符串
 */
export const formatNumber = (value: number): string => {
  return value.toLocaleString('zh-TW');
};

/**
 * 格式化百分比
 * @param value - 百分比数值
 * @param decimals - 小数位数，默认2位
 * @returns 格式化后的百分比字符串
 */
export const formatPercentage = (value: number, decimals: number = 2): string => {
  return `${value.toFixed(decimals)}%`;
};

/**
 * 格式化日期
 * @param dateStr - 日期字符串 (YYYY-MM-DD)
 * @returns 格式化后的日期 (YYYYMM)
 */
export const formatPeriod = (dateStr: string): string => {
  return dateStr.replace(/-/g, '').substring(0, 6);
};

/**
 * 获取最近N个月的数据
 * @param data - 数据数组
 * @param months - 月数
 * @returns 最近N个月的数据
 */
export const getRecentMonthsData = <T extends { period: string }>(
  data: T[], 
  months: number
): T[] => {
  return data.slice(-months);
};