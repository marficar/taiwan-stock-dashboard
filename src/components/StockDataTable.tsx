'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  ButtonGroup,
} from '@mui/material';

interface TableData {
  period: string;
  monthlyRevenue: number;
  monthlyGrowthRate: number;
}

interface StockDataTableProps {
  data: TableData[];
  title?: string;
}

const formatCurrency = (value: number) => {
  // 将千元单位转换回原单位显示
  return (value * 1000).toLocaleString();
};

const formatPercentage = (value: number) => {
  const formatted = Math.abs(value) < 0.01 && value !== 0 
    ? value.toFixed(4)
    : value.toFixed(2);
  return value >= 0 ? formatted : formatted;
};

export default function StockDataTable({ data, title = "詳細數據" }: StockDataTableProps) {
  // 按照要求，最新資料在表格的最右方
  const reversedData = [...data].reverse();

  return (
    <Card sx={{ m: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 'bold' }}>
            {title}
          </Typography>
         
        </Box>

        <TableContainer component={Paper} sx={{ maxHeight: 400, overflow: 'auto' }}>
          <Table stickyHeader aria-label="stock data table">
            <TableHead>
              <TableRow>
                <TableCell 
                  sx={{ 
                    fontWeight: 'bold', 
                    backgroundColor: '#f5f5f5',
                    position: 'sticky',
                    left: 0,
                    zIndex: 1,
                    minWidth: 120
                  }}
                >
                  年度月份
                </TableCell>
                {reversedData.map((item) => (
                  <TableCell 
                    key={item.period}
                    align="center"
                    sx={{ 
                      fontWeight: 'bold',
                      backgroundColor: '#f5f5f5',
                      minWidth: 120,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {item.period}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell 
                  component="th" 
                  scope="row"
                  sx={{ 
                    fontWeight: 'bold',
                    position: 'sticky',
                    left: 0,
                    backgroundColor: 'white',
                    zIndex: 1
                  }}
                >
                  每月營收
                </TableCell>
                {reversedData.map((item) => (
                  <TableCell 
                    key={`revenue-${item.period}`}
                    align="right"
                    sx={{ whiteSpace: 'nowrap' }}
                  >
                    {formatCurrency(item.monthlyRevenue)}
                  </TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell 
                  component="th" 
                  scope="row"
                  sx={{ 
                    fontWeight: 'bold',
                    position: 'sticky',
                    left: 0,
                    backgroundColor: 'white',
                    zIndex: 1
                  }}
                >
                  每月營收年增率 (%)
                </TableCell>
                {reversedData.map((item) => (
                  <TableCell 
                    key={`growth-${item.period}`}
                    align="right"
                    sx={{ 
                      whiteSpace: 'nowrap',
                      color: item.monthlyGrowthRate >= 0 ? 'green' : 'red',
                      fontWeight: 'bold'
                    }}
                  >
                    {formatPercentage(item.monthlyGrowthRate)}
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            資料單位：千元，資料來源：公開資訊觀測站<br/>
            營運營收僅揭露簡易資料，詳細財務指標請查詢財報
          </Typography>
          <Typography variant="caption" color="text.secondary">
            最新的資料在表格的最右方，進入畫面時，表格需定位在最右方，可見最新資料
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}