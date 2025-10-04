/**
 * 青少年逻辑思维辩论工具 - JavaScript 核心逻辑
 * 功能：实现页面导航、年龄段选择、辩论流程控制、用户交互等
 */

// 全局变量
let currentAgeGroup = null;
let currentTopic = null;
let currentSide = null;
let debateInProgress = false;
let debateData = {
    proArguments: [],
    conArguments: []
};

// 年龄段对应的辩论难度配置
const ageDifficultyConfig = {
    '5-8': {
        difficulty: 'easy',
        aiResponseDelay: 2000,
        argumentComplexity: 'simple',
        maxArguments: 5
    },
    '9-12': {
        difficulty: 'medium',
        aiResponseDelay: 3000,
        argumentComplexity: 'medium',
        maxArguments: 8
    },
    '13-16': {
        difficulty: 'hard',
        aiResponseDelay: 4000,
        argumentComplexity: 'complex',
        maxArguments: 10
    }
};

// 辩论主题库（扩充版）
const debateTopics = {
    technology: {
        title: '科技是否让我们的生活更简单？',
        story: '从前有一个老人，他每天需要走很远的路去市场买菜。后来，他的孙子给他买了一辆电动车，老人的生活变得轻松多了。但是，有一天电动车坏了，老人发现自己已经忘记了如何走路去市场。这个故事让我们思考：科技到底是让我们的生活更简单，还是让我们变得更加依赖？',
        ageGroup: ['5-8', '9-12', '13-16'],
        category: 'technology',
        proPoints: [
            '科技让我们可以快速获取信息',
            '科技提高了工作效率',
            '科技让远距离沟通变得容易',
            '科技简化了日常生活任务',
            '科技可以帮助解决复杂问题',
            '科技为残障人士提供便利'
        ],
        conPoints: [
            '科技让我们过度依赖电子设备',
            '科技增加了信息过载',
            '科技带来了隐私安全问题',
            '科技减少了面对面交流',
            '科技可能导致就业机会减少',
            '科技产品更新换代太快，造成浪费'
        ]
    },
    environment: {
        title: '环境保护应该优先于经济发展吗吗？',
        story: '古代有一个村庄，村民们为了赚钱，砍光了周围的树木。结果，当雨季来临时，没有树木保持水土，村庄被洪水淹没了。这个故事告诉我们，忽视环境保护的经济发展，最终会付出更大的代价。',
        ageGroup: ['9-12', '13-16'],
        category: 'environment',
        proPoints: [
            '环境是人类生存的基础',
            '破坏环境会带来长期的负面影响',
            '可持续发展才是长远之计',
            '环境保护可以创造新的经济机会',
            '许多资源是不可再生的',
            '保护生物多样性对人类有益'
        ],
        conPoints: [
            '经济发展可以提高生活水平',
            '经济发展可以提供更多资源用于环保',
            '发展中国家需要经济发展来解决贫困',
            '技术进步可以同时解决发展和环保问题',
            '完全停止经济发展是不现实的',
            '合理规划可以平衡发展和环保'
        ]
    },
    learning: {
        title: '线上学习是否比线下学习更有效？',
        story: '小明和小红是好朋友，他们在不同的学校学习。小明的学校采用线上学习，小红的学校采用传统的线下学习。学期结束时，他们发现彼此都学到了很多知识，但学习方式和体验却完全不同。这让他们思考：到底哪种学习方式更有效？',
        ageGroup: ['5-8', '9-12', '13-16'],
        category: 'education',
        proPoints: [
            '线上学习更加灵活，可以随时随地学习',
            '线上学习资源丰富多样',
            '线上学习可以根据个人节奏调整',
            '线上学习节省通勤时间',
            '线上学习可以重复观看课程内容',
            '线上学习能接触到世界各地的优质教育资源'
        ],
        conPoints: [
            '线下学习有更好的互动和社交体验',
            '线下学习更容易集中注意力',
            '线下学习有老师直接指导',
            '线下学习可以更好地培养团队合作能力',
            '线下学习减少了电子设备的干扰',
            '线下学习更容易建立师生情感连接'
        ]
    },
    ai: {
        title: '人工智能会取代人类工作吗？',
        story: '在未来的工厂里，机器人已经取代了大部分工人的工作。但是，当工厂遇到复杂问题时，还是需要人类工程师来解决。这个故事让我们思考：人工智能虽然强大，但它真的能完全取代人类工作吗？',
        ageGroup: ['9-12', '13-16'],
        category: 'technology',
        proPoints: [
            'AI可以处理重复性劳动',
            'AI在某些领域比人类更高效',
            'AI可以降低人力成本',
            'AI可以完成危险环境中的工作',
            'AI不会疲劳，可以持续工作',
            'AI可以处理大量数据，发现人类难以察觉的规律'
        ],
        conPoints: [
            'AI缺乏创造力和情感理解',
            '人类可以适应新的工作需求',
            'AI需要人类设计和维护',
            '许多工作需要人类的判断和决策',
            'AI无法完全理解人类的价值观和情感',
            '新的技术也会创造新的工作机会'
        ]
    },
    reading: {
        title: '电子书是否会取代纸质书？',
        story: '从前，有一个热爱阅读的孩子，他的房间里堆满了各种各样的书籍。后来，他得到了一个电子书阅读器，可以存储成千上万本书。但是，他发现自己还是会怀念纸质书的触感和翻页的声音。这让我们思考：电子书真的会完全取代纸质书吗？',
        ageGroup: ['5-8', '9-12', '13-16'],
        category: 'culture',
        proPoints: [
            '电子书携带方便，可以存储大量书籍',
            '电子书节省纸张，更加环保',
            '电子书阅读体验可以个性化调整',
            '电子书查找内容更方便',
            '电子书价格通常更便宜',
            '电子书可以有多媒体内容'
        ],
        conPoints: [
            '纸质书有独特的阅读体验和触感',
            '纸质书没有电池问题，随时可以阅读',
            '纸质书更容易做笔记和标注',
            '纸质书收藏价值更高',
            '长时间看电子书对眼睛不好',
            '纸质书不会受到技术更新的影响'
        ]
    },
    pets: {
        title: '养宠物是否有助于孩子成长？',
        story: '有一个小男孩，他非常孤独，直到他的父母给他买了一只小狗。通过照顾小狗，小男孩学会了责任、关爱和同理心。这个故事告诉我们，养宠物可能对孩子的成长有积极影响。',
        ageGroup: ['5-8', '9-12'],
        category: 'life',
        proPoints: [
            '养宠物可以培养孩子的责任感',
            '养宠物可以陪伴孩子，减少孤独感',
            '养宠物可以教会孩子关爱生命',
            '养宠物有助于培养孩子的同理心',
            '养宠物可以增加户外活动时间',
            '养宠物可以帮助孩子学习生物知识'
        ],
        conPoints: [
            '养宠物需要花费时间和精力',
            '养宠物需要一定的经济支出',
            '宠物可能会传播疾病',
            '宠物可能会对家庭成员造成过敏',
            '宠物死亡可能会给孩子带来悲伤',
            '有些宠物可能会有攻击性'
        ]
    },
    competition: {
        title: '竞争是否有利于学习？',
        story: '在一个班级里，老师鼓励学生之间互相竞争。结果，有些学生因为压力过大而感到焦虑，而有些学生则因为竞争而更加努力学习。这个故事让我们思考：竞争到底是否有利于学习？',
        ageGroup: ['9-12', '13-16'],
        category: 'education',
        proPoints: [
            '竞争可以激发学习动力',
            '竞争可以帮助发现自己的不足',
            '竞争可以培养团队合作精神',
            '竞争可以提高学习效率',
            '竞争可以让学习更有挑战性',
            '竞争可以为未来的社会生活做准备'
        ],
        conPoints: [
            '过度竞争会带来压力和焦虑',
            '竞争可能导致同学之间关系紧张',
            '竞争可能让学生只关注分数而忽略学习本身',
            '每个人的学习节奏和能力不同，竞争不公平',
            '合作学习可能比竞争更有效',
            '过度竞争可能导致作弊等不良行为'
        ]
    },
    socialMedia: {
        title: '社交媒体对青少年成长利大于弊吗？',
        story: '有一个女孩，通过社交媒体认识了很多志同道合的朋友，开阔了眼界。但同时，她也因为比较自己和别人的生活而感到自卑。这个故事让我们思考：社交媒体对青少年的影响到底是利大于弊还是弊大于利？',
        ageGroup: ['13-16'],
        category: 'technology',
        proPoints: [
            '社交媒体可以扩大社交圈，认识更多朋友',
            '社交媒体可以获取各种信息和知识',
            '社交媒体是表达自我的平台',
            '社交媒体可以方便地与远方的朋友保持联系',
            '社交媒体可以组织和参与各种活动',
            '社交媒体可以培养数字素养'
        ],
        conPoints: [
            '过度使用社交媒体可能影响身体健康',
            '社交媒体可能导致网络欺凌',
            '社交媒体上的信息不一定真实可靠',
            '社交媒体可能导致注意力分散，影响学习',
            '社交媒体可能导致比较心理和自卑情绪',
            '社交媒体可能泄露个人隐私'
        ]
    },
    creativity: {
        title: '想象力比知识更重要吗？',
        story: '爱因斯坦曾经说过："想象力比知识更重要，因为知识是有限的，而想象力概括着世界上的一切，推动着进步，并且是知识进化的源泉。"这个名言让我们思考：想象力和知识，哪个对我们的成长更重要？',
        ageGroup: ['9-12', '13-16'],
        category: 'education',
        proPoints: [
            '想象力是创新的源泉',
            '想象力可以帮助解决复杂问题',
            '想象力让学习更加有趣',
            '想象力可以创造新的知识和技术',
            '想象力可以帮助理解抽象概念',
            '想象力是艺术创作的基础'
        ],
        conPoints: [
            '知识是想象力的基础',
            '没有知识的想象力可能不切实际',
            '知识可以帮助验证想象力的可行性',
            '知识是人类文明的积累',
            '学习知识是培养想象力的重要途径',
            '知识可以帮助我们更好地表达想象力'
        ]
    },
    sports: {
        title: '体育课是否应该成为考试科目？',
        story: '在一些学校，体育课只是可有可无的活动课，而在另一些学校，体育课则是重要的考试科目。这两种不同的做法，对学生的身体健康和全面发展产生了不同的影响。这个现象让我们思考：体育课是否应该成为考试科目？',
        ageGroup: ['5-8', '9-12', '13-16'],
        category: 'education',
        proPoints: [
            '考试可以提高学生对体育的重视',
            '考试可以确保学生达到基本的体能标准',
            '考试可以促进学生养成锻炼习惯',
            '考试可以全面评价学生的发展',
            '考试可以激励学生积极参与体育活动',
            '考试可以推动学校重视体育设施建设'
        ],
        conPoints: [
            '体育考试可能导致学生压力过大',
            '体育考试可能忽视个体差异',
            '体育考试可能让学生失去对运动的兴趣',
            '体育锻炼应该是出于兴趣而不是考试',
            '过度强调考试可能导致运动伤害',
            '体育考试可能不公平，因为天赋差异'
        ]
    }
};

// 页面加载完成后执行初始化
document.addEventListener('DOMContentLoaded', function() {
    initEventListeners();
    // 显示用户名输入模态框
showModal('username-modal', (name) => {
  if(name) localStorage.setItem('debateUsername', name);
});
});

/**
 * 初始化所有事件监听器
 */
function initEventListeners() {
    // 导航链接事件
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            showSection(targetId.substring(1));
        });
    });

    // 年龄段选择按钮事件
    document.querySelectorAll('.age-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.age-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentAgeGroup = this.getAttribute('data-age');
        });
    });

    // 开始辩论按钮事件
    document.getElementById('start-debate-btn').addEventListener('click', function() {
        if (!currentAgeGroup) {
            alert('请先选择年龄段');
            return;
        }
        showSection('topics');
    });

    // 语音输入按钮事件
    const voiceInputBtn = document.createElement('button');
    voiceInputBtn.id = 'voice-input-btn';
    voiceInputBtn.textContent = '语音输入';
    voiceInputBtn.classList.add('btn');
    document.getElementById('user-argument-container').appendChild(voiceInputBtn);
    voiceInputBtn.addEventListener('click', () => {
  showModal('permission-modal', async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      toggleVoiceInput();
    } catch (error) {
      showToast('麦克风权限未授予');
    }
  });
});

    // 当用户点击主题页面时，加载适合当前年龄段的主题
    document.getElementById('topics').addEventListener('click', function() {
        if (!currentAgeGroup) return;
        loadAgeAppropriateTopics();
    });
    
    // 添加选择立场的事件监听器
    document.getElementById('choose-pro').addEventListener('click', function() {
        userChooseSide('pro');
    });
    
    document.getElementById('choose-con').addEventListener('click', function() {
        userChooseSide('con');
    });

    // 自定义主题按钮事件
    document.getElementById('custom-topic-btn').addEventListener('click', function() {
        const customTopic = prompt('请输入您的自定义辩论主题：');
        if (customTopic) {
            // 这里可以添加自定义主题的处理逻辑
            alert('自定义主题功能正在开发中');
        }
    });

    // 提交论点按钮事件
    document.getElementById('submit-argument-btn').addEventListener('click', submitUserArgument);

    // 结束辩论按钮事件
    document.getElementById('end-debate-btn').addEventListener('click', endDebate);

    // 保存设置按钮事件
    document.getElementById('save-settings-btn').addEventListener('click', saveSettings);

    // 新辩论按钮事件
    document.getElementById('new-debate-btn').addEventListener('click', function() {
        resetDebate();
        showSection('topics');
    });

    // 返回首页按钮事件
    document.getElementById('back-home-btn').addEventListener('click', function() {
        resetDebate();
        showSection('home');
    });

    // 深色模式切换
    document.getElementById('dark-mode').addEventListener('change', toggleDarkMode);

    // 大字体切换
    document.getElementById('large-text').addEventListener('change', toggleLargeText);
}

/**
 * 显示指定的页面部分，隐藏其他部分
 * @param {string} sectionId - 要显示的部分ID
 */
function showSection(sectionId) {
    document.querySelectorAll('.main-content > section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(sectionId).classList.remove('hidden');
}

/**
 * 开始辩论
 * @param {string} topicId - 辩论主题ID
 */
function startDebate(topicId) {
    currentTopic = debateTopics[topicId];
    debateInProgress = true;
    debateData = {
        proArguments: [],
        conArguments: []
    };

    // 更新辩论界面信息
    document.getElementById('current-topic').textContent = currentTopic.title;
    document.getElementById('debate-age').textContent = `年龄段：${currentAgeGroup}`;
    
    // 显示主题相关的故事
    document.getElementById('topic-story').textContent = `背景故事：${currentTopic.story}`;
    document.getElementById('topic-story').classList.remove('hidden');

    // 清空之前的辩论内容
    document.querySelector('.pro-team .team-arguments').innerHTML = '';
    document.querySelector('.con-team .team-arguments').innerHTML = '';

    // 显示选择正反方的对话框
    document.getElementById('side-selection').classList.remove('hidden');
    document.getElementById('debate-content').classList.add('hidden');
    
    // 显示辩论界面
    showSection('debate');
}

/**
 * 用户选择立场后开始辩论
 * @param {string} side - 用户选择的立场
 */
function userChooseSide(side) {
    currentSide = side;
    document.getElementById('debate-side').textContent = `您的立场：${currentSide === 'pro' ? '正方' : '反方'}`;
    document.getElementById('side-selection').classList.add('hidden');
    document.getElementById('debate-content').classList.remove('hidden');
    
    // AI先发言，开始辩论
    setTimeout(() => {
        generateAIDebate(currentSide === 'pro' ? 'con' : 'pro'); // 对方AI先发言
    }, 1000);
}

/**
 * 生成AI辩论内容
 * @param {string} side - 立场（pro或con）
 */
function generateAIDebate(side) {
    if (!debateInProgress) return;
    // 根据角色设置语音参数
    const voiceConfig = {
        pitch: side === 'pro' ? 1.2 : 0.8,
        rate: side === 'pro' ? 1.1 : 0.9,
        voice: getCharacterVoice(side)
    };

    const points = side === 'pro' ? currentTopic.proPoints : currentTopic.conPoints;
    const existingArgs = side === 'pro' ? debateData.proArguments : debateData.conArguments;
    const availablePoints = points.filter(point => !existingArgs.includes(point));

    if (availablePoints.length === 0) return; // 没有新论点了

    // 随机选择一个论点
    const randomPoint = availablePoints[Math.floor(Math.random() * availablePoints.length)];
    
    // 添加到已有论点列表
    existingArgs.push(randomPoint);

    // 生成AI论点文本（根据年龄段调整复杂度）
    let aiArgument = '';
    const config = ageDifficultyConfig[currentAgeGroup];
    
    if (config.argumentComplexity === 'simple') {
        aiArgument = `${randomPoint}，我认为这很有道理。`;
    } else if (config.argumentComplexity === 'medium') {
        aiArgument = `${randomPoint}。例如，在日常生活中，我们经常可以看到这种情况发生。`;
    } else {
        aiArgument = `${randomPoint}。从长远来看，这将对社会发展产生深远影响。我们需要从多个角度思考这个问题，并寻找最佳解决方案。`;
    }

    // 显示AI论点
    const teamElement = side === 'pro' ? '.pro-team .team-arguments' : '.con-team .team-arguments';
    const aiMemberName = side === 'pro' ? 
        `AI助手${Math.floor(Math.random() * 2) + 1}` : 
        `AI对手${Math.floor(Math.random() * 3) + 1}`;
    
    addArgumentToUI(teamElement, aiMemberName, aiArgument);

    // 自动滚动到底部
    const argumentsContainer = document.querySelector(teamElement);
    argumentsContainer.scrollTop = argumentsContainer.scrollHeight;
}

/**
 * 提交用户论点
 */
function submitUserArgument() {
    const userArgumentText = document.getElementById('user-argument').value.trim();
    
    if (!userArgumentText) {
        alert('请输入您的论点');
        return;
    }

    if (!debateInProgress) return;

    // 显示用户论点
    const teamElement = currentSide === 'pro' ? '.pro-team .team-arguments' : '.con-team .team-arguments';
    addArgumentToUI(teamElement, '您', userArgumentText);

    // 添加到数据中
    if (currentSide === 'pro') {
        debateData.proArguments.push(userArgumentText);
    } else {
        debateData.conArguments.push(userArgumentText);
    }

    // 清空输入框
    document.getElementById('user-argument').value = '';

    // 检查是否达到最大论点数量
    const config = ageDifficultyConfig[currentAgeGroup];
    if (debateData.proArguments.length + debateData.conArguments.length >= config.maxArguments) {
        setTimeout(endDebate, 1000);
        return;
    }

    // AI回应
    setTimeout(() => {
        const oppositeSide = currentSide === 'pro' ? 'con' : 'pro';
        generateAIDebate(oppositeSide);
    }, config.aiResponseDelay);
}

/**
 * 将论点添加到UI
 * @param {string} containerSelector - 容器选择器
 * @param {string} author - 作者
 * @param {string} content - 论点内容
 */
function addArgumentToUI(containerSelector, author, content) {
    const container = document.querySelector(containerSelector);
    const argumentElement = document.createElement('div');
    argumentElement.classList.add('argument');
    
    argumentElement.innerHTML = `
        <div class="argument-author">${author}</div>
        <div class="argument-content">${content}</div>
        ${author !== '您' ? '<button class="text-to-speech-btn" data-text="' + content + '">🔊</button>' : ''}
    `;
    
    container.appendChild(argumentElement);
    
    // 如果是AI的发言，添加语音播放功能
    if (author !== '您') {
        const speechBtn = argumentElement.querySelector('.text-to-speech-btn');
        speechBtn.addEventListener('click', function() {
            const text = this.getAttribute('data-text');
            speakText(text);
        });
        
        // 自动播放AI的语音
        setTimeout(() => {
            speakText(content);
        }, 500);
    }
    
    // 自动滚动到底部
    container.scrollTop = container.scrollHeight;
}

/**
 * 开始语音输入
 */
// 增强版语音功能
const speechSynth = window.speechSynthesis;
const voices = {};

function loadVoices() {
    const allVoices = speechSynth.getVoices();
    voices.child = allVoices.find(v => v.name.includes('Microsoft Xiaoxiao'));
    voices.teen = allVoices.find(v => v.name.includes('Microsoft Yunyang'));
    voices.adult = allVoices.find(v => v.name.includes('Microsoft Kangkang'));
}

function getCharacterVoice(side) {
    const ageMap = {
        '5-8': 'child',
        '9-12': 'teen',
        '13-16': 'adult'
    };
    return voices[ageMap[currentAgeGroup]] || voices.teen;
}

function speakText(text, params) {
    const utterance = new SpeechSynthesisUtterance(text);
    Object.assign(utterance, {
        volume: 1,
        pitch: params.pitch || 1,
        rate: params.rate || 1,
        voice: params.voice
    });
    speechSynth.speak(utterance);
}

function toggleVoiceInput() {
    const btn = document.getElementById('voice-input-btn');
    if (!btn.classList.contains('recording')) {
        startVoiceRecognition();
        btn.classList.add('recording');
        document.getElementById('voice-status').classList.remove('hidden');
    } else {
        stopVoiceRecognition();
        btn.classList.remove('recording');
        document.getElementById('voice-status').classList.add('hidden');
    }
}

// 初始化语音引擎
speechSynth.addEventListener('voiceschanged', loadVoices);

/**
 * 将文本转换为语音输出
 * @param {string} text - 要转换为语音的文本
 */
function speakText(text) {
    if (!('speechSynthesis' in window)) {
        console.warn('您的浏览器不支持文本到语音转换功能');
        return;
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.volume = 1;
    utterance.rate = 1;
    utterance.pitch = 1;
    
    speechSynthesis.speak(utterance);
}

/**
 * 根据年龄段获取匹配的主题
 * @returns {Array} 匹配的主题ID数组
 */
function getTopicsByAgeGroup() {
    const matchedTopics = [];
    
    for (const topicId in debateTopics) {
        if (debateTopics[topicId].ageGroup.includes(currentAgeGroup)) {
            matchedTopics.push(topicId);
        }
    }
    
    return matchedTopics;
}

/**
 * 加载并显示适合当前年龄段的主题
 */
function loadAgeAppropriateTopics() {
    const topicsContainer = document.getElementById('topics-container');
    topicsContainer.innerHTML = '';
    
    const matchedTopics = getTopicsByAgeGroup();
    
    matchedTopics.forEach(topicId => {
        const topic = debateTopics[topicId];
        const topicElement = document.createElement('div');
        topicElement.classList.add('topic-card');
        
        topicElement.innerHTML = `
            <h3>${topic.title}</h3>
            <p class="topic-category">类别：${getCategoryName(topic.category)}</p>
            <button class="select-topic-btn" data-topic="${topicId}">选择这个主题</button>
        `;
        
        topicsContainer.appendChild(topicElement);
    });
    
    // 重新绑定事件监听器
    document.querySelectorAll('.select-topic-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const topicId = this.getAttribute('data-topic');
            startDebate(topicId);
        });
    });
}

/**
 * 获取类别的中文名称
 * @param {string} category - 类别的英文名称
 * @returns {string} 类别的中文名称
 */
function getCategoryName(category) {
    const categoryMap = {
        'technology': '科技',
        'environment': '环境',
        'education': '教育',
        'culture': '文化',
        'life': '生活',
        'art': '艺术'
    };
    
    return categoryMap[category] || category;
}

/**
 * 结束辩论并显示总结
 */
function endDebate() {
    debateInProgress = false;
    
    // 生成AI裁判总结
    generateJudgeSummary();
    
    // 显示总结页面
    showSection('summary');
}

/**
 * 生成AI裁判总结
 */
function generateJudgeSummary() {
    const summaryElement = document.getElementById('judge-summary');
    const pointsElement = document.getElementById('summary-points');
    const suggestionsElement = document.getElementById('suggestions');
    
    // 根据年龄段调整总结复杂度
    const config = ageDifficultyConfig[currentAgeGroup];
    let summary = '';
    let keyPoints = [];
    let suggestions = '';
    
    if (config.argumentComplexity === 'simple') {
        summary = `在这场关于"${currentTopic.title}"的辩论中，双方进行了精彩的思想交锋。正方的主要观点集中在${currentTopic.proPoints[0]}等方面，反方则强调了${currentTopic.conPoints[0]}等观点。整体来看，这场辩论展示了良好的逻辑推理和辩证思维能力。`;
        keyPoints = [
            '论点具有深度和广度',
            '能够运用逻辑推理支持观点',
            '展示了对复杂问题的理解能力',
            '能够挑战对方观点并提出反驳'
        ];
        suggestions = '为了进一步提升辩论能力，建议你：1）深入研究话题背景和相关事实；2）学习更多逻辑推理方法；3）练习快速组织和清晰表达观点的能力；4）培养倾听和理解对方观点的习惯。';
    } else if (config.argumentComplexity === 'medium') {
        summary = `在这场围绕"${currentTopic.title}"的辩论中，双方展开了深入的探讨。正方从${currentTopic.proPoints[0]}和${currentTopic.proPoints[1]}等多个角度进行了论证，反方则从${currentTopic.conPoints[0]}和${currentTopic.conPoints[1]}等方面提出了不同见解。双方都展现了良好的逻辑思维能力和表达能力。`;
        keyPoints = [
            '能够从多个角度分析问题',
            '逻辑推理清晰，论点有力',
            '能够引用具体例子支持观点',
            '能够有效反驳对方观点'
        ];
        suggestions = '为了进一步提升辩论能力，建议你：1）加强对相关知识的学习和积累；2）提高逻辑思维和批判性思考能力；3）练习更清晰、更有条理地表达观点；4）学会更好地倾听和理解对方的立场。';
    } else {
        summary = `这场关于"${currentTopic.title}"的辩论非常精彩，双方进行了深入而全面的探讨。正方提出了${currentTopic.proPoints[0]}、${currentTopic.proPoints[1]}等观点，并提供了充分的论据支持；反方则从${currentTopic.conPoints[0]}、${currentTopic.conPoints[1]}等角度进行了有力的反驳。整场辩论展现了高水平的逻辑思维和辩证分析能力。`;
        keyPoints = [
            '能够深入分析复杂问题的本质',
            '逻辑严密，论证充分',
            '能够灵活运用各种辩论技巧',
            '思维敏捷，反应迅速',
            '能够全面考虑问题的各个方面'
        ];
        suggestions = '为了进一步提升辩论能力，建议你：1）拓展知识面，加深对各种议题的理解；2）学习更多的逻辑推理方法和辩论技巧；3）提高批判性思维能力，学会质疑和验证；4）培养同理心，尝试从不同角度理解问题；5）练习在压力下清晰表达观点的能力。';
    }
    
    // 更新UI
    summaryElement.textContent = summary;
    
    // 添加关键点
    pointsElement.innerHTML = '';
    keyPoints.forEach(point => {
        const li = document.createElement('li');
        li.textContent = point;
        pointsElement.appendChild(li);
    });
    
    // 添加建议
    suggestionsElement.textContent = suggestions;
}

/**
 * 切换深色模式
 */
function toggleDarkMode() {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    
    // 更新深色模式样式
    if (isDarkMode) {
        document.body.style.backgroundColor = '#1a1a1a';
        document.body.style.color = '#f0f0f0';
        // 可以添加更多深色模式的样式切换
    } else {
        document.body.style.backgroundColor = '#f8f9fa';
        document.body.style.color = '#333';
        // 恢复默认样式
    }
}

/**
 * 切换大字体模式
 */
function toggleLargeText() {
    const isLargeText = document.body.classList.toggle('large-text');
    
    if (isLargeText) {
        document.body.style.fontSize = '1.2rem';
    } else {
        document.body.style.fontSize = '1rem';
    }
}

/**
 * 保存设置
 */
function saveSettings() {
    // 获取设置值
    const darkMode = document.getElementById('dark-mode').checked;
    const largeText = document.getElementById('large-text').checked;
    const aiOpponentCount = document.getElementById('ai-opponent-count').value;
    const aiTeammateCount = document.getElementById('ai-teammate-count').value;
    
    // 保存到本地存储
    localStorage.setItem('debate-tool-dark-mode', darkMode);
    localStorage.setItem('debate-tool-large-text', largeText);
    localStorage.setItem('debate-tool-ai-opponent-count', aiOpponentCount);
    localStorage.setItem('debate-tool-ai-teammate-count', aiTeammateCount);
    
    alert('设置已保存');
}
// 新增环境变量读取
// 环境变量改为前端安全加载方式
const ttsKey = localStorage.getItem('AZURE_TTS_KEY');
const region = localStorage.getItem('AZURE_REGION');
