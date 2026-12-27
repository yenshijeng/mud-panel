/* 產生版面規則：node tools/build-rules.js */
const fs = require('fs');
const SRC = 'https://yenshijeng.github.io/mud-panel/loader/loader.js';
const boot = `<span hidden></span><img src="data:," alt="" style="display:none" onerror="this.onerror=null;window.MUD_LOADER=1;if(!window.MUDP&&!document.getElementById('mud-ld')){var s=document.createElement('script');s.id='mud-ld';s.src='${SRC}?v='+Math.floor(Date.now()/600000);s.onload=s.onerror=function(){s.remove()};document.head.appendChild(s)}">`;
fs.writeFileSync(__dirname + '/../loader/rules.json', JSON.stringify({ cardFormat: 'mmd', pageMode: 'classic', mountLayer: 'under', mountTrigger: '[[MUD_PANEL]]', rules: [{ id: 'mud-panel', name: '時空之門載入器', find: '[[MUD_PANEL]]', replace: boot, enabled: true }] }, null, 1));
