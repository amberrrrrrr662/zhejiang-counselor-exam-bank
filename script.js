
const questions = [
    {
        type: "单选题",
        question: "高校辅导员开展思想政治教育工作，应当坚持什么原则？",
        options: [
            "A. 以学生成绩为唯一标准",
            "B. 坚持育人为本、立德树人",
            "C. 以行政管理为主要目标",
            "D. 只关注学生日常事务"
        ],
        answer: ["B"],
        explanation: "高校辅导员工作应坚持育人为本、立德树人，促进学生全面发展。"
    },
    {
        type: "多选题",
        question: "高校辅导员日常工作可能涉及哪些内容？",
        options: [
            "A. 思想政治教育",
            "B. 学生党团建设",
            "C. 学生心理健康教育",
            "D. 学生奖助贷工作"
        ],
        answer: ["A", "B", "C", "D"],
        explanation: "以上均属于高校辅导员日常工作的重要内容。"
    },
    {
        type: "判断题",
        question: "高校辅导员应当关注学生的思想状况和成长发展。",
        options: [
            "A. 正确",
            "B. 错误"
        ],
        answer: ["A"],
        explanation: "关注学生思想状况和成长发展是辅导员工作的重要职责。"
    }
];

let currentIndex = 0;
let score = 0;

function checkAnswer(selected, correct) {
    return selected.length === correct.length &&
        selected.every(item => correct.includes(item));
}

console.log("辅导员考试题库已加载！");
console.log("当前题目数量：", questions.length);
