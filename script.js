const messages = document.getElementById("messages");

const input = document.getElementById("userInput");

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

function addMessage(text, type) {
  const wrapper = document.createElement("div");

  wrapper.className = "message " + type;

  const bubble = document.createElement("div");

  bubble.className = "bubble";

  bubble.innerHTML = text.replace(/\n/g, "<br>");

  wrapper.appendChild(bubble);

  messages.appendChild(wrapper);

  messages.scrollTop = messages.scrollHeight;
}

function showTyping() {
  const div = document.createElement("div");

  div.className = "message bot";

  div.id = "typing";

  div.innerHTML = `


<div class="bubble typing">

<span class="dot"></span>

<span class="dot"></span>

<span class="dot"></span>

</div>
`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function hideTyping() {
  const typing = document.getElementById("typing");

  if (typing) {
    typing.remove();
  }
}
async function sendMessage() {
  const text = input.value.trim();

  if (!text) return;
  addMessage(text, "user");
  input.value = "";
  showTyping();
  try {
    const response = await fetch(
      "http://localhost:3000/chatbot",

      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mensagem: text,
        }),
      },
    );
    const data = await response.json();
    hideTyping();

    addMessage(data.respostaChat, "bot");
  } catch (error) {
    hideTyping();

    addMessage(
      "⚠️ Erro ao conectar com o serviço Azure.",

      "bot",
    );

    console.error(error);
  }
}

// --- INDICADOR REAL DE CONEXÃO COM O SERVIDOR ---
// Faz uma checagem na rota "/" do server.js (que responde
// 'Seja bem vindo ao servidor!') para saber se ele está de pé.

const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");

function setStatus(state) {
  // state: "online" | "offline" | "checking"
  statusDot.classList.remove("offline", "checking");

  if (state === "online") {
    statusText.textContent = "Online • Inteligência Artificial";
  } else if (state === "offline") {
    statusDot.classList.add("offline");
    statusText.textContent = "Offline • servidor indisponível";
  } else {
    statusDot.classList.add("checking");
    statusText.textContent = "Verificando conexão...";
  }
}

async function checkServerStatus() {
  try {
    const response = await fetch("http://localhost:3000/", {
      method: "GET",
    });

    setStatus(response.ok ? "online" : "offline");
  } catch (error) {
    setStatus("offline");
  }
}

// Verifica assim que a página carrega...
checkServerStatus();

// ...e depois fica checando periodicamente, a cada 15s.
setInterval(checkServerStatus, 15000);

// --- ALTERNÂNCIA DE TEMA CLARO/ESCURO ---
// Obs: o tema não é salvo entre sessões (sem localStorage),
// volta para o tema claro a cada vez que a página é aberta.

function toggleTheme() {
  document.body.classList.toggle("dark");
}