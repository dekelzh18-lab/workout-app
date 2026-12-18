// החשבון: מצב ההתחברות, התחברות והתנתקות.
// WA.onUser(cb) נקרא עם המשתמש (או null) כשהמצב ידוע, ושוב בכל התחברות או התנתקות.
// WA.hasCloud אומר אם יש בכלל ענן (הגדרות Firebase). בלי ענן האפליקציה עובדת בלי חשבון ובלי שמירה.
window.WA = window.WA || {};

(function () {
  var cbs = [];
  var state = { known: false, user: null, cloud: null };

  WA.onUser = function (cb) { cbs.push(cb); if (state.known) cb(state.user); };
  WA.user = function () { return state.user; };
  WA.hasCloud = function () { return !!state.cloud; };

  // חייב להיקרא ישירות מתוך לחיצה, אחרת Safari חוסם את חלון ההתחברות.
  WA.signIn = function () {
    if (!state.cloud) return Promise.reject(new Error('אין חיבור לענן'));
    return state.cloud.signIn().catch(function (e) {
      var code = e && e.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return null;
      throw e;
    });
  };
  WA.signOut = function () { return state.cloud ? state.cloud.signOut() : Promise.resolve(); };

  function set(u) {
    state.known = true;
    state.user = u;
    cbs.forEach(function (cb) { cb(u); });
  }

  WA.cloudReady.then(function (c) {
    state.cloud = c;
    if (!c) { set(null); return; }
    c.onUser(set);
  });
})();
