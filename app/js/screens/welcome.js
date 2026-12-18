// כניסה ראשונה: דמות עומדת, מה האפליקציה עושה, וכפתור התחברות עם Google.
(function () {
  var ui = WA.ui, drawn = false;
  var sq = WA.byId('squat');
  // דמות עומדת: השלד של הסקוואט, בתנוחת עמידה עם הידיים לצד הגוף.
  WA.standing = {
    id: 'stand', muscles: { primary: [], secondary: [], stabilizer: [] }, rig: sq.rig,
    poses: [{ foot: -30, shin: -90, thigh: -90, torso: 90, head: 90, upper: -88, fore: -86,
      lat: { knee: 11, elbow: 23, wrist: 24 }, hold: 1, move: 0.01 }]
  };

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
