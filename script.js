// Questions Data
const questions = [
    {
        question: '🎭 "蛇界春晚"开场了！作为一条蛇，你会...',
        options: [
            { text: '冲上舞台表演吞蛋杂技，展示真实技艺', scores: { E: 1, S: 1 } },
            { text: '组织所有蛇来一个即兴集体舞，创造美好瞬间', scores: { E: 1, N: 1 } },
            { text: '躲在观众席最后一排，默默吃着零食欣赏', scores: { I: 1, S: 1 } },
            { text: '在家构思明年的春晚创意，想象完美演出', scores: { I: 1, N: 1 } }
        ]
    },
    {
        question: '🦖 突然获得了穿越能力，可以穿越到任意时空！你选择...',
        options: [
            { text: '穿越到恐龙时代，研究霸王蛇的捕猎技巧', scores: { E: 1, T: 1 } },
            { text: '穿越到未来，结交来自各地的蛇朋友', scores: { E: 1, F: 1 } },
            { text: '穿越到未来的蛇形火星基地，独自享受科技生活', scores: { I: 1, T: 1 } },
            { text: '穿越到梦幻蛇界，感受纯真美好', scores: { I: 1, F: 1 } }
        ]
    },
    {
        question: '🐍 如果你长出了会说话的尾巴，你会...',
        options: [
            { text: '让尾巴当主持人，制定"双蛇脱口秀"演出计划', scores: { E: 1, J: 1 } },
            { text: '和尾巴即兴表演，看现场情况发挥', scores: { E: 1, P: 1 } },
            { text: '和尾巴进行深度哲学对话，系统探讨蛇生意义', scores: { I: 1, J: 1 } },
            { text: '随性聊天，想说什么说什么，不强求', scores: { I: 1, P: 1 } }
        ]
    },
    {
        question: '🔮 魔法蛇杖出现了！可以实现一个愿望，你选...',
        options: [
            { text: '永远吃不完的美食鼠（实实在在的快乐）', scores: { S: 1, T: 1 } },
            { text: '成为所有蛇的朋友，大家都喜欢你', scores: { S: 1, F: 1 } },
            { text: '预知未来的能力（想知道蛇类的终极命运）', scores: { N: 1, T: 1 } },
            { text: '实现所有蛇的梦想世界（没有天敌的乌托邦）', scores: { N: 1, F: 1 } }
        ]
    },
    {
        question: '✈️ 发现了一个平行宇宙入口，里面的蛇都会飞！你会...',
        options: [
            { text: '研究飞行的物理原理，制定训练计划系统学习', scores: { S: 1, J: 1 } },
            { text: '立刻跳进去，边飞边探索这个神奇世界', scores: { S: 1, P: 1 } },
            { text: '思考"会飞的蛇"对蛇类哲学的深远影响', scores: { N: 1, J: 1 } },
            { text: '沉浸在想象的美好中，随心体验飞行乐趣', scores: { N: 1, P: 1 } }
        ]
    },
    {
        question: '🌈 蜕皮季到了，新皮会出现什么神奇效果？',
        options: [
            { text: '变成迷彩花纹，制定狩猎计划高效捕猎', scores: { T: 1, J: 1 } },
            { text: '获得超级速度，随机应变抓住任何机会', scores: { T: 1, P: 1 } },
            { text: '发出治愈光芒，温柔地帮助受伤的蛇', scores: { F: 1, J: 1 } },
            { text: '发出彩虹光芒，自由地展示个性色彩', scores: { F: 1, P: 1 } }
        ]
    },
    {
        question: '🐍🐍 最好的蛇朋友被捕蛇器抓住了！你会...',
        options: [
            { text: '立刻召集其他蛇，一起分析救援方案', scores: { E: 1, S: 1 } },
            { text: '发动整个蛇界，用爱的力量感化人类', scores: { E: 1, N: 1 } },
            { text: '独自研究捕蛇器结构，冷静制定营救策略', scores: { I: 1, S: 1 } },
            { text: '默默思考生命的意义，陪伴它度过难关', scores: { I: 1, N: 1 } }
        ]
    },
    {
        question: '🏆 如果蛇界要评选"年度最佳蛇"，你会投票给...',
        options: [
            { text: '捕鼠数量最多的效率之王，值得公开表彰', scores: { E: 1, T: 1 } },
            { text: '总是陪伴孤独蛇的温暖天使，应该让大家都知道', scores: { E: 1, F: 1 } },
            { text: '默默守护蛇界的无名英雄，做好事不求赞扬', scores: { I: 1, T: 1 } },
            { text: '坚持理想的梦想家，内心的光辉最耀眼', scores: { I: 1, F: 1 } }
        ]
    },
    {
        question: '👽 外星人降临，想要学习蛇的智慧！你会教它们...',
        options: [
            { text: '如何用最少的力量缠住最大的猎物（实用课程）', scores: { E: 1, J: 1 } },
            { text: '即兴表演各种蛇类技能，现场教学', scores: { E: 1, P: 1 } },
            { text: '蛇族哲学的系统理论，分章节深入讲解', scores: { I: 1, J: 1 } },
            { text: '蛇族"慢生活"的艺术，随心体验就好', scores: { I: 1, P: 1 } }
        ]
    },
    {
        question: '☀️ 你发现了一个可以控制天气的蛇形神器！你会...',
        options: [
            { text: '制定季节计划，该下雨就下雨，该晴天就晴天', scores: { S: 1, T: 1 } },
            { text: '调节出最适合所有蛇生活的温度，大家都舒适', scores: { S: 1, F: 1 } },
            { text: '研究天气对蛇类进化的长期影响', scores: { N: 1, T: 1 } },
            { text: '创造梦幻天气场景，实现蛇们的想象', scores: { N: 1, F: 1 } }
        ]
    },
    {
        question: '🎪 突然可以听懂人类说话了！发现他们要举办"蛇类选美大赛"...',
        options: [
            { text: '立刻研究评判标准，制定完美参赛计划', scores: { S: 1, J: 1 } },
            { text: '直接冲上去，现场发挥展现真我', scores: { S: 1, P: 1 } },
            { text: '思考选美对蛇类社会的影响，写一篇深度分析', scores: { N: 1, J: 1 } },
            { text: '用独特方式诠释蛇之美，不按常理出牌', scores: { N: 1, P: 1 } }
        ]
    },
    {
        question: '🎫 获得了一张"蛇界时空穿梭票"，只能用一次！你会...',
        options: [
            { text: '提前三个月做好攻略，规划完美行程', scores: { T: 1, J: 1 } },
            { text: '到了再说，随机应变体验冒险', scores: { T: 1, P: 1 } },
            { text: '去见未来的蛇魂导师，学习人生智慧', scores: { F: 1, J: 1 } },
            { text: '跟随内心的感觉，去最让自己开心的地方', scores: { F: 1, P: 1 } }
        ]
    }
];

// Results Data - 16 Snake Personalities
const results = {
    'INTJ': {
        name: '策略蟒蛇',
        icon: '🐍🧠',
        description: '"我已经预判了你未来十年的蜕皮时间表。"',
        detail: '你是蛇界深谋远虑的智者，具有超凡的战略眼光和独立思考能力。你总是能看清事情的本质，制定出完美的长期计划。虽然你看起来有些高冷，但你的智慧让其他蛇由衷敬佩。',
        tags: ['深谋远虑', '独立', '战略眼光', '智者'],
        group: 'nt'
    },
    'INTP': {
        name: '智慧树蛇',
        icon: '🐍🌳',
        description: '"如果蛇可以弯曲时空，那是否意味着我们本来就无处不在？"',
        detail: '你是好奇心旺盛的理论家，总在思考那些其他蛇从未想过的问题。你的逻辑思维强大，灵活机智，喜欢探索各种可能性和理论框架。你是蛇界的哲学家兼科学家。',
        tags: ['好奇', '逻辑强', '灵活机智', '理论家'],
        group: 'nt'
    },
    'ENTJ': {
        name: '领袖眼镜蛇',
        icon: '🐍👑',
        description: '"跟着我，三个月称霸整个森林！"',
        detail: '你是天生的领导者，具有强大的执行力和野心。你果断、有组织能力，能够带领团队达成目标。在蛇界，你就是那个让所有人追随的CEO式领袖人物。',
        tags: ['果断', '领导力', '有野心', 'CEO'],
        group: 'nt'
    },
    'ENTP': {
        name: '创新响尾蛇',
        icon: '🐍💡',
        description: '"谁说响尾只能用来警告？我开发了52种用法！"',
        detail: '你是充满活力的发明家和创新者。你喜欢辩论和挑战，总能想出新颖的点子。你的热情和创造力感染着周围的每一条蛇，是蛇界的技术创新先锋。',
        tags: ['创新', '辩论家', '充满活力', '发明家'],
        group: 'nt'
    },
    'INFJ': {
        name: '神秘青蛇',
        icon: '🐍🔮',
        description: '"我透过你的鳞片看到了你灵魂的色彩。"',
        detail: '你拥有强大的洞察力和同理心，能够理解其他蛇内心深处的想法。你是理想主义者，总是希望让世界变得更美好。你温柔而神秘，是蛇界的天生心理学家。',
        tags: ['洞察力强', '理想主义', '温柔', '心理学家'],
        group: 'nf'
    },
    'INFP': {
        name: '梦幻奶蛇',
        icon: '🐍✨',
        description: '"如果每条蛇都能做自己喜欢的事，世界会多么美好~"',
        detail: '你是浪漫的梦想家，真诚而富有想象力。你内心有一个美好的理想世界，总是希望每条蛇都能追求自己的梦想。你的善良和纯粹让你成为蛇界的小太阳。',
        tags: ['浪漫', '真诚', '富有想象力', '梦想家'],
        group: 'nf'
    },
    'ENFJ': {
        name: '治愈黄金蛇',
        icon: '🐍💛',
        description: '"来，让我用鳞片温暖你受伤的心灵。"',
        detail: '你具有天生的魅力和同理心，总是能够鼓舞和帮助其他蛇。你是蛇界的治疗师，擅长发现他人的优点并帮助他们成长。你的正能量感染着周围的每一条蛇。',
        tags: ['魅力', '同理心', '鼓舞人心', '治疗师'],
        group: 'nf'
    },
    'ENFP': {
        name: '快乐玉米蛇',
        icon: '🐍🌈',
        description: '"哇！今天天气真好，我们去探索新的洞穴吧！"',
        detail: '你是热情洋溢的快乐源泉，总是充满创意和自由精神。你喜欢探索新事物，结交新朋友，是蛇界的社交达人。你的乐观和热情让每条蛇都喜欢你。',
        tags: ['热情', '创意', '自由精神', '快乐源泉'],
        group: 'nf'
    },
    'ISTJ': {
        name: '可靠王蛇',
        icon: '🐍📊',
        description: '"冬眠储备已完成98.5%，进度正常。"',
        detail: '你是务实、负责任的蛇界会计师。你做事井井有条，值得信赖，总是能够高效地完成任务。你是那种说到做到的蛇，其他蛇都非常依赖你的可靠性。',
        tags: ['负责', '务实', '值得信赖', '会计师'],
        group: 'sj'
    },
    'ISFJ': {
        name: '温暖球蟒',
        icon: '🐍💚',
        description: '"你需要一个拥抱吗？我可以缠成一个爱心形状。"',
        detail: '你是温柔的守护天使，总是照顾着周围的蛇。你忠诚、善良，喜欢默默付出而不求回报。你是那种会让其他蛇感到温暖和安心的存在。',
        tags: ['照顾他人', '忠诚', '温和', '守护天使'],
        group: 'sj'
    },
    'ESTJ': {
        name: '组织家蟒蛇',
        icon: '🐍📋',
        description: '"所有人听令！按队列长度排列，整队出发！"',
        detail: '你是高效、有条理的蛇界指挥官。你执行力强，喜欢组织和管理，能够让一切井然有序。你是那种能够带领团队高效达成目标的人物。',
        tags: ['高效', '有条理', '执行力强', '指挥官'],
        group: 'sj'
    },
    'ESFJ': {
        name: '守护棕蛇',
        icon: '🐍🏠',
        description: '"欢迎新邻居！让我给你介绍一下附近最好的晒太阳地点~"',
        detail: '你是社交达人兼关怀者，是蛇界的社区领袖。你热情好客，总是关心他人的需求，喜欢维护和谐的传统。你是那种让每条蛇都感到宾至如归的存在。',
        tags: ['社交', '关怀', '传统', '社区领袖'],
        group: 'sj'
    },
    'ISTP': {
        name: '灵巧绿蛇',
        icon: '🐍🔧',
        description: '"这个捕鼠器的结构很有趣，让我用三秒钟拆解一下。"',
        detail: '你是实际、冷静的技术宅，具有强大的动手能力。你适应力强，善于分析问题并找到解决方案。你是那种能够用最简单的方法解决复杂问题的蛇。',
        tags: ['实际', '适应力强', '冷静', '技术宅'],
        group: 'sp'
    },
    'ISFP': {
        name: '艺术彩虹蛇',
        icon: '🐍🎨',
        description: '"今天的蜕皮颜色特别美，我要即兴创作一幅鳞片画。"',
        detail: '你是敏感、艺术的艺术家，总是活在当下。你善于发现生活中的美，喜欢用自己的方式表达内心世界。你是蛇界最具审美和创意的艺术家。',
        tags: ['敏感', '艺术', '活在当下', '艺术家'],
        group: 'sp'
    },
    'ESTP': {
        name: '冒险黑蛇',
        icon: '🐍🎢',
        description: '"前面是悬崖？太棒了，正好测试我的滑翔能力！"',
        detail: '你是大胆、活力的行动派极限运动家。你喜欢冒险和挑战，总是充满激情地迎接每一个新体验。你是蛇界最勇敢、最追求刺激的存在。',
        tags: ['大胆', '活力', '行动派', '极限运动家'],
        group: 'sp'
    },
    'ESFP': {
        name: '表演红蛇',
        icon: '🐍⭐',
        description: '"看我看我！我会把身体扭成心形！"',
        detail: '你是热情、娱乐的蛇界明星，总是成为焦点。你喜欢表演和展示自己，能够用热情感染周围的每一条蛇。你是天生的娱乐家。',
        tags: ['热情', '娱乐', '吸引人', '明星'],
        group: 'sp'
    }
};

// Quiz State
let currentQuestion = 0;
let answers = [];
let scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

// DOM Elements
const welcomePage = document.getElementById('welcome-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');
const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const shareBtn = document.getElementById('share-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');

// Initialize
totalQuestionsSpan.textContent = questions.length;

// Event Listeners
startBtn.addEventListener('click', startQuiz);
prevBtn.addEventListener('click', previousQuestion);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);
shareBtn.addEventListener('click', shareResult);

// Functions
function startQuiz() {
    welcomePage.classList.remove('active');
    quizPage.classList.add('active');
    showQuestion(0);
}

function showQuestion(index) {
    const question = questions[index];
    questionText.textContent = question.question;

    // Clear previous options
    optionsContainer.innerHTML = '';

    // Create option buttons
    question.options.forEach((option, optionIndex) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option.text;

        // Check if this option was previously selected
        if (answers[index] === optionIndex) {
            button.classList.add('selected');
        }

        button.addEventListener('click', () => selectOption(index, optionIndex));
        optionsContainer.appendChild(button);
    });

    // Update progress
    const progress = ((index + 1) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    currentQuestionSpan.textContent = index + 1;

    // Update navigation buttons
    prevBtn.disabled = index === 0;
    nextBtn.disabled = answers[index] === undefined;
}

function selectOption(questionIndex, optionIndex) {
    answers[questionIndex] = optionIndex;

    // Update visual state
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach((btn, i) => {
        btn.classList.remove('selected');
        if (i === optionIndex) {
            btn.classList.add('selected');
        }
    });

    // Enable next button
    nextBtn.disabled = false;

    // Auto-advance to next question after a short delay
    setTimeout(() => {
        if (questionIndex < questions.length - 1) {
            nextQuestion();
        }
    }, 300);
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion(currentQuestion);
    }
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion(currentQuestion);
    } else {
        calculateResult();
    }
}

function calculateResult() {
    // Reset scores
    scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    // Calculate scores from answers
    answers.forEach((answerIndex, questionIndex) => {
        const selectedOption = questions[questionIndex].options[answerIndex];
        const optionScores = selectedOption.scores;

        for (const dimension in optionScores) {
            scores[dimension] += optionScores[dimension];
        }
    });

    // Determine personality type
    const personalityType =
        (scores.E >= scores.I ? 'E' : 'I') +
        (scores.S >= scores.N ? 'S' : 'N') +
        (scores.T >= scores.F ? 'T' : 'F') +
        (scores.J >= scores.P ? 'J' : 'P');

    showResult(personalityType);
}

function showResult(type) {
    const result = results[type];

    // Update result page
    document.getElementById('result-icon').textContent = result.icon;
    document.getElementById('result-title').textContent = result.name;
    document.getElementById('result-mbti').textContent = type;
    document.getElementById('result-description').innerHTML = `
        <strong style="font-size: 18px; display: block; margin-bottom: 12px; color: var(--primary-dark);">${result.description}</strong>
        ${result.detail}
    `;

    // Update tags
    const tagsContainer = document.getElementById('result-tags');
    tagsContainer.innerHTML = '';
    result.tags.forEach(tag => {
        const tagElement = document.createElement('span');
        tagElement.className = 'result-tag';
        tagElement.textContent = tag;
        tagsContainer.appendChild(tagElement);
    });

    // Update result card styling based on group
    const resultCard = document.querySelector('.result-card');
    resultCard.className = 'result-card snake-' + result.group;

    // Show result page
    quizPage.classList.remove('active');
    resultPage.classList.add('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function restartQuiz() {
    // Reset state
    currentQuestion = 0;
    answers = [];
    scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    // Reset progress
    progressBar.style.width = '0%';

    // Show welcome page
    resultPage.classList.remove('active');
    welcomePage.classList.add('active');
}

function shareResult() {
    const resultTitle = document.getElementById('result-title').textContent;
    const resultMBTI = document.getElementById('result-mbti').textContent;
    const resultDescription = document.getElementById('result-description').querySelector('strong').textContent;

    const shareText = `🐍 我的蛇性格是：${resultTitle} (${resultMBTI})\n\n${resultDescription}\n\n来测测你的蛇族灵魂吧！`;

    // Check if Web Share API is available
    if (navigator.share) {
        navigator.share({
            title: '蛇的性格测试',
            text: shareText,
            url: window.location.href
        }).catch(err => {
            console.log('Share failed:', err);
            copyToClipboard(shareText);
        });
    } else {
        // Fallback: copy to clipboard
        copyToClipboard(shareText);
    }
}

function copyToClipboard(text) {
    // Create a temporary textarea element
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();

    try {
        document.execCommand('copy');
        alert('结果已复制到剪贴板！\n\n' + text);
    } catch (err) {
        console.error('Failed to copy:', err);
        alert('复制失败，请手动截图分享');
    }

    document.body.removeChild(textarea);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!quizPage.classList.contains('active')) return;

    if (e.key === 'ArrowRight' && !nextBtn.disabled) {
        nextQuestion();
    } else if (e.key === 'ArrowLeft' && !prevBtn.disabled) {
        previousQuestion();
    } else if (e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        const buttons = optionsContainer.querySelectorAll('.option-btn');
        if (buttons[optionIndex]) {
            buttons[optionIndex].click();
        }
    }
});
