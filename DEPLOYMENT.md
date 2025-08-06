# 部署指南 (Deployment Guide)

## 🚀 快速部署到 Vercel

### 方法一：通过 GitHub 自动部署（推荐）

1. **推送代码到 GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **连接 Vercel**
- 访问 [vercel.com](https://vercel.com)
- 使用 GitHub 账号登录
- 点击 "New Project"
- 选择您的 GitHub 仓库
- 点击 "Deploy"

3. **配置环境变量（可选）**
如果需要自定义 API Token，在 Vercel 项目设置中添加：
```
NEXT_PUBLIC_API_BASE_URL=https://api.finmindtrade.com/api/v4/data
```

### 方法二：使用 Vercel CLI

1. **安装 Vercel CLI**
```bash
npm i -g vercel
```

2. **登录 Vercel**
```bash
vercel login
```

3. **部署**
```bash
vercel --prod
```

## 🐳 Docker 部署

### 构建 Docker 镜像
```bash
docker build -t taiwan-stock-dashboard .
```

### 运行容器
```bash
docker run -p 3000:3000 taiwan-stock-dashboard
```

### 使用 Docker Compose
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
```

## ☁️ 其他云平台部署

### Netlify
1. 在 `package.json` 添加构建脚本：
```json
{
  "scripts": {
    "export": "next build && next export"
  }
}
```

2. 在 Netlify 中配置：
- Build command: `npm run export`
- Publish directory: `out`

### AWS Amplify
1. 连接 GitHub 仓库
2. 配置构建设置：
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

## 🔧 环境配置

### 环境变量
在部署平台中设置以下环境变量：

```bash
# API 配置
NEXT_PUBLIC_API_BASE_URL=https://api.finmindtrade.com/api/v4/data

# 应用配置
NEXT_PUBLIC_APP_NAME=Taiwan Stock Dashboard
```

### API Token 配置
在 `src/services/api.ts` 中更新您的 API Token：
```typescript
const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN || 'your-default-token';
```

## 📊 性能优化

### 图片优化
Next.js 自动优化图片，确保在生产环境中启用：
```javascript
// next.config.js
module.exports = {
  images: {
    domains: ['example.com'],
  },
}
```

### 代码分割
组件懒加载：
```typescript
import dynamic from 'next/dynamic';

const StockChart = dynamic(() => import('../components/StockChart'), {
  loading: () => <p>Loading...</p>
});
```

## 🚦 CI/CD 设置

### GitHub Actions
已包含 `.github/workflows/ci.yml` 配置，支持：
- 多 Node.js 版本测试
- 代码检查
- 自动构建
- 自动部署到 Vercel

### 需要的 Secrets
在 GitHub 仓库设置中添加：
```
VERCEL_TOKEN=your_vercel_token
ORG_ID=your_org_id
PROJECT_ID=your_project_id
```

## 🔒 安全配置

### CORS 设置
如果需要自定义 CORS：
```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: 'https://yourdomain.com',
          },
        ],
      },
    ];
  },
};
```

### API 安全
- 使用环境变量存储敏感信息
- 实施请求频率限制
- 添加 API 密钥验证

## 📈 监控和分析

### Vercel Analytics
在项目中启用 Vercel Analytics：
```bash
npm install @vercel/analytics
```

```typescript
// pages/_app.tsx
import { Analytics } from '@vercel/analytics/react';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
```

## 🛠️ 故障排除

### 常见问题

1. **构建失败**
```bash
# 清理缓存
npm run clean
rm -rf .next node_modules
npm install
```

2. **API 连接问题**
- 检查 API Token 是否正确
- 验证网络连接
- 查看浏览器控制台错误

3. **样式问题**
- 确保 MUI 主题正确加载
- 检查 CSS 冲突

### 性能问题
- 使用 Next.js 分析器：`npm run analyze`
- 检查 Lighthouse 报告
- 优化图片和资源加载

## 📞 获取帮助

如果遇到部署问题：
1. 查看项目 Issues
2. 检查部署平台文档
3. 创建新的 Issue 描述问题