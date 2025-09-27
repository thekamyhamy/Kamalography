// Chatbot logic for Kamalography
window.addEventListener('DOMContentLoaded', function() {
  var messages = document.getElementById('chatbot-messages');
  if (messages) {
    messages.innerHTML = '<div><b>Bot:</b> Hi! I\'m your virtual assistant. Ask me anything about Kamalography, services, or how to get in touch!</div>';
  }
});

function toggleChatbot() {
  var body = document.getElementById('chatbot-body');
  if (body.style.display === 'none') {
    body.style.display = 'block';
    setTimeout(function() {
      var messages = document.getElementById('chatbot-messages');
      messages.scrollTop = messages.scrollHeight;
    }, 100);
  } else {
    body.style.display = 'none';
  }
}

function sendChatbotMessage() {
  var input = document.getElementById('chatbot-input');
  var messages = document.getElementById('chatbot-messages');
  var typing = document.getElementById('chatbot-typing');
  var userMsg = input.value.trim();
  if (!userMsg) return;
  messages.innerHTML += '<div><b>You:</b> ' + escapeHtml(userMsg) + '</div>';
  input.value = '';
  messages.scrollTop = messages.scrollHeight;
  if (typing) typing.style.display = 'block';

  setTimeout(function() {
    var botReply = getBotReply(userMsg);
    messages.innerHTML += '<div><b>Bot:</b> ' + botReply + '</div>';
    messages.scrollTop = messages.scrollHeight;
    if (typing) typing.style.display = 'none';
  }, 700);
}

function getBotReply(msg) {
  msg = msg.toLowerCase();
  var responses = [];
  if (/hello|hi|hey|greetings/.test(msg)) {
    responses.push('Hello! How can I help you today?');
  }
  if (/price|cost|rate|charge/.test(msg)) {
    responses.push('For pricing, please visit the Contact page or send us a message. Rates vary by project.');
  }
  if (/portfolio|work|gallery|photos|pictures/.test(msg)) {
    responses.push('You can view my work in the <a href="gallery.html">Gallery</a> section.');
  }
  if (/contact|email|appointment|reach|phone|call/.test(msg)) {
    responses.push('You can contact me via the <a href="contact.html">Contact</a> page or email.');
  }
  if (/real\s?estate|house/.test(msg)) {
    responses.push('Check out my Real Estate photography <a href="realestate.html">here</a>.');
  }
  if (/portrait|headshot|family|graduation/.test(msg)) {
    responses.push('See my Portrait work <a href="portraits.html">here</a>.');
  }
  if (/event|wedding|party|program/.test(msg)) {
    responses.push('See my Event photography <a href="events.html">here</a>.');
  }
  if (/about|bio|background/.test(msg)) {
    responses.push('I am a passionate photographer and videographer with years of experience. Read more on the Home page and feel free to check out my instagram and linktree below!');
  }
  if (/drone|aerial/.test(msg)) {
    responses.push('Yes, I offer drone and aerial photography. Contact me for details!');
  }
  if (/video|videography/.test(msg)) {
    responses.push('I provide both photography and videography services.');
  }
  if (/location|where|area|serve/.test(msg)) {
    responses.push('I am based in Los Angelas and serve surrounding regions. Contact me for specifics!');
  }
    if (/experience/.test(msg)) {
    responses.push('Ive been in the industry for 6 years. For more details please contact me!');
  }
  if (/thank|thanks/.test(msg)) {
    responses.push('You\'re welcome! Let me know if you have more questions.');
  }
  if (responses.length === 0) {
    return 'Sorry, I can answer basic questions about the site and services. For more, please contact me! 😊';
  }
  return responses.join(' ');
}

// Predefine map and regex for escapeHtml to optimize performance
var escapeHtmlMap = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#039;'
};
var escapeHtmlRegex = /[&<>"']/g;

function escapeHtml(text) {
  return text.replace(escapeHtmlRegex, function(m) { return escapeHtmlMap[m]; });
}




