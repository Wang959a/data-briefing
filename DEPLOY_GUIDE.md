# 松江数智简报平台 - 部署指南

## 一、项目文件说明

### 完整项目结构
```
songjiang-data-briefing/
├── .github/
│   └── workflows/
│       └── daily-update.yml    # GitHub Actions定时任务
├── backend/
│   ├── crawler.py             # 数据爬虫
│   └── scheduler.py           # 定时任务脚本
├── src/
│   ├── components/            # React组件
│   │   ├── AnalysisPanel.tsx
│   │   ├── ContentSections.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── Header.tsx
│   │   ├── Navigation.tsx
│   │   ├── NewsCard.tsx
│   │   └── StatsCards.tsx
│   ├── hooks/
│   │   └── use-mobile.tsx
│   ├── lib/
│   │   ├── data.ts           # 数据文件（核心）
│   │   ├── types.ts          # 类型定义
│   │   └── utils.ts          # 工具函数
│   ├── App.tsx               # 主应用
│   ├── main.tsx              # 入口文件
│   └── index.css             # 全局样式
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json              # 依赖配置
├── pnpm-lock.yaml            # 锁定版本
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 二、手动上传到GitHub（详细步骤）

### 步骤1：下载项目文件
项目位于 `/workspace/songjiang-data-briefing/`，你需要将这些文件下载到本地。

**方法A：直接下载**
- 如果你当前环境有文件下载功能，直接下载整个文件夹

**方法B：通过命令行打包**
```bash
cd /workspace
tar -czvf songjiang-data-briefing.tar.gz songjiang-data-briefing/
```

### 步骤2：创建GitHub仓库

1. 登录 GitHub：https://github.com
2. 点击右上角 **"+"** → **"New repository"**
3. 填写仓库信息：
   - **Repository name**: `data-briefing`（或你喜欢的名字）
   - **Description**: `松江区数据局智能数据简报系统`
   - **Private/Public**: 根据需要选择
   - **不要勾选** "Add a README file"（我们已经有了）
4. 点击 **"Create repository"**

### 步骤3：上传文件到GitHub

**方法A：使用 GitHub 网页上传**

1. 进入刚创建的仓库页面
2. 点击 **"uploading an existing file"**
3. 将所有项目文件拖拽到上传区域
4. 点击 **"Commit changes"**

**方法B：使用 Git 命令行**

```bash
# 1. 进入项目目录
cd songjiang-data-briefing

# 2. 初始化Git（如果已有.gitignore则跳过）
git init

# 3. 添加所有文件
git add .

# 4. 提交
git commit -m "Initial commit: 松江数智简报平台"

# 5. 添加远程仓库（替换为你自己的仓库地址）
git remote add origin https://github.com/你的用户名/data-briefing.git

# 6. 推送
git branch -M main
git push -u origin main
```

### 步骤4：启用GitHub Pages

1. 进入仓库 **Settings** 页面
2. 左侧菜单找到 **"Pages"**
3. **Source** 选择：**Deploy from a branch**
4. **Branch** 选择：**gh-pages** 分支，**/ (root)** 目录
5. 点击 **"Save"**
6. 等待1-2分钟，页面会显示你的网站地址，例如：
   ```
   Your site is live at https://你的用户名.github.io/data-briefing/
   ```

### 步骤5：配置GitHub Actions自动部署

1. 进入仓库 **Settings** → **Pages**
2. 确认 Source 设置为 `gh-pages` 分支
3. 每次推送到 `main` 分支时，GitHub Actions 会自动：
   - 运行爬虫更新数据
   - 构建项目
   - 部署到 GitHub Pages

---

## 三、本地开发与部署

### 环境要求
- Node.js 18+
- Python 3.11+
- pnpm（推荐）或 npm

### 安装依赖
```bash
# 克隆仓库
git clone https://github.com/你的用户名/data-briefing.git
cd data-briefing

# 安装前端依赖
pnpm install
# 或
npm install

# 安装Python依赖（用于爬虫）
pip install requests beautifulsoup4 lxml
```

### 本地运行
```bash
# 开发模式
pnpm dev

# 构建生产版本
pnpm build

# 运行爬虫（手动更新数据）
python backend/crawler.py
```

---

## 四、定时更新设置

### 方案1：GitHub Actions（推荐，自动）

GitHub Actions 已配置好，每天北京时间7:00自动执行：
- 运行 `crawler.py` 爬取最新数据
- 更新 `src/lib/data.ts`
- 自动构建并部署

**触发时间**：每天 `23:00 UTC` = 早上 `7:00 北京时间`

**手动触发**：
1. 进入仓库 **Actions** 页面
2. 选择 **"Daily Data Update and Deploy"**
3. 点击 **"Run workflow"** → **"Run workflow"**

### 方案2：本地定时任务（Windows）

使用 Windows 任务计划程序：

1. 打开 **任务计划程序**（搜索"任务计划"）
2. 点击 **"创建基本任务"**
3. 填写名称 → **下一步**
4. 触发器：选择 **每天**，时间设为 **7:00**
5. 操作：选择 **启动程序**
6. 程序路径：
   ```
   C:\Python311\python.exe
   ```
7. 参数：
   ```
   "C:\你的路径\data-briefing\backend\crawler.py"
   ```
8. 完成创建

### 方案3：本地定时任务（macOS/Linux）

使用 crontab：

```bash
# 编辑 crontab
crontab -e

# 添加以下行（每天早上7:00执行）
0 7 * * * cd /你的路径/data-briefing && python3 backend/crawler.py >> /tmp/crawler.log 2>&1
```

### 方案4：云服务器定时任务

如果你有云服务器（如阿里云、腾讯云）：

```bash
# 连接服务器
ssh user@your-server

# 编辑 crontab
crontab -e

# 添加定时任务
0 7 * * * /usr/bin/python3 /path/to/data-briefing/backend/crawler.py >> /tmp/crawler.log 2>&1
```

---

## 五、配置数据更新范围

### 修改爬取时间范围

编辑 `backend/crawler.py`：

```python
# 最近7天数据（默认）
DAYS_RANGE = 7

# 如果需要改为30天
DAYS_RANGE = 30
```

### 修改爬取来源

在 `backend/crawler.py` 中修改URL：

```python
# 国家数据局
NATIONAL_DATA_BUREAU_URL = "https://www.nda.gov.cn/sjj/index_pc.html"

# 上海市数据局
SHANGHAI_DATA_BUREAU_URL = "https://sdb.sh.gov.cn/"

# 松江区政府
SONGJIANG_GOV_URL = "https://www.songjiang.gov.cn/xwzx/newsCenter.html"
```

---

## 六、常见问题

### Q1: GitHub Pages 404错误
- 确认已设置 Source 为 `gh-pages` 分支
- 等待2-3分钟后刷新
- 检查仓库名称是否包含大写字母（改为全小写）

### Q2: GitHub Actions 没有自动部署
- 进入 Actions 页面查看运行日志
- 确认 `.github/workflows/daily-update.yml` 文件存在
- 检查是否有错误信息

### Q3: 爬虫无法获取数据
- 部分网站有反爬机制，可能需要添加代理
- 检查网络连接
- 更新 `HEADERS` 中的 User-Agent

### Q4: 如何手动更新数据
```bash
# 本地运行爬虫
python backend/crawler.py

# 提交更改
git add src/lib/data.ts
git commit -m "Update data: $(date)"
git push
```

---

## 七、联系方式

如有问题，请检查：
1. GitHub仓库的 Actions 日志
2. 浏览器控制台错误信息
3. Python爬虫运行输出

---

*最后更新：2026-03-18*
