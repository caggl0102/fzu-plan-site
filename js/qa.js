const chatWindow = document.getElementById("chatWindow");
const questionInput = document.getElementById("questionInput");
const sendBtn = document.getElementById("sendBtn");
const clearChatBtn = document.getElementById("clearChatBtn");
const questionButtons = document.querySelectorAll(".question-btn");

function createMessage(role, text, source = "") {
  const message = document.createElement("div");
  message.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "assistant" ? "AI" : "我";

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  const head = document.createElement("div");
  head.className = "bubble-head";
  head.textContent = role === "assistant" ? "智能助手" : "我的提问";

  const content = document.createElement("p");
  content.textContent = text;

  bubble.appendChild(head);
  bubble.appendChild(content);

  if (role === "assistant" && source) {
    const sourceText = document.createElement("div");
    sourceText.className = "source-text";
    sourceText.textContent = source;
    bubble.appendChild(sourceText);
  }

  message.appendChild(avatar);
  message.appendChild(bubble);

  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function normalizeText(text) {
  return text.trim().replace(/\s+/g, "");
}

function findBestAnswer(userQuestion) {
  const cleanQuestion = normalizeText(userQuestion);

  // 1. 先做完全匹配
  const exactMatch = qaData.find((item) => normalizeText(item.question) === cleanQuestion);
  if (exactMatch) return exactMatch;

  // 2. 再做关键词匹配
  let bestItem = null;
  let bestScore = 0;

  qaData.forEach((item) => {
    let score = 0;

    item.keywords.forEach((keyword) => {
      if (cleanQuestion.includes(normalizeText(keyword))) {
        score += 2;
      }
    });

    // 问题本身拆分辅助匹配
    const shortWords = item.question.replace(/[？?，。]/g, "").split("");
    shortWords.forEach((char) => {
      if (char && cleanQuestion.includes(char)) {
        score += 0.1;
      }
    });

    if (score > bestScore) {
      bestScore = score;
      bestItem = item;
    }
  });

  if (bestItem && bestScore >= 2) {
    return bestItem;
  }

  // 3. 没匹配到就返回默认答案
  return {
    answer:
      "当前演示版暂时没有匹配到这个问题的预设答案。你可以尝试提问这些方向：建设目标、培养模式、培养不足、三大交叉平台、保障措施、改革赋能方向。\n\n如果后续接入真实大模型或知识库，这里就可以升级为更灵活的智能问答。",
    source:
      "提示：这是前端演示版的兜底回复，用于比赛展示当前页面交互能力。"
  };
}

function sendQuestion(questionText) {
  const text = questionText.trim();
  if (!text) return;

  createMessage("user", text);

  const result = findBestAnswer(text);

  setTimeout(() => {
    createMessage("assistant", result.answer, result.source);
  }, 350);

  questionInput.value = "";
}

questionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const question = btn.dataset.question;
    sendQuestion(question);
  });
});

sendBtn.addEventListener("click", () => {
  sendQuestion(questionInput.value);
});

questionInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendQuestion(questionInput.value);
  }
});

clearChatBtn.addEventListener("click", () => {
  chatWindow.innerHTML = `
    <div class="message assistant">
      <div class="avatar">AI</div>
      <div class="bubble">
        <div class="bubble-head">
          <span>智能助手</span>
        </div>
        <p>
          你好！我是本项目的 AI 智能问答演示助手。
          你可以直接点击左侧推荐问题，也可以在下方输入框中自行提问。
        </p>
        <div class="welcome-tips">
          <span>可问方向：</span>
          <span class="tip-chip">建设目标</span>
          <span class="tip-chip">培养模式</span>
          <span class="tip-chip">三大平台</span>
          <span class="tip-chip">保障措施</span>
        </div>
      </div>
    </div>
  `;
});
