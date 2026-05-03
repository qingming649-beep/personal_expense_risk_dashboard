/**
 * RiskAnalyzer - 风险分析模块
 * 职责: 基于统计结果判断是否存在风险，生成风险提醒
 */

const RiskAnalyzer = {
    CONFIG: {
        TOTAL_INCREASE_THRESHOLD: 20,
        CATEGORY_INCREASE_THRESHOLD: 50,
        LARGE_TRANSACTION_THRESHOLD: 0
    },
    
    analyze(stats) {
        const alerts = [];
        
        if (!stats) {
            return alerts;
        }
        
        const totalIncreaseAlert = this.checkTotalIncrease(stats);
        if (totalIncreaseAlert) {
            alerts.push(totalIncreaseAlert);
        }
        
        const categoryAlerts = this.checkCategoryIncreases(stats);
        alerts.push(...categoryAlerts);
        
        const largeTransactionAlert = this.checkLargeTransactions(stats);
        if (largeTransactionAlert) {
            alerts.push(largeTransactionAlert);
        }
        
        return alerts;
    },
    
    checkTotalIncrease(stats) {
        if (!stats.previousData || !stats.latestData) {
            return null;
        }
        
        const previousTotal = stats.previousData.total;
        const latestTotal = stats.latestData.total;
        
        if (previousTotal <= 0) {
            return null;
        }
        
        const increasePercentage = ((latestTotal - previousTotal) / previousTotal * 100);
        
        if (increasePercentage > this.CONFIG.TOTAL_INCREASE_THRESHOLD) {
            return {
                type: 'warning',
                title: '月度支出增长预警',
                message: `本月总支出 ¥${latestTotal.toFixed(2)} 元，较上月增长 ${increasePercentage.toFixed(1)}%，超过了 ${this.CONFIG.TOTAL_INCREASE_THRESHOLD}% 的警戒线，建议关注支出控制。`,
                details: {
                    previousTotal,
                    latestTotal,
                    increasePercentage,
                    threshold: this.CONFIG.TOTAL_INCREASE_THRESHOLD
                }
            };
        }
        
        return null;
    },
    
    checkCategoryIncreases(stats) {
        const alerts = [];
        
        if (!stats.previousData || !stats.latestData) {
            return alerts;
        }
        
        const latestCategories = stats.latestData.categories || {};
        const previousCategories = stats.previousData.categories || {};
        
        Object.entries(latestCategories).forEach(([category, currentAmount]) => {
            const previousAmount = previousCategories[category] || 0;
            
            if (previousAmount > 0) {
                const increasePercentage = ((currentAmount - previousAmount) / previousAmount * 100);
                
                if (increasePercentage > this.CONFIG.CATEGORY_INCREASE_THRESHOLD) {
                    alerts.push({
                        type: 'danger',
                        title: `${category}支出增长过快`,
                        message: `本月${category}支出 ¥${currentAmount.toFixed(2)} 元，较上月增长 ${increasePercentage.toFixed(1)}%，超过了 ${this.CONFIG.CATEGORY_INCREASE_THRESHOLD}% 的警戒线，建议检查是否有异常消费。`,
                        details: {
                            category,
                            previousAmount,
                            currentAmount,
                            increasePercentage,
                            threshold: this.CONFIG.CATEGORY_INCREASE_THRESHOLD
                        }
                    });
                }
            }
        });
        
        return alerts;
    },
    
    checkLargeTransactions(stats) {
        if (!stats.largeTransactions || stats.largeTransactions.length === 0) {
            return null;
        }
        
        const count = stats.largeTransactions.length;
        const totalAmount = stats.largeTransactions.reduce((sum, t) => sum + t.金额, 0);
        
        return {
            type: 'info',
            title: '大额消费提醒',
            message: `检测到 ${count} 笔大额消费，总金额 ¥${totalAmount.toFixed(2)} 元，均超过平均消费金额的 2 倍。请确认是否为正常支出。`,
            details: {
                count,
                totalAmount,
                avgAmount: stats.avgAmount
            }
        };
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = RiskAnalyzer;
}
