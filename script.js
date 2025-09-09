// 研究生综合成绩计算器
class GradeCalculator {
    constructor() {
        this.initializeEventListeners();
        this.updateFormDisplay();
    }

    initializeEventListeners() {
        // 年级选择变化事件
        document.getElementById('gradeLevel').addEventListener('change', () => {
            this.updateFormDisplay();
        });

        // 添加课程按钮
        document.getElementById('addCourse').addEventListener('click', () => {
            this.addCourseItem();
        });

        // 计算按钮
        document.getElementById('calculate').addEventListener('click', () => {
            this.calculateScore();
        });

        // 重置按钮
        document.getElementById('reset').addEventListener('click', () => {
            this.resetForm();
        });
    }

    updateFormDisplay() {
        const gradeLevel = document.getElementById('gradeLevel').value;
        const courseSection = document.getElementById('courseSection');
        const thesisSection = document.getElementById('thesisSection');
        const courseResult = document.getElementById('courseResult');
        const thesisResult = document.getElementById('thesisResult');

        if (gradeLevel === 'grade2') {
            // 硕士二年级
            courseSection.style.display = 'block';
            thesisSection.style.display = 'none';
            courseResult.style.display = 'flex';
            thesisResult.style.display = 'none';
            courseSection.querySelector('h2').textContent = '课程成绩 (权重: 50%)';
        } else {
            // 硕士三年级
            courseSection.style.display = 'none';
            thesisSection.style.display = 'block';
            courseResult.style.display = 'none';
            thesisResult.style.display = 'flex';
        }
    }

    addCourseItem() {
        const container = document.querySelector('.course-container');
        const courseCount = container.querySelectorAll('.course-item').length;
        
        const courseItem = document.createElement('div');
        courseItem.className = 'course-item';
        courseItem.innerHTML = `
            <label>课程${courseCount + 1}：</label>
            <input type="text" class="course-name" placeholder="课程名称">
            <input type="number" class="course-score" placeholder="成绩" min="0" max="100" step="0.1">
            <input type="number" class="course-credit" placeholder="学分" min="0" step="0.5">
            <input type="number" class="course-max" placeholder="该课程最高分" min="0" max="100" step="0.1">
            <button type="button" class="remove-course" onclick="this.parentElement.remove()">删除</button>
        `;
        
        container.appendChild(courseItem);
    }

    calculateCourseScore() {
        const courseItems = document.querySelectorAll('.course-item');
        let totalWeightedScore = 0;
        let totalCredits = 0;
        let courseDetails = [];

        for (let item of courseItems) {
            const name = item.querySelector('.course-name').value;
            const score = parseFloat(item.querySelector('.course-score').value) || 0;
            const credit = parseFloat(item.querySelector('.course-credit').value) || 0;
            const maxScore = parseFloat(item.querySelector('.course-max').value) || 100;

            if (score > 0 && credit > 0) {
                let adjustedScore = score;
                
                // 英语成绩按40%计算
                if (name === '英语' || name.toLowerCase().includes('english')) {
                    adjustedScore = score * 0.4;
                }
                
                const normalizedScore = (adjustedScore * credit * 100) / maxScore;
                totalWeightedScore += normalizedScore;
                totalCredits += credit;
                
                courseDetails.push({
                    name,
                    score,
                    credit,
                    maxScore,
                    adjustedScore,
                    normalizedScore
                });
            }
        }

        const courseAverage = totalCredits > 0 ? totalWeightedScore / totalCredits : 0;
        return { courseAverage, courseDetails };
    }

    calculateResearchScore() {
        const topJournals = parseInt(document.getElementById('topJournals').value) || 0;
        const zone2Papers = parseInt(document.getElementById('zone2Papers').value) || 0;
        const zone34Papers = parseInt(document.getElementById('zone34Papers').value) || 0;
        const inventionPatents = parseInt(document.getElementById('inventionPatents').value) || 0;
        const eiJournals = parseInt(document.getElementById('eiJournals').value) || 0;
        const researchAwards = parseInt(document.getElementById('researchAwards').value) || 0;
        const researchProjects = parseInt(document.getElementById('researchProjects').value) || 0;

        const researchScore = 
            topJournals * 20 +
            zone2Papers * 12 +
            zone34Papers * 6 +
            inventionPatents * 6 +
            eiJournals * 3 +
            researchAwards * 3 +
            researchProjects * 3;

        const researchDetails = {
            topJournals: { count: topJournals, score: topJournals * 20 },
            zone2Papers: { count: zone2Papers, score: zone2Papers * 12 },
            zone34Papers: { count: zone34Papers, score: zone34Papers * 6 },
            inventionPatents: { count: inventionPatents, score: inventionPatents * 6 },
            eiJournals: { count: eiJournals, score: eiJournals * 3 },
            researchAwards: { count: researchAwards, score: researchAwards * 3 },
            researchProjects: { count: researchProjects, score: researchProjects * 3 },
            total: researchScore
        };

        return { researchScore, researchDetails };
    }

    calculatePoliticalScore() {
        const leadership = parseInt(document.getElementById('leadership').value) || 0;
        const activityScore = parseFloat(document.getElementById('activityScore').value) || 0;
        const otherHonors = parseInt(document.getElementById('otherHonors').value) || 0;

        const politicalScore = leadership + Math.min(activityScore, 5) + otherHonors;

        const politicalDetails = {
            leadership: { score: leadership },
            activityScore: { score: Math.min(activityScore, 5) },
            otherHonors: { score: otherHonors },
            total: politicalScore
        };

        return { politicalScore, politicalDetails };
    }

    calculateScore() {
        // 先进行输入验证
        const validationErrors = this.validateInputs();
        if (validationErrors.length > 0) {
            showMessage('请修正以下错误：\n' + validationErrors.join('\n'), 'error');
            return;
        }

        try {
            const gradeLevel = document.getElementById('gradeLevel').value;
            let finalScore = 0;
            let calculationDetails = '';

            // 计算科研成果
            const { researchScore, researchDetails } = this.calculateResearchScore();
            const researchMaxScore = parseFloat(document.getElementById('researchMaxScore').value) || 1;
            
            // 计算思想政治表现
            const { politicalScore, politicalDetails } = this.calculatePoliticalScore();
            const politicalMaxScore = parseFloat(document.getElementById('politicalMaxScore').value) || 1;

            if (gradeLevel === 'grade2') {
                // 硕士二年级计算
                const { courseAverage, courseDetails } = this.calculateCourseScore();
                const courseMaxScore = 100; // 假设课程最高分为100
                
                const Ascore = (courseAverage / courseMaxScore) * 0.5;
                const Bscore = (researchScore / researchMaxScore) * 0.35;
                const Cscore = (politicalScore / politicalMaxScore) * 0.15;
                
                finalScore = Ascore + Bscore + Cscore;
                
                calculationDetails = `硕士二年级计算方式：
课程积分 Ascore = (${courseAverage.toFixed(2)} / ${courseMaxScore}) × 0.5 = ${Ascore.toFixed(4)}
科研积分 Bscore = (${researchScore} / ${researchMaxScore}) × 0.35 = ${Bscore.toFixed(4)}
思想政治表现积分 Cscore = (${politicalScore} / ${politicalMaxScore}) × 0.15 = ${Cscore.toFixed(4)}

综合成绩 = ${Ascore.toFixed(4)} + ${Bscore.toFixed(4)} + ${Cscore.toFixed(4)} = ${finalScore.toFixed(4)}`;
                
                // 更新显示
                document.getElementById('courseScore').textContent = Ascore.toFixed(4);
                document.getElementById('researchScoreResult').textContent = Bscore.toFixed(4);
                document.getElementById('politicalScoreResult').textContent = Cscore.toFixed(4);
                
            } else {
                // 硕士三年级计算
                const thesisScore = parseFloat(document.getElementById('thesisScore').value) || 0;
                const thesisMaxScore = parseFloat(document.getElementById('thesisMaxScore').value) || 1;
                
                const Ascore = (researchScore / researchMaxScore) * 0.5;
                const Bscore = (thesisScore / thesisMaxScore) * 0.35;
                const Cscore = (politicalScore / politicalMaxScore) * 0.15;
                
                finalScore = Ascore + Bscore + Cscore;
                
                calculationDetails = `硕士三年级计算方式：
科研积分 Ascore = (${researchScore} / ${researchMaxScore}) × 0.5 = ${Ascore.toFixed(4)}
论文中期检查积分 Bscore = (${thesisScore} / ${thesisMaxScore}) × 0.35 = ${Bscore.toFixed(4)}
思想政治表现积分 Cscore = (${politicalScore} / ${politicalMaxScore}) × 0.15 = ${Cscore.toFixed(4)}

综合成绩 = ${Ascore.toFixed(4)} + ${Bscore.toFixed(4)} + ${Cscore.toFixed(4)} = ${finalScore.toFixed(4)}`;
                
                // 更新显示
                document.getElementById('thesisScoreResult').textContent = Bscore.toFixed(4);
                document.getElementById('researchScoreResult').textContent = Ascore.toFixed(4);
                document.getElementById('politicalScoreResult').textContent = Cscore.toFixed(4);
            }

            // 更新总分显示
            document.getElementById('totalScore').textContent = finalScore.toFixed(4);
            
            // 评定等级
            let ranking = '';
            if (finalScore >= 0.9) {
                ranking = '优秀';
            } else if (finalScore >= 0.8) {
                ranking = '良好';
            } else if (finalScore >= 0.7) {
                ranking = '中等';
            } else if (finalScore >= 0.6) {
                ranking = '及格';
            } else {
                ranking = '不及格';
            }
            
            document.getElementById('ranking').textContent = ranking;
            document.getElementById('calculationDetails').textContent = calculationDetails;
            
            // 显示结果区域
            document.getElementById('resultSection').style.display = 'block';
            
        } catch (error) {
            alert('计算过程中出现错误，请检查输入数据：' + error.message);
        }
    }

    resetForm() {
        // 重置所有输入字段
        const inputs = document.querySelectorAll('input[type="text"], input[type="number"]');
        inputs.forEach(input => {
            if (!input.readOnly) {
                input.value = '';
            }
        });
        
        // 重置选择框
        const selects = document.querySelectorAll('select');
        selects.forEach(select => {
            select.selectedIndex = 0;
        });
        
        // 隐藏结果区域
        document.getElementById('resultSection').style.display = 'none';
        
        // 重置课程列表到初始状态
        const courseContainer = document.querySelector('.course-container');
        const courseItems = courseContainer.querySelectorAll('.course-item');
        
        // 保留前3个课程项，删除其余的
        for (let i = 3; i < courseItems.length; i++) {
            courseItems[i].remove();
        }
        
        // 更新表单显示
        this.updateFormDisplay();
    }

    validateInputs() {
        const errors = [];
        const gradeLevel = document.getElementById('gradeLevel').value;
        
        // 验证必填字段
        const requiredFields = [
            { id: 'studentName', name: '姓名' },
            { id: 'studentId', name: '学号' }
        ];
        
        requiredFields.forEach(field => {
            const element = document.getElementById(field.id);
            if (!element.value.trim()) {
                errors.push(`${field.name}不能为空`);
                element.classList.add('error');
            } else {
                element.classList.remove('error');
            }
        });
        
        // 验证学号格式（假设为数字）
        const studentId = document.getElementById('studentId').value;
        if (studentId && !/^\d+$/.test(studentId)) {
            errors.push('学号格式不正确，应为纯数字');
            document.getElementById('studentId').classList.add('error');
        }
        
        // 验证课程成绩（仅硕士二年级）
        if (gradeLevel === 'grade2') {
            const courseItems = document.querySelectorAll('.course-item');
            let hasCourseData = false;
            
            courseItems.forEach((item, index) => {
                const name = item.querySelector('.course-name').value.trim();
                const score = item.querySelector('.course-score').value;
                const credit = item.querySelector('.course-credit').value;
                const maxScore = item.querySelector('.course-max').value;
                
                if (name || score || credit || maxScore) {
                    hasCourseData = true;
                    
                    if (!name) {
                        errors.push(`课程${index + 1}名称不能为空`);
                        item.querySelector('.course-name').classList.add('error');
                    }
                    
                    if (!score || parseFloat(score) < 0 || parseFloat(score) > 100) {
                        errors.push(`课程${index + 1}成绩应在0-100之间`);
                        item.querySelector('.course-score').classList.add('error');
                    }
                    
                    if (!credit || parseFloat(credit) <= 0) {
                        errors.push(`课程${index + 1}学分应大于0`);
                        item.querySelector('.course-credit').classList.add('error');
                    }
                    
                    if (!maxScore || parseFloat(maxScore) <= 0 || parseFloat(maxScore) > 100) {
                        errors.push(`课程${index + 1}最高分应在0-100之间`);
                        item.querySelector('.course-max').classList.add('error');
                    }
                    
                    if (score && maxScore && parseFloat(score) > parseFloat(maxScore)) {
                        errors.push(`课程${index + 1}成绩不能超过最高分`);
                        item.querySelector('.course-score').classList.add('error');
                    }
                }
            });
            
            if (!hasCourseData) {
                errors.push('请至少填写一门课程的完整信息');
            }
        }
        
        // 验证论文中期检查（仅硕士三年级）
        if (gradeLevel === 'grade3') {
            const thesisScore = document.getElementById('thesisScore').value;
            const thesisMaxScore = document.getElementById('thesisMaxScore').value;
            
            if (!thesisScore) {
                errors.push('论文中期检查分数不能为空');
                document.getElementById('thesisScore').classList.add('error');
            }
            
            if (!thesisMaxScore || parseFloat(thesisMaxScore) <= 0) {
                errors.push('论文中期检查最高分应大于0');
                document.getElementById('thesisMaxScore').classList.add('error');
            }
            
            if (thesisScore && thesisMaxScore && parseFloat(thesisScore) > parseFloat(thesisMaxScore)) {
                errors.push('论文中期检查分数不能超过最高分');
                document.getElementById('thesisScore').classList.add('error');
            }
        }
        
        // 验证最高分输入
        const maxScoreFields = [
            { id: 'researchMaxScore', name: '科研分最高分' },
            { id: 'politicalMaxScore', name: '思想政治表现分最高分' }
        ];
        
        maxScoreFields.forEach(field => {
            const element = document.getElementById(field.id);
            const value = parseFloat(element.value);
            
            if (!element.value || value <= 0) {
                errors.push(`${field.name}应大于0`);
                element.classList.add('error');
            } else {
                element.classList.remove('error');
            }
        });
        
        // 验证活动加分不超过5分
        const activityScore = parseFloat(document.getElementById('activityScore').value) || 0;
        if (activityScore > 5) {
            errors.push('活动加分最高不能超过5分');
            document.getElementById('activityScore').classList.add('error');
        }
        
        // 验证数值范围
        const numberFields = document.querySelectorAll('input[type="number"]');
        numberFields.forEach(field => {
            const value = parseFloat(field.value);
            const min = parseFloat(field.min);
            const max = parseFloat(field.max);
            
            if (field.value && (isNaN(value) || (min !== undefined && value < min) || (max !== undefined && value > max))) {
                if (!field.classList.contains('error')) {
                    errors.push(`${field.placeholder || field.name}数值不在有效范围内`);
                    field.classList.add('error');
                }
            } else if (!errors.some(error => error.includes(field.placeholder || field.name))) {
                field.classList.remove('error');
            }
        });
        
        return errors;
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new GradeCalculator();
});

// 添加一些实用函数
function formatNumber(num, decimals = 2) {
    return parseFloat(num).toFixed(decimals);
}

function showMessage(message, type = 'info') {
    // 创建消息提示
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    
    if (type === 'error') {
        messageDiv.style.background = '#e74c3c';
    } else if (type === 'success') {
        messageDiv.style.background = '#27ae60';
    } else {
        messageDiv.style.background = '#3498db';
    }
    
    document.body.appendChild(messageDiv);
    
    // 3秒后自动移除
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}