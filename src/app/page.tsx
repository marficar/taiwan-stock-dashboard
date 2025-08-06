'use client';
import { useState, useEffect } from 'react';
import { Box, CircularProgress, Alert, Typography } from '@mui/material';
import StockHeader from '../components/StockHeader';
import StockInfo from '../components/StockInfo';
import StockChart from '../components/StockChart';
import StockDataTable from '../components/StockDataTable';
import { stockApiService, StockInfo as StockInfoType, StockMonthRevenue } from '../services/api';
import { transformToChartData, transformToTableData } from '../utils/dataTransform';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentStock, setCurrentStock] = useState<StockInfoType | null>(null);
  const [stockRevenueData, setStockRevenueData] = useState<StockMonthRevenue[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 默认加载2867 (三商壽) 的数据
  useEffect(() => {
    // 临时使用测试数据来验证转换逻辑
    const testData = [
      {
        "date": "2023-07-01",
        "stock_id": "2867",
        "country": "Taiwan",
        "revenue": 14186747000,
        "revenue_month": 6,
        "revenue_year": 2023
      },
      {
        "date": "2024-07-01",
        "stock_id": "2867",
        "country": "Taiwan",
        "revenue": 14989489000,
        "revenue_month": 6,
        "revenue_year": 2024
      }
    ];
    
    setCurrentStock({
      stock_id: "2867",
      stock_name: "三商壽",
      industry_category: "金融保險業",
      type: "股票",
      date: "2024-01-01"
    });
    setStockRevenueData(testData);
    
    // 正式版本使用真实API
    // loadStockData('2867');
  }, []);

  const loadStockData = async (stockId: string) => {
    if (!stockId.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // 并行获取股票信息和营收数据
      const [stockInfoResponse, revenueResponse] = await Promise.all([
        stockApiService.searchStockInfo(stockId),
        stockApiService.getStockMonthRevenue(
          stockId,
          '2019-01-01',  // 从2019年开始获取数据
          '2024-12-31'   // 到2024年结束
        )
      ]);

      if (stockInfoResponse.status === 200 && stockInfoResponse.data.length > 0) {
        setCurrentStock(stockInfoResponse.data[0]);
      } else {
        setError(`找不到股票代碼 ${stockId} 的信息`);
        return;
      }

      if (revenueResponse.status === 200) {
        setStockRevenueData(revenueResponse.data);
      } else {
        setError(`無法獲取股票 ${stockId} 的營收數據`);
      }

    } catch (err) {
      console.error('API Error:', err);
      setError('獲取數據時發生錯誤，請稍後再試');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (term.trim()) {
      loadStockData(term.trim());
    }
  };

  // 转换数据格式
  const chartData = transformToChartData(stockRevenueData);
  const tableData = transformToTableData(stockRevenueData);

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#fafafa' }}>
      {/* Header with search */}
      <StockHeader onSearch={handleSearch} />
      
      {/* Loading State */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4 }}>
          <CircularProgress size={40} />
          <Typography sx={{ ml: 2 }}>載入中...</Typography>
        </Box>
      )}

      {/* Error State */}
      {error && (
        <Box sx={{ p: 2 }}>
          <Alert severity="error" onClose={() => setError(null)}>
            {error}
          </Alert>
        </Box>
      )}

      {/* Stock Information */}
      {currentStock && (
        <StockInfo 
          stockName={currentStock.stock_name}
          stockCode={currentStock.stock_id}
          totalCount={parseInt(currentStock.stock_id)}
        />
      )}
      
      {/* Chart Section */}
      {!loading && chartData.length > 0 && (
        <StockChart 
          data={chartData}
          title="每月營收"
        />
      )}
      
      {/* Data Table Section */}
      {!loading && tableData.length > 0 && (
        <StockDataTable 
          data={tableData}
          title="詳細數據"
        />
      )}

      {/* No Data State */}
      {!loading && !error && chartData.length === 0 && currentStock && (
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary">
            暫無 {currentStock.stock_name} ({currentStock.stock_id}) 的營收數據
          </Typography>
        </Box>
      )}
    </Box>
  );
}
