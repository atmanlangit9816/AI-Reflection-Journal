const BACKEND_URL = "http://localhost:3000/analyze";

const journalInput = document.getElementById("journalInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const statusMessage = document.getElementById("statusMessage");
const aiResult = document.getElementById("aiResult");

analyzeBtn.addEventListener("click", analyzeReflection);

async function analyzeReflection() {
  const reflection = journalInput.value.trim();

  if (!reflection) {
    statusMessage.textContent = "Please write your reflection first.";
    return;
  }

  analyzeBtn.disabled = true;
  analyzeBtn.textContent = "Analyzing...";
  statusMessage.textContent =
    "Please wait while the AI analyzes your reflection.";
  aiResult.textContent = "";

  try {
    const response = await fetch(BACKEND_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ reflection }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong with the request.");
    }

    aiResult.textContent = data.result;
    statusMessage.textContent = "Analysis complete.";
  } catch (error) {
    aiResult.textContent = "Sorry, the AI response could not be generated.";
    statusMessage.textContent = error.message;
  } finally {
    analyzeBtn.disabled = false;
    analyzeBtn.textContent = "Analyze Reflection";
  }
}
