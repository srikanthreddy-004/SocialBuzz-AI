const form = document.getElementById('contentForm');
const topicInput = document.getElementById('topic');
const platformInput = document.getElementById('platform');
const toneInput = document.getElementById('tone');
const lengthInput = document.getElementById('length');
const hashtagsInput = document.getElementById('hashtags');
const emptyState = document.getElementById('emptyState');
const resultArea = document.getElementById('resultArea');
const loadingState = document.getElementById('loadingState');
const postOutput = document.getElementById('postOutput');
const platformTag = document.getElementById('platformTag');
const toast = document.getElementById('toast');

function makePost() {
  const topic = topicInput.value.trim();
  const platform = platformInput.value;
  const tone = toneInput.value.toLowerCase();
  const length = lengthInput.value;
  const cleanTopic = topic.replace(/[.!?]+$/, '');
  const opening = {
    Friendly: `Hey everyone! 👋 Let's talk about ${cleanTopic}.`,
    Professional: `A fresh perspective on ${cleanTopic}.`,
    Funny: `Plot twist: ${cleanTopic} might be more interesting than you think. 😄`,
    Inspirational: `Small ideas can create big change. Today, let's explore ${cleanTopic}. ✨`,
    Casual: `Okay, here's something worth sharing: ${cleanTopic}.`
  }[toneInput.value];
  const middle = length === 'Short'
    ? `Here's your reminder: start small, stay curious, and take one meaningful step today.`
    : length === 'Long'
    ? `The best way to make progress is to keep things simple, stay consistent, and learn as you go. Try one practical step, notice what works for you, and build from there. Share this with someone who would find it useful.`
    : `The key is to keep it simple, be consistent, and focus on what works for you. Start with one small step and build from there.`;
  const platformEnd = platform === 'LinkedIn'
    ? `What has your experience been? Share your thoughts in the comments.`
    : platform === 'X'
    ? `What's your take?`
    : `Save this post for later and share it with a friend who needs it! 💜`;
  let post = `${opening}\n\n${middle}\n\n${platformEnd}`;
  if (hashtagsInput.value === 'yes') {
    const words = cleanTopic.toLowerCase().match(/[a-z0-9]+/g) || [];
    const tags = [...new Set(words.filter(w => w.length > 3))].slice(0, 3);
    post += `\n\n#${tags.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' #')} #SocialBuzz`;
  }
  return post;
}

function generate() {
  if (!topicInput.value.trim()) {
    topicInput.focus();
    showToast('Please enter a topic first.');
    return;
  }
  emptyState.classList.add('hidden');
  resultArea.classList.add('hidden');
  loadingState.classList.remove('hidden');
  window.setTimeout(() => {
    postOutput.textContent = makePost();
    platformTag.textContent = platformInput.value.toUpperCase();
    loadingState.classList.add('hidden');
    resultArea.classList.remove('hidden');
  }, 650);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  generate();
});

document.getElementById('regenerateBtn').addEventListener('click', generate);
document.getElementById('copyBtn').addEventListener('click', async () => {
  const text = postOutput.innerText;
  try {
    await navigator.clipboard.writeText(text);
    showToast('Post copied to clipboard!');
  } catch {
    showToast('Copy is unavailable in this browser. Select the text to copy.');
  }
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2400);
}
