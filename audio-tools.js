/* Música: comprime el MP3 en el navegador para que quepan varios minutos (misma lógica que el editor de páginas). */
(function () {
  var AUDIO_TARGET = 2000000;           // bytes finales (el servidor acepta ~2.1 MB)
  var AUDIO_IN_MAX = 30 * 1048576;      // peso maximo del archivo original
  var LAME_URL = 'https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js';
  function loadLame() {
    return new Promise(function (ok, fail) {
      if (window.lamejs) return ok();
      var s = document.createElement('script'); s.src = LAME_URL;
      s.onload = function () { window.lamejs ? ok() : fail(); }; s.onerror = fail;
      document.head.appendChild(s);
    });
  }
  function tick() { return new Promise(function (r) { setTimeout(r, 0); }); }
  function compressAudio(file, onProgress) {
    var RATE = 32000, KBPS = [96, 80, 64, 56, 48, 40, 32];
    return Promise.all([loadLame(), file.arrayBuffer()]).then(function (r) {
      var AC = window.AudioContext || window.webkitAudioContext, ctx;
      try { ctx = new AC({ sampleRate: RATE }); } catch (e) { ctx = new AC(); }
      return new Promise(function (ok, fail) { ctx.decodeAudioData(r[1], ok, fail); }).then(function (buf) {
        try { ctx.close(); } catch (e) {}
        var dur = buf.duration, kbps = 0;
        for (var i = 0; i < KBPS.length; i++) { if (KBPS[i] * 1000 / 8 * dur <= AUDIO_TARGET) { kbps = KBPS[i]; break; } }
        if (!kbps) { var max = Math.floor(AUDIO_TARGET / (32000 / 8) / 60 * 10) / 10; throw new Error('long:' + max); }
        /* a mono y a RATE (si el navegador no remuestreo) */
        var ch = buf.numberOfChannels, len = buf.length, src = buf.sampleRate, mono = new Float32Array(len);
        for (var c = 0; c < ch; c++) { var d = buf.getChannelData(c); for (var n = 0; n < len; n++) mono[n] += d[n] / ch; }
        var pcm;
        if (src === RATE) { pcm = mono; }
        else { var outLen = Math.floor(len * RATE / src); pcm = new Float32Array(outLen); var k = src / RATE;
          for (var o = 0; o < outLen; o++) { var pos = o * k, i0 = Math.floor(pos), f = pos - i0; pcm[o] = mono[i0] * (1 - f) + (mono[i0 + 1] != null ? mono[i0 + 1] : mono[i0]) * f; } }
        var i16 = new Int16Array(pcm.length);
        for (var j = 0; j < pcm.length; j++) { var v = Math.max(-1, Math.min(1, pcm[j])); i16[j] = v < 0 ? v * 32768 : v * 32767; }
        var enc = new lamejs.Mp3Encoder(1, RATE, kbps), parts = [], size = 0, B = 1152, pos2 = 0;
        function step() {
          var t0 = Date.now();
          while (pos2 < i16.length && Date.now() - t0 < 30) {
            var out = enc.encodeBuffer(i16.subarray(pos2, pos2 + B)); pos2 += B;
            if (out.length) { parts.push(new Int8Array(out)); size += out.length; }
          }
          if (onProgress) onProgress(Math.min(100, Math.round(pos2 / i16.length * 100)));
          if (pos2 < i16.length) return tick().then(step);
          var end = enc.flush(); if (end.length) { parts.push(new Int8Array(end)); size += end.length; }
          return new Blob(parts, { type: 'audio/mpeg' });
        }
        return tick().then(step);
      });
    });
  }


  window.LEAudio = {
    /* Abre el selector, comprime si hace falta y devuelve {data, name}. onProgress(texto) opcional. */
    pick: function (onProgress) {
      return new Promise(function (res, rej) {
        var i = document.createElement('input'); i.type = 'file'; i.accept = 'audio/mpeg,audio/mp3,audio/mp4,audio/aac,audio/ogg,audio/wav,.mp3,.m4a';
        i.onchange = function () {
          var file = i.files && i.files[0]; if (!file) return res(null);
          if (file.size > AUDIO_IN_MAX) return rej(new Error('Ese archivo pesa ' + (file.size / 1048576).toFixed(0) + ' MB. Elige uno de menos de 30 MB.'));
          function toData(blob, nm) {
            var r = new FileReader();
            r.onerror = function () { rej(new Error('No se pudo leer esa canción.')); };
            r.onload = function () {
              var d = String(r.result || '');
              if (!/^data:audio\//.test(d)) d = d.replace(/^data:[^;]*;/, 'data:audio/mpeg;');
              if (d.length > 2850 * 1024) return rej(new Error('La canción sigue pesando demasiado. Prueba con una más corta.'));
              res({ data: d, name: nm.slice(0, 60) });
            };
            r.readAsDataURL(blob);
          }
          if (file.size <= AUDIO_TARGET) { if (onProgress) onProgress('Cargando…'); return toData(file, file.name); }
          if (onProgress) onProgress('Comprimiendo… 0%');
          compressAudio(file, function (p) { if (onProgress) onProgress('Comprimiendo… ' + p + '%'); }).then(function (blob) {
            toData(blob, file.name.replace(/\.[^.]+$/, '') + '.mp3');
          }).catch(function (e) {
            var m = String(e && e.message || '');
            rej(new Error(m.indexOf('long:') === 0 ? 'Esa canción dura demasiado (máximo ~' + m.slice(5) + ' min). Recórtala o elige otra.' : 'No se pudo comprimir esa canción. Prueba con otro MP3 o revisa tu internet.'));
          });
        };
        i.click();
      });
    }
  };
})();
