/**
 * ChartRenderer - 图表渲染模块
 * 职责: 负责渲染各类图表
 */

const ChartRenderer = {
    COLORS: [
        '#667eea', '#764ba2', '#f093fb', '#f5576c',
        '#4facfe', '#00f2fe', '#43e97b', '#38f9d7',
        '#fa709a', '#fee140', '#ff9a9e', '#a8edea'
    ],
    
    createPieChart(canvas, stats) {
        if (!canvas || !stats || typeof Chart === 'undefined') return null;
        
        const ctx = canvas.getContext('2d');
        const categories = Object.entries(stats.categoryPercentages || {});
        
        if (categories.length === 0) return null;
        
        return new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: categories.map(([cat]) => cat),
                datasets: [{
                    data: categories.map(([, data]) => parseFloat(data.percentage)),
                    backgroundColor: this.COLORS.slice(0, categories.length),
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            padding: 15,
                            font: { size: 12, family: 'system-ui' },
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        titleFont: { size: 14 },
                        bodyFont: { size: 13 },
                        callbacks: {
                            label: (context) => {
                                const category = categories[context.dataIndex][0];
                                const amount = categories[context.dataIndex][1].amount;
                                return [`${category}: ¥${amount.toFixed(2)}`, `占比: ${context.raw}%`];
                            }
                        }
                    }
                },
                cutout: '60%'
            }
        });
    },
    
    createBarChart(canvas, stats) {
        if (!canvas || !stats || typeof Chart === 'undefined') return null;
        
        const ctx = canvas.getContext('2d');
        
        if (!stats.months || stats.months.length === 0) return null;
        
        return new Chart(ctx, {
            type: 'bar',
            data: {
                labels: stats.months,
                datasets: [{
                    label: '月度支出 (元)',
                    data: stats.months.map(month => stats.monthlyData[month].total),
                    backgroundColor: this.COLORS[0],
                    borderRadius: 8,
                    borderSkipped: false,
                    hoverBackgroundColor: this.COLORS[1]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        callbacks: {
                            label: (context) => {
                                return `支出: ¥${context.raw.toFixed(2)}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        },
                        ticks: {
                            callback: (value) => '¥' + value,
                            font: { size: 11 }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: { size: 11 }
                        }
                    }
                }
            }
        });
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = ChartRenderer;
}
