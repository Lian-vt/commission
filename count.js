/* 閲覧数の計測（GoatCounter）。
   CODE に登録したコードを入れると動きます。空なら何もしません。
   自分の端末を数えない：ページのURLの最後に ?own=1 を付けて1回開く（戻すときは ?own=0） */
(() => {
  const CODE = 'lianobata';
  const q = new URLSearchParams(location.search).get('own');
  let own = false;
  try {
    if (q === '1') localStorage.setItem('lian-own', '1');
    if (q === '0') localStorage.removeItem('lian-own');
    own = localStorage.getItem('lian-own') === '1';
  } catch (e) {}
  if (q === '1' || q === '0') {
    const d = document.createElement('div');
    d.textContent = own ? 'このブラウザからの閲覧は数えません' : 'このブラウザからの閲覧も数えます';
    d.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:999;background:#18181b;color:#fff;padding:14px;border-radius:8px;text-align:center;font-size:15px';
    document.body.append(d);
    setTimeout(() => d.remove(), 6000);
  }
  if (!CODE || own || location.hostname !== 'lian-vt.github.io') return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://' + CODE + '.goatcounter.com/count';
  document.body.append(s);
})();
