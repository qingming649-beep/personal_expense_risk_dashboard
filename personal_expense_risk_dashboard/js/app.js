/**
 * App - 主应用逻辑
 * 职责: 整合所有模块，管理状态，渲染 UI 组件
 */

// ============================================================
// 示例数据
// ============================================================
const sampleData = [
    { 日期: '2026-03-01', 分类: '餐饮', 金额: 45.00, 支付方式: '微信', 备注: '早餐' },
    { 日期: '2026-03-02', 分类: '交通', 金额: 12.00, 支付方式: '支付宝', 备注: '地铁' },
    { 日期: '2026-03-03', 分类: '购物', 金额: 299.00, 支付方式: '信用卡', 备注: '衣服' },
    { 日期: '2026-03-05', 分类: '餐饮', 金额: 128.00, 支付方式: '微信', 备注: '朋友聚餐' },
    { 日期: '2026-03-07', 分类: '娱乐', 金额: 150.00, 支付方式: '支付宝', 备注: '电影+零食' },
    { 日期: '2026-03-08', 分类: '医疗', 金额: 89.00, 支付方式: '医保', 备注: '感冒药' },
    { 日期: '2026-03-10', 分类: '餐饮', 金额: 65.00, 支付方式: '微信', 备注: '午餐' },
    { 日期: '2026-03-12', 分类: '交通', 金额: 25.00, 支付方式: '滴滴', 备注: '打车' },
    { 日期: '2026-03-15', 分类: '购物', 金额: 599.00, 支付方式: '信用卡', 备注: '电子产品' },
    { 日期: '2026-03-18', 分类: '餐饮', 金额: 88.00, 支付方式: '支付宝', 备注: '晚餐' },
    { 日期: '2026-03-20', 分类: '娱乐', 金额: 200.00, 支付方式: '微信', 备注: 'KTV' },
    { 日期: '2026-03-22', 分类: '教育', 金额: 399.00, 支付方式: '支付宝', 备注: '在线课程' },
    { 日期: '2026-03-25', 分类: '餐饮', 金额: 55.00, 支付方式: '微信', 备注: '午餐' },
    { 日期: '2026-03-28', 分类: '交通', 金额: 18.00, 支付方式: '地铁', 备注: '出行' },
    { 日期: '2026-03-30', 分类: '其他', 金额: 100.00, 支付方式: '现金', 备注: '杂费' },
    { 日期: '2026-04-01', 分类: '餐饮', 金额: 35.00, 支付方式: '微信', 备注: '早餐' },
    { 日期: '2026-04-02', 分类: '交通', 金额: 15.00, 支付方式: '支付宝', 备注: '地铁' },
    { 日期: '2026-04-03', 分类: '购物', 金额: 899.00, 支付方式: '信用卡', 备注: '鞋子' },
    { 日期: '2026-04-05', 分类: '餐饮', 金额: 158.00, 支付方式: '微信', 备注: '家庭聚餐' },
    { 日期: '2026-04-07', 分类: '娱乐', 金额: 180.00, 支付方式: '支付宝', 备注: '游戏充值' },
    { 日期: '2026-04-08', 分类: '医疗', 金额: 120.00, 支付方式: '医保', 备注: '体检' },
    { 日期: '2026-04-10', 分类: '餐饮', 金额: 75.00, 支付方式: '微信', 备注: '午餐' },
    { 日期: '2026-04-12', 分类: '交通', 金额: 35.00, 支付方式: '滴滴', 备注: '打车' },
    { 日期: '2026-04-15', 分类: '购物', 金额: 1299.00, 支付方式: '信用卡', 备注: '手机配件' },
    { 日期: '2026-04-18', 分类: '餐饮', 金额: 95.00, 支付方式: '支付宝', 备注: '晚餐' },
    { 日期: '2026-04-20', 分类: '娱乐', 金额: 280.00, 支付方式: '微信', 备注: '演唱会门票' },
    { 日期: '2026-04-22', 分类: '教育', 金额: 599.00, 支付方式: '支付宝', 备注: '编程课程' },
    { 日期: '2026-04-25', 分类: '餐饮', 金额: 65.00, 支付方式: '微信', 备注: '午餐' },
    { 日期: '2026-04-28', 分类: '交通', 金额: 22.00, 支付方式: '地铁', 备注: '出行' },
    { 日期: '2026-04-30', 分类: '其他', 金额: 150.00, 支付方式: '现金', 备注: '杂费' }
];

// ============================================================
// 错误示例数据（用于测试数据验证功能）
// ============================================================
const testDataWithErrorsCSV = `日期,分类,金额,支付方式,备注
2026-04-01,餐饮,45.00,微信,早餐
2026/04/02,交通,12.00,支付宝,地铁
2026.04.03,购物,299.00,信用卡,衣服
,娱乐,150.00,支付宝,电影
2026-04-05,,88.00,微信,晚餐
2026-04-06,医疗,,医保,体检
2026-04-07,教育,abc,支付宝,课程
2026-04-08,餐饮,-50.00,微信,退款
2026-13-01,交通,20.00,地铁,出行
2026-04-32,购物,100.00,信用卡,测试
2026-04-10,餐饮,65.00,微信,午餐
2026-04-11,娱乐,180.00,支付宝,游戏`;

// ============================================================
// UI 组件定义
// ============================================================

const StatCard = ({ title, value, change, icon }) => {
    const { useState, useEffect, useRef } = React;
    const isPositive = change !== undefined && change > 0;
    const isNegative = change !== undefined && change < 0;
    
    return React.createElement('div', { className: 'stat-card glass-card rounded-xl p-6 shadow-lg' },
        React.createElement('div', { className: 'flex items-center justify-between' },
            React.createElement('div', null,
                React.createElement('p', { className: 'text-gray-500 text-sm font-medium mb-1' }, title),
                React.createElement('p', { className: 'text-2xl font-bold text-gray-800' }, value),
                change !== undefined && React.createElement('p', { 
                    className: `text-sm mt-1 ${isPositive ? 'text-red-500' : isNegative ? 'text-green-500' : 'text-gray-500'}`
                },
                    `${isPositive ? '↑' : isNegative ? '↓' : ''} ${Math.abs(change).toFixed(1)}% 较上月`
                )
            ),
            React.createElement('div', { className: 'text-4xl' }, icon)
        )
    );
};

const RiskAlert = ({ alerts }) => {
    const { useState, useEffect, useRef } = React;
    
    if (!alerts || alerts.length === 0) return null;
    
    const getAlertStyles = (type) => {
        switch (type) {
            case 'danger': return 'bg-red-50 border-red-200 text-red-700';
            case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-700';
            case 'info': return 'bg-blue-50 border-blue-200 text-blue-700';
            default: return 'bg-gray-50 border-gray-200 text-gray-700';
        }
    };
    
    const getAlertIcon = (type) => {
        switch (type) {
            case 'danger': return '🚨';
            case 'warning': return '⚠️';
            case 'info': return 'ℹ️';
            default: return '📋';
        }
    };
    
    return React.createElement('div', { className: 'glass-card rounded-xl p-6 shadow-lg mb-6' },
        React.createElement('h3', { className: 'text-lg font-semibold text-gray-800 mb-4 flex items-center' },
            React.createElement('span', { className: 'mr-2' }, '🚩'),
            ' 风险提醒'
        ),
        React.createElement('div', { className: 'space-y-3' },
            alerts.map((alert, index) => 
                React.createElement('div', { 
                    key: index,
                    className: `risk-warning p-4 rounded-lg border ${getAlertStyles(alert.type)}`
                },
                    React.createElement('p', { className: 'font-semibold mb-1 flex items-center' },
                        React.createElement('span', { className: 'mr-2' }, getAlertIcon(alert.type)),
                        alert.title
                    ),
                    React.createElement('p', { className: 'text-sm opacity-90' }, alert.message)
                )
            )
        )
    );
};

const ValidationErrors = ({ validationResult, onContinue }) => {
    const { useState, useEffect, useRef } = React;
    
    if (!validationResult || !validationResult.errors || validationResult.errors.length === 0) {
        return null;
    }
    
    const { errors, totalRows, validRows, invalidRows } = validationResult;
    const canContinue = validRows > 0;
    
    return React.createElement('div', { className: 'glass-card rounded-xl p-6 shadow-lg mb-6' },
        React.createElement('div', { className: 'flex items-center justify-between mb-4' },
            React.createElement('h3', { className: 'text-lg font-semibold text-gray-800 flex items-center' },
                React.createElement('span', { className: 'mr-2' }, '❌'),
                ' 数据验证错误'
            ),
            React.createElement('div', { className: 'flex gap-3 text-sm' },
                React.createElement('span', { className: 'px-2 py-1 bg-green-100 text-green-700 rounded' },
                    `有效: ${validRows} 行`
                ),
                React.createElement('span', { className: 'px-2 py-1 bg-red-100 text-red-700 rounded' },
                    `无效: ${invalidRows} 行`
                )
            )
        ),
        React.createElement('div', { className: 'bg-red-50 border border-red-200 rounded-lg p-4 mb-4' },
            React.createElement('p', { className: 'text-red-700 text-sm' },
                React.createElement('strong', null, '注意：'),
                ` 发现 ${errors.length} 个数据问题。`,
                canContinue 
                    ? ' 有效数据行将被用于分析，但建议修复错误后重新导入。'
                    : ' 没有有效数据行，请修复错误后重新导入。'
            )
        ),
        React.createElement('div', { className: 'max-h-64 overflow-y-auto bg-gray-50 rounded-lg p-4' },
            React.createElement('table', { className: 'w-full text-sm' },
                React.createElement('thead', { className: 'bg-gray-100 sticky top-0' },
                    React.createElement('tr', null,
                        React.createElement('th', { className: 'px-3 py-2 text-left font-semibold text-gray-600' }, '行号'),
                        React.createElement('th', { className: 'px-3 py-2 text-left font-semibold text-gray-600' }, '字段'),
                        React.createElement('th', { className: 'px-3 py-2 text-left font-semibold text-gray-600' }, '错误信息')
                    )
                ),
                React.createElement('tbody', { className: 'divide-y divide-gray-200' },
                    errors.slice(0, 20).map((error, index) => 
                        React.createElement('tr', { key: index, className: 'hover:bg-white' },
                            React.createElement('td', { className: 'px-3 py-2 text-gray-700 font-mono' },
                                error.row > 0 ? `第 ${error.row} 行` : '表头'
                            ),
                            React.createElement('td', { className: 'px-3 py-2' },
                                React.createElement('span', { className: 'px-2 py-1 bg-red-100 text-red-700 rounded text-xs' },
                                    error.field
                                )
                            ),
                            React.createElement('td', { className: 'px-3 py-2 text-gray-600' }, error.error)
                        )
                    )
                )
            ),
            errors.length > 20 && React.createElement('p', { className: 'text-center text-sm text-gray-500 mt-2' },
                `仅显示前 20 个错误，共 ${errors.length} 个`
            )
        ),
        canContinue && React.createElement('div', { className: 'mt-4 flex justify-end' },
            React.createElement('button', {
                onClick: onContinue,
                className: 'px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm'
            },
                '✅ 继续使用有效数据'
            )
        )
    );
};

const ChartComponent = ({ stats }) => {
    const { useState, useEffect, useRef } = React;
    const pieChartRef = useRef(null);
    const barChartRef = useRef(null);
    const pieChartInstance = useRef(null);
    const barChartInstance = useRef(null);

    useEffect(() => {
        if (!stats) return;

        if (pieChartInstance.current) {
            pieChartInstance.current.destroy();
        }
        pieChartInstance.current = ChartRenderer.createPieChart(pieChartRef.current, stats);

        if (barChartInstance.current) {
            barChartInstance.current.destroy();
        }
        barChartInstance.current = ChartRenderer.createBarChart(barChartRef.current, stats);

        return () => {
            if (pieChartInstance.current) pieChartInstance.current.destroy();
            if (barChartInstance.current) barChartInstance.current.destroy();
        };
    }, [stats]);

    if (!stats) return null;

    return React.createElement('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6' },
        React.createElement('div', { className: 'glass-card rounded-xl p-6 shadow-lg' },
            React.createElement('h3', { className: 'text-lg font-semibold text-gray-800 mb-4' }, '📊 分类支出占比'),
            React.createElement('div', { style: { height: '300px' } },
                React.createElement('canvas', { ref: pieChartRef })
            )
        ),
        React.createElement('div', { className: 'glass-card rounded-xl p-6 shadow-lg' },
            React.createElement('h3', { className: 'text-lg font-semibold text-gray-800 mb-4' }, '📈 月度支出趋势'),
            React.createElement('div', { style: { height: '300px' } },
                React.createElement('canvas', { ref: barChartRef })
            )
        )
    );
};

const LargeTransactionsTable = ({ transactions }) => {
    const { useState, useEffect, useRef } = React;
    
    if (!transactions || transactions.length === 0) return null;

    return React.createElement('div', { className: 'glass-card rounded-xl p-6 shadow-lg mb-6' },
        React.createElement('h3', { className: 'text-lg font-semibold text-gray-800 mb-4' }, '🔔 异常大额消费记录'),
        React.createElement('div', { className: 'overflow-x-auto' },
            React.createElement('table', { className: 'w-full text-sm' },
                React.createElement('thead', null,
                    React.createElement('tr', { className: 'bg-gray-50' },
                        React.createElement('th', { className: 'px-4 py-3 text-left font-semibold text-gray-600' }, '日期'),
                        React.createElement('th', { className: 'px-4 py-3 text-left font-semibold text-gray-600' }, '分类'),
                        React.createElement('th', { className: 'px-4 py-3 text-right font-semibold text-gray-600' }, '金额'),
                        React.createElement('th', { className: 'px-4 py-3 text-left font-semibold text-gray-600' }, '支付方式'),
                        React.createElement('th', { className: 'px-4 py-3 text-left font-semibold text-gray-600' }, '备注')
                    )
                ),
                React.createElement('tbody', { className: 'divide-y divide-gray-100' },
                    transactions.map((item, index) => 
                        React.createElement('tr', { key: index, className: 'hover:bg-gray-50 transition-colors' },
                            React.createElement('td', { className: 'px-4 py-3 text-gray-700' }, item.日期),
                            React.createElement('td', { className: 'px-4 py-3' },
                                React.createElement('span', { className: 'px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs' },
                                    item.分类
                                )
                            ),
                            React.createElement('td', { className: 'px-4 py-3 text-right font-semibold text-red-600' },
                                `¥${item.金额.toFixed(2)}`
                            ),
                            React.createElement('td', { className: 'px-4 py-3 text-gray-700' }, item.支付方式),
                            React.createElement('td', { className: 'px-4 py-3 text-gray-600' }, item.备注 || '-')
                        )
                    )
                )
            )
        )
    );
};

const CSVImport = ({ onImport, onUseSample, onLoadErrorTest, validationResult, onContinueWithValidData }) => {
    const { useState, useEffect, useRef } = React;
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) {
            handleFile(file);
        }
    };

    const handleFile = (file) => {
        if (!file.name.endsWith('.csv')) {
            alert('请选择 CSV 格式的文件');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const csvText = e.target.result;
            const result = DataValidator.parseCSV(csvText);
            onImport(result);
        };
        reader.readAsText(file);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            handleFile(file);
        }
    };

    return React.createElement(React.Fragment, null,
        validationResult && React.createElement(ValidationErrors, {
            validationResult: validationResult,
            onContinue: onContinueWithValidData
        }),
        
        React.createElement('div', { className: 'glass-card rounded-xl p-8 shadow-lg mb-6' },
            React.createElement('h2', { className: 'text-xl font-semibold text-gray-800 mb-6 text-center' },
                '📁 导入消费数据'
            ),
            React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-6' },
                React.createElement('div', {
                    className: `upload-area rounded-xl p-8 text-center cursor-pointer ${isDragging ? 'dragover' : ''}`,
                    onDragOver: handleDragOver,
                    onDragLeave: handleDragLeave,
                    onDrop: handleDrop,
                    onClick: () => fileInputRef.current.click()
                },
                    React.createElement('input', {
                        type: 'file',
                        ref: fileInputRef,
                        onChange: handleFileChange,
                        accept: '.csv',
                        className: 'hidden'
                    }),
                    React.createElement('div', { className: 'text-5xl mb-4' }, '📤'),
                    React.createElement('p', { className: 'text-gray-700 font-medium mb-2' }, '上传 CSV 文件'),
                    React.createElement('p', { className: 'text-sm text-gray-500' }, '拖拽文件到此处或点击选择'),
                    React.createElement('p', { className: 'text-xs text-gray-400 mt-2' }, '支持格式：CSV')
                ),
                React.createElement('div', {
                    className: 'upload-area rounded-xl p-8 text-center cursor-pointer hover:border-green-400 hover:bg-green-50',
                    onClick: onUseSample
                },
                    React.createElement('div', { className: 'text-5xl mb-4' }, '🎯'),
                    React.createElement('p', { className: 'text-gray-700 font-medium mb-2' }, '使用示例数据'),
                    React.createElement('p', { className: 'text-sm text-gray-500' }, '快速体验看板功能'),
                    React.createElement('p', { className: 'text-xs text-gray-400 mt-2' }, '包含 2 个月的消费记录')
                ),
                React.createElement('div', {
                    className: 'upload-area rounded-xl p-8 text-center cursor-pointer hover:border-orange-400 hover:bg-orange-50',
                    onClick: onLoadErrorTest
                },
                    React.createElement('div', { className: 'text-5xl mb-4' }, '🧪'),
                    React.createElement('p', { className: 'text-gray-700 font-medium mb-2' }, '加载错误示例数据'),
                    React.createElement('p', { className: 'text-sm text-gray-500' }, '测试数据验证功能'),
                    React.createElement('p', { className: 'text-xs text-orange-500 mt-2' }, '包含各种错误格式')
                )
            ),
            React.createElement('div', { className: 'mt-6 p-4 bg-gray-50 rounded-lg' },
                React.createElement('p', { className: 'text-sm text-gray-600 font-medium mb-2' }, '📋 CSV 文件格式要求：'),
                React.createElement('p', { className: 'text-xs text-gray-500 mb-2' },
                    '第一行为表头，必须包含以下字段：',
                    React.createElement('strong', null, ' 日期、分类、金额')
                ),
                React.createElement('p', { className: 'text-xs text-gray-500 mb-2' },
                    '可选字段：',
                    React.createElement('strong', null, ' 支付方式、备注')
                ),
                React.createElement('div', { className: 'bg-white p-3 rounded border mt-3' },
                    React.createElement('p', { className: 'text-xs font-mono text-gray-600' },
                        '日期,分类,金额,支付方式,备注',
                        React.createElement('br'),
                        '2026-04-01,餐饮,45.00,微信,早餐',
                        React.createElement('br'),
                        '2026-04-02,交通,12.00,支付宝,地铁'
                    )
                ),
                React.createElement('div', { className: 'mt-3 space-y-1' },
                    React.createElement('p', { className: 'text-xs text-red-500' }, '⚠️ 常见错误：'),
                    React.createElement('ul', { className: 'text-xs text-gray-500 list-disc list-inside' },
                        React.createElement('li', null, '日期格式错误：请使用 YYYY-MM-DD 格式（如 2026-04-01）'),
                        React.createElement('li', null, '金额为空或非数字：请输入有效的金额数字'),
                        React.createElement('li', null, '缺少分类字段：每条记录必须有分类')
                    )
                )
            )
        )
    );
};

// ============================================================
// 主应用组件
// ============================================================

const App = () => {
    const { useState, useEffect, useRef } = React;
    const [data, setData] = useState(null);
    const [stats, setStats] = useState(null);
    const [riskAlerts, setRiskAlerts] = useState([]);
    const [showDashboard, setShowDashboard] = useState(false);
    const [validationResult, setValidationResult] = useState(null);

    const processValidData = (validData) => {
        if (!validData || validData.length === 0) {
            return;
        }
        
        const calculatedStats = StatisticsCalculator.calculate(validData);
        const alerts = RiskAnalyzer.analyze(calculatedStats);
        
        setData(validData);
        setStats(calculatedStats);
        setRiskAlerts(alerts);
        setShowDashboard(true);
        setValidationResult(null);
    };

    const handleImport = (result) => {
        setValidationResult(result);
        
        if (result.validData.length > 0 && result.errors.length === 0) {
            processValidData(result.validData);
        }
    };

    const handleContinueWithValidData = () => {
        if (validationResult && validationResult.validData.length > 0) {
            processValidData(validationResult.validData);
        }
    };

    const handleUseSample = () => {
        setValidationResult(null);
        processValidData(sampleData);
    };

    const handleLoadErrorTest = () => {
        const result = DataValidator.parseCSV(testDataWithErrorsCSV);
        handleImport(result);
        
        console.log('========================================');
        console.log('🧪 数据验证测试结果');
        console.log('========================================');
        console.log(`总行数: ${result.totalRows}`);
        console.log(`有效行数: ${result.validRows}`);
        console.log(`无效行数: ${result.invalidRows}`);
        console.log(`错误数量: ${result.errors.length}`);
        console.log('');
        console.log('📋 详细错误列表:');
        result.errors.forEach((error, index) => {
            console.log(`  ${index + 1}. 第${error.row > 0 ? error.row : '表'}行 - [${error.field}]: ${error.error}`);
        });
        console.log('');
        console.log('✅ 有效数据预览:');
        result.validData.forEach((item, index) => {
            console.log(`  ${index + 1}. ${item.日期} | ${item.分类} | ¥${item.金额} | ${item.支付方式} | ${item.备注}`);
        });
        console.log('========================================');
    };

    const handleReset = () => {
        setData(null);
        setStats(null);
        setRiskAlerts([]);
        setShowDashboard(false);
        setValidationResult(null);
    };

    const calculateChange = (current, previous) => {
        if (!previous || previous === 0) return 0;
        return ((current - previous) / previous * 100);
    };

    return React.createElement('div', { className: 'min-h-screen p-4 md:p-8' },
        React.createElement('div', { className: 'max-w-7xl mx-auto' },
            React.createElement('div', { className: 'text-center mb-8' },
                React.createElement('h1', { className: 'text-4xl md:text-5xl font-bold text-white mb-3' },
                    '💰 个人消费分析看板'
                ),
                React.createElement('p', { className: 'text-white/80 text-lg' },
                    '智能分析您的消费习惯，发现潜在风险'
                ),
                showDashboard && React.createElement('button', {
                    onClick: handleReset,
                    className: 'mt-4 px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors'
                },
                    '🔄 重新导入数据'
                )
            ),

            !showDashboard ? 
                React.createElement(CSVImport, {
                    onImport: handleImport,
                    onUseSample: handleUseSample,
                    onLoadErrorTest: handleLoadErrorTest,
                    validationResult: validationResult,
                    onContinueWithValidData: handleContinueWithValidData
                })
            :
                React.createElement(React.Fragment, null,
                    riskAlerts.length > 0 && React.createElement(RiskAlert, { alerts: riskAlerts }),
                    
                    stats && React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6' },
                        React.createElement(StatCard, {
                            title: '本月总支出',
                            value: `¥${stats.latestData?.total?.toFixed(2) || '0.00'}`,
                            change: stats.previousData ? calculateChange(stats.latestData?.total, stats.previousData?.total) : undefined,
                            icon: '💸'
                        }),
                        React.createElement(StatCard, {
                            title: '消费笔数',
                            value: `${stats.latestData?.items?.length || 0} 笔`,
                            change: stats.previousData ? calculateChange(stats.latestData?.items?.length, stats.previousData?.items?.length) : undefined,
                            icon: '📝'
                        }),
                        React.createElement(StatCard, {
                            title: '平均消费金额',
                            value: `¥${stats.avgAmount?.toFixed(2) || '0.00'}`,
                            icon: '📊'
                        }),
                        React.createElement(StatCard, {
                            title: '最大支出分类',
                            value: (() => {
                                const categories = Object.entries(stats.categoryPercentages || {});
                                if (categories.length === 0) return '-';
                                const max = categories.reduce((a, b) => 
                                    parseFloat(a[1].percentage) > parseFloat(b[1].percentage) ? a : b
                                );
                                return max[0];
                            })(),
                            icon: '🏷️'
                        })
                    ),
                    
                    React.createElement(ChartComponent, { stats: stats }),
                    
                    stats?.largeTransactions && stats.largeTransactions.length > 0 && 
                        React.createElement(LargeTransactionsTable, { transactions: stats.largeTransactions }),
                    
                    data && React.createElement('div', { className: 'glass-card rounded-xl p-6 shadow-lg' },
                        React.createElement('h3', { className: 'text-lg font-semibold text-gray-800 mb-4' }, '📋 消费记录明细'),
                        React.createElement('div', { className: 'overflow-x-auto' },
                            React.createElement('table', { className: 'w-full text-sm' },
                                React.createElement('thead', null,
                                    React.createElement('tr', { className: 'bg-gray-50' },
                                        React.createElement('th', { className: 'px-4 py-3 text-left font-semibold text-gray-600' }, '日期'),
                                        React.createElement('th', { className: 'px-4 py-3 text-left font-semibold text-gray-600' }, '分类'),
                                        React.createElement('th', { className: 'px-4 py-3 text-right font-semibold text-gray-600' }, '金额'),
                                        React.createElement('th', { className: 'px-4 py-3 text-left font-semibold text-gray-600' }, '支付方式'),
                                        React.createElement('th', { className: 'px-4 py-3 text-left font-semibold text-gray-600' }, '备注')
                                    )
                                ),
                                React.createElement('tbody', { className: 'divide-y divide-gray-100' },
                                    data.slice(-10).reverse().map((item, index) => 
                                        React.createElement('tr', { key: index, className: 'hover:bg-gray-50 transition-colors' },
                                            React.createElement('td', { className: 'px-4 py-3 text-gray-700' }, item.日期),
                                            React.createElement('td', { className: 'px-4 py-3' },
                                                React.createElement('span', { className: 'px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs' },
                                                    item.分类 || '其他'
                                                )
                                            ),
                                            React.createElement('td', { className: 'px-4 py-3 text-right font-semibold text-gray-800' },
                                                `¥${item.金额.toFixed(2)}`
                                            ),
                                            React.createElement('td', { className: 'px-4 py-3 text-gray-700' }, item.支付方式 || '-'),
                                            React.createElement('td', { className: 'px-4 py-3 text-gray-600' }, item.备注 || '-')
                                        )
                                    )
                                )
                            ),
                            data.length > 10 && React.createElement('p', { className: 'text-center text-sm text-gray-500 mt-4' },
                                `显示最新 10 条记录，共 ${data.length} 条`
                            )
                        )
                    )
                )
        )
    );
};

// ============================================================
// 启动应用
// ============================================================
if (typeof ReactDOM !== 'undefined') {
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(React.createElement(App));
}
