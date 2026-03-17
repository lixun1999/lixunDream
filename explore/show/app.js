// Vue.js 应用实例
const { createApp } = Vue;

// 20个城市列表
const cities = [
    '北京', '上海', '广州', '深圳', '杭州', '南京', '武汉', '成都', '重庆', '西安',
    '天津', '苏州', '郑州', '长沙', '合肥', '宁波', '青岛', '济南', '沈阳', '大连'
];

// 28个岗位列表
const jobs = [
    '前端开发工程师', '后端开发工程师', '全栈开发工程师', 'Java开发工程师', 'Python开发工程师',
    'C++开发工程师', 'Go开发工程师', 'PHP开发工程师', 'Android开发工程师', 'iOS开发工程师',
    '测试工程师', '运维工程师', '数据库管理员', '大数据工程师', '人工智能工程师',
    '机器学习工程师', '数据科学家', '数据分析师', '产品经理', 'UI设计师',
    'UX设计师', '项目经理', '系统架构师', '网络安全工程师', '嵌入式软件工程师',
    '硬件工程师', '算法工程师', '区块链开发工程师'
];

// 学历选项
const educationOptions = ['大专', '本科', '硕士', '博士'];

// 工作经验选项
const experienceOptions = ['无经验', '1-3年', '3-5年', '5-10年', '10年以上'];

// 创建Vue应用
const app = createApp({
    data() {
        return {
            // 当前模式：'mode1' 或 'mode2'
            currentMode: 'mode1',
            
            // 模式一数据
            cities: cities,
            jobs: jobs,
            selectedCities: [],
            selectedJobs: [],
            visualizationData: null,
            
            // 模式二数据
            userInfo: {
                education: '',
                experience: '',
                job: '',
                city: ''
            },
            salaryPredictionResult: null,
            recommendationResult: null
        };
    },
    
    computed: {
        // 检查用户信息是否完整（模式二）
        isUserInfoComplete() {
            return this.userInfo.education && 
                   this.userInfo.experience && 
                   this.userInfo.job && 
                   this.userInfo.city;
        }
    },
    
    methods: {
        // 切换模式
        switchMode(mode) {
            this.currentMode = mode;
            // 切换时清空结果
            if (mode === 'mode1') {
                this.visualizationData = null;
            } else {
                this.salaryPredictionResult = null;
                this.recommendationResult = null;
            }
        },
        
        // 执行数据可视化功能
        async executeVisualization() {
            if (this.selectedCities.length === 0 || this.selectedJobs.length === 0) {
                alert('请至少选择一个城市和一个岗位');
                return;
            }
            
            console.log('执行数据可视化功能');
            console.log('选择的城市:', this.selectedCities);
            console.log('选择的岗位:', this.selectedJobs);
            
            // 模拟调用独立的数据可视化文件
            // 实际调用方法：import { visualizeData } from './dataVisualization.js';
            // 或者通过script标签引入后直接调用：window.visualizeData(selectedCities, selectedJobs)
            
            try {
                // 这里模拟调用独立文件的功能
                // 实际实现时，应该调用独立的 dataVisualization.js 文件中的函数
                const result = await this.mockVisualizeData(this.selectedCities, this.selectedJobs);
                this.visualizationData = result;
                
                console.log('数据可视化结果:', result);
                console.log('调用方法: visualizeData(selectedCities, selectedJobs)');
                console.log('返回值格式: { chartType: string, dataPoints: number, sampleData: array }');
                
            } catch (error) {
                console.error('数据可视化失败:', error);
                alert('数据可视化功能执行失败，请稍后重试');
            }
        },
        
        // 执行薪资预测功能
        async executeSalaryPrediction() {
            if (!this.isUserInfoComplete) {
                alert('请填写完整的个人信息');
                return;
            }
            
            console.log('执行薪资预测功能');
            console.log('用户信息:', this.userInfo);
            
            // 模拟调用独立的薪资预测文件
            // 实际调用方法：import { predictSalary } from './salaryPrediction.js';
            // 或者通过script标签引入后直接调用：window.predictSalary(userInfo)
            
            try {
                // 这里模拟调用独立文件的功能
                // 实际实现时，应该调用独立的 salaryPrediction.js 文件中的函数
                const result = await this.mockPredictSalary(this.userInfo);
                this.salaryPredictionResult = result;
                this.recommendationResult = null; // 清空之前的推荐结果
                
                console.log('薪资预测结果:', result);
                console.log('调用方法: predictSalary(userInfo)');
                console.log('返回值格式: { salary: number, confidence: number, details: object }');
                
            } catch (error) {
                console.error('薪资预测失败:', error);
                alert('薪资预测功能执行失败，请稍后重试');
            }
        },
        
        // 执行推荐功能
        async executeRecommendation() {
            if (!this.salaryPredictionResult) {
                alert('请先进行薪资预测');
                return;
            }
            
            console.log('执行推荐功能');
            console.log('用户信息:', this.userInfo);
            console.log('薪资预测结果:', this.salaryPredictionResult);
            
            // 模拟调用独立的推荐文件
            // 实际调用方法：import { getRecommendations } from './recommendation.js';
            // 或者通过script标签引入后直接调用：window.getRecommendations(userInfo, salaryPredictionResult)
            
            try {
                // 这里模拟调用独立文件的功能
                // 实际实现时，应该调用独立的 recommendation.js 文件中的函数
                const result = await this.mockGetRecommendations(this.userInfo, this.salaryPredictionResult);
                this.recommendationResult = result;
                
                console.log('推荐结果:', result);
                console.log('调用方法: getRecommendations(userInfo, salaryPredictionResult)');
                console.log('返回值格式: { recommendedJob: string, matchScore: number, expectedSalary: number, reason: string }');
                
            } catch (error) {
                console.error('推荐功能失败:', error);
                alert('推荐功能执行失败，请稍后重试');
            }
        },
        
        // 模拟数据可视化函数（实际应调用独立文件）
        async mockVisualizeData(selectedCities, selectedJobs) {
            // 模拟异步操作
            return new Promise(resolve => {
                setTimeout(() => {
                    resolve({
                        chartType: '柱状图与折线图组合',
                        dataPoints: selectedCities.length * selectedJobs.length * 10,
                        sampleData: [
                            { city: selectedCities[0] || '北京', job: selectedJobs[0] || '前端开发工程师', salary: 15000, demand: 85 },
                            { city: selectedCities[0] || '北京', job: selectedJobs[1] || '后端开发工程师', salary: 18000, demand: 92 },
                            { city: selectedCities[1] || '上海', job: selectedJobs[0] || '前端开发工程师', salary: 16000, demand: 88 },
                            { city: selectedCities[1] || '上海', job: selectedJobs[1] || '后端开发工程师', salary: 19000, demand: 95 }
                        ]
                    });
                }, 1000);
            });
        },
        
        // 模拟薪资预测函数（实际应调用独立文件）
        async mockPredictSalary(userInfo) {
            // 模拟异步操作
            return new Promise(resolve => {
                setTimeout(() => {
                    // 基于用户信息生成模拟薪资
                    let baseSalary = 8000;
                    
                    // 根据学历调整
                    const educationMultiplier = {
                        '大专': 0.8,
                        '本科': 1.0,
                        '硕士': 1.5,
                        '博士': 2.0
                    };
                    
                    // 根据经验调整
                    const experienceMultiplier = {
                        '无经验': 0.6,
                        '1-3年': 1.0,
                        '3-5年': 1.5,
                        '5-10年': 2.0,
                        '10年以上': 2.5
                    };
                    
                    // 根据城市调整
                    const cityMultiplier = {
                        '北京': 1.2,
                        '上海': 1.3,
                        '广州': 1.0,
                        '深圳': 1.4,
                        '杭州': 1.1
                    };
                    
                    const eduMult = educationMultiplier[userInfo.education] || 1.0;
                    const expMult = experienceMultiplier[userInfo.experience] || 1.0;
                    const cityMult = cityMultiplier[userInfo.city] || 1.0;
                    
                    const salary = Math.round(baseSalary * eduMult * expMult * cityMult);
                    const confidence = Math.min(95, 70 + Math.random() * 25); // 70-95% 置信度
                    
                    resolve({
                        salary: salary,
                        confidence: confidence.toFixed(1),
                        details: {
                            education: userInfo.education,
                            experience: userInfo.experience,
                            job: userInfo.job,
                            city: userInfo.city,
                            calculation: `基础薪资 ${baseSalary} × 学历系数 ${eduMult} × 经验系数 ${expMult} × 城市系数 ${cityMult}`
                        }
                    });
                }, 1500);
            });
        },
        
        // 模拟推荐函数（实际应调用独立文件）
        async mockGetRecommendations(userInfo, salaryPredictionResult) {
            // 模拟异步操作
            return new Promise(resolve => {
                setTimeout(() => {
                    const recommendations = [
                        {
                            recommendedJob: '全栈开发工程师',
                            matchScore: 92,
                            expectedSalary: Math.round(salaryPredictionResult.salary * 1.2),
                            reason: '基于您的技能和薪资预期，全栈开发岗位需求量大且薪资增长空间高'
                        },
                        {
                            recommendedJob: '数据科学家',
                            matchScore: 85,
                            expectedSalary: Math.round(salaryPredictionResult.salary * 1.5),
                            reason: '数据科学领域发展迅速，薪资水平较高，与您的背景匹配度良好'
                        },
                        {
                            recommendedJob: '系统架构师',
                            matchScore: 78,
                            expectedSalary: Math.round(salaryPredictionResult.salary * 1.8),
                            reason: '需要更多经验积累，但长期发展前景好，薪资上限高'
                        }
                    ];
                    
                    // 随机选择一个推荐
                    const randomIndex = Math.floor(Math.random() * recommendations.length);
                    resolve(recommendations[randomIndex]);
                }, 1200);
            });
        },
        
        // 辅助函数：重置表单
        resetForm() {
            if (this.currentMode === 'mode1') {
                this.selectedCities = [];
                this.selectedJobs = [];
                this.visualizationData = null;
            } else {
                this.userInfo = {
                    education: '',
                    experience: '',
                    job: '',
                    city: ''
                };
                this.salaryPredictionResult = null;
                this.recommendationResult = null;
            }
        }
    },
    
    mounted() {
        console.log('招聘信息数据分析平台已启动');
        console.log('数据可视化功能调用方法: visualizeData(selectedCities, selectedJobs)');
        console.log('薪资预测功能调用方法: predictSalary(userInfo)');
        console.log('推荐功能调用方法: getRecommendations(userInfo, salaryPredictionResult)');
    }
});

// 挂载Vue应用到DOM
app.mount('#app');

// 独立功能文件调用说明
console.log(`
=== 独立功能文件调用说明 ===

1. 数据可视化功能 (dataVisualization.js)
   调用方法: visualizeData(cities, jobs)
   参数: 
     - cities: 数组，选中的城市列表
     - jobs: 数组，选中的岗位列表
   返回值: 
     {
       chartType: string,      // 图表类型
       dataPoints: number,     // 数据点数量
       sampleData: array,      // 样本数据
       chartConfig: object     // 图表配置
     }

2. 薪资预测功能 (salaryPrediction.js)
   调用方法: predictSalary(userInfo)
   参数:
     {
       education: string,      // 学历
       experience: string,     // 工作经验
       job: string,           // 岗位
       city: string           // 城市
     }
   返回值:
     {
       salary: number,        // 预测薪资
       confidence: number,    // 置信度(百分比)
       details: object        // 详细分析
     }

3. 推荐功能 (recommendation.js)
   调用方法: getRecommendations(userInfo, salaryPrediction)
   参数:
     - userInfo: 同上
     - salaryPrediction: 薪资预测结果
   返回值:
     {
       recommendedJob: string,  // 推荐岗位
       matchScore: number,      // 匹配度(百分比)
       expectedSalary: number,  // 预期薪资
       reason: string          // 推荐理由
     }

使用方法:
1. 将三个独立文件放在与app.js相同的目录
2. 在HTML中通过script标签引入，或使用ES6模块导入
3. 调用相应函数并处理返回结果
`);
