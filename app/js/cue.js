// התראת מעבר במסך האימון: צפצוף והבהוב של כל המסך.
// באייפון אין רטט מאפליקציית ווב, ולכן ההבהוב מחליף אותו.
window.WA = window.WA || {};

(function () {
  var audio = null;

  function beep(times) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    audio = audio || new AC();
    audio.resume();
    for (var i = 0; i < (times || 2); i++) {
      var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.25;
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.4, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g); g.connect(audio.destination);
      o.start(t); o.stop(t + 0.2);
    }
    return true;
  }

  function flash() {
    var el = document.getElementById('flash');
    if (!el) return false;
    el.classList.remove('on');
    void el.offsetWidth;            // מאפס את האנימציה כדי שתרוץ שוב
    el.classList.add('on');
    return true;
  }

  function unlock() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audio = audio || new AC();
    audio.resume();
  }

  WA.cue = {
    unlock: unlock,
    beep: beep,
    flash: flash,
    transition: function () { return { beep: beep(2), flash: flash() }; }
  };
})();
