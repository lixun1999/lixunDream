# 招聘信息数据分析平台

基于Vue.js、CSS和HTML的前端页面，提供数据可视化和薪资预测推荐功能。

## 项目结构

```
show/
├── index.html          # 主页面文件
├── style.css           # 样式文件
├── app.js              # Vue.js应用主文件
├── dataVisualization.js # 数据可视化功能独立文件
├── salaryPrediction.js  # 薪资预测功能独立文件
├── recommendation.js    # 推荐功能独立文件
└── README.md           # 说明文档
```

## 功能说明

### 模式一：数据可视化
- 提供20个城市选择（可多选）
- 提供28个岗位选择（可多选）
- 选择后执行数据可视化功能
- 调用独立文件：`dataVisualization.js`

### 模式二：薪资预测与推荐
- 必选字段：学历、经验、岗位、城市
- 点击查询执行薪资预测功能
- 调用独立文件：`salaryPrediction.js`
- 执行完薪资预测后提供推荐功能
- 调用独立文件：`recommendation.js`

## 独立功能文件调用方法

### 1. 数据可视化功能 (dataVisualization.js)

**调用方法：**
```javascript
// 在浏览器中（通过script标签引入后）
const result = await visualizeData(selectedCities, selectedJobs);

// 在Node.js/ES6模块中
import { visualizeData } from './dataVisualization.js';
const result = await visualizeData(selectedCities, selectedJobs);
```

**参数：**
- `selectedCities`: 数组，选中的城市列表，如：`['北京', '上海', '广州']`
- `selectedJobs`: 数组，选中的岗位列表，如：`['前端开发工程师', '后端开发工程师']`

**返回值：**
```javascript
{
  chartType: string,           // 图表类型，如：'柱状图与折线图组合'
  dataPoints: number,          // 数据点数量
  sampleData: Array,           // 样本数据数组
  chartConfig: Object,         // 图表配置对象
  visualizationData: Array,    // 完整的可视化数据
  summary: Object              // 数据摘要统计
}
```

### 2. 薪资预测功能 (salaryPrediction.js)

**调用方法：**
```javascript
// 在浏览器中（通过script标签引入后）
const result = await predictSalary(userInfo);

// 在Node.js/ES6模块中
import { predictSalary } from './salaryPrediction.js';
const result = await predictSalary(userInfo);
```

**参数：**
```javascript
{
  education: string,  // 学历：'大专', '本科', '硕士', '博士'
  experience: string, // 经验：'无经验', '1-3年', '3-5年', '5-10年', '10年以上'
  job: string,        // 岗位名称
  city: string        // 城市名称
}
```

**返回值：**
```javascript
{
  salary: number,           // 预测薪资（元/月）
  confidence: number,       // 预测置信度（百分比）
  details: {               // 详细分析信息
    education: string,
    experience: string,
    job: string,
    city: string,
    calculation: string,    // 计算过程描述
    factors: Array,        // 影响因素分析
    salaryRange: {         // 薪资范围
      min: number,
      max: number,
      avg: number
    }
  },
  timestamp: string        // 预测时间戳
}
```

### 3. 推荐功能 (recommendation.js)

**调用方法：**
```javascript
// 在浏览器中（通过script标签引入后）
const result = await getRecommendations(userInfo, salaryPrediction);

// 在Node.js/ES6模块中
import { getRecommendations } from './recommendation.js';
const result = await getRecommendations(userInfo, salaryPrediction);
```

**参数：**
- `userInfo`: 同上（学历、经验、岗位、城市）
- `salaryPrediction`: 薪资预测结果对象

**返回值：**
```javascript
{
  recommendedJob: string,     // 推荐岗位名称
  matchScore: number,         // 匹配度（百分比）
  expectedSalary: number,     // 预期薪资（元/月）
  reason: string,            // 推荐理由
  details: {                 // 详细分析
    skillGap: Array,         // 技能差距分析
    learningPath: Array,     // 学习路径建议
    marketDemand: number,    // 市场需求指数（0-100）
    growthPotential: number, // 成长潜力指数（0-100）
    similarJobs: Array       // 相似岗位推荐
  },
  alternatives: Array        // 备选岗位推荐
}
```

## 运行方法

1. 将整个`show`文件夹放在Web服务器中
2. 在浏览器中打开`index.html`文件
3. 或者使用本地HTTP服务器运行：
   ```bash
   # 使用Python
   python -m http.server 8000
   
   # 使用Node.js的http-server
   npx http-server
   ```

4. 访问 `http://localhost:8000/show/` 或相应端口

## 功能特点

1. **响应式设计**：适配不同屏幕尺寸
2. **用户友好界面**：清晰的布局和交互
3. **实时反馈**：操作后立即显示结果
4. **详细日志**：在浏览器控制台查看函数调用和返回结果
5. **模块化设计**：三个核心功能独立成文件，便于维护和扩展

## 扩展说明

### 集成实际功能
当前实现为模拟数据，要集成实际功能：

1. **数据可视化功能**：
   - 修改`dataVisualization.js`中的`visualizeData`函数
   - 连接后端API获取真实数据
   - 集成图表库（如ECharts、Chart.js）

2. **薪资预测功能**：
   - 修改`salaryPrediction.js`中的`predictSalary`函数
   - 集成机器学习模型或调用预测API
   - 连接数据库获取历史薪资数据

3. **推荐功能**：
   - 修改`recommendation.js`中的`getRecommendations`函数
   - 实现推荐算法（协同过滤、内容推荐等）
   - 连接岗位数据库进行匹配

### 样式定制
- 修改`style.css`文件调整颜色、布局等
- 添加动画效果提升用户体验
- 适配不同主题

### 功能扩展
- 添加数据导出功能
- 增加更多可视化图表类型
- 支持用户登录和历史记录
- 添加分享功能

## 浏览器兼容性

- 支持现代浏览器（Chrome 60+、Firefox 55+、Safari 11+、Edge 79+）
- 使用Vue 3 CDN版本
- 使用原生JavaScript，无额外依赖

## 注意事项

1. 当前为前端演示版本，所有数据处理在浏览器中进行
2. 实际部署时需要后端API支持
3. 数据为模拟数据，实际使用需替换为真实数据源
4. 确保三个独立JS文件与主页面在同一目录下
