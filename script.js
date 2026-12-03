
// =================================
// 高校辅导员考试题库：第一版答题系统
// =================================

const questions = [
    {
        module: "思想政治教育",
        type: "单选题",
        question: "高校思想政治教育工作的根本任务是什么？",
        options: [
            "A. 提高学生考试成绩",
            "B. 立德树人",
            "C. 扩大学校招生规模",
            "D. 增加学生社团数量"
        ],
        answer: ["B"],
        explanation: "立德树人是教育的根本任务，高校思想政治教育应围绕培养德智体美劳全面发展的社会主义建设者和接班人展开。"
    },
    {
        module: "思想政治教育",
        type: "多选题",
        question: "高校思想政治教育工作应注重哪些方面？",
        options: [
            "A. 理想信念教育",
            "B. 爱国主义教育",
            "C. 道德品质培养",
            "D. 学生全面发展"
        ],
        answer: ["A", "B", "C", "D"],
        explanation: "理想信念、爱国主义、道德品质和全面发展都是高校思想政治教育的重要内容。"
    },
    {
        module: "高等教育学与心理学",
        type: "判断题",
        question: "大学生心理健康教育应坚持预防为主、教育为先的原则。",
        options: [
            "A. 正确",
            "B. 错误"
        ],
        answer: ["A"],
        explanation: "心理健康教育应注重日常教育、心理健康知识普及和风险预防，同时做好必要的支持与转介。"
    },
    {
        module: "辅导员职业能力与学生事务管理",
        type: "单选题",
        question: "面对学生突发心理危机，辅导员首先应当做什么？",
        options: [
            "A. 忽略学生的情绪",
            "B. 立即进行公开批评",
            "C. 及时评估风险并启动必要的支持和报告流程",
            "D. 让学生独自处理"
        ],
        answer: ["C"],
        explanation: "应优先关注学生安全，及时了解风险情况，按学校应急机制报告并联系专业力量，不能擅自作出专业诊断。"
    },
    {
        module: "教育法律法规",
        type: "判断题",
        question: "学生在校期间依法享有受教育权和其他合法权益。",
        options: [
            "A. 正确",
            "B. 错误"
        ],
        answer: ["A"],
        explanation: "学生依法享有受教育权以及法律法规规定的其他权利，学校应依法保障学生合法权益。"
    },
    {
        module: "浙江省情与综合知识",
        type: "单选题",
        question: "浙江省提出的共同富裕示范区建设，主要体现了哪一发展目标？",
        options: [
            "A. 只追求经济总量增长",
            "B. 推动高质量发展与共同富裕",
            "C. 只发展单一产业",
            "D. 限制区域交流"
        ],
        answer: ["B"],
        explanation: "浙江高质量发展建设共同富裕示范区，强调在高质量发展中促进共同富裕。"
    },
    {
        module: "时事政治",
        type: "多选题",
        question: "开展高校学生思想政治教育时，以下哪些方式有助于增强教育实效？",
        options: [
            "A. 理论学习与社会实践相结合",
            "B. 结合学生实际开展主题教育",
            "C. 只采用单向灌输方式",
            "D. 发挥榜样示范作用"
        ],
        answer: ["A", "B", "D"],
        explanation: "思想政治教育应注重理论联系实际、贴近学生和榜样引领，增强教育的针对性与实效性。"
    },
    {
        module: "辅导员职业能力与学生事务管理",
        type: "简答题",
        question: "简述高校辅导员在大学生日常思想政治教育中的主要职责。",
        referenceAnswer: "参考要点：1.开展思想理论教育和价值引领；2.做好党团和班级建设；3.开展学风建设；4.做好学生日常事务管理；5.开展心理健康教育与咨询辅导；6.做好网络思想政治教育；7.开展校园危机事件应对；8.做好职业规划与就业创业指导；9.开展理论和实践研究。",
        explanation: "本题主要考查高校辅导员的职业职责。作答时可以结合思想引领、组织建设、事务管理、发展指导和安全稳定等方面展开。"
    },
    {
        module: "高等教育学与心理学",
        type: "简答题",
        question: "简述辅导员开展大学生心理健康教育时应注意的基本原则。",
        referenceAnswer: "参考要点：1.坚持以学生为中心；2.尊重学生人格和隐私；3.注重预防与教育；4.关注个体差异；5.及时识别风险并做好转介；6.加强家校协同和专业支持。",
        explanation: "答题时要注意区分辅导员的教育支持职责与专业心理诊疗职责，遇到高风险情况应及时启动学校相关机制。"
    }
];

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answeredCount = 0;
let currentAnswered = false;

// 更新首页题目数量
document.getElementById("total-count").textContent =
    questions.length;

// 按知识模块开始练习
function startPractice(module) {
    const list = questions.filter(q => q.module === module);
    beginPractice(list, module);
}

// 按题型开始练习
function startType(type) {
    const list = questions.filter(q => q.type === type);
    beginPractice(list, type);
}

// 初始化练习
function beginPractice(list, title) {
    const area = document.getElementById("quiz-area");

    area.hidden = false;
    document.getElementById("quiz-title").textContent =
        title + " · 练习";

    currentQuestions = list;
    currentIndex = 0;
    score = 0;
    answeredCount = 0;

    if (list.length === 0) {
        document.getElementById("question-area").innerHTML =
            "<p>这个模块暂时还没有题目，我们后续会继续补充。</p>";
    } else {
        showQuestion();
    }

    area.scrollIntoView({ behavior: "smooth" });
}

// 显示题目
function showQuestion() {
    currentAnswered = false;

    const q = currentQuestions[currentIndex];
    const area = document.getElementById("question-area");

    let html = `
        <p>第 ${currentIndex + 1} 题 / 共 ${currentQuestions.length} 题</p>
        <p><strong>${q.type}</strong></p>
        <h3>${q.question}</h3>
    `;

    if (q.options) {
        const inputType = q.type === "多选题" ? "checkbox" : "radio";

        q.options.forEach(option => {
            const letter = option.substring(0, 1);

            html += `
                <label class="answer-option">
                    <input type="${inputType}"
                           name="answer"
                           value="${letter}">
                    ${option}
                </label>
            `;
        });

        html += `
            <button onclick="submitAnswer()">提交答案</button>
        `;
    } else {
        html += `
            <textarea id="short-answer"
                rows="6"
                placeholder="请在这里输入你的答案..."></textarea>
            <button onclick="showReference()">查看参考答案</button>
        `;
    }

    html += `<div id="feedback"></div>`;

    area.innerHTML = html;
}

// 提交客观题答案
function submitAnswer() {
    if (currentAnswered) return;

    const q = currentQuestions[currentIndex];

    const selected = Array.from(
        document.querySelectorAll('input[name="answer"]:checked')
    ).map(input => input.value);

    if (selected.length === 0) {
        alert("请先选择答案！");
        return;
    }

    currentAnswered = true;
    answeredCount++;

    const correct = selected.length === q.answer.length &&
        selected.every(item => q.answer.includes(item));

    if (correct) {
        score++;
    }

    let feedback = correct
        ? "<h3>回答正确！</h3>"
        : "<h3>回答错误，再记住这个考点。</h3>";

    feedback += `
        <p>正确答案：${q.answer.join("、")}</p>
        <p>解析：${q.explanation}</p>
        <button onclick="nextQuestion()">下一题</button>
    `;

    document.getElementById("feedback").innerHTML = feedback;

    document.querySelectorAll('input[name="answer"]').forEach(input => {
        input.disabled = true;
    });
}

// 显示简答题参考答案
function showReference() {
    if (currentAnswered) return;

    currentAnswered = true;
    answeredCount++;

    const q = currentQuestions[currentIndex];

    document.getElementById("feedback").innerHTML = `
        <h3>参考答案与答题要点</h3>
        <p>${q.referenceAnswer}</p>
        <p>解析：${q.explanation}</p>
        <p>请对照参考要点自行检查答案。</p>
        <button onclick="nextQuestion()">下一题</button>
    `;
}

// 下一题
function nextQuestion() {
    currentIndex++;

    if (currentIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// 练习结束
function showResult() {
    const area = document.getElementById("question-area");

    const objectiveQuestions = currentQuestions.filter(q => q.options);
    const accuracy = objectiveQuestions.length
        ? Math.round(score / objectiveQuestions.length * 100)
        : 0;

    area.innerHTML = `
        <h2>本次练习完成！</h2>
        <h3>客观题正确：${score} / ${objectiveQuestions.length}</h3>
        <h3>客观题正确率：${accuracy}%</h3>
        <p>已完成题目：${answeredCount} 道</p>
        <p>简答题请根据参考要点自行复核。</p>
        <button onclick="beginPractice(currentQuestions, '重新练习')">
            再练一次
        </button>
    `;
}
