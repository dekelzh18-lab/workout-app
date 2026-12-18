// כניסה ראשונה: דמות עומדת, מה האפליקציה עושה, וכפתור התחברות עם Google.
(function () {
  var ui = WA.ui, drawn = false;
  // הדמות העומדת (WA.standing) מוגדרת ב-anims.js.

  ui.$('w-signin').addEventListener('click', function () {
    WA.signIn().catch(function (e) {
      ui.toast('ההתחברות נכשלה: ' + ((e && (e.code || e.message)) || 'שגיאה'));
    });
  });

  WA.screens.welcome = {
    show: function () {
      if (drawn) return;
      drawn = true;
      WA.figure(ui.$('w-svg'), WA.standing, { view: 'front', autoplay: false, lite: true });
    }
  };
})();
