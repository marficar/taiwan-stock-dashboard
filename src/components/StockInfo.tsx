'use client';
import { Box, Typography, Chip } from '@mui/material';

interface StockInfoProps {
  stockName: string;
  stockCode: string;
  totalCount?: number;
}

export default function StockInfo({ stockName, stockCode, totalCount }: StockInfoProps) {
  return (
    <Box sx={{ 
      padding: 3, 
      backgroundColor: '#f5f5f5',
      borderBottom: '1px solid #e0e0e0'
    }}>
      <Typography 
        variant="h4" 
        component="h1" 
        sx={{ 
          fontWeight: 'bold',
          color: '#333',
          mb: 1
        }}
      >
        {stockName}
        {totalCount && (
          <Chip 
            label={`(${totalCount})`}
            sx={{ 
              ml: 2, 
              backgroundColor: '#e3f2fd',
              color: '#1976d2',
              fontWeight: 'bold'
            }}
          />
        )}
      </Typography>
      <Typography 
        variant="subtitle1" 
        color="text.secondary"
        sx={{ fontSize: '1.1rem' }}
      >
        代碼: {stockCode}
      </Typography>
    </Box>
  );
}