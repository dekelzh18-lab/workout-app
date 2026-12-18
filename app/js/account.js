// אזור החשבון בכותרת: "התחבר עם Google", או השם שלך ו"התנתק".
window.WA = window.WA || {};

(function () {
  var box = document.getElementById('account');
  var userCbs = [];
  WA.onUser = function (cb) { userCbs.push(cb); };

  function render(c) {
    if (!c) {
      box.innerHTML = '<span class="acc-note">בלי ענן</span>';
      return;
    }
    var u = c.user();
    if (u) {
      var name = (u.displayName || 'מחובר').split(' ')[0];
      box.innerHTML = '<span class="acc-name">' + name.replace(/[<>&]/g, '') + '</span>' +
        '<button type="button" class="acc-btn" id="acc-out">התנתק</button>';
      document.getElementById('acc-out').onclick = function () { c.signOut(); };
    } else {
      box.innerHTML = '<button type="button" class="acc-btn primary" id="acc-in">התחבר עם Google</button>';
      document.getElementById('acc-in').onclick = function () {
        c.signIn().catch(function (e) {
          var code = e && e.code;
          if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return;
          alert('ההתחברות נכשלה: ' + (code || (e && e.message) || ''));
        });
      };
    }
  }

  box.innerHTML = '<span class="acc-note">…</span>';
  WA.cloudReady.then(function (c) {
    if (!c) { render(null); userCbs.forEach(function (cb) { cb(null); }); return; }
    c.onUser(function (u) {
      render(c);
      userCbs.forEach(function (cb) { cb(u); });
    });
  });
})();
