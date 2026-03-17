/**
 * 薪资预测功能模块
 * 独立文件：salaryPrediction.js
 * 
 * 功能：根据用户的学历、经验、岗位、城市预测薪资
 * 调用方法：predictSalary(userInfo)
 * 
 * @param {Object} userInfo - 用户信息对象
 * @param {string} userInfo.education - 学历，可选值：'大专', '本科', '硕士', '博士'
 * @param {string} userInfo.experience - 工作经验，可选值：'无经验', '1-3年', '3-5年', '5-10年', '10年以上'
 * @param {string} userInfo.job - 岗位名称
 * @param {string} userInfo.city - 城市名称
 * @returns {Promise<Object>} 返回包含预测薪资和详细信息的对象
 * 
 * 返回值格式：
 * {
 *   salary: number,           // 预测薪资（元/月）
 *   confidence: number,       // 预测置信度（百分比）
 *   details: {               // 详细分析信息
 *     education: string,      // 学历
 *     experience: string,     // 工作经验
 *     job: string,           // 岗位
 *     city: string,          // 城市
 *     calculation: string,    // 计算过程描述
 *     factors: Array,        // 影响因素分析
 *     salaryRange: {         // 薪资范围
 *       min: number,
 *       max: number,
 *       avg: number
 *     }
 *   },
 *   timestamp: string        // 预测时间戳
 * }
 * 
 * 使用示例：
 * // 在Vue组件中调用
 * const userInfo = {
 *   education: '本科',
 *   experience: '3-5年',
 *   job: '前端开发工程师',
 *   city: '北京'
 * };
 * const result = await predictSalary(userInfo);
 * console.log(result);
 */

/**
 * 薪资预测主函数
 * @param {Object} userInfo - 用户信息
 * @returns {Promise<Object>} 薪资预测结果
 */
async function predictSalary(userInfo) {
    // 这里实现实际的薪资预测逻辑
    // 可以调用机器学习模型、查询数据库或使用规则引擎
    
    console.log('薪资预测功能被调用');
    console.log('用户信息:', userInfo);
    
    // 验证输入参数
    if (!userInfo || !userInfo.education || !userInfo.experience || !userInfo.job || !userInfo.city) {
        throw new Error('用户信息不完整，请提供完整的学历、经验、岗位和城市信息');
    }
    
    // 模拟薪资预测计算
    // 实际实现中，这里应该包含：
    // 1. 数据预处理和特征工程
    // 2. 调用预测模型或算法
    // 3. 结果后处理和格式化
    // 4. 返回预测结果
    
    // 计算基础薪资
    const baseSalary = calculateBaseSalary(userInfo);
    
    // 计算调整系数
    const adjustmentFactors = calculateAdjustmentFactors(userInfo);
    
    // 计算最终薪资
    const finalSalary = calculateFinalSalary(baseSalary, adjustmentFactors);
    
    // 计算置信度
    const confidence = calculateConfidence(userInfo);
    
    // 生成详细分析
    const details = generateSalaryDetails(userInfo, baseSalary, adjustmentFactors, finalSalary);
    
    const result = {
        salary: finalSalary,
        confidence: confidence,
        details: details,
        timestamp: new Date().toISOString()
    };
    
    return result;
}

/**
 * 计算基础薪资
 * @param {Object} userInfo - 用户信息
 * @returns {number} 基础薪资
 */
function calculateBaseSalary(userInfo) {
    // 基于岗位的基础薪资
    const jobBaseSalaries = {
        '前端开发工程师': 12000,
        '后端开发工程师': 13000,
        '全栈开发工程师': 14000,
        'Java开发工程师': 13500,
        'Python开发工程师': 14000,
        'C++开发工程师': 14500,
        'Go开发工程师': 15000,
        'PHP开发工程师': 10000,
        'Android开发工程师': 12500,
        'iOS开发工程师': 13000,
        '测试工程师': 9000,
        '运维工程师': 11000,
        '数据库管理员': 12000,
        '大数据工程师': 16000,
        '人工智能工程师': 18000,
        '机器学习工程师': 17500,
        '数据科学家': 20000,
        '数据分析师': 13000,
        '产品经理': 15000,
        'UI设计师': 11000,
        'UX设计师': 12000,
        '项目经理': 16000,
        '系统架构师': 22000,
        '网络安全工程师': 14000,
        '嵌入式软件工程师': 13000,
        '硬件工程师': 12000,
        '算法工程师': 19000,
        '区块链开发工程师': 17000
    };
    
    return jobBaseSalaries[userInfo.job] || 12000;
}

/**
 * 计算调整系数
 * @param {Object} userInfo - 用户信息
 * @returns {Object} 调整系数对象
 */
function calculateAdjustmentFactors(userInfo) {
    // 学历系数
    const educationFactors = {
        '大专': 0.8,
        '本科': 1.0,
        '硕士': 1.5,
        '博士': 2.0
    };
    
    // 经验系数
    const experienceFactors = {
        '无经验': 0.6,
        '1-3年': 1.0,
        '3-5年': 1.5,
        '5-10年': 2.0,
        '10年以上': 2.5
    };
    
    // 城市系数
    const cityFactors = {
        '北京': 1.3,
        '上海': 1.4,
        '广州': 1.1,
        '深圳': 1.5,
        '杭州': 1.2,
        '南京': 1.0,
        '武汉': 0.9,
        '成都': 0.95,
        '重庆': 0.9,
        '西安': 0.85,
        '天津': 1.0,
        '苏州': 1.1,
        '郑州': 0.8,
        '长沙': 0.85,
        '合肥': 0.8,
        '宁波': 1.0,
        '青岛': 0.9,
        '济南': 0.85,
        '沈阳': 0.8,
        '大连': 0.85
    };
    
    // 岗位热度系数（简化版）
    const jobDemandFactors = {
        '人工智能工程师': 1.3,
        '数据科学家': 1.4,
        '机器学习工程师': 1.3,
        '区块链开发工程师': 1.2,
        '大数据工程师': 1.2,
        '系统架构师': 1.3,
        '算法工程师': 1.3,
        '全栈开发工程师': 1.1,
        'Python开发工程师': 1.2,
        'Go开发工程师': 1.2
    };
    
    return {
        education: educationFactors[userInfo.education] || 1.0,
        experience: experienceFactors[userInfo.experience] || 1.0,
        city: cityFactors[userInfo.city] || 1.0,
        jobDemand: jobDemandFactors[userInfo.job] || 1.0,
        marketTrend: 1.05, // 市场趋势系数
        companySize: 1.0   // 公司规模系数（默认）
    };
}

/**
 * 计算最终薪资
 * @param {number} baseSalary - 基础薪资
 * @param {Object} factors - 调整系数
 * @returns {number} 最终薪资
 */
function calculateFinalSalary(baseSalary, factors) {
    let salary = baseSalary;
    
    // 应用所有调整系数
    salary *= factors.education;
    salary *= factors.experience;
    salary *= factors.city;
    salary *= factors.jobDemand;
    salary *= factors.marketTrend;
    salary *= factors.companySize;
    
    // 添加随机波动（±10%）
    const randomFactor = 0.9 + Math.random() * 0.2;
    salary *= randomFactor;
    
    // 取整到百位
    return Math.round(salary / 100) * 100;
}

/**
 * 计算置信度
 * @param {Object} userInfo - 用户信息
 * @returns {number} 置信度（百分比）
 */
function calculateConfidence(userInfo) {
    let confidence = 70; // 基础置信度
    
    // 根据信息完整度调整置信度
    if (userInfo.education && userInfo.experience && userInfo.job && userInfo.city) {
        confidence += 15;
    }
    
    // 根据经验年限调整置信度
    const experienceConfidence = {
        '无经验': -10,
        '1-3年': 0,
        '3-5年': 5,
        '5-10年': 10,
        '10年以上': 15
    };
    
    confidence += experienceConfidence[userInfo.experience] || 0;
    
    // 添加随机波动（±5%）
    confidence += (Math.random() * 10 - 5);
    
    // 限制在60-95%之间
    return Math.min(95, Math.max(60, confidence)).toFixed(1);
}

/**
 * 生成薪资详细分析
 * @param {Object} userInfo - 用户信息
 * @param {number} baseSalary - 基础薪资
 * @param {Object} factors - 调整系数
 * @param {number} finalSalary - 最终薪资
 * @returns {Object} 详细分析信息
 */
function generateSalaryDetails(userInfo, baseSalary, factors, finalSalary) {
    const salaryRange = {
        min: Math.round(finalSalary * 0.8),
        max: Math.round(finalSalary * 1.2),
        avg: finalSalary
    };
    
    const factorsList = [
        { name: '学历', value: userInfo.education, coefficient: factors.education, impact: '高' },
        { name: '工作经验', value: userInfo.experience, coefficient: factors.experience, impact: '高' },
        { name: '所在城市', value: userInfo.city, coefficient: factors.city, impact: '中' },
        { name: '岗位热度', value: userInfo.job, coefficient: factors.jobDemand, impact: '中' },
        { name: '市场趋势', value: '当前市场', coefficient: factors.marketTrend, impact: '低' }
    ];
    
    const calculation = `基础薪资 ${baseSalary}元 × 学历系数 ${factors.education} × 经验系数 ${factors.experience} × 城市系数 ${factors.city} × 岗位热度系数 ${factors.jobDemand} × 市场趋势系数 ${factors.marketTrend}`;
    
    return {
        education: userInfo.education,
        experience: userInfo.experience,
        job: userInfo.job,
        city: userInfo.city,
        calculation: calculation,
        factors: factorsList,
        salaryRange: salaryRange,
        suggestions: generateSalarySuggestions(userInfo, finalSalary)
    };
}

/**
 * 生成薪资建议
 * @param {Object} userInfo - 用户信息
 * @param {number} salary - 预测薪资
 * @returns {Array} 建议列表
 */
function generateSalarySuggestions(userInfo, salary) {
    const suggestions = [];
    
    // 根据学历给出建议
    if (userInfo.education === '大专') {
        suggestions.push('考虑提升学历至本科或以上，可提升薪资20-40%');
    } else if (userInfo.education === '本科') {
        suggestions.push('考虑攻读硕士学历，可提升薪资30-50%');
    }
    
    // 根据经验给出建议
    if (userInfo.experience === '无经验' || userInfo.experience === '1-3年') {
        suggestions.push('积累更多项目经验，3-5年经验通常薪资增长50-100%');
    }
    
    // 根据城市给出建议
    if (['北京', '上海', '深圳'].includes(userInfo.city)) {
        suggestions.push('当前城市薪资水平较高，但生活成本也较高');
    } else {
        suggestions.push('考虑前往一线城市发展，薪资可能有30-50%提升空间');
    }
    
    // 根据岗位给出建议
    if (['人工智能工程师', '数据科学家', '机器学习工程师'].includes(userInfo.job)) {
        suggestions.push('当前岗位属于高需求领域，保持技术更新可维持竞争力');
    }
    
    // 通用建议
    suggestions.push('建议考取相关职业资格证书，可提升薪资10-20%');
    suggestions.push('提升英语能力，外企或海外机会薪资通常更高');
    
    return suggestions;
}

// 导出函数供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { predictSalary };
} else {
    // 浏览器环境，将函数挂载到window对象
    window.predictSalary = predictSalary;
}

console.log('薪资预测模块已加载');
console.log('调用方法: predictSalary(userInfo)');
console.log('参数格式: { education: string, experience: string, job: string, city: string }');
console.log('返回值格式: { salary: number, confidence: number, details: object, timestamp: string }');
