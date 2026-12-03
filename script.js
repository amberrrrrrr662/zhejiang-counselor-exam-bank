
// =================================
// 高校辅导员考试题库：第一版答题系统
// =================================
const questions = window.questionsBank || [];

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
} else {
    // 自动保存错题
    const wrongQuestions = JSON.parse(
        localStorage.getItem("wrongQuestions") || "[]"
    );

    // 避免重复收录
    const exists = wrongQuestions.some(
        item => JSON.stringify(item) === JSON.stringify(q)
    );

    if (!exists) {
        wrongQuestions.push(q);
        localStorage.setItem(
            "wrongQuestions",
            JSON.stringify(wrongQuestions)
        );
    }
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
