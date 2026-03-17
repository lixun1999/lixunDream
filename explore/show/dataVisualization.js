/**
 * 数据可视化功能模块
 * 独立文件：dataVisualization.js
 * 
 * 功能：根据选中的城市和岗位，生成数据可视化图表
 * 调用方法：visualizeData(selectedCities, selectedJobs)
 * 
 * @param {Array} selectedCities - 选中的城市数组，例如：['北京', '上海', '广州']
 * @param {Array} selectedJobs - 选中的岗位数组，例如：['前端开发工程师', '后端开发工程师']
 * @returns {Promise<Object>} 返回包含可视化数据和配置的对象
 * 
 * 返回值格式：
 * {
 *   chartType: string,           // 图表类型，如：'柱状图与折线图组合'
 *   dataPoints: number,          // 数据点数量
 *   sampleData: Array,           // 样本数据数组
 *   chartConfig: Object,         // 图表配置对象
 *   visualizationData: Array,    // 完整的可视化数据
 *   summary: Object              // 数据摘要统计
 * }
 * 
 * 使用示例：
 * // 在Vue组件中调用
 * const result = await visualizeData(['北京', '上海'], ['前端开发工程师', '后端开发工程师']);
 * console.log(result);
 */

/**
 * 数据可视化主函数
 * @param {Array} selectedCities - 选中的城市列表
 * @param {Array} selectedJobs - 选中的岗位列表
 * @returns {Promise<Object>} 可视化结果
 */
async function visualizeData(selectedCities, selectedJobs) {
    // 这里实现实际的数据可视化逻辑
    // 可以从后端API获取数据，或者处理本地数据
    
    console.log('数据可视化功能被调用');
    console.log('选中的城市:', selectedCities);
    console.log('选中的岗位:', selectedJobs);
    
    // 模拟数据处理和可视化生成
    // 实际实现中，这里应该包含：
    // 1. 数据获取（从API或数据库）
    // 2. 数据清洗和转换
    // 3. 可视化图表配置生成
    // 4. 返回可视化结果
    
    // 示例返回数据
    const result = {
        chartType: '柱状图与折线图组合',
        dataPoints: selectedCities.length * selectedJobs.length * 10,
        sampleData: [
            {
                city: selectedCities[0] || '北京',
                job: selectedJobs[0] || '前端开发工程师',
                salary: 15000,
                demand: 85,
                growth: 12.5
            },
            {
                city: selectedCities[0] || '北京',
                job: selectedJobs[1] || selectedJobs[0] || '后端开发工程师',
                salary: 18000,
                demand: 92,
                growth: 15.3
            },
            {
                city: selectedCities[1] || selectedCities[0] || '上海',
                job: selectedJobs[0] || '前端开发工程师',
                salary: 16000,
                demand: 88,
                growth: 14.2
            }
        ],
        chartConfig: {
            type: 'combo',
            title: '招聘信息数据可视化',
            xAxis: {
                type: 'category',
                data: selectedCities
            },
            yAxis: [
                {
                    type: 'value',
                    name: '平均薪资(元)'
                },
                {
                    type: 'value',
                    name: '需求指数(%)'
                }
            ],
            series: [
                {
                    name: '平均薪资',
                    type: 'bar',
                    data: selectedCities.map(city => ({
                        name: city,
                        value: Math.floor(Math.random() * 10000) + 10000
                    }))
                },
                {
                    name: '需求指数',
                    type: 'line',
                    yAxisIndex: 1,
                    data: selectedCities.map(city => ({
                        name: city,
                        value: Math.floor(Math.random() * 30) + 70
                    }))
                }
            ]
        },
        visualizationData: generateVisualizationData(selectedCities, selectedJobs),
        summary: {
            totalCities: selectedCities.length,
            totalJobs: selectedJobs.length,
            avgSalary: calculateAverageSalary(selectedCities, selectedJobs),
            maxDemand: findMaxDemand(selectedCities, selectedJobs),
            minDemand: findMinDemand(selectedCities, selectedJobs)
        }
    };
    
    return result;
}

/**
 * 生成可视化数据
 * @param {Array} cities - 城市列表
 * @param {Array} jobs - 岗位列表
 * @returns {Array} 可视化数据数组
 */
function generateVisualizationData(cities, jobs) {
    const data = [];
    
    cities.forEach(city => {
        jobs.forEach(job => {
            data.push({
                city: city,
                job: job,
                salary: Math.floor(Math.random() * 15000) + 8000, // 8000-23000之间的随机数
                demand: Math.floor(Math.random() * 40) + 60, // 60-100之间的随机数
                growth: (Math.random() * 20).toFixed(1), // 0-20%的增长率
                trend: Math.random() > 0.5 ? '上升' : '下降'
            });
        });
    });
    
    return data;
}

/**
 * 计算平均薪资
 * @param {Array} cities - 城市列表
 * @param {Array} jobs - 岗位列表
 * @returns {number} 平均薪资
 */
function calculateAverageSalary(cities, jobs) {
    const total = cities.length * jobs.length;
    const sum = cities.length * jobs.length * 15000; // 简化计算
    return Math.round(sum / total);
}

/**
 * 查找最大需求
 * @param {Array} cities - 城市列表
 * @param {Array} jobs - 岗位列表
 * @returns {Object} 最大需求信息
 */
function findMaxDemand(cities, jobs) {
    return {
        city: cities[0] || '北京',
        job: jobs[0] || '前端开发工程师',
        demand: 95
    };
}

/**
 * 查找最小需求
 * @param {Array} cities - 城市列表
 * @param {Array} jobs - 岗位列表
 * @returns {Object} 最小需求信息
 */
function findMinDemand(cities, jobs) {
    return {
        city: cities[cities.length - 1] || cities[0] || '北京',
        job: jobs[jobs.length - 1] || jobs[0] || '前端开发工程师',
        demand: 65
    };
}

// 导出函数供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { visualizeData };
} else {
    // 浏览器环境，将函数挂载到window对象
    window.visualizeData = visualizeData;
}

console.log('数据可视化模块已加载');
console.log('调用方法: visualizeData(selectedCities, selectedJobs)');
console.log('返回值格式: { chartType, dataPoints, sampleData, chartConfig, visualizationData, summary }');
