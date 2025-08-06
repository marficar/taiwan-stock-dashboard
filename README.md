# 股票数据展示系统 (Stock Data Visualization System)

基于 Next.js + MUI + FinMind API 构建的现代化股票数据展示平台。

## 🚀 功能特性

- **实时股票搜索** - 支持台湾股票代码搜索
- **数据可视化** - 柱状图 + 折线图展示月营收和年增率
- **详细数据表格** - 横向滚动表格，最新数据在右侧
- **响应式设计** - 适配桌面和移动端
- **Material-UI** - 现代化的用户界面
- **TypeScript** - 完整的类型安全

## 📊 界面展示

### 主要功能
1. **搜索栏** - 输入股票代码进行搜索
2. **股票信息** - 显示公司名称和代码
3. **数据图表** - 柱状图显示营收，折线图显示年增率
4. **数据表格** - 详细的月度数据展示

### 数据来源
- **API**: FinMind API v4
- **数据集**: TaiwanStockInfo, TaiwanStockMonthRevenue
- **更新频率**: 实时API调用

## 🛠️ 技术栈

- **前端框架**: Next.js 15.4.5
- **UI组件库**: Material-UI (MUI)
- **图表库**: Recharts
- **HTTP客户端**: Axios
- **语言**: TypeScript
- **样式**: CSS-in-JS (MUI sx prop)

## 📦 安装和运行

### 前置要求
- Node.js 18+ 
- npm 或 yarn

### 安装步骤

1. **克隆项目**
```bash
git clone https://github.com/YOUR_USERNAME/taiwan-stock-dashboard.git
cd taiwan-stock-dashboard
```

2. **安装依赖**
```bash
npm install
```

3. **配置API**
在 `src/services/api.ts` 中更新您的 FinMind API Token:
```typescript
const API_TOKEN = 'YOUR_FINMIND_API_TOKEN';
```

4. **启动开发服务器**
```bash
npm run dev
```

5. **打开浏览器**
访问 `http://localhost:3000`

## 🎯 使用方法

### 搜索股票
1. 在顶部搜索框输入股票代码（如：2330、2867、0050）
2. 按回车键或点击其他地方触发搜索
3. 系统会自动加载该股票的营收数据

### 查看数据
- **图表区域**: 查看营收趋势和年增率变化
- **表格区域**: 查看详细的月度数据
- **鼠标悬停**: 在图表上悬停可查看具体数值

## 📁 项目结构

```
src/
├── app/                  # Next.js App Router
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 主页面
├── components/          # 组件目录
│   ├── StockHeader.tsx  # 搜索头部
│   ├── StockInfo.tsx    # 股票信息
│   ├── StockChart.tsx   # 数据图表
│   ├── StockDataTable.tsx # 数据表格
│   └── ThemeProvider.tsx # 主题提供者
├── services/            # API服务
│   └── api.ts          # FinMind API集成
├── utils/              # 工具函数
│   └── dataTransform.ts # 数据转换
└── theme/              # 主题配置
    └── theme.ts        # MUI主题
```

## 🔧 开发指南

### 添加新功能
1. 在 `components/` 目录创建新组件
2. 在 `services/api.ts` 添加新的API调用
3. 在 `utils/dataTransform.ts` 添加数据转换逻辑

### 修改样式
- 主题配置: `src/theme/theme.ts`
- 组件样式: 使用 MUI 的 `sx` prop

### API集成
```typescript
// 获取股票信息
const stockInfo = await stockApiService.getTaiwanStockInfo({
  data_id: "2330"
});

// 获取营收数据
const revenueData = await stockApiService.getTaiwanStockMonthRevenue({
  data_id: "2330",
  start_date: "2019-01-01",
  end_date: "2024-12-31"
});
```

## 🚀 部署

### Vercel部署（推荐）
1. 将代码推送到GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 设置环境变量（如果需要）
4. 点击部署

### 其他平台
- **Netlify**: 支持静态导出
- **Docker**: 使用提供的 Dockerfile
- **传统服务器**: `npm run build && npm start`

## 🌟 主要特性

### 数据转换
- 自动计算年增率（与去年同月对比）
- 货币格式化（千分位分隔符）
- 日期格式转换（YYYY-MM-DD → YYYYMM）

### 用户体验
- 加载状态指示器
- 错误处理和友好提示
- 响应式设计
- 键盘快捷键支持

### 性能优化
- 并行API调用
- 数据缓存
- 组件懒加载
- 图表性能优化

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 创建 Issue
- 发送 Pull Request
- 邮件联系

## 🙏 致谢

- [FinMind](https://finmindtrade.com/) - 提供台湾股票数据API
- [Material-UI](https://mui.com/) - React UI组件库
- [Recharts](https://recharts.org/) - React图表库
- [Next.js](https://nextjs.org/) - React应用框架