const messageInput = document.getElementById("messageInput");
const transformBtn = document.getElementById("transformBtn");
const againBtn = document.getElementById("againBtn");
const resultText = document.getElementById("resultText");
const resultBox = document.getElementById("resultBox");
const copyBtn = document.getElementById("copyBtn");
const imageBtn = document.getElementById("imageBtn");
const saveBtn = document.getElementById("saveBtn");
const historyList = document.getElementById("historyList");
const emailInput = document.getElementById("emailInput");
const emailBtn = document.getElementById("emailBtn");
const emailStatus = document.getElementById("emailStatus");
const streakText = document.getElementById("streakText");

let currentMode = "poetic";
let currentDepth = "soft";
let lastReflection = "";

document.querySelectorAll(".mode").forEach(function(button) {
  button.addEventListener("click", function() {
    document.querySelectorAll(".mode").forEach(function(btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    currentMode = button.getAttribute("data-mode");
  });
});

document.querySelectorAll(".depth").forEach(function(button) {
  button.addEventListener("click", function() {
    document.querySelectorAll(".depth").forEach(function(btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    currentDepth = button.getAttribute("data-depth");
  });
});

function analyzeText(text) {
  const lower = text.toLowerCase();
  const themes = [];

  if (
    lower.includes("miss") ||
    lower.includes("come back") ||
    lower.includes("need you") ||
    lower.includes("want you")
  ) {
    themes.push("longing");
  }

  if (
    lower.includes("hurt") ||
    lower.includes("pain") ||
    lower.includes("cry") ||
    lower.includes("broken") ||
    lower.includes("destroyed")
  ) {
    themes.push("hurt");
  }

  if (
    lower.includes("mad") ||
    lower.includes("angry") ||
    lower.includes("hate") ||
    lower.includes("pissed")
  ) {
    themes.push("anger");
  }

  if (
    lower.includes("love") ||
    lower.includes("care")
  ) {
    themes.push("love");
  }

  if (
    lower.includes("sorry") ||
    lower.includes("fault") ||
    lower.includes("apologize")
  ) {
    themes.push("guilt");
  }

  if (
    lower.includes("why") ||
    lower.includes("confused") ||
    lower.includes("understand")
  ) {
    themes.push("confusion");
  }

  if (
    lower.includes("always") ||
    lower.includes("never") ||
    lower.includes("again")
  ) {
    themes.push("pattern");
  }

  if (
    lower.includes("choose") ||
    lower.includes("matter") ||
    lower.includes("enough")
  ) {
    themes.push("worth");
  }

  if (
    lower.includes("tired") ||
    lower.includes("exhausted") ||
    lower.includes("done")
  ) {
    themes.push("burnout");
  }

  if (
    lower.includes("trust") ||
    lower.includes("lied") ||
    lower.includes("secret")
  ) {
    themes.push("trust");
  }

  if (
    lower.includes("leave") ||
    lower.includes("abandon") ||
    lower.includes("stay")
  ) {
    themes.push("abandonment");
  }

  if (
    lower.includes("explain") ||
    lower.includes("listen") ||
    lower.includes("hear me")
  ) {
    themes.push("unheard");
  }

  if (themes.length === 0) {
    themes.push("overwhelm");
  }

  return themes;
}

function makeReflection(text) {
  const themes = analyzeText(text);

  const readableThemes = {
    longing: "longing",
    hurt: "hurt",
    anger: "protective anger",
    love: "love",
    guilt: "guilt",
    confusion: "confusion",
    pattern: "a repeated pattern",
    worth: "self-worth",
    burnout: "emotional burnout",
    trust: "broken trust",
    abandonment: "fear of abandonment",
    unheard: "feeling unheard",
    overwhelm: "emotional overwhelm"
  };

  const insights = {
    longing:
      "There is a part of this message that is not just asking for contact. It is asking for reassurance that the connection still means something.",

    hurt:
      "The hurt here does not feel surface-level. It feels like something has been sitting inside you longer than you wanted to admit.",

    anger:
      "The anger in this message may be trying to protect the softer part of you that felt dismissed, unseen, or taken for granted.",

    love:
      "There is love here, but it does not feel simple. It feels tangled with exhaustion, fear, or the need to be met with more care.",

    guilt:
      "The guilt here may be asking for accountability, but it may also be tempting you to take on more responsibility than belongs to you.",

    confusion:
      "The confusion may be coming from mixed signals: what happened, what was said, and what you needed emotionally may not be lining up.",

    pattern:
      "The wording suggests this may not feel like an isolated moment. It may feel like something that has happened before, which makes the reaction stronger.",

    worth:
      "There is a self-worth thread here. Under the message may be the question: do I matter enough to be chosen, heard, or treated gently?",

    burnout:
      "This sounds like emotional fatigue. Not just sadness, but the exhaustion that comes from carrying the same ache for too long.",

    trust:
      "Broken trust changes the nervous system. This message may be trying to get certainty from a place that has already made you feel unsure.",

    abandonment:
      "There may be a fear underneath this that says: if they leave, dismiss me, or stop choosing me, what does that mean about my worth?",

    unheard:
      "This sounds like someone who has been trying to be understood for a while. The message may be carrying the weight of every time you felt unheard.",

    overwhelm:
      "This feels like emotional overload. The message may be less about perfect wording and more about needing relief."
  };

  const recommendations = {
    poetic: {
      soft:
        "Let the message stay here until the sharpest part of it softens. You can honor the feeling without giving it immediate access to the other person.",

      deep:
        "Before you send anything, ask what part of you is speaking: the wounded part, the hopeful part, the tired part, or the part that already knows the truth.",

      brutal:
        "The hardest truth may be this: if you need this message to finally make them understand you, you may be giving them power over your peace again."
    },

    grounded: {
      soft:
        "Wait ten minutes. Drink water. Read the message again. Then decide whether it asks for repair, a boundary, or silence.",

      deep:
        "Separate the facts from the emotional meaning. What happened is one layer. What it made you believe about yourself is the deeper layer.",

      brutal:
        "Do not send this if the real goal is to make them become emotionally safe in one paragraph. That is too much pressure for one message."
    },

    closure: {
      soft:
        "This can be a release instead of a delivery. You can let the words prove your feelings to you first.",

      deep:
        "Closure may mean accepting that the message is important, even if the person it is about cannot hold it with the care it deserves.",

      brutal:
        "Some messages are not meant to create connection. Some are meant to reveal where connection has already been missing."
    }
  };

  const themeList = themes.map(function(theme) {
    return readableThemes[theme];
  }).join(", ");

  const topInsights = themes.slice(0, 5).map(function(theme) {
    return "• " + insights[theme];
  }).join("\n\n");

  const endings = [
    "What am I hoping this message will finally prove, fix, or release?",
    "Am I trying to communicate, or am I trying to be rescued from the feeling?",
    "What would I need if I chose not to send this tonight?"
  ];

  const randomEnding =
    endings[Math.floor(Math.random() * endings.length)];

  return (
    "What I’m picking up from your words:\n\n" +
    themeList +
    "\n\n" +
    topInsights +
    "\n\nDeeper reflection:\n\n" +
    recommendations[currentMode][currentDepth] +
    "\n\nAsk yourself:\n“" +
    randomEnding +
    "”"
  );
}

function transformMessage() {
  const text = messageInput.value.trim();

  if (!text) {
    resultText.textContent =
      "Write something first. The mirror needs something to hold.";
    return;
  }

  resultBox.classList.add("glow");
  transformBtn.textContent = "Reading the feeling...";

  setTimeout(function() {
    lastReflection = makeReflection(text);
    resultText.textContent = lastReflection;

    transformBtn.textContent =
      "Transform the feeling ✦";

    setTimeout(function() {
      resultBox.classList.remove("glow");
    }, 700);

  }, 500);
}

transformBtn.addEventListener("click", transformMessage);

againBtn.addEventListener("click", transformMessage);

copyBtn.addEventListener("click", function() {
  const text = resultText.textContent.trim();

  if (
    !text ||
    text === "Your reflection will appear here..."
  ) {
    copyBtn.textContent = "Generate first";

    setTimeout(function() {
      copyBtn.textContent = "Copy ✦";
    }, 1200);

    return;
  }

  navigator.clipboard.writeText(text);

  copyBtn.textContent = "Copied ✦";

  setTimeout(function() {
    copyBtn.textContent = "Copy ✦";
  }, 1200);
});imageBtn.addEventListener("click", function() {
  const reflection = resultText.textContent.trim();

  if (!reflection || reflection === "Your reflection will appear here...") {
    imageBtn.textContent = "Generate first";

    setTimeout(function() {
      imageBtn.textContent = "Save Image ✦";
    }, 1200);

    return;
  }

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = 1080;
  canvas.height = 1350;

  const gradient = ctx.createLinearGradient(0, 0, 1080, 1350);
  gradient.addColorStop(0, "#120909");
  gradient.addColorStop(0.5, "#241010");
  gradient.addColorStop(1, "#050505");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255, 210, 200, 0.09)";
  ctx.beginPath();
  ctx.arc(850, 180, 280, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 210, 200, 0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(90, 90, 900, 1170);

  ctx.fillStyle = "#ffd0c4";
  ctx.font = "34px Georgia";
  ctx.fillText("SOFTCHAOS STUDIO", 120, 160);

  ctx.fillStyle = "#ffffff";
  ctx.font = "86px Georgia";
  ctx.fillText("Unsended", 120, 270);

  ctx.fillStyle = "#ffd0c4";
  ctx.font = "36px Georgia";
  ctx.fillText("✦", 120, 340);

  ctx.fillStyle = "#f8eee9";
  ctx.font = "38px Georgia";

  wrapText(ctx, reflection, 120, 450, 840, 56);

  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.font = "30px Georgia";
  ctx.fillText("Write. Reflect. Release.", 120, 1210);

  const link = document.createElement("a");
  link.download = "unsended-reflection.png";
  link.href = canvas.toDataURL("image/png");
  link.click();

  imageBtn.textContent = "Saved ✦";

  setTimeout(function() {
    imageBtn.textContent = "Save Image ✦";
  }, 1200);
});

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const paragraphs = text.split("\n");

  paragraphs.forEach(function(paragraph) {
    const words = paragraph.split(" ");
    let line = "";

    words.forEach(function(word) {
      const testLine = line + word + " ";
      const metrics = ctx.measureText(testLine);

      if (metrics.width > maxWidth && line !== "") {
        ctx.fillText(line, x, y);
        line = word + " ";
        y += lineHeight;
      } else {
        line = testLine;
      }
    });

    ctx.fillText(line, x, y);
    y += lineHeight * 1.35;
  });
}

saveBtn.addEventListener("click", function() {
  const reflection = resultText.textContent.trim();

  if (!reflection || reflection === "Your reflection will appear here...") {
    saveBtn.textContent = "Generate first";

    setTimeout(function() {
      saveBtn.textContent = "Save to History ✦";
    }, 1200);

    return;
  }

  const saved = JSON.parse(localStorage.getItem("unsendedHistory")) || [];

  saved.unshift({
    date: new Date().toLocaleString(),
    message: messageInput.value.trim(),
    reflection: reflection
  });

  localStorage.setItem("unsendedHistory", JSON.stringify(saved.slice(0, 5)));

  updateHistory();
  updateStreak();

  saveBtn.textContent = "Saved ✦";

  setTimeout(function() {
    saveBtn.textContent = "Save to History ✦";
  }, 1200);
});

function updateHistory() {
  const saved = JSON.parse(localStorage.getItem("unsendedHistory")) || [];

  if (saved.length === 0) {
    historyList.innerHTML = "<p class='notice'>No saved reflections yet.</p>";
    return;
  }

  historyList.innerHTML = saved.map(function(item) {
    return "<div class='history-item'><strong>" +
      item.date +
      "</strong><br>" +
      item.reflection.substring(0, 220) +
      "...</div>";
  }).join("");
}

function updateStreak() {
  const count = JSON.parse(localStorage.getItem("unsendedHistory") || "[]").length;
  streakText.textContent =
    "Night " + Math.max(count, 1) + " of releasing instead of reacting.";
}

emailBtn.addEventListener("click", function() {
  const email = emailInput.value.trim();

  if (!email.includes("@")) {
    emailStatus.textContent = "Enter a real email first.";
    return;
  }

  const emails = JSON.parse(localStorage.getItem("unsendedEmails")) || [];
  emails.push(email);
  localStorage.setItem("unsendedEmails", JSON.stringify(emails));

  emailStatus.textContent = "You’re on the early list ✦";
  emailInput.value = "";
});

updateHistory();
updateStreak();