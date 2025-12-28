const input = document.getElementById("ask");
const chat = document.getElementById("chat");

input.addEventListener("keypress", e => {
  if(e.key === "Enter"){
    const q = input.value.toLowerCase();
    let reply = "I'm skilled in Web, AI, and modern technologies.";

    if(q.includes("contact")) reply = "You can contact me via email or LinkedIn.";
    if(q.includes("project")) reply = "I've built AI assistants, apps, and portfolios.";
    if(q.includes("hire")) reply = "Yes! I'm open for opportunities 🚀";

    chat.textContent = reply;
    input.value = "";
  }
});
