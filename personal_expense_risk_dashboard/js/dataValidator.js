/**
 * DataValidator - 数据验证模块
 * 职责: CSV 解析、数据格式验证、错误收集
 */

const DataValidator = {
    REQUIRED_FIELDS: ['日期', '分类', '金额'],
    OPTIONAL_FIELDS: ['支付方式', '备注'],
    
    DATE_FORMATS: [
        /^\d{4}-\d{2}-\d{2}$/,
        /^\d{4}\/\d{2}\/\d{2}$/,
        /^\d{4}\.\d{2}\.\d{2}$/
    ],
    
    validateDate(dateStr) {
        if (!dateStr || typeof dateStr !== 'string') {
            return { valid: false, error: '日期不能为空' };
        }
        
        const trimmed = dateStr.trim();
        if (!trimmed) {
            return { valid: false, error: '日期不能为空' };
        }
        
        const validFormat = this.DATE_FORMATS.some(format => format.test(trimmed));
        if (!validFormat) {
            return { valid: false, error: `日期格式错误: "${trimmed}"，请使用 YYYY-MM-DD 格式` };
        }
        
        let normalizedDate = trimmed;
        if (trimmed.includes('/')) {
            normalizedDate = trimmed.replace(/\//g, '-');
        } else if (trimmed.includes('.')) {
            normalizedDate = trimmed.replace(/\./g, '-');
        }
        
        const [year, month, day] = normalizedDate.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        
        if (date.getFullYear() !== year || 
            date.getMonth() !== month - 1 || 
            date.getDate() !== day) {
            return { valid: false, error: `日期无效: "${trimmed}"，请检查年月日是否正确` };
        }
        
        if (year < 2000 || year > 2100) {
            return { valid: false, error: `日期年份超出范围: "${trimmed}"，请使用 2000-2100 年之间的日期` };
        }
        
        return { valid: true, value: normalizedDate };
    },
    
    validateCategory(categoryStr) {
        if (!categoryStr || typeof categoryStr !== 'string') {
            return { valid: false, error: '分类不能为空' };
        }
        
        const trimmed = categoryStr.trim();
        if (!trimmed) {
            return { valid: false, error: '分类不能为空' };
        }
        
        if (trimmed.length > 50) {
            return { valid: false, error: `分类名称过长: "${trimmed}"，最多支持 50 个字符` };
        }
        
        return { valid: true, value: trimmed };
    },
    
    validateAmount(amountStr) {
        if (amountStr === undefined || amountStr === null || amountStr === '') {
            return { valid: false, error: '金额不能为空' };
        }
        
        let amount = amountStr;
        if (typeof amount === 'string') {
            const trimmed = amount.trim();
            if (!trimmed) {
                return { valid: false, error: '金额不能为空' };
            }
            
            const cleaned = trimmed.replace(/[¥￥$,]/g, '');
            amount = parseFloat(cleaned);
        }
        
        if (isNaN(amount)) {
            return { valid: false, error: `金额格式错误: "${amountStr}"，请输入有效的数字` };
        }
        
        if (amount < 0) {
            return { valid: false, error: `金额不能为负数: ${amount}` };
        }
        
        if (!isFinite(amount)) {
            return { valid: false, error: `金额超出有效范围` };
        }
        
        return { valid: true, value: Math.round(amount * 100) / 100 };
    },
    
    validatePaymentMethod(paymentStr) {
        if (!paymentStr || typeof paymentStr !== 'string') {
            return { valid: true, value: '未知' };
        }
        
        const trimmed = paymentStr.trim();
        return { valid: true, value: trimmed || '未知' };
    },
    
    validateRemark(remarkStr) {
        if (!remarkStr || typeof remarkStr !== 'string') {
            return { valid: true, value: '' };
        }
        
        return { valid: true, value: remarkStr.trim() };
    },
    
    parseCSV(csvText) {
        const result = {
            validData: [],
            errors: [],
            totalRows: 0,
            validRows: 0,
            invalidRows: 0
        };
        
        if (!csvText || typeof csvText !== 'string') {
            result.errors.push({
                row: 0,
                field: '文件',
                error: '文件内容为空或格式无效'
            });
            return result;
        }
        
        const lines = csvText.trim().split(/\r?\n/);
        result.totalRows = lines.length - 1;
        
        if (lines.length < 2) {
            result.errors.push({
                row: 0,
                field: '文件',
                error: 'CSV 文件必须包含表头行和至少一条数据行'
            });
            return result;
        }
        
        const headerLine = lines[0];
        const headers = this.parseCSVLine(headerLine).map(h => h.trim());
        
        const missingFields = this.REQUIRED_FIELDS.filter(f => !headers.includes(f));
        if (missingFields.length > 0) {
            result.errors.push({
                row: 1,
                field: '表头',
                error: `缺少必要的字段: ${missingFields.join('、')}。表头必须包含: ${this.REQUIRED_FIELDS.join('、')}`
            });
            return result;
        }
        
        for (let i = 1; i < lines.length; i++) {
            const lineNumber = i + 1;
            const line = lines[i].trim();
            
            if (!line) {
                result.errors.push({
                    row: lineNumber,
                    field: '整行',
                    error: '行为空，已跳过'
                });
                continue;
            }
            
            const values = this.parseCSVLine(line);
            
            if (values.length < this.REQUIRED_FIELDS.length) {
                result.errors.push({
                    row: lineNumber,
                    field: '整行',
                    error: `列数不足。期望至少 ${this.REQUIRED_FIELDS.length} 列，实际 ${values.length} 列`
                });
                result.invalidRows++;
                continue;
            }
            
            const rowData = {};
            const rowErrors = [];
            
            headers.forEach((header, index) => {
                rowData[header] = values[index] || '';
            });
            
            const dateResult = this.validateDate(rowData['日期']);
            if (!dateResult.valid) {
                rowErrors.push({
                    row: lineNumber,
                    field: '日期',
                    error: dateResult.error
                });
            }
            
            const categoryResult = this.validateCategory(rowData['分类']);
            if (!categoryResult.valid) {
                rowErrors.push({
                    row: lineNumber,
                    field: '分类',
                    error: categoryResult.error
                });
            }
            
            const amountResult = this.validateAmount(rowData['金额']);
            if (!amountResult.valid) {
                rowErrors.push({
                    row: lineNumber,
                    field: '金额',
                    error: amountResult.error
                });
            }
            
            if (rowErrors.length > 0) {
                result.errors.push(...rowErrors);
                result.invalidRows++;
                continue;
            }
            
            const paymentResult = this.validatePaymentMethod(rowData['支付方式']);
            const remarkResult = this.validateRemark(rowData['备注']);
            
            result.validData.push({
                日期: dateResult.value,
                分类: categoryResult.value,
                金额: amountResult.value,
                支付方式: paymentResult.value,
                备注: remarkResult.value
            });
            result.validRows++;
        }
        
        return result;
    },
    
    parseCSVLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
            const char = line[i];
            const nextChar = line[i + 1];
            
            if (inQuotes) {
                if (char === '"' && nextChar === '"') {
                    current += '"';
                    i++;
                } else if (char === '"') {
                    inQuotes = false;
                } else {
                    current += char;
                }
            } else {
                if (char === '"') {
                    inQuotes = true;
                } else if (char === ',') {
                    result.push(current);
                    current = '';
                } else {
                    current += char;
                }
            }
        }
        
        result.push(current);
        return result;
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = DataValidator;
}
