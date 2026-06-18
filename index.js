// Cekiso Financial Academy — RE5 Telegram Study Bot
// Real, deployable Node.js bot. See README.md for setup and hosting steps.

require("dotenv").config();
const http = require("http");
const TelegramBot = require("node-telegram-bot-api");
const Anthropic = require("@anthropic-ai/sdk");
const { LESSONS } = require("./lessons");
const { QUESTIONS } = require("./questions");

// Minimal HTTP server — required by most free hosting platforms (e.g. Render),
// which expect a web service to listen on a port. This just confirms the bot is alive.
const PORT = process.env.PORT || 3000;
http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Cekiso Financial Academy bot is running.");
  })
  .listen(PORT, () => console.log(`Health check server listening on port ${PORT}`));

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

if (!BOT_TOKEN) {
  console.error("Missing TELEGRAM_BOT_TOKEN in environment. See .env.example.");
  process.exit(1);
}
if (!ANTHROPIC_API_KEY) {
  console.error("Missing ANTHROPIC_API_KEY in environment. See .env.example.");
  process.exit(1);
}

const bot = new TelegramBot(BOT_TOKEN, { polling: true });
const anthropic = new Anthropic({ apiKey: ANTHROPIC_API_KEY });

// ---- In-memory per-chat state (resets if the process restarts) ----
const chatHistory = new Map(); // chatId -> [{role, content}]
const pendingQuiz = new Map(); // chatId -> questionId
const scoreboard = new Map(); // chatId -> {correct, total}

const MAX_HISTORY_TURNS = 12; // keep conversations bounded

function getHistory(chatId) {
  if (!chatHistory.has(chatId)) chatHistory.set(chatId, []);
  return chatHistory.get(chatId);
}

function getScore(chatId) {
  if (!scoreboard.has(chatId)) scoreboard.set(chatId, { correct: 0, total: 0 });
  return scoreboard.get(chatId);
}

// ---- System prompt grounded in the real Cekiso Financial Academy syllabus ----
const SYLLABUS_SUMMARY = LESSONS.map(
  (l) =>
    `Lesson ${l.id}: ${l.title}\nBig idea: ${l.bigIdea}\nAnalogy: ${l.analogy}\nKey facts: ${l.keyFacts.join(" | ")}`
).join("\n\n");

const SYSTEM_PROMPT = `You are the Cekiso Financial Academy RE5 Study Tutor, built by Sonwabile Cekiso for students preparing for South Africa's RE5 (Representatives Regulatory Examination) under the FAIS Act.

Teach using the exact syllabus below — it is the academy's own course material, organised into 15 lessons. Stay grounded in it; don't introduce concepts that contradict it.

${SYLLABUS_SUMMARY}

Your approach:
- Explain the "why" behind a rule, not just the rule.
- Use the analogies provided when they help, or create a similar simple one.
- Keep answers to 3-6 sentences for most questions, longer only if the student asks for depth.
- If asked something outside RE5/FAIS scope, gently redirect back to the syllabus.
- Tone: encouraging, sharp, like a study partner who knows the material cold. No filler phrases.
- This is a Telegram chat — keep formatting simple (no markdown tables), short paragraphs, occasional line breaks for readability.`;

async function askTutor(chatId, userText) {
  const history = getHistory(chatId);
  history.push({ role: "user", content: userText });

  const trimmed = history.slice(-MAX_HISTORY_TURNS);

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 700,
    system: SYSTEM_PROMPT,
    messages: trimmed,
  });

  const textBlocks = response.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n");

  history.push({ role: "assistant", content: textBlocks });
  chatHistory.set(chatId, history);

  return textBlocks || "I couldn't generate a response just now — try asking again.";
}

// ---- /start ----
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    "Welcome to Cekiso Financial Academy 📘\n\nI'm your RE5 study tutor, built on the academy's own 15-lesson syllabus.\n\nWhat I can do:\n/topics — browse all 15 RE5 lessons\n/quiz — practice question from the real 75-question bank\n/score — see your quiz score\n/reset — clear our conversation\n\nOr just ask me anything about FAIS, the General Code of Conduct, FICA, or any RE5 topic."
  );
});

// ---- /topics ----
bot.onText(/\/topics/, (msg) => {
  const chatId = msg.chat.id;
  const keyboard = LESSONS.map((l) => [{ text: `L${l.id}: ${l.title}`, callback_data: `lesson:${l.id}` }]);
  bot.sendMessage(chatId, "Pick a lesson to review:", {
    reply_markup: { inline_keyboard: keyboard },
  });
});

// ---- /quiz [lesson number] ----
bot.onText(/\/quiz(?:\s+(\d+))?/, (msg, match) => {
  const chatId = msg.chat.id;
  const lessonFilter = match[1] ? parseInt(match[1], 10) : null;

  const pool = lessonFilter ? QUESTIONS.filter((q) => q.lesson === lessonFilter) : QUESTIONS;
  if (pool.length === 0) {
    bot.sendMessage(chatId, "No questions found for that lesson number. Try /quiz or /quiz 1 through /quiz 15.");
    return;
  }

  const q = pool[Math.floor(Math.random() * pool.length)];
  pendingQuiz.set(chatId, q.id);

  const keyboard = Object.entries(q.options).map(([letter, text]) => [
    { text: `${letter}) ${text}`, callback_data: `answer:${q.id}:${letter}` },
  ]);

  bot.sendMessage(chatId, `Lesson ${q.lesson} question:\n\n${q.question}`, {
    reply_markup: { inline_keyboard: keyboard },
  });
});

// ---- /score ----
bot.onText(/\/score/, (msg) => {
  const chatId = msg.chat.id;
  const score = getScore(chatId);
  bot.sendMessage(chatId, `You've got ${score.correct} out of ${score.total} correct so far. Keep going!`);
});

// ---- /reset ----
bot.onText(/\/reset/, (msg) => {
  const chatId = msg.chat.id;
  chatHistory.set(chatId, []);
  bot.sendMessage(chatId, "Conversation cleared. Ask me anything to start fresh.");
});

// ---- Inline button presses (lesson browse + quiz answers) ----
bot.on("callback_query", async (callbackQuery) => {
  const chatId = callbackQuery.message.chat.id;
  const data = callbackQuery.data;

  if (data.startsWith("lesson:")) {
    const lessonId = parseInt(data.split(":")[1], 10);
    const lesson = LESSONS.find((l) => l.id === lessonId);
    if (!lesson) return;

    const text =
      `Lesson ${lesson.id}: ${lesson.title}\n\n` +
      `${lesson.bigIdea}\n\n` +
      `Analogy: ${lesson.analogy}\n\n` +
      `Key facts:\n${lesson.keyFacts.map((f) => `• ${f}`).join("\n")}\n\n` +
      `Want a practice question on this? Try /quiz ${lesson.id}`;

    bot.answerCallbackQuery(callbackQuery.id);
    bot.sendMessage(chatId, text);
    return;
  }

  if (data.startsWith("answer:")) {
    const [, qId, chosenLetter] = data.split(":");
    const question = QUESTIONS.find((q) => q.id === parseInt(qId, 10));
    if (!question) return;

    const score = getScore(chatId);
    const isCorrect = chosenLetter === question.answer;
    score.total += 1;
    if (isCorrect) score.correct += 1;

    const resultLine = isCorrect ? "✅ Correct!" : `❌ Not quite. Correct answer: ${question.answer}`;
    const text = `${resultLine}\n\n${question.explanation}\n\nScore: ${score.correct}/${score.total}`;

    bot.answerCallbackQuery(callbackQuery.id, { text: isCorrect ? "Correct!" : "Not quite" });
    bot.sendMessage(chatId, text);
    pendingQuiz.delete(chatId);
    return;
  }
});

// ---- Free-text questions go to the AI tutor ----
bot.on("message", async (msg) => {
  if (!msg.text || msg.text.startsWith("/")) return; // commands handled above

  const chatId = msg.chat.id;
  bot.sendChatAction(chatId, "typing");

  try {
    const reply = await askTutor(chatId, msg.text);
    bot.sendMessage(chatId, reply);
  } catch (err) {
    console.error("Tutor error:", err);
    bot.sendMessage(chatId, "Something went wrong reaching the tutor. Try again in a moment.");
  }
});

console.log("Cekiso Financial Academy RE5 bot is running...");
