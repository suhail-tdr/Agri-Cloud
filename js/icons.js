(() => {
  const iconStyle = document.createElement('style');
  iconStyle.textContent = `
    .ui-icon {
      display: inline-block;
      width: 1em;
      height: 1em;
      margin: 0 0.18em;
      vertical-align: -0.125em;
      flex-shrink: 0;
    }
  `;
  document.head.appendChild(iconStyle);

  const iconMap = {
    '🌿': 'leaf', '🌾': 'wheat', '🌱': 'sprout', '🌳': 'trees', '☀️': 'sun', '☀': 'sun', '⛅': 'cloud-sun',
    '🌤️': 'cloud-sun', '🌤': 'cloud-sun', '🌦️': 'cloud-sun-rain', '🌦': 'cloud-sun-rain',
    '🌧️': 'cloud-rain', '🌧': 'cloud-rain', '⛈️': 'cloud-lightning', '⛈': 'cloud-lightning',
    '🌬️': 'wind', '🌬': 'wind', '🌪️': 'tornado', '🌪': 'tornado', '❄️': 'snowflake', '❄': 'snowflake',
    '☂️': 'umbrella', '☂': 'umbrella', '🔥': 'flame', '🌶️': 'pepper', '🌶': 'pepper',
    '🍅': 'tomato', '🫚': 'ginger', '🫛': 'bean', '🍋': 'citrus', '🍃': 'leaf', '🌻': 'flower-2',
    '💧': 'droplets', '☁️': 'cloud', '☁': 'cloud',
    '💦': 'droplets', '🚿': 'shower-head', '🛰️': 'satellite', '📡': 'radio', '📶': 'signal',
    '📊': 'chart-column', '📈': 'chart-line', '📉': 'chart-line', '📋': 'clipboard-list',
    '🗄️': 'database', '🗃️': 'archive', '🔑': 'key-round', '🔐': 'lock-keyhole', '🔒': 'lock',
    '👥': 'users', '👤': 'user', '🧑‍🌾': 'tractor', '🌐': 'globe', '💾': 'hard-drive',
    '💻': 'monitor', '🖥️': 'monitor', '🔔': 'bell', '🧠': 'cpu', '🔌': 'plug',
    '🔗': 'link', '🔋': 'battery-medium', '⚡': 'zap', '⚙️': 'settings', '🛠️': 'wrench',
    '🔧': 'wrench', '🔍': 'search', '🕵️': 'scan-eye', '👁️': 'eye', '🖱️': 'mouse-pointer-click',
    '🚪': 'log-out', '📧': 'mail', '📨': 'mail', '✉️': 'mail', '✉': 'mail', '📍': 'map-pin', '📞': 'phone',
    '📅': 'calendar-days', '🗓️': 'calendar', '⏰': 'clock', '⏱️': 'timer', '🏛️': 'landmark',
    '🏢': 'building-2', '☁️': 'cloud', '🔗': 'link', '📦': 'package', '📬': 'inbox',
    '📝': 'notebook-text', '✍️': 'pencil', '♻️': 'refresh-cw', '🧪': 'flask-conical',
    '⚗️': 'flask-conical', '🚨': 'siren', '⚠️': 'triangle-alert', '❌': 'circle-x', '✕': 'circle-x',
    '✅': 'circle-check', '✓': 'circle-check', '🛡️': 'shield-check', '🪤': 'mouse-pointer-click',
    '💊': 'pill', '💰': 'badge-dollar-sign', '💚': 'heart-pulse', '🤖': 'bot', '🚫': 'circle-slash', '⛔': 'shield-alert', '🖨️': 'printer', '🖨': 'printer',
    '⏻': 'power', '🌙': 'moon', '🌕': 'moon', '🚜': 'tractor', '🗺️': 'map', '📱': 'smartphone', '☀': 'sun', '⚠': 'triangle-alert',
    '🌡️': 'thermometer', '🥬': 'leaf', '🌽': 'wheat', '🥥': 'tree-palm', '🥜': 'bean',
    '🍌': 'banana', '🧅': 'sprout', '🌳': 'trees', '🫛': 'bean', '📄': 'file-text', '📑': 'files',
    '💬': 'message-circle', '👋': 'hand', '🧾': 'receipt-text', '🎯': 'crosshair', '🧭': 'compass',
    '🏠': 'house', '🎓': 'graduation-cap', '🛒': 'shopping-cart', '📤': 'upload', '📥': 'download',
    '★': 'star', '☆': 'star', '🧑': 'user', '🧑‍🌾': 'tractor', '👨‍🌾': 'tractor', '👩‍🌾': 'tractor',
    '🟢': 'circle', '🔴': 'circle', '🟡': 'circle', '🔁': 'repeat-2', '🔄': 'refresh-cw',
    '🐢': 'turtle', '🏆': 'trophy', '🧹': 'brush', '☎️': 'phone', '🧲': 'magnet', '🧑': 'user'
  };

  const emojiPattern = /(?:[\u{1F300}-\u{1FAFF}]\uFE0F?(?:\u200D[\u{1F300}-\u{1FAFF}]\uFE0F?)*)|[☀-⛿]/gu;

  function replaceEmojiText(root) {
    if (!root || root.nodeType === Node.TEXT_NODE) {
      if (!root || root.parentElement?.closest('script,style,noscript')) return;
      const parent = root.parentElement;
      const text = root.nodeValue;
      const cleanedText = text.replace(/[\uFE0E\uFE0F]/g, '');
      if (cleanedText !== text) {
        root.nodeValue = cleanedText;
      }
      if (!emojiPattern.test(cleanedText)) return;
      emojiPattern.lastIndex = 0;
      const fragment = document.createDocumentFragment();
      let lastIndex = 0;
      for (const match of cleanedText.matchAll(emojiPattern)) {
        fragment.append(document.createTextNode(cleanedText.slice(lastIndex, match.index)));
        const emoji = match[0];
        const normalized = emoji.replace(/[\uFE0E\uFE0F]/g, '');
        const icon = iconMap[emoji] || iconMap[normalized] || iconMap[normalized + '️'] || 'circle';
        const el = document.createElement('i');
        el.setAttribute('data-lucide', icon);
        el.setAttribute('aria-hidden', 'true');
        el.className = 'ui-icon';
        fragment.append(el);
        lastIndex = match.index + match[0].length;
      }
      fragment.append(document.createTextNode(cleanedText.slice(lastIndex)));
      parent.replaceChild(fragment, root);
      return;
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) nodes.push(node);
    nodes.forEach(replaceEmojiText);
  }

  function renderIcons() {
    replaceEmojiText(document.body);
    if (window.lucide) window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
  }

  function start() {
    if (!document.body) return;
    renderIcons();
    const observer = new MutationObserver(() => {
      clearTimeout(window.__agriIconTimer);
      window.__agriIconTimer = setTimeout(renderIcons, 50);
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
