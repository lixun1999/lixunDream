/**
 * 推荐功能模块
 * 独立文件：recommendation.js
 * 
 * 功能：根据用户信息和薪资预测结果，推荐最适合的岗位
 * 调用方法：getRecommendations(userInfo, salaryPrediction)
 * 
 * @param {Object} userInfo - 用户信息对象
 * @param {string} userInfo.education - 学历
 * @param {string} userInfo.experience - 工作经验
 * @param {string} userInfo.job - 当前岗位
 * @param {string} userInfo.city - 城市
 * @param {Object} salaryPrediction - 薪资预测结果
 * @param {number} salaryPrediction.salary - 预测薪资
 * @param {number} salaryPrediction.confidence - 预测置信度
 * @param {Object} salaryPrediction.details - 预测详细信息
 * @returns {Promise<Object>} 返回包含推荐结果的对象
 * 
 * 返回值格式：
 * {
 *   recommendedJob: string,     // 推荐岗位名称
 *   matchScore: number,         // 匹配度（百分比）
 *   expectedSalary: number,     // 预期薪资（元/月）
 *   reason: string,            // 推荐理由
 *   details: {                 // 详细分析
 *     skillGap: Array,         // 技能差距分析
 *     learningPath: Array,     // 学习路径建议
 *     marketDemand: number,    // 市场需求指数（0-100）
 *     growthPotential: number, // 成长潜力指数（0-100）
 *     similarJobs: Array       // 相似岗位推荐
 *   },
 *   alternatives: Array        // 备选岗位推荐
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
 * const salaryPrediction = {
 *   salary: 18000,
 *   confidence: 85.5,
 *   details: { ... }
 * };
 * const result = await getRecommendations(userInfo, salaryPrediction);
 * console.log(result);
 */

/**
 * 推荐主函数
 * @param {Object} userInfo - 用户信息
 * @param {Object} salaryPrediction - 薪资预测结果
 * @returns {Promise<Object>} 推荐结果
 */
async function getRecommendations(userInfo, salaryPrediction) {
    // 这里实现实际的推荐逻辑
    // 可以基于机器学习推荐算法、规则引擎或协同过滤
    
    console.log('推荐功能被调用');
    console.log('用户信息:', userInfo);
    console.log('薪资预测结果:', salaryPrediction);
    
    // 验证输入参数
    if (!userInfo || !userInfo.education || !userInfo.experience || !userInfo.job || !userInfo.city) {
        throw new Error('用户信息不完整，请提供完整的学历、经验、岗位和城市信息');
    }
    
    if (!salaryPrediction || !salaryPrediction.salary) {
        throw new Error('薪资预测结果无效，请先进行薪资预测');
    }
    
    // 模拟推荐计算
    // 实际实现中，这里应该包含：
    // 1. 用户画像分析
    // 2. 岗位匹配度计算
    // 3. 薪资期望调整
    // 4. 推荐结果生成
    
    // 分析用户当前情况
    const userAnalysis = analyzeUserProfile(userInfo, salaryPrediction);
    
    // 获取推荐岗位
    const recommendation = generateRecommendation(userInfo, salaryPrediction, userAnalysis);
    
    // 计算匹配度
    const matchScore = calculateMatchScore(userInfo, recommendation);
    
    // 计算预期薪资
    const expectedSalary = calculateExpectedSalary(userInfo, recommendation, salaryPrediction);
    
    // 生成推荐理由
    const reason = generateRecommendationReason(userInfo, recommendation, matchScore);
    
    // 生成详细分析
    const details = generateRecommendationDetails(userInfo, recommendation, userAnalysis);
    
    // 获取备选岗位
    const alternatives = getAlternativeRecommendations(userInfo, recommendation);
    
    const result = {
        recommendedJob: recommendation.job,
        matchScore: matchScore,
        expectedSalary: expectedSalary,
        reason: reason,
        details: details,
        alternatives: alternatives
    };
    
    return result;
}

/**
 * 分析用户画像
 * @param {Object} userInfo - 用户信息
 * @param {Object} salaryPrediction - 薪资预测结果
 * @returns {Object} 用户分析结果
 */
function analyzeUserProfile(userInfo, salaryPrediction) {
    const analysis = {
        skillLevel: '中级', // 初级、中级、高级、专家
        careerStage: '成长期', // 起步期、成长期、成熟期、转型期
        marketValue: salaryPrediction.salary,
        strengths: [],
        improvementAreas: [],
        potentialPaths: []
    };
    
    // 根据学历判断技能水平
    if (userInfo.education === '博士' || userInfo.education === '硕士') {
        analysis.skillLevel = '高级';
    } else if (userInfo.education === '本科') {
        analysis.skillLevel = '中级';
    } else {
        analysis.skillLevel = '初级';
    }
    
    // 根据经验判断职业阶段
    if (userInfo.experience === '无经验' || userInfo.experience === '1-3年') {
        analysis.careerStage = '起步期';
    } else if (userInfo.experience === '3-5年') {
        analysis.careerStage = '成长期';
    } else if (userInfo.experience === '5-10年') {
        analysis.careerStage = '成熟期';
    } else {
        analysis.careerStage = '转型期';
    }
    
    // 分析优势
    if (['北京', '上海', '深圳', '广州', '杭州'].includes(userInfo.city)) {
        analysis.strengths.push('位于一线或新一线城市，就业机会多');
    }
    
    if (['硕士', '博士'].includes(userInfo.education)) {
        analysis.strengths.push('高学历背景，学习能力强');
    }
    
    if (['5-10年', '10年以上'].includes(userInfo.experience)) {
        analysis.strengths.push('丰富的工作经验');
    }
    
    // 分析需要改进的方面
    if (userInfo.education === '大专') {
        analysis.improvementAreas.push('学历相对较低，建议考虑继续教育');
    }
    
    if (userInfo.experience === '无经验' || userInfo.experience === '1-3年') {
        analysis.improvementAreas.push('工作经验较少，需要更多项目实践');
    }
    
    // 潜在发展路径
    if (userInfo.job.includes('开发') || userInfo.job.includes('工程师')) {
        analysis.potentialPaths.push('技术专家路线');
        analysis.potentialPaths.push('技术管理路线');
        analysis.potentialPaths.push('架构师路线');
    } else if (userInfo.job.includes('设计')) {
        analysis.potentialPaths.push('资深设计师路线');
        analysis.potentialPaths.push('设计管理路线');
        analysis.potentialPaths.push('用户体验专家路线');
    } else if (userInfo.job.includes('数据') || userInfo.job.includes('分析')) {
        analysis.potentialPaths.push('数据分析专家路线');
        analysis.potentialPaths.push('数据科学家路线');
        analysis.potentialPaths.push('商业分析路线');
    }
    
    return analysis;
}

/**
 * 生成推荐岗位
 * @param {Object} userInfo - 用户信息
 * @param {Object} salaryPrediction - 薪资预测结果
 * @param {Object} userAnalysis - 用户分析结果
 * @returns {Object} 推荐岗位信息
 */
function generateRecommendation(userInfo, salaryPrediction, userAnalysis) {
    // 岗位推荐规则库
    const recommendationRules = [
        {
            condition: (info, analysis) => 
                info.job.includes('前端') && analysis.careerStage === '成长期',
            recommendation: '全栈开发工程师',
            reason: '前端开发向全栈发展是当前趋势，市场需求大'
        },
        {
            condition: (info, analysis) => 
                (info.job.includes('数据') || info.job.includes('分析')) && analysis.skillLevel === '中级',
            recommendation: '数据科学家',
            reason: '数据领域发展迅速，数据科学家是当前热门高薪岗位'
        },
        {
            condition: (info, analysis) => 
                info.experience === '5-10年' || info.experience === '10年以上',
            recommendation: '系统架构师',
            reason: '丰富经验适合向架构师方向发展，薪资上限高'
        },
        {
            condition: (info, analysis) => 
                info.education === '硕士' || info.education === '博士',
            recommendation: '人工智能工程师',
            reason: '高学历背景适合从事AI相关研发工作'
        },
        {
            condition: (info, analysis) => 
                ['北京', '上海', '深圳'].includes(info.city) && salaryPrediction.salary > 20000,
            recommendation: '技术总监',
            reason: '一线城市高薪岗位，适合有管理潜力的技术人员'
        },
        {
            condition: (info, analysis) => 
                info.job.includes('测试') && analysis.careerStage === '成熟期',
            recommendation: '测试开发工程师',
            reason: '测试向测试开发转型，提升技术深度和薪资水平'
        },
        {
            condition: (info, analysis) => 
                info.job.includes('运维') && analysis.skillLevel === '中级',
            recommendation: 'DevOps工程师',
            reason: '传统运维向DevOps转型，符合技术发展趋势'
        },
        {
            condition: (info, analysis) => 
                info.job.includes('产品') || info.job.includes('经理'),
            recommendation: '高级产品经理',
            reason: '产品岗位需要深度行业理解，经验积累价值高'
        }
    ];
    
    // 默认推荐
    let defaultRecommendation = {
        job: '高级' + userInfo.job,
        reason: '在当前岗位基础上向高级职位发展，路径最顺畅'
    };
    
    // 查找匹配的推荐规则
    for (const rule of recommendationRules) {
        if (rule.condition(userInfo, userAnalysis)) {
            return {
                job: rule.recommendation,
                reason: rule.reason
            };
        }
    }
    
    return defaultRecommendation;
}

/**
 * 计算匹配度
 * @param {Object} userInfo - 用户信息
 * @param {Object} recommendation - 推荐岗位
 * @returns {number} 匹配度（0-100）
 */
function calculateMatchScore(userInfo, recommendation) {
    let score = 70; // 基础匹配度
    
    // 岗位相关性加分
    if (recommendation.job.includes('开发') && userInfo.job.includes('开发')) {
        score += 15;
    } else if (recommendation.job.includes('数据') && userInfo.job.includes('数据')) {
        score += 15;
    } else if (recommendation.job.includes('产品') && userInfo.job.includes('产品')) {
        score += 15;
    } else if (recommendation.job.includes('设计') && userInfo.job.includes('设计')) {
        score += 15;
    } else {
        score += 5; // 跨领域转换基础分
    }
    
    // 学历匹配度
    if (recommendation.job.includes('科学家') || recommendation.job.includes('人工智能')) {
        if (userInfo.education === '硕士' || userInfo.education === '博士') {
            score += 10;
        } else {
            score -= 5;
        }
    }
    
    // 经验匹配度
    if (recommendation.job.includes('高级') || recommendation.job.includes('架构') || recommendation.job.includes('总监')) {
        if (userInfo.experience === '5-10年' || userInfo.experience === '10年以上') {
            score += 10;
        } else {
            score -= 5;
        }
    }
    
    // 随机波动（±5%）
    score += (Math.random() * 10 - 5);
    
    // 限制在50-95%之间
    return Math.min(95, Math.max(50, Math.round(score)));
}

/**
 * 计算预期薪资
 * @param {Object} userInfo - 用户信息
 * @param {Object} recommendation - 推荐岗位
 * @param {Object} salaryPrediction - 薪资预测结果
 * @returns {number} 预期薪资
 */
function calculateExpectedSalary(userInfo, recommendation, salaryPrediction) {
    let baseSalary = salaryPrediction.salary;
    
    // 根据推荐岗位调整薪资
    const salaryMultipliers = {
        '全栈开发工程师': 1.2,
        '数据科学家': 1.5,
        '系统架构师': 1.8,
        '人工智能工程师': 1.6,
        '技术总监': 2.0,
        '测试开发工程师': 1.3,
        'DevOps工程师': 1.4,
        '高级产品经理': 1.5,
        '高级前端开发工程师': 1.3,
        '高级后端开发工程师': 1.3,
        '高级Java开发工程师': 1.3,
        '高级Python开发工程师': 1.4
    };
    
    const multiplier = salaryMultipliers[recommendation.job] || 1.2;
    const expectedSalary = Math.round(baseSalary * multiplier);
    
    // 取整到百位
    return Math.round(expectedSalary / 100) * 100;
}

/**
 * 生成推荐理由
 * @param {Object} userInfo - 用户信息
 * @param {Object} recommendation - 推荐岗位
 * @param {number} matchScore - 匹配度
 * @returns {string} 推荐理由
 */
function generateRecommendationReason(userInfo, recommendation, matchScore) {
    const reasons = [
        `基于您的${userInfo.education}学历和${userInfo.experience}经验，${recommendation.job}岗位与您当前技能匹配度较高`,
        `在${userInfo.city}地区，${recommendation.job}岗位市场需求旺盛，薪资增长空间大`,
        `从${userInfo.job}转型到${recommendation.job}是当前行业常见发展路径，学习曲线相对平缓`,
        `${recommendation.job}岗位与您当前岗位技能重叠度较高，转型成功率大`,
        `考虑到您的职业发展阶段，${recommendation.job}岗位能提供更好的成长空间和薪资待遇`
    ];
    
    // 根据匹配度选择不同的理由
    let reasonIndex = 0;
    if (matchScore >= 80) {
        reasonIndex = 0; // 高匹配度理由
    } else if (matchScore >= 70) {
        reasonIndex = 1; // 中等匹配度理由
    } else if (matchScore >= 60) {
        reasonIndex = 2; // 一般匹配度理由
    } else {
        reasonIndex = 3; // 低匹配度理由
    }
    
    return reasons[reasonIndex] || recommendation.reason;
}

/**
 * 生成推荐详细分析
 * @param {Object} userInfo - 用户信息
 * @param {Object} recommendation - 推荐岗位
 * @param {Object} userAnalysis - 用户分析结果
 * @returns {Object} 详细分析信息
 */
function generateRecommendationDetails(userInfo, recommendation, userAnalysis) {
    // 技能差距分析
    const skillGap = [
        { skill: '核心技术能力', current: '中等', required: '高级', gap: '需要提升' },
        { skill: '项目管理', current: '初级', required: '中级', gap: '需要学习' },
        { skill: '行业知识', current: '了解', required: '熟悉', gap: '需要积累' },
        { skill: '沟通协调', current: '中等', required: '良好', gap: '需要加强' }
    ];
    
    // 学习路径建议
    const learningPath = [
        '学习相关技术栈和工具',
        '参与实际项目积累经验',
        '考取相关职业资格证书',
        '参加行业技术交流会议',
        '阅读专业书籍和文档'
    ];
    
    // 市场需求指数（模拟数据）
    const marketDemand = Math.floor(Math.random() * 30) + 70; // 70-100
    
    // 成长潜力指数（模拟数据）
    const growthPotential = Math.floor(Math.random() * 35) + 65; // 65-100
    
    // 相似岗位推荐
    const similarJobs = [
        { job: recommendation.job.replace('高级', '资深'), match: 85 },
        { job: recommendation.job.replace('工程师', '专家'), match: 80 },
        { job: recommendation.job + '经理', match: 75 },
        { job: '技术' + recommendation.job.replace('工程师', '负责人'), match: 70 }
    ].filter(job => job.job !== recommendation.job);
    
    return {
        skillGap: skillGap,
        learningPath: learningPath,
        marketDemand: marketDemand,
        growthPotential: growthPotential,
        similarJobs: similarJobs.slice(0, 3) // 取前3个
    };
}

/**
 * 获取备选岗位推荐
 * @param {Object} userInfo - 用户信息
 * @param {Object} primaryRecommendation - 主要推荐岗位
 * @returns {Array} 备选岗位列表
 */
function getAlternativeRecommendations(userInfo, primaryRecommendation) {
    const alternatives = [];
    
    // 根据用户当前岗位生成备选
    if (userInfo.job.includes('开发')) {
        alternatives.push(
            { job: '技术经理', matchScore: 75, reason: '管理路线发展' },
            { job: '解决方案架构师', matchScore: 70, reason: '技术咨询方向' },
            { job: '研发总监', matchScore: 65, reason: '高级管理岗位' }
        );
    } else if (userInfo.job.includes('数据')) {
        alternatives.push(
            { job: '数据分析专家', matchScore: 80, reason: '专业深度发展' },
            { job: '商业分析师', matchScore: 75, reason: '业务结合方向' },
            { job: '数据产品经理', matchScore: 70, reason: '产品管理方向' }
        );
    } else if (userInfo.job.includes('设计')) {
        alternatives.push(
            { job: '创意总监', matchScore: 78, reason: '创意管理方向' },
            { job: '用户体验专家', matchScore: 82, reason: '专业深度发展' },
            { job: '设计主管', matchScore: 75, reason: '团队管理方向' }
        );
    } else {
        // 通用备选
        alternatives.push(
            { job: '项目经理', matchScore: 72, reason: '项目管理方向' },
            { job: '部门主管', matchScore: 68, reason: '管理岗位发展' },
            { job: '高级顾问', matchScore: 65, reason: '咨询方向' }
        );
    }
    
    // 过滤掉与主要推荐相同的岗位
    return alternatives.filter(alt => alt.job !== primaryRecommendation.job);
}

// 导出函数供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getRecommendations };
} else {
    // 浏览器环境，将函数挂载到window对象
    window.getRecommendations = getRecommendations;
}

console.log('推荐模块已加载');
console.log('调用方法: getRecommendations(userInfo, salaryPrediction)');
console.log('参数格式: userInfo: { education, experience, job, city }, salaryPrediction: { salary, confidence, details }');
console.log('返回值格式: { recommendedJob, matchScore, expectedSalary, reason, details, alternatives }');
