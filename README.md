# 研究生综合成绩计算器

一个基于Web的研究生综合成绩计算工具，严格按照通信工程学院研究生奖学金评定标准开发。

## 功能特点

### 🎯 精确计算
- **硕士二年级**：课程积分(50%) + 科研积分(35%) + 思想政治表现积分(15%)
- **硕士三年级**：科研积分(50%) + 论文中期检查积分(35%) + 思想政治表现积分(15%)

### 📊 科研成果评分
- 顶级期刊论文：20分
- 中科院2区论文：12分
- 中科院3-4区论文：6分
- 发明专利授权：6分
- EI期刊论文：3分
- 科研获奖：3分
- 科研项目：3分
# 先移除错误的远程配置（如果有）
git remote remove origin

# 添加正确的远程仓库地址（替换为您的实际GitHub用户名）


# 推送代码
git branch -M main
git push -u origin main
### 🏆 思想政治表现评分
- 研究生会主席团：4分
- 研究生会部长：3分
- 研究生会副部长：2分
- 研究生会干事：1分
- 活动加分：最高5分
- 其他荣誉（无偿献血等）：1分

### ✨ 用户体验
- 🎨 现代化界面设计
- 📱 响应式布局，支持移动设备
- ⚡ 实时数据验证和错误提示
- 📋 详细的计算过程展示
- 🔄 动态表单切换

## 快速开始

### 在线访问
访问 [GitHub Pages](https://GoldenGYQ.github.io/grade-calculator) 直接使用

### 本地运行

1. 克隆项目
```bash
git clone https://github.com/yourusername/grade-calculator.git
cd grade-calculator
```

2. 启动本地服务器
```bash
# 使用Python
python -m http.server 8000

# 或使用Node.js
npx serve .

# 或使用PHP
php -S localhost:8000
```

3. 打开浏览器访问 `http://localhost:8000`

## 使用说明

1. **选择年级**：根据当前学习阶段选择硕士二年级或三年级
2. **填写基本信息**：输入姓名和学号
3. **录入成绩数据**：
   - 硕士二年级：填写课程成绩、学分和最高分
   - 硕士三年级：填写论文中期检查成绩
4. **科研成果**：根据实际情况填写各类科研成果数量
5. **思想政治表现**：选择担任职务和填写活动加分
6. **设置最高分**：输入科研分和思想政治表现分的最高分
7. **计算结果**：点击"计算成绩"按钮获取综合评分

## 技术栈

- **前端**：HTML5 + CSS3 + JavaScript (ES6+)
- **样式**：原生CSS，支持响应式设计
- **部署**：GitHub Pages / 任何静态文件服务器

## 项目结构

```
grade-calculator/
├── index.html          # 主页面
├── style.css           # 样式文件
├── script.js           # 计算逻辑
├── README.md           # 项目说明
└── 通信工程学院2024－2025学年研究生优秀奖学金、优秀研究生、优秀研究生干....pdf
```

## 计算公式

### 硕士二年级
```
综合成绩 = Ascore + Bscore + Cscore

其中：
Ascore = (课程加权平均分 / 课程最高分) × 0.5
Bscore = (科研成果总分 / 科研分最高分) × 0.35
Cscore = (思想政治表现总分 / 思想政治表现分最高分) × 0.15
```

### 硕士三年级
```
综合成绩 = Ascore + Bscore + Cscore

其中：
Ascore = (科研成果总分 / 科研分最高分) × 0.5
Bscore = (论文中期检查分 / 论文中期检查最高分) × 0.35
Cscore = (思想政治表现总分 / 思想政治表现分最高分) × 0.15
```

## 特殊说明

- 英语课程成绩按40%计算
- 活动加分最高不超过5分
- 系统会自动验证输入数据的合理性
- 支持动态添加课程项目

## 贡献指南

欢迎提交Issue和Pull Request来改进这个项目！

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 联系方式

如有问题或建议，请通过以下方式联系：

- 提交 [Issue](https://github.com/yourusername/grade-calculator/issues)
- 邮箱：your.email@example.com

---

⭐ 如果这个项目对你有帮助，请给它一个星标！