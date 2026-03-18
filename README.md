# 松江数智简报平台

松江区数据局智能数据简报系统 - 全自动采集多渠道政务数据，生成每日简报，配套AI分析建议。

## 功能特点

- **行业动态**：采集国家数据局、上海市数据局、上海16个区数据局近期动态
- **数字化项目**：政策动态（近30天）+ 政务智能化招标项目信息
- **数字出海**：企业数字出海相关新闻、政策
- **松江动态**：松江区人民政府网站动态，智能标记关联内容

## 每日自动更新

系统每天早上7:00（北京时间）自动执行：
1. 爬取最近7天数据
2. 生成分析建议
3. 更新前端数据
4. 自动部署

## 技术栈

- **前端**: React + TypeScript + Tailwind CSS + Vite
- **爬虫**: Python (requests + BeautifulSoup)
- **部署**: GitHub Actions + GitHub Pages

## 快速开始

```bash
# 安装依赖
pnpm install

# 开发模式
pnpm dev

# 构建生产版本
pnpm build

# 运行数据爬虫
python backend/crawler.py
```

## 项目结构

```
songjiang-data-briefing/
├── src/
│   ├── components/     # React组件
│   ├── lib/
│   │   ├── types.ts   # 类型定义
│   │   └── data.ts    # 数据文件
│   └── App.tsx        # 主应用
├── backend/
│   └── crawler.py     # 数据爬虫
├── .github/
│   └── workflows/
│       └── daily-update.yml  # 每日自动更新
└── dist/              # 构建输出
```

## 数据来源

| 来源 | URL |
|------|-----|
| 国家数据局 | https://www.nda.gov.cn/ |
| 上海市数据局 | https://sdb.sh.gov.cn/ |
| 松江区人民政府 | https://www.songjiang.gov.cn/ |
| 政府采购网 | https://www.ccgp.gov.cn/ |

## 在线访问

**生产环境**: https://32aeynr8gvtb.space.minimaxi.com

## 配置说明

### GitHub Actions 自动部署

1. 在GitHub仓库设置中启用GitHub Pages
2. 设置Source为 `gh-pages` 分支
3. GitHub Actions将自动部署

### 定时任务

- 时间：每天 23:00 UTC（约早上7:00北京时间）
- 可通过 `workflow_dispatch` 手动触发

## 许可证

MIT License
