// 处理玩家用 Issue 提交的成绩，更新 leaderboard.json
const fs = require('fs');
const SALT = 'bc13-paper-plane', MIN = 150, MAX = 7200;
function h(str) { let x = 2166136261; for (let i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x.toString(36); }
const body = process.env.BODY || '', user = process.env.USER_LOGIN || '?';
let msg = '', ok = false;
try {
  const m = body.match(/BICHENG-SCORE\s+(\{[^\n]*\})/); if (!m) throw '没找到成绩数据';
  const d = JSON.parse(m[1]), t = +d.t, sp = d.sp;
  if (!Array.isArray(sp) || sp.length !== 11) throw '分段数据不完整';
  for (let i = 1; i < sp.length; i++) if (!(sp[i] > sp[i - 1])) throw '分段时间不对';
  if (Math.abs(sp[10] - t) > 0.11) throw '总时间对不上';
  if (!(t >= MIN && t <= MAX)) throw '时间超出合理范围';
  if (d.k !== h(SALT + d.t + '|' + sp.join(',') + '|' + d.at)) throw '校验没通过';
  const f = 'leaderboard.json', lb = JSON.parse(fs.readFileSync(f, 'utf8'));
  const old = lb.scores.find(s => s.name === user);
  if (old && old.t <= t) { msg = `收到！你之前的最好成绩 ${old.t}s 更快，榜单保持不变。`; }
  else {
    lb.scores = lb.scores.filter(s => s.name !== user); lb.scores.push({ name: user, t, at: new Date().toISOString() });
    lb.scores.sort((a, b) => a.t - b.t); lb.scores = lb.scores.slice(0, 100); lb.updated = new Date().toISOString();
    fs.writeFileSync(f, JSON.stringify(lb, null, 1) + '\n'); ok = true;
    const r = lb.scores.findIndex(s => s.name === user) + 1;
    msg = r ? `已上榜！用时 ${t}s，目前第 ${r} 名。一两分钟后游戏里的排行榜会更新。` : `收到，用时 ${t}s，这次没进前 100。`;
  }
} catch (e) { msg = '这条成绩没能收录：' + e + '。请在游戏通关后点「上全球榜」重新提交。'; }
fs.writeFileSync(process.env.GITHUB_OUTPUT || '/dev/null', `changed=${ok}\n`, { flag: 'a' });
fs.writeFileSync('reply.txt', msg);
console.log(msg);
