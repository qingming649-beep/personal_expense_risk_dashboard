/**
 * StatisticsCalculator - 统计计算模块
 * 职责: 对验证通过的数据进行各种统计计算
 */

const StatisticsCalculator = {
    calculate(data) {
        if (!data || data.length === 0) {
            return null;
        }
        
        const monthlyData = this.groupByMonth(data);
        const months = Object.keys(monthlyData).sort();
        
        if (months.length === 0) {
            return null;
        }
        
        const latestMonth = months[months.length - 1];
        const previousMonth = months.length > 1 ? months[months.length - 2] : null;
        
        const latestData = monthlyData[latestMonth];
        const previousData = previousMonth ? monthlyData[previousMonth] : null;
        
        const stats = {
            monthlyData,
            months,
            latestMonth,
            previousMonth,
            latestData,
            previousData,
            totalRecords: data.length,
            avgAmount: this.calculateAverage(data),
            largeTransactions: this.findLargeTransactions(data),
            categoryPercentages: this.calculateCategoryPercentages(latestData)
        };
        
        return stats;
    },
    
    groupByMonth(data) {
        const monthlyData = {};
        
        data.forEach(item => {
            const dateStr = item.日期;
            if (!dateStr) return;
            
            const monthKey = dateStr.substring(0, 7);
            
            if (!monthlyData[monthKey]) {
                monthlyData[monthKey] = {
                    total: 0,
                    categories: {},
                    items: []
                };
            }
            
            const amount = item.金额;
            monthlyData[monthKey].total += amount;
            monthlyData[monthKey].items.push(item);
            
            const category = item.分类;
            if (!monthlyData[monthKey].categories[category]) {
                monthlyData[monthKey].categories[category] = 0;
            }
            monthlyData[monthKey].categories[category] += amount;
        });
        
        return monthlyData;
    },
    
    calculateAverage(data) {
        if (data.length === 0) return 0;
        const total = data.reduce((sum, item) => sum + item.金额, 0);
        return total / data.length;
    },
    
    findLargeTransactions(data) {
        if (data.length === 0) return [];
        
        const avgAmount = this.calculateAverage(data);
        const threshold = avgAmount * 2;
        
        return data.filter(item => item.金额 > threshold)
            .sort((a, b) => b.金额 - a.金额);
    },
    
    calculateCategoryPercentages(monthlyData) {
        if (!monthlyData || !monthlyData.categories || monthlyData.total <= 0) {
            return {};
        }
        
        const percentages = {};
        Object.entries(monthlyData.categories).forEach(([category, amount]) => {
            percentages[category] = {
                amount,
                percentage: (amount / monthlyData.total * 100).toFixed(1)
            };
        });
        
        return percentages;
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = StatisticsCalculator;
}
