var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../home/sandbox/node_modules/eventemitter3/index.js
var require_eventemitter3 = __commonJS({
  "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
    "use strict";
    var has = Object.prototype.hasOwnProperty;
    var prefix = "~";
    function Events() {
    }
    if (Object.create) {
      Events.prototype = /* @__PURE__ */ Object.create(null);
      if (!new Events().__proto__) prefix = false;
    }
    function EE(fn, context, once) {
      this.fn = fn;
      this.context = context;
      this.once = once || false;
    }
    function addListener(emitter, event, fn, context, once) {
      if (typeof fn !== "function") {
        throw new TypeError("The listener must be a function");
      }
      var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
      if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
      else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
      else emitter._events[evt] = [emitter._events[evt], listener];
      return emitter;
    }
    function clearEvent(emitter, evt) {
      if (--emitter._eventsCount === 0) emitter._events = new Events();
      else delete emitter._events[evt];
    }
    function EventEmitter2() {
      this._events = new Events();
      this._eventsCount = 0;
    }
    EventEmitter2.prototype.eventNames = function eventNames() {
      var names = [], events, name;
      if (this._eventsCount === 0) return names;
      for (name in events = this._events) {
        if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
      }
      if (Object.getOwnPropertySymbols) {
        return names.concat(Object.getOwnPropertySymbols(events));
      }
      return names;
    };
    EventEmitter2.prototype.listeners = function listeners(event) {
      var evt = prefix ? prefix + event : event, handlers = this._events[evt];
      if (!handlers) return [];
      if (handlers.fn) return [handlers.fn];
      for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
        ee[i] = handlers[i].fn;
      }
      return ee;
    };
    EventEmitter2.prototype.listenerCount = function listenerCount(event) {
      var evt = prefix ? prefix + event : event, listeners = this._events[evt];
      if (!listeners) return 0;
      if (listeners.fn) return 1;
      return listeners.length;
    };
    EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
      var evt = prefix ? prefix + event : event;
      if (!this._events[evt]) return false;
      var listeners = this._events[evt], len = arguments.length, args, i;
      if (listeners.fn) {
        if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
        switch (len) {
          case 1:
            return listeners.fn.call(listeners.context), true;
          case 2:
            return listeners.fn.call(listeners.context, a1), true;
          case 3:
            return listeners.fn.call(listeners.context, a1, a2), true;
          case 4:
            return listeners.fn.call(listeners.context, a1, a2, a3), true;
          case 5:
            return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
          case 6:
            return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
        }
        for (i = 1, args = new Array(len - 1); i < len; i++) {
          args[i - 1] = arguments[i];
        }
        listeners.fn.apply(listeners.context, args);
      } else {
        var length = listeners.length, j;
        for (i = 0; i < length; i++) {
          if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
          switch (len) {
            case 1:
              listeners[i].fn.call(listeners[i].context);
              break;
            case 2:
              listeners[i].fn.call(listeners[i].context, a1);
              break;
            case 3:
              listeners[i].fn.call(listeners[i].context, a1, a2);
              break;
            case 4:
              listeners[i].fn.call(listeners[i].context, a1, a2, a3);
              break;
            default:
              if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                args[j - 1] = arguments[j];
              }
              listeners[i].fn.apply(listeners[i].context, args);
          }
        }
      }
      return true;
    };
    EventEmitter2.prototype.on = function on(event, fn, context) {
      return addListener(this, event, fn, context, false);
    };
    EventEmitter2.prototype.once = function once(event, fn, context) {
      return addListener(this, event, fn, context, true);
    };
    EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
      var evt = prefix ? prefix + event : event;
      if (!this._events[evt]) return this;
      if (!fn) {
        clearEvent(this, evt);
        return this;
      }
      var listeners = this._events[evt];
      if (listeners.fn) {
        if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
          clearEvent(this, evt);
        }
      } else {
        for (var i = 0, events = [], length = listeners.length; i < length; i++) {
          if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
            events.push(listeners[i]);
          }
        }
        if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
        else clearEvent(this, evt);
      }
      return this;
    };
    EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
      var evt;
      if (event) {
        evt = prefix ? prefix + event : event;
        if (this._events[evt]) clearEvent(this, evt);
      } else {
        this._events = new Events();
        this._eventsCount = 0;
      }
      return this;
    };
    EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
    EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
    EventEmitter2.prefixed = prefix;
    EventEmitter2.EventEmitter = EventEmitter2;
    if ("undefined" !== typeof module) {
      module.exports = EventEmitter2;
    }
  }
});

// ../home/sandbox/node_modules/howler/dist/howler.js
var require_howler = __commonJS({
  "../home/sandbox/node_modules/howler/dist/howler.js"(exports) {
    (function() {
      "use strict";
      var HowlerGlobal2 = function() {
        this.init();
      };
      HowlerGlobal2.prototype = {
        /**
         * Initialize the global Howler object.
         * @return {Howler}
         */
        init: function() {
          var self = this || Howler3;
          self._counter = 1e3;
          self._html5AudioPool = [];
          self.html5PoolSize = 10;
          self._codecs = {};
          self._howls = [];
          self._muted = false;
          self._volume = 1;
          self._canPlayEvent = "canplaythrough";
          self._navigator = typeof window !== "undefined" && window.navigator ? window.navigator : null;
          self.masterGain = null;
          self.noAudio = false;
          self.usingWebAudio = true;
          self.autoSuspend = true;
          self.ctx = null;
          self.autoUnlock = true;
          self._setup();
          return self;
        },
        /**
         * Get/set the global volume for all sounds.
         * @param  {Float} vol Volume from 0.0 to 1.0.
         * @return {Howler/Float}     Returns self or current volume.
         */
        volume: function(vol) {
          var self = this || Howler3;
          vol = parseFloat(vol);
          if (!self.ctx) {
            setupAudioContext();
          }
          if (typeof vol !== "undefined" && vol >= 0 && vol <= 1) {
            self._volume = vol;
            if (self._muted) {
              return self;
            }
            if (self.usingWebAudio) {
              self.masterGain.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
            }
            for (var i = 0; i < self._howls.length; i++) {
              if (!self._howls[i]._webAudio) {
                var ids = self._howls[i]._getSoundIds();
                for (var j = 0; j < ids.length; j++) {
                  var sound = self._howls[i]._soundById(ids[j]);
                  if (sound && sound._node) {
                    sound._node.volume = sound._volume * vol;
                  }
                }
              }
            }
            return self;
          }
          return self._volume;
        },
        /**
         * Handle muting and unmuting globally.
         * @param  {Boolean} muted Is muted or not.
         */
        mute: function(muted) {
          var self = this || Howler3;
          if (!self.ctx) {
            setupAudioContext();
          }
          self._muted = muted;
          if (self.usingWebAudio) {
            self.masterGain.gain.setValueAtTime(muted ? 0 : self._volume, Howler3.ctx.currentTime);
          }
          for (var i = 0; i < self._howls.length; i++) {
            if (!self._howls[i]._webAudio) {
              var ids = self._howls[i]._getSoundIds();
              for (var j = 0; j < ids.length; j++) {
                var sound = self._howls[i]._soundById(ids[j]);
                if (sound && sound._node) {
                  sound._node.muted = muted ? true : sound._muted;
                }
              }
            }
          }
          return self;
        },
        /**
         * Handle stopping all sounds globally.
         */
        stop: function() {
          var self = this || Howler3;
          for (var i = 0; i < self._howls.length; i++) {
            self._howls[i].stop();
          }
          return self;
        },
        /**
         * Unload and destroy all currently loaded Howl objects.
         * @return {Howler}
         */
        unload: function() {
          var self = this || Howler3;
          for (var i = self._howls.length - 1; i >= 0; i--) {
            self._howls[i].unload();
          }
          if (self.usingWebAudio && self.ctx && typeof self.ctx.close !== "undefined") {
            self.ctx.close();
            self.ctx = null;
            setupAudioContext();
          }
          return self;
        },
        /**
         * Check for codec support of specific extension.
         * @param  {String} ext Audio file extention.
         * @return {Boolean}
         */
        codecs: function(ext) {
          return (this || Howler3)._codecs[ext.replace(/^x-/, "")];
        },
        /**
         * Setup various state values for global tracking.
         * @return {Howler}
         */
        _setup: function() {
          var self = this || Howler3;
          self.state = self.ctx ? self.ctx.state || "suspended" : "suspended";
          self._autoSuspend();
          if (!self.usingWebAudio) {
            if (typeof Audio !== "undefined") {
              try {
                var test = new Audio();
                if (typeof test.oncanplaythrough === "undefined") {
                  self._canPlayEvent = "canplay";
                }
              } catch (e) {
                self.noAudio = true;
              }
            } else {
              self.noAudio = true;
            }
          }
          try {
            var test = new Audio();
            if (test.muted) {
              self.noAudio = true;
            }
          } catch (e) {
          }
          if (!self.noAudio) {
            self._setupCodecs();
          }
          return self;
        },
        /**
         * Check for browser support for various codecs and cache the results.
         * @return {Howler}
         */
        _setupCodecs: function() {
          var self = this || Howler3;
          var audioTest = null;
          try {
            audioTest = typeof Audio !== "undefined" ? new Audio() : null;
          } catch (err) {
            return self;
          }
          if (!audioTest || typeof audioTest.canPlayType !== "function") {
            return self;
          }
          var mpegTest = audioTest.canPlayType("audio/mpeg;").replace(/^no$/, "");
          var ua = self._navigator ? self._navigator.userAgent : "";
          var checkOpera = ua.match(/OPR\/(\d+)/g);
          var isOldOpera = checkOpera && parseInt(checkOpera[0].split("/")[1], 10) < 33;
          var checkSafari = ua.indexOf("Safari") !== -1 && ua.indexOf("Chrome") === -1;
          var safariVersion = ua.match(/Version\/(.*?) /);
          var isOldSafari = checkSafari && safariVersion && parseInt(safariVersion[1], 10) < 15;
          self._codecs = {
            mp3: !!(!isOldOpera && (mpegTest || audioTest.canPlayType("audio/mp3;").replace(/^no$/, ""))),
            mpeg: !!mpegTest,
            opus: !!audioTest.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
            ogg: !!audioTest.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            oga: !!audioTest.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
            wav: !!(audioTest.canPlayType('audio/wav; codecs="1"') || audioTest.canPlayType("audio/wav")).replace(/^no$/, ""),
            aac: !!audioTest.canPlayType("audio/aac;").replace(/^no$/, ""),
            caf: !!audioTest.canPlayType("audio/x-caf;").replace(/^no$/, ""),
            m4a: !!(audioTest.canPlayType("audio/x-m4a;") || audioTest.canPlayType("audio/m4a;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
            m4b: !!(audioTest.canPlayType("audio/x-m4b;") || audioTest.canPlayType("audio/m4b;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
            mp4: !!(audioTest.canPlayType("audio/x-mp4;") || audioTest.canPlayType("audio/mp4;") || audioTest.canPlayType("audio/aac;")).replace(/^no$/, ""),
            weba: !!(!isOldSafari && audioTest.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            webm: !!(!isOldSafari && audioTest.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, "")),
            dolby: !!audioTest.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ""),
            flac: !!(audioTest.canPlayType("audio/x-flac;") || audioTest.canPlayType("audio/flac;")).replace(/^no$/, "")
          };
          return self;
        },
        /**
         * Some browsers/devices will only allow audio to be played after a user interaction.
         * Attempt to automatically unlock audio on the first user interaction.
         * Concept from: http://paulbakaus.com/tutorials/html5/web-audio-on-ios/
         * @return {Howler}
         */
        _unlockAudio: function() {
          var self = this || Howler3;
          if (self._audioUnlocked || !self.ctx) {
            return;
          }
          self._audioUnlocked = false;
          self.autoUnlock = false;
          if (!self._mobileUnloaded && self.ctx.sampleRate !== 44100) {
            self._mobileUnloaded = true;
            self.unload();
          }
          self._scratchBuffer = self.ctx.createBuffer(1, 1, 22050);
          var unlock = function(e) {
            while (self._html5AudioPool.length < self.html5PoolSize) {
              try {
                var audioNode = new Audio();
                audioNode._unlocked = true;
                self._releaseHtml5Audio(audioNode);
              } catch (e2) {
                self.noAudio = true;
                break;
              }
            }
            for (var i = 0; i < self._howls.length; i++) {
              if (!self._howls[i]._webAudio) {
                var ids = self._howls[i]._getSoundIds();
                for (var j = 0; j < ids.length; j++) {
                  var sound = self._howls[i]._soundById(ids[j]);
                  if (sound && sound._node && !sound._node._unlocked) {
                    sound._node._unlocked = true;
                    sound._node.load();
                  }
                }
              }
            }
            self._autoResume();
            var source = self.ctx.createBufferSource();
            source.buffer = self._scratchBuffer;
            source.connect(self.ctx.destination);
            if (typeof source.start === "undefined") {
              source.noteOn(0);
            } else {
              source.start(0);
            }
            if (typeof self.ctx.resume === "function") {
              self.ctx.resume();
            }
            source.onended = function() {
              source.disconnect(0);
              self._audioUnlocked = true;
              document.removeEventListener("touchstart", unlock, true);
              document.removeEventListener("touchend", unlock, true);
              document.removeEventListener("click", unlock, true);
              document.removeEventListener("keydown", unlock, true);
              for (var i2 = 0; i2 < self._howls.length; i2++) {
                self._howls[i2]._emit("unlock");
              }
            };
          };
          document.addEventListener("touchstart", unlock, true);
          document.addEventListener("touchend", unlock, true);
          document.addEventListener("click", unlock, true);
          document.addEventListener("keydown", unlock, true);
          return self;
        },
        /**
         * Get an unlocked HTML5 Audio object from the pool. If none are left,
         * return a new Audio object and throw a warning.
         * @return {Audio} HTML5 Audio object.
         */
        _obtainHtml5Audio: function() {
          var self = this || Howler3;
          if (self._html5AudioPool.length) {
            return self._html5AudioPool.pop();
          }
          var testPlay = new Audio().play();
          if (testPlay && typeof Promise !== "undefined" && (testPlay instanceof Promise || typeof testPlay.then === "function")) {
            testPlay.catch(function() {
              console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.");
            });
          }
          return new Audio();
        },
        /**
         * Return an activated HTML5 Audio object to the pool.
         * @return {Howler}
         */
        _releaseHtml5Audio: function(audio) {
          var self = this || Howler3;
          if (audio._unlocked) {
            self._html5AudioPool.push(audio);
          }
          return self;
        },
        /**
         * Automatically suspend the Web Audio AudioContext after no sound has played for 30 seconds.
         * This saves processing/energy and fixes various browser-specific bugs with audio getting stuck.
         * @return {Howler}
         */
        _autoSuspend: function() {
          var self = this;
          if (!self.autoSuspend || !self.ctx || typeof self.ctx.suspend === "undefined" || !Howler3.usingWebAudio) {
            return;
          }
          for (var i = 0; i < self._howls.length; i++) {
            if (self._howls[i]._webAudio) {
              for (var j = 0; j < self._howls[i]._sounds.length; j++) {
                if (!self._howls[i]._sounds[j]._paused) {
                  return self;
                }
              }
            }
          }
          if (self._suspendTimer) {
            clearTimeout(self._suspendTimer);
          }
          self._suspendTimer = setTimeout(function() {
            if (!self.autoSuspend) {
              return;
            }
            self._suspendTimer = null;
            self.state = "suspending";
            var handleSuspension = function() {
              self.state = "suspended";
              if (self._resumeAfterSuspend) {
                delete self._resumeAfterSuspend;
                self._autoResume();
              }
            };
            self.ctx.suspend().then(handleSuspension, handleSuspension);
          }, 3e4);
          return self;
        },
        /**
         * Automatically resume the Web Audio AudioContext when a new sound is played.
         * @return {Howler}
         */
        _autoResume: function() {
          var self = this;
          if (!self.ctx || typeof self.ctx.resume === "undefined" || !Howler3.usingWebAudio) {
            return;
          }
          if (self.state === "running" && self.ctx.state !== "interrupted" && self._suspendTimer) {
            clearTimeout(self._suspendTimer);
            self._suspendTimer = null;
          } else if (self.state === "suspended" || self.state === "running" && self.ctx.state === "interrupted") {
            self.ctx.resume().then(function() {
              self.state = "running";
              for (var i = 0; i < self._howls.length; i++) {
                self._howls[i]._emit("resume");
              }
            });
            if (self._suspendTimer) {
              clearTimeout(self._suspendTimer);
              self._suspendTimer = null;
            }
          } else if (self.state === "suspending") {
            self._resumeAfterSuspend = true;
          }
          return self;
        }
      };
      var Howler3 = new HowlerGlobal2();
      var Howl3 = function(o) {
        var self = this;
        if (!o.src || o.src.length === 0) {
          console.error("An array of source files must be passed with any new Howl.");
          return;
        }
        self.init(o);
      };
      Howl3.prototype = {
        /**
         * Initialize a new Howl group object.
         * @param  {Object} o Passed in properties for this group.
         * @return {Howl}
         */
        init: function(o) {
          var self = this;
          if (!Howler3.ctx) {
            setupAudioContext();
          }
          self._autoplay = o.autoplay || false;
          self._format = typeof o.format !== "string" ? o.format : [o.format];
          self._html5 = o.html5 || false;
          self._muted = o.mute || false;
          self._loop = o.loop || false;
          self._pool = o.pool || 5;
          self._preload = typeof o.preload === "boolean" || o.preload === "metadata" ? o.preload : true;
          self._rate = o.rate || 1;
          self._sprite = o.sprite || {};
          self._src = typeof o.src !== "string" ? o.src : [o.src];
          self._volume = o.volume !== void 0 ? o.volume : 1;
          self._xhr = {
            method: o.xhr && o.xhr.method ? o.xhr.method : "GET",
            headers: o.xhr && o.xhr.headers ? o.xhr.headers : null,
            withCredentials: o.xhr && o.xhr.withCredentials ? o.xhr.withCredentials : false
          };
          self._duration = 0;
          self._state = "unloaded";
          self._sounds = [];
          self._endTimers = {};
          self._queue = [];
          self._playLock = false;
          self._onend = o.onend ? [{ fn: o.onend }] : [];
          self._onfade = o.onfade ? [{ fn: o.onfade }] : [];
          self._onload = o.onload ? [{ fn: o.onload }] : [];
          self._onloaderror = o.onloaderror ? [{ fn: o.onloaderror }] : [];
          self._onplayerror = o.onplayerror ? [{ fn: o.onplayerror }] : [];
          self._onpause = o.onpause ? [{ fn: o.onpause }] : [];
          self._onplay = o.onplay ? [{ fn: o.onplay }] : [];
          self._onstop = o.onstop ? [{ fn: o.onstop }] : [];
          self._onmute = o.onmute ? [{ fn: o.onmute }] : [];
          self._onvolume = o.onvolume ? [{ fn: o.onvolume }] : [];
          self._onrate = o.onrate ? [{ fn: o.onrate }] : [];
          self._onseek = o.onseek ? [{ fn: o.onseek }] : [];
          self._onunlock = o.onunlock ? [{ fn: o.onunlock }] : [];
          self._onresume = [];
          self._webAudio = Howler3.usingWebAudio && !self._html5;
          if (typeof Howler3.ctx !== "undefined" && Howler3.ctx && Howler3.autoUnlock) {
            Howler3._unlockAudio();
          }
          Howler3._howls.push(self);
          if (self._autoplay) {
            self._queue.push({
              event: "play",
              action: function() {
                self.play();
              }
            });
          }
          if (self._preload && self._preload !== "none") {
            self.load();
          }
          return self;
        },
        /**
         * Load the audio file.
         * @return {Howler}
         */
        load: function() {
          var self = this;
          var url = null;
          if (Howler3.noAudio) {
            self._emit("loaderror", null, "No audio support.");
            return;
          }
          if (typeof self._src === "string") {
            self._src = [self._src];
          }
          for (var i = 0; i < self._src.length; i++) {
            var ext, str;
            if (self._format && self._format[i]) {
              ext = self._format[i];
            } else {
              str = self._src[i];
              if (typeof str !== "string") {
                self._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
                continue;
              }
              ext = /^data:audio\/([^;,]+);/i.exec(str);
              if (!ext) {
                ext = /\.([^.]+)$/.exec(str.split("?", 1)[0]);
              }
              if (ext) {
                ext = ext[1].toLowerCase();
              }
            }
            if (!ext) {
              console.warn('No file extension was found. Consider using the "format" property or specify an extension.');
            }
            if (ext && Howler3.codecs(ext)) {
              url = self._src[i];
              break;
            }
          }
          if (!url) {
            self._emit("loaderror", null, "No codec support for selected audio sources.");
            return;
          }
          self._src = url;
          self._state = "loading";
          if (window.location.protocol === "https:" && url.slice(0, 5) === "http:") {
            self._html5 = true;
            self._webAudio = false;
          }
          new Sound2(self);
          if (self._webAudio) {
            loadBuffer(self);
          }
          return self;
        },
        /**
         * Play a sound or resume previous playback.
         * @param  {String/Number} sprite   Sprite name for sprite playback or sound id to continue previous.
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Number}          Sound ID.
         */
        play: function(sprite, internal) {
          var self = this;
          var id = null;
          if (typeof sprite === "number") {
            id = sprite;
            sprite = null;
          } else if (typeof sprite === "string" && self._state === "loaded" && !self._sprite[sprite]) {
            return null;
          } else if (typeof sprite === "undefined") {
            sprite = "__default";
            if (!self._playLock) {
              var num = 0;
              for (var i = 0; i < self._sounds.length; i++) {
                if (self._sounds[i]._paused && !self._sounds[i]._ended) {
                  num++;
                  id = self._sounds[i]._id;
                }
              }
              if (num === 1) {
                sprite = null;
              } else {
                id = null;
              }
            }
          }
          var sound = id ? self._soundById(id) : self._inactiveSound();
          if (!sound) {
            return null;
          }
          if (id && !sprite) {
            sprite = sound._sprite || "__default";
          }
          if (self._state !== "loaded") {
            sound._sprite = sprite;
            sound._ended = false;
            var soundId = sound._id;
            self._queue.push({
              event: "play",
              action: function() {
                self.play(soundId);
              }
            });
            return soundId;
          }
          if (id && !sound._paused) {
            if (!internal) {
              self._loadQueue("play");
            }
            return sound._id;
          }
          if (self._webAudio) {
            Howler3._autoResume();
          }
          var seek = Math.max(0, sound._seek > 0 ? sound._seek : self._sprite[sprite][0] / 1e3);
          var duration = Math.max(0, (self._sprite[sprite][0] + self._sprite[sprite][1]) / 1e3 - seek);
          var timeout = duration * 1e3 / Math.abs(sound._rate);
          var start = self._sprite[sprite][0] / 1e3;
          var stop = (self._sprite[sprite][0] + self._sprite[sprite][1]) / 1e3;
          sound._sprite = sprite;
          sound._ended = false;
          var setParams = function() {
            sound._paused = false;
            sound._seek = seek;
            sound._start = start;
            sound._stop = stop;
            sound._loop = !!(sound._loop || self._sprite[sprite][2]);
          };
          if (seek >= stop) {
            self._ended(sound);
            return;
          }
          var node = sound._node;
          if (self._webAudio) {
            var playWebAudio = function() {
              self._playLock = false;
              setParams();
              self._refreshBuffer(sound);
              var vol = sound._muted || self._muted ? 0 : sound._volume;
              node.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
              sound._playStart = Howler3.ctx.currentTime;
              if (typeof node.bufferSource.start === "undefined") {
                sound._loop ? node.bufferSource.noteGrainOn(0, seek, 86400) : node.bufferSource.noteGrainOn(0, seek, duration);
              } else {
                sound._loop ? node.bufferSource.start(0, seek, 86400) : node.bufferSource.start(0, seek, duration);
              }
              if (timeout !== Infinity) {
                self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
              }
              if (!internal) {
                setTimeout(function() {
                  self._emit("play", sound._id);
                  self._loadQueue();
                }, 0);
              }
            };
            if (Howler3.state === "running" && Howler3.ctx.state !== "interrupted") {
              playWebAudio();
            } else {
              self._playLock = true;
              self.once("resume", playWebAudio);
              self._clearTimer(sound._id);
            }
          } else {
            var playHtml5 = function() {
              node.currentTime = seek;
              node.muted = sound._muted || self._muted || Howler3._muted || node.muted;
              node.volume = sound._volume * Howler3.volume();
              node.playbackRate = sound._rate;
              try {
                var play = node.play();
                if (play && typeof Promise !== "undefined" && (play instanceof Promise || typeof play.then === "function")) {
                  self._playLock = true;
                  setParams();
                  play.then(function() {
                    self._playLock = false;
                    node._unlocked = true;
                    if (!internal) {
                      self._emit("play", sound._id);
                    } else {
                      self._loadQueue();
                    }
                  }).catch(function() {
                    self._playLock = false;
                    self._emit("playerror", sound._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                    sound._ended = true;
                    sound._paused = true;
                  });
                } else if (!internal) {
                  self._playLock = false;
                  setParams();
                  self._emit("play", sound._id);
                }
                node.playbackRate = sound._rate;
                if (node.paused) {
                  self._emit("playerror", sound._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                  return;
                }
                if (sprite !== "__default" || sound._loop) {
                  self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
                } else {
                  self._endTimers[sound._id] = function() {
                    self._ended(sound);
                    node.removeEventListener("ended", self._endTimers[sound._id], false);
                  };
                  node.addEventListener("ended", self._endTimers[sound._id], false);
                }
              } catch (err) {
                self._emit("playerror", sound._id, err);
              }
            };
            if (node.src === "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA") {
              node.src = self._src;
              node.load();
            }
            var loadedNoReadyState = window && window.ejecta || !node.readyState && Howler3._navigator.isCocoonJS;
            if (node.readyState >= 3 || loadedNoReadyState) {
              playHtml5();
            } else {
              self._playLock = true;
              self._state = "loading";
              var listener = function() {
                self._state = "loaded";
                playHtml5();
                node.removeEventListener(Howler3._canPlayEvent, listener, false);
              };
              node.addEventListener(Howler3._canPlayEvent, listener, false);
              self._clearTimer(sound._id);
            }
          }
          return sound._id;
        },
        /**
         * Pause playback and save current position.
         * @param  {Number} id The sound ID (empty to pause all in group).
         * @return {Howl}
         */
        pause: function(id) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "pause",
              action: function() {
                self.pause(id);
              }
            });
            return self;
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            self._clearTimer(ids[i]);
            var sound = self._soundById(ids[i]);
            if (sound && !sound._paused) {
              sound._seek = self.seek(ids[i]);
              sound._rateSeek = 0;
              sound._paused = true;
              self._stopFade(ids[i]);
              if (sound._node) {
                if (self._webAudio) {
                  if (!sound._node.bufferSource) {
                    continue;
                  }
                  if (typeof sound._node.bufferSource.stop === "undefined") {
                    sound._node.bufferSource.noteOff(0);
                  } else {
                    sound._node.bufferSource.stop(0);
                  }
                  self._cleanBuffer(sound._node);
                } else if (!isNaN(sound._node.duration) || sound._node.duration === Infinity) {
                  sound._node.pause();
                }
              }
            }
            if (!arguments[1]) {
              self._emit("pause", sound ? sound._id : null);
            }
          }
          return self;
        },
        /**
         * Stop playback and reset to start.
         * @param  {Number} id The sound ID (empty to stop all in group).
         * @param  {Boolean} internal Internal Use: true prevents event firing.
         * @return {Howl}
         */
        stop: function(id, internal) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "stop",
              action: function() {
                self.stop(id);
              }
            });
            return self;
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            self._clearTimer(ids[i]);
            var sound = self._soundById(ids[i]);
            if (sound) {
              sound._seek = sound._start || 0;
              sound._rateSeek = 0;
              sound._paused = true;
              sound._ended = true;
              self._stopFade(ids[i]);
              if (sound._node) {
                if (self._webAudio) {
                  if (sound._node.bufferSource) {
                    if (typeof sound._node.bufferSource.stop === "undefined") {
                      sound._node.bufferSource.noteOff(0);
                    } else {
                      sound._node.bufferSource.stop(0);
                    }
                    self._cleanBuffer(sound._node);
                  }
                } else if (!isNaN(sound._node.duration) || sound._node.duration === Infinity) {
                  sound._node.currentTime = sound._start || 0;
                  sound._node.pause();
                  if (sound._node.duration === Infinity) {
                    self._clearSound(sound._node);
                  }
                }
              }
              if (!internal) {
                self._emit("stop", sound._id);
              }
            }
          }
          return self;
        },
        /**
         * Mute/unmute a single sound or all sounds in this Howl group.
         * @param  {Boolean} muted Set to true to mute and false to unmute.
         * @param  {Number} id    The sound ID to update (omit to mute/unmute all).
         * @return {Howl}
         */
        mute: function(muted, id) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "mute",
              action: function() {
                self.mute(muted, id);
              }
            });
            return self;
          }
          if (typeof id === "undefined") {
            if (typeof muted === "boolean") {
              self._muted = muted;
            } else {
              return self._muted;
            }
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            var sound = self._soundById(ids[i]);
            if (sound) {
              sound._muted = muted;
              if (sound._interval) {
                self._stopFade(sound._id);
              }
              if (self._webAudio && sound._node) {
                sound._node.gain.setValueAtTime(muted ? 0 : sound._volume, Howler3.ctx.currentTime);
              } else if (sound._node) {
                sound._node.muted = Howler3._muted ? true : muted;
              }
              self._emit("mute", sound._id);
            }
          }
          return self;
        },
        /**
         * Get/set the volume of this sound or of the Howl group. This method can optionally take 0, 1 or 2 arguments.
         *   volume() -> Returns the group's volume value.
         *   volume(id) -> Returns the sound id's current volume.
         *   volume(vol) -> Sets the volume of all sounds in this Howl group.
         *   volume(vol, id) -> Sets the volume of passed sound id.
         * @return {Howl/Number} Returns self or current volume.
         */
        volume: function() {
          var self = this;
          var args = arguments;
          var vol, id;
          if (args.length === 0) {
            return self._volume;
          } else if (args.length === 1 || args.length === 2 && typeof args[1] === "undefined") {
            var ids = self._getSoundIds();
            var index = ids.indexOf(args[0]);
            if (index >= 0) {
              id = parseInt(args[0], 10);
            } else {
              vol = parseFloat(args[0]);
            }
          } else if (args.length >= 2) {
            vol = parseFloat(args[0]);
            id = parseInt(args[1], 10);
          }
          var sound;
          if (typeof vol !== "undefined" && vol >= 0 && vol <= 1) {
            if (self._state !== "loaded" || self._playLock) {
              self._queue.push({
                event: "volume",
                action: function() {
                  self.volume.apply(self, args);
                }
              });
              return self;
            }
            if (typeof id === "undefined") {
              self._volume = vol;
            }
            id = self._getSoundIds(id);
            for (var i = 0; i < id.length; i++) {
              sound = self._soundById(id[i]);
              if (sound) {
                sound._volume = vol;
                if (!args[2]) {
                  self._stopFade(id[i]);
                }
                if (self._webAudio && sound._node && !sound._muted) {
                  sound._node.gain.setValueAtTime(vol, Howler3.ctx.currentTime);
                } else if (sound._node && !sound._muted) {
                  sound._node.volume = vol * Howler3.volume();
                }
                self._emit("volume", sound._id);
              }
            }
          } else {
            sound = id ? self._soundById(id) : self._sounds[0];
            return sound ? sound._volume : 0;
          }
          return self;
        },
        /**
         * Fade a currently playing sound between two volumes (if no id is passed, all sounds will fade).
         * @param  {Number} from The value to fade from (0.0 to 1.0).
         * @param  {Number} to   The volume to fade to (0.0 to 1.0).
         * @param  {Number} len  Time in milliseconds to fade.
         * @param  {Number} id   The sound id (omit to fade all sounds).
         * @return {Howl}
         */
        fade: function(from, to, len, id) {
          var self = this;
          if (self._state !== "loaded" || self._playLock) {
            self._queue.push({
              event: "fade",
              action: function() {
                self.fade(from, to, len, id);
              }
            });
            return self;
          }
          from = Math.min(Math.max(0, parseFloat(from)), 1);
          to = Math.min(Math.max(0, parseFloat(to)), 1);
          len = parseFloat(len);
          self.volume(from, id);
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            var sound = self._soundById(ids[i]);
            if (sound) {
              if (!id) {
                self._stopFade(ids[i]);
              }
              if (self._webAudio && !sound._muted) {
                var currentTime = Howler3.ctx.currentTime;
                var end = currentTime + len / 1e3;
                sound._volume = from;
                sound._node.gain.setValueAtTime(from, currentTime);
                sound._node.gain.linearRampToValueAtTime(to, end);
              }
              self._startFadeInterval(sound, from, to, len, ids[i], typeof id === "undefined");
            }
          }
          return self;
        },
        /**
         * Starts the internal interval to fade a sound.
         * @param  {Object} sound Reference to sound to fade.
         * @param  {Number} from The value to fade from (0.0 to 1.0).
         * @param  {Number} to   The volume to fade to (0.0 to 1.0).
         * @param  {Number} len  Time in milliseconds to fade.
         * @param  {Number} id   The sound id to fade.
         * @param  {Boolean} isGroup   If true, set the volume on the group.
         */
        _startFadeInterval: function(sound, from, to, len, id, isGroup) {
          var self = this;
          var vol = from;
          var diff = to - from;
          var steps = Math.abs(diff / 0.01);
          var stepLen = Math.max(4, steps > 0 ? len / steps : len);
          var lastTick = Date.now();
          sound._fadeTo = to;
          sound._interval = setInterval(function() {
            var tick = (Date.now() - lastTick) / len;
            lastTick = Date.now();
            vol += diff * tick;
            vol = Math.round(vol * 100) / 100;
            if (diff < 0) {
              vol = Math.max(to, vol);
            } else {
              vol = Math.min(to, vol);
            }
            if (self._webAudio) {
              sound._volume = vol;
            } else {
              self.volume(vol, sound._id, true);
            }
            if (isGroup) {
              self._volume = vol;
            }
            if (to < from && vol <= to || to > from && vol >= to) {
              clearInterval(sound._interval);
              sound._interval = null;
              sound._fadeTo = null;
              self.volume(to, sound._id);
              self._emit("fade", sound._id);
            }
          }, stepLen);
        },
        /**
         * Internal method that stops the currently playing fade when
         * a new fade starts, volume is changed or the sound is stopped.
         * @param  {Number} id The sound id.
         * @return {Howl}
         */
        _stopFade: function(id) {
          var self = this;
          var sound = self._soundById(id);
          if (sound && sound._interval) {
            if (self._webAudio) {
              sound._node.gain.cancelScheduledValues(Howler3.ctx.currentTime);
            }
            clearInterval(sound._interval);
            sound._interval = null;
            self.volume(sound._fadeTo, id);
            sound._fadeTo = null;
            self._emit("fade", id);
          }
          return self;
        },
        /**
         * Get/set the loop parameter on a sound. This method can optionally take 0, 1 or 2 arguments.
         *   loop() -> Returns the group's loop value.
         *   loop(id) -> Returns the sound id's loop value.
         *   loop(loop) -> Sets the loop value for all sounds in this Howl group.
         *   loop(loop, id) -> Sets the loop value of passed sound id.
         * @return {Howl/Boolean} Returns self or current loop value.
         */
        loop: function() {
          var self = this;
          var args = arguments;
          var loop, id, sound;
          if (args.length === 0) {
            return self._loop;
          } else if (args.length === 1) {
            if (typeof args[0] === "boolean") {
              loop = args[0];
              self._loop = loop;
            } else {
              sound = self._soundById(parseInt(args[0], 10));
              return sound ? sound._loop : false;
            }
          } else if (args.length === 2) {
            loop = args[0];
            id = parseInt(args[1], 10);
          }
          var ids = self._getSoundIds(id);
          for (var i = 0; i < ids.length; i++) {
            sound = self._soundById(ids[i]);
            if (sound) {
              sound._loop = loop;
              if (self._webAudio && sound._node && sound._node.bufferSource) {
                sound._node.bufferSource.loop = loop;
                if (loop) {
                  sound._node.bufferSource.loopStart = sound._start || 0;
                  sound._node.bufferSource.loopEnd = sound._stop;
                  if (self.playing(ids[i])) {
                    self.pause(ids[i], true);
                    self.play(ids[i], true);
                  }
                }
              }
            }
          }
          return self;
        },
        /**
         * Get/set the playback rate of a sound. This method can optionally take 0, 1 or 2 arguments.
         *   rate() -> Returns the first sound node's current playback rate.
         *   rate(id) -> Returns the sound id's current playback rate.
         *   rate(rate) -> Sets the playback rate of all sounds in this Howl group.
         *   rate(rate, id) -> Sets the playback rate of passed sound id.
         * @return {Howl/Number} Returns self or the current playback rate.
         */
        rate: function() {
          var self = this;
          var args = arguments;
          var rate, id;
          if (args.length === 0) {
            id = self._sounds[0]._id;
          } else if (args.length === 1) {
            var ids = self._getSoundIds();
            var index = ids.indexOf(args[0]);
            if (index >= 0) {
              id = parseInt(args[0], 10);
            } else {
              rate = parseFloat(args[0]);
            }
          } else if (args.length === 2) {
            rate = parseFloat(args[0]);
            id = parseInt(args[1], 10);
          }
          var sound;
          if (typeof rate === "number") {
            if (self._state !== "loaded" || self._playLock) {
              self._queue.push({
                event: "rate",
                action: function() {
                  self.rate.apply(self, args);
                }
              });
              return self;
            }
            if (typeof id === "undefined") {
              self._rate = rate;
            }
            id = self._getSoundIds(id);
            for (var i = 0; i < id.length; i++) {
              sound = self._soundById(id[i]);
              if (sound) {
                if (self.playing(id[i])) {
                  sound._rateSeek = self.seek(id[i]);
                  sound._playStart = self._webAudio ? Howler3.ctx.currentTime : sound._playStart;
                }
                sound._rate = rate;
                if (self._webAudio && sound._node && sound._node.bufferSource) {
                  sound._node.bufferSource.playbackRate.setValueAtTime(rate, Howler3.ctx.currentTime);
                } else if (sound._node) {
                  sound._node.playbackRate = rate;
                }
                var seek = self.seek(id[i]);
                var duration = (self._sprite[sound._sprite][0] + self._sprite[sound._sprite][1]) / 1e3 - seek;
                var timeout = duration * 1e3 / Math.abs(sound._rate);
                if (self._endTimers[id[i]] || !sound._paused) {
                  self._clearTimer(id[i]);
                  self._endTimers[id[i]] = setTimeout(self._ended.bind(self, sound), timeout);
                }
                self._emit("rate", sound._id);
              }
            }
          } else {
            sound = self._soundById(id);
            return sound ? sound._rate : self._rate;
          }
          return self;
        },
        /**
         * Get/set the seek position of a sound. This method can optionally take 0, 1 or 2 arguments.
         *   seek() -> Returns the first sound node's current seek position.
         *   seek(id) -> Returns the sound id's current seek position.
         *   seek(seek) -> Sets the seek position of the first sound node.
         *   seek(seek, id) -> Sets the seek position of passed sound id.
         * @return {Howl/Number} Returns self or the current seek position.
         */
        seek: function() {
          var self = this;
          var args = arguments;
          var seek, id;
          if (args.length === 0) {
            if (self._sounds.length) {
              id = self._sounds[0]._id;
            }
          } else if (args.length === 1) {
            var ids = self._getSoundIds();
            var index = ids.indexOf(args[0]);
            if (index >= 0) {
              id = parseInt(args[0], 10);
            } else if (self._sounds.length) {
              id = self._sounds[0]._id;
              seek = parseFloat(args[0]);
            }
          } else if (args.length === 2) {
            seek = parseFloat(args[0]);
            id = parseInt(args[1], 10);
          }
          if (typeof id === "undefined") {
            return 0;
          }
          if (typeof seek === "number" && (self._state !== "loaded" || self._playLock)) {
            self._queue.push({
              event: "seek",
              action: function() {
                self.seek.apply(self, args);
              }
            });
            return self;
          }
          var sound = self._soundById(id);
          if (sound) {
            if (typeof seek === "number" && seek >= 0) {
              var playing = self.playing(id);
              if (playing) {
                self.pause(id, true);
              }
              sound._seek = seek;
              sound._ended = false;
              self._clearTimer(id);
              if (!self._webAudio && sound._node && !isNaN(sound._node.duration)) {
                sound._node.currentTime = seek;
              }
              var seekAndEmit = function() {
                if (playing) {
                  self.play(id, true);
                }
                self._emit("seek", id);
              };
              if (playing && !self._webAudio) {
                var emitSeek = function() {
                  if (!self._playLock) {
                    seekAndEmit();
                  } else {
                    setTimeout(emitSeek, 0);
                  }
                };
                setTimeout(emitSeek, 0);
              } else {
                seekAndEmit();
              }
            } else {
              if (self._webAudio) {
                var realTime = self.playing(id) ? Howler3.ctx.currentTime - sound._playStart : 0;
                var rateSeek = sound._rateSeek ? sound._rateSeek - sound._seek : 0;
                return sound._seek + (rateSeek + realTime * Math.abs(sound._rate));
              } else {
                return sound._node.currentTime;
              }
            }
          }
          return self;
        },
        /**
         * Check if a specific sound is currently playing or not (if id is provided), or check if at least one of the sounds in the group is playing or not.
         * @param  {Number}  id The sound id to check. If none is passed, the whole sound group is checked.
         * @return {Boolean} True if playing and false if not.
         */
        playing: function(id) {
          var self = this;
          if (typeof id === "number") {
            var sound = self._soundById(id);
            return sound ? !sound._paused : false;
          }
          for (var i = 0; i < self._sounds.length; i++) {
            if (!self._sounds[i]._paused) {
              return true;
            }
          }
          return false;
        },
        /**
         * Get the duration of this sound. Passing a sound id will return the sprite duration.
         * @param  {Number} id The sound id to check. If none is passed, return full source duration.
         * @return {Number} Audio duration in seconds.
         */
        duration: function(id) {
          var self = this;
          var duration = self._duration;
          var sound = self._soundById(id);
          if (sound) {
            duration = self._sprite[sound._sprite][1] / 1e3;
          }
          return duration;
        },
        /**
         * Returns the current loaded state of this Howl.
         * @return {String} 'unloaded', 'loading', 'loaded'
         */
        state: function() {
          return this._state;
        },
        /**
         * Unload and destroy the current Howl object.
         * This will immediately stop all sound instances attached to this group.
         */
        unload: function() {
          var self = this;
          var sounds = self._sounds;
          for (var i = 0; i < sounds.length; i++) {
            if (!sounds[i]._paused) {
              self.stop(sounds[i]._id);
            }
            if (!self._webAudio) {
              self._clearSound(sounds[i]._node);
              sounds[i]._node.removeEventListener("error", sounds[i]._errorFn, false);
              sounds[i]._node.removeEventListener(Howler3._canPlayEvent, sounds[i]._loadFn, false);
              sounds[i]._node.removeEventListener("ended", sounds[i]._endFn, false);
              Howler3._releaseHtml5Audio(sounds[i]._node);
            }
            delete sounds[i]._node;
            self._clearTimer(sounds[i]._id);
          }
          var index = Howler3._howls.indexOf(self);
          if (index >= 0) {
            Howler3._howls.splice(index, 1);
          }
          var remCache = true;
          for (i = 0; i < Howler3._howls.length; i++) {
            if (Howler3._howls[i]._src === self._src || self._src.indexOf(Howler3._howls[i]._src) >= 0) {
              remCache = false;
              break;
            }
          }
          if (cache && remCache) {
            delete cache[self._src];
          }
          Howler3.noAudio = false;
          self._state = "unloaded";
          self._sounds = [];
          self = null;
          return null;
        },
        /**
         * Listen to a custom event.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to call.
         * @param  {Number}   id    (optional) Only listen to events for this sound.
         * @param  {Number}   once  (INTERNAL) Marks event to fire only once.
         * @return {Howl}
         */
        on: function(event, fn, id, once) {
          var self = this;
          var events = self["_on" + event];
          if (typeof fn === "function") {
            events.push(once ? { id, fn, once } : { id, fn });
          }
          return self;
        },
        /**
         * Remove a custom event. Call without parameters to remove all events.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to remove. Leave empty to remove all.
         * @param  {Number}   id    (optional) Only remove events for this sound.
         * @return {Howl}
         */
        off: function(event, fn, id) {
          var self = this;
          var events = self["_on" + event];
          var i = 0;
          if (typeof fn === "number") {
            id = fn;
            fn = null;
          }
          if (fn || id) {
            for (i = 0; i < events.length; i++) {
              var isId = id === events[i].id;
              if (fn === events[i].fn && isId || !fn && isId) {
                events.splice(i, 1);
                break;
              }
            }
          } else if (event) {
            self["_on" + event] = [];
          } else {
            var keys = Object.keys(self);
            for (i = 0; i < keys.length; i++) {
              if (keys[i].indexOf("_on") === 0 && Array.isArray(self[keys[i]])) {
                self[keys[i]] = [];
              }
            }
          }
          return self;
        },
        /**
         * Listen to a custom event and remove it once fired.
         * @param  {String}   event Event name.
         * @param  {Function} fn    Listener to call.
         * @param  {Number}   id    (optional) Only listen to events for this sound.
         * @return {Howl}
         */
        once: function(event, fn, id) {
          var self = this;
          self.on(event, fn, id, 1);
          return self;
        },
        /**
         * Emit all events of a specific type and pass the sound id.
         * @param  {String} event Event name.
         * @param  {Number} id    Sound ID.
         * @param  {Number} msg   Message to go with event.
         * @return {Howl}
         */
        _emit: function(event, id, msg) {
          var self = this;
          var events = self["_on" + event];
          for (var i = events.length - 1; i >= 0; i--) {
            if (!events[i].id || events[i].id === id || event === "load") {
              setTimeout(function(fn) {
                fn.call(this, id, msg);
              }.bind(self, events[i].fn), 0);
              if (events[i].once) {
                self.off(event, events[i].fn, events[i].id);
              }
            }
          }
          self._loadQueue(event);
          return self;
        },
        /**
         * Queue of actions initiated before the sound has loaded.
         * These will be called in sequence, with the next only firing
         * after the previous has finished executing (even if async like play).
         * @return {Howl}
         */
        _loadQueue: function(event) {
          var self = this;
          if (self._queue.length > 0) {
            var task = self._queue[0];
            if (task.event === event) {
              self._queue.shift();
              self._loadQueue();
            }
            if (!event) {
              task.action();
            }
          }
          return self;
        },
        /**
         * Fired when playback ends at the end of the duration.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _ended: function(sound) {
          var self = this;
          var sprite = sound._sprite;
          if (!self._webAudio && sound._node && !sound._node.paused && !sound._node.ended && sound._node.currentTime < sound._stop) {
            setTimeout(self._ended.bind(self, sound), 100);
            return self;
          }
          var loop = !!(sound._loop || self._sprite[sprite][2]);
          self._emit("end", sound._id);
          if (!self._webAudio && loop) {
            self.stop(sound._id, true).play(sound._id);
          }
          if (self._webAudio && loop) {
            self._emit("play", sound._id);
            sound._seek = sound._start || 0;
            sound._rateSeek = 0;
            sound._playStart = Howler3.ctx.currentTime;
            var timeout = (sound._stop - sound._start) * 1e3 / Math.abs(sound._rate);
            self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
          }
          if (self._webAudio && !loop) {
            sound._paused = true;
            sound._ended = true;
            sound._seek = sound._start || 0;
            sound._rateSeek = 0;
            self._clearTimer(sound._id);
            self._cleanBuffer(sound._node);
            Howler3._autoSuspend();
          }
          if (!self._webAudio && !loop) {
            self.stop(sound._id, true);
          }
          return self;
        },
        /**
         * Clear the end timer for a sound playback.
         * @param  {Number} id The sound ID.
         * @return {Howl}
         */
        _clearTimer: function(id) {
          var self = this;
          if (self._endTimers[id]) {
            if (typeof self._endTimers[id] !== "function") {
              clearTimeout(self._endTimers[id]);
            } else {
              var sound = self._soundById(id);
              if (sound && sound._node) {
                sound._node.removeEventListener("ended", self._endTimers[id], false);
              }
            }
            delete self._endTimers[id];
          }
          return self;
        },
        /**
         * Return the sound identified by this ID, or return null.
         * @param  {Number} id Sound ID
         * @return {Object}    Sound object or null.
         */
        _soundById: function(id) {
          var self = this;
          for (var i = 0; i < self._sounds.length; i++) {
            if (id === self._sounds[i]._id) {
              return self._sounds[i];
            }
          }
          return null;
        },
        /**
         * Return an inactive sound from the pool or create a new one.
         * @return {Sound} Sound playback object.
         */
        _inactiveSound: function() {
          var self = this;
          self._drain();
          for (var i = 0; i < self._sounds.length; i++) {
            if (self._sounds[i]._ended) {
              return self._sounds[i].reset();
            }
          }
          return new Sound2(self);
        },
        /**
         * Drain excess inactive sounds from the pool.
         */
        _drain: function() {
          var self = this;
          var limit = self._pool;
          var cnt = 0;
          var i = 0;
          if (self._sounds.length < limit) {
            return;
          }
          for (i = 0; i < self._sounds.length; i++) {
            if (self._sounds[i]._ended) {
              cnt++;
            }
          }
          for (i = self._sounds.length - 1; i >= 0; i--) {
            if (cnt <= limit) {
              return;
            }
            if (self._sounds[i]._ended) {
              if (self._webAudio && self._sounds[i]._node) {
                self._sounds[i]._node.disconnect(0);
              }
              self._sounds.splice(i, 1);
              cnt--;
            }
          }
        },
        /**
         * Get all ID's from the sounds pool.
         * @param  {Number} id Only return one ID if one is passed.
         * @return {Array}    Array of IDs.
         */
        _getSoundIds: function(id) {
          var self = this;
          if (typeof id === "undefined") {
            var ids = [];
            for (var i = 0; i < self._sounds.length; i++) {
              ids.push(self._sounds[i]._id);
            }
            return ids;
          } else {
            return [id];
          }
        },
        /**
         * Load the sound back into the buffer source.
         * @param  {Sound} sound The sound object to work with.
         * @return {Howl}
         */
        _refreshBuffer: function(sound) {
          var self = this;
          sound._node.bufferSource = Howler3.ctx.createBufferSource();
          sound._node.bufferSource.buffer = cache[self._src];
          if (sound._panner) {
            sound._node.bufferSource.connect(sound._panner);
          } else {
            sound._node.bufferSource.connect(sound._node);
          }
          sound._node.bufferSource.loop = sound._loop;
          if (sound._loop) {
            sound._node.bufferSource.loopStart = sound._start || 0;
            sound._node.bufferSource.loopEnd = sound._stop || 0;
          }
          sound._node.bufferSource.playbackRate.setValueAtTime(sound._rate, Howler3.ctx.currentTime);
          return self;
        },
        /**
         * Prevent memory leaks by cleaning up the buffer source after playback.
         * @param  {Object} node Sound's audio node containing the buffer source.
         * @return {Howl}
         */
        _cleanBuffer: function(node) {
          var self = this;
          var isIOS = Howler3._navigator && Howler3._navigator.vendor.indexOf("Apple") >= 0;
          if (!node.bufferSource) {
            return self;
          }
          if (Howler3._scratchBuffer && node.bufferSource) {
            node.bufferSource.onended = null;
            node.bufferSource.disconnect(0);
            if (isIOS) {
              try {
                node.bufferSource.buffer = Howler3._scratchBuffer;
              } catch (e) {
              }
            }
          }
          node.bufferSource = null;
          return self;
        },
        /**
         * Set the source to a 0-second silence to stop any downloading (except in IE).
         * @param  {Object} node Audio node to clear.
         */
        _clearSound: function(node) {
          var checkIE = /MSIE |Trident\//.test(Howler3._navigator && Howler3._navigator.userAgent);
          if (!checkIE) {
            node.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
          }
        }
      };
      var Sound2 = function(howl) {
        this._parent = howl;
        this.init();
      };
      Sound2.prototype = {
        /**
         * Initialize a new Sound object.
         * @return {Sound}
         */
        init: function() {
          var self = this;
          var parent = self._parent;
          self._muted = parent._muted;
          self._loop = parent._loop;
          self._volume = parent._volume;
          self._rate = parent._rate;
          self._seek = 0;
          self._paused = true;
          self._ended = true;
          self._sprite = "__default";
          self._id = ++Howler3._counter;
          parent._sounds.push(self);
          self.create();
          return self;
        },
        /**
         * Create and setup a new sound object, whether HTML5 Audio or Web Audio.
         * @return {Sound}
         */
        create: function() {
          var self = this;
          var parent = self._parent;
          var volume = Howler3._muted || self._muted || self._parent._muted ? 0 : self._volume;
          if (parent._webAudio) {
            self._node = typeof Howler3.ctx.createGain === "undefined" ? Howler3.ctx.createGainNode() : Howler3.ctx.createGain();
            self._node.gain.setValueAtTime(volume, Howler3.ctx.currentTime);
            self._node.paused = true;
            self._node.connect(Howler3.masterGain);
          } else if (!Howler3.noAudio) {
            self._node = Howler3._obtainHtml5Audio();
            self._errorFn = self._errorListener.bind(self);
            self._node.addEventListener("error", self._errorFn, false);
            self._loadFn = self._loadListener.bind(self);
            self._node.addEventListener(Howler3._canPlayEvent, self._loadFn, false);
            self._endFn = self._endListener.bind(self);
            self._node.addEventListener("ended", self._endFn, false);
            self._node.src = parent._src;
            self._node.preload = parent._preload === true ? "auto" : parent._preload;
            self._node.volume = volume * Howler3.volume();
            self._node.load();
          }
          return self;
        },
        /**
         * Reset the parameters of this sound to the original state (for recycle).
         * @return {Sound}
         */
        reset: function() {
          var self = this;
          var parent = self._parent;
          self._muted = parent._muted;
          self._loop = parent._loop;
          self._volume = parent._volume;
          self._rate = parent._rate;
          self._seek = 0;
          self._rateSeek = 0;
          self._paused = true;
          self._ended = true;
          self._sprite = "__default";
          self._id = ++Howler3._counter;
          return self;
        },
        /**
         * HTML5 Audio error listener callback.
         */
        _errorListener: function() {
          var self = this;
          self._parent._emit("loaderror", self._id, self._node.error ? self._node.error.code : 0);
          self._node.removeEventListener("error", self._errorFn, false);
        },
        /**
         * HTML5 Audio canplaythrough listener callback.
         */
        _loadListener: function() {
          var self = this;
          var parent = self._parent;
          parent._duration = Math.ceil(self._node.duration * 10) / 10;
          if (Object.keys(parent._sprite).length === 0) {
            parent._sprite = { __default: [0, parent._duration * 1e3] };
          }
          if (parent._state !== "loaded") {
            parent._state = "loaded";
            parent._emit("load");
            parent._loadQueue();
          }
          self._node.removeEventListener(Howler3._canPlayEvent, self._loadFn, false);
        },
        /**
         * HTML5 Audio ended listener callback.
         */
        _endListener: function() {
          var self = this;
          var parent = self._parent;
          if (parent._duration === Infinity) {
            parent._duration = Math.ceil(self._node.duration * 10) / 10;
            if (parent._sprite.__default[1] === Infinity) {
              parent._sprite.__default[1] = parent._duration * 1e3;
            }
            parent._ended(self);
          }
          self._node.removeEventListener("ended", self._endFn, false);
        }
      };
      var cache = {};
      var loadBuffer = function(self) {
        var url = self._src;
        if (cache[url]) {
          self._duration = cache[url].duration;
          loadSound(self);
          return;
        }
        if (/^data:[^;]+;base64,/.test(url)) {
          var data = atob(url.split(",")[1]);
          var dataView = new Uint8Array(data.length);
          for (var i = 0; i < data.length; ++i) {
            dataView[i] = data.charCodeAt(i);
          }
          decodeAudioData(dataView.buffer, self);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open(self._xhr.method, url, true);
          xhr.withCredentials = self._xhr.withCredentials;
          xhr.responseType = "arraybuffer";
          if (self._xhr.headers) {
            Object.keys(self._xhr.headers).forEach(function(key) {
              xhr.setRequestHeader(key, self._xhr.headers[key]);
            });
          }
          xhr.onload = function() {
            var code = (xhr.status + "")[0];
            if (code !== "0" && code !== "2" && code !== "3") {
              self._emit("loaderror", null, "Failed loading audio file with status: " + xhr.status + ".");
              return;
            }
            decodeAudioData(xhr.response, self);
          };
          xhr.onerror = function() {
            if (self._webAudio) {
              self._html5 = true;
              self._webAudio = false;
              self._sounds = [];
              delete cache[url];
              self.load();
            }
          };
          safeXhrSend(xhr);
        }
      };
      var safeXhrSend = function(xhr) {
        try {
          xhr.send();
        } catch (e) {
          xhr.onerror();
        }
      };
      var decodeAudioData = function(arraybuffer, self) {
        var error = function() {
          self._emit("loaderror", null, "Decoding audio data failed.");
        };
        var success = function(buffer) {
          if (buffer && self._sounds.length > 0) {
            cache[self._src] = buffer;
            loadSound(self, buffer);
          } else {
            error();
          }
        };
        if (typeof Promise !== "undefined" && Howler3.ctx.decodeAudioData.length === 1) {
          Howler3.ctx.decodeAudioData(arraybuffer).then(success).catch(error);
        } else {
          Howler3.ctx.decodeAudioData(arraybuffer, success, error);
        }
      };
      var loadSound = function(self, buffer) {
        if (buffer && !self._duration) {
          self._duration = buffer.duration;
        }
        if (Object.keys(self._sprite).length === 0) {
          self._sprite = { __default: [0, self._duration * 1e3] };
        }
        if (self._state !== "loaded") {
          self._state = "loaded";
          self._emit("load");
          self._loadQueue();
        }
      };
      var setupAudioContext = function() {
        if (!Howler3.usingWebAudio) {
          return;
        }
        try {
          if (typeof AudioContext !== "undefined") {
            Howler3.ctx = new AudioContext();
          } else if (typeof webkitAudioContext !== "undefined") {
            Howler3.ctx = new webkitAudioContext();
          } else {
            Howler3.usingWebAudio = false;
          }
        } catch (e) {
          Howler3.usingWebAudio = false;
        }
        if (!Howler3.ctx) {
          Howler3.usingWebAudio = false;
        }
        var iOS = /iP(hone|od|ad)/.test(Howler3._navigator && Howler3._navigator.platform);
        var appVersion = Howler3._navigator && Howler3._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/);
        var version = appVersion ? parseInt(appVersion[1], 10) : null;
        if (iOS && version && version < 9) {
          var safari = /safari/.test(Howler3._navigator && Howler3._navigator.userAgent.toLowerCase());
          if (Howler3._navigator && !safari) {
            Howler3.usingWebAudio = false;
          }
        }
        if (Howler3.usingWebAudio) {
          Howler3.masterGain = typeof Howler3.ctx.createGain === "undefined" ? Howler3.ctx.createGainNode() : Howler3.ctx.createGain();
          Howler3.masterGain.gain.setValueAtTime(Howler3._muted ? 0 : Howler3._volume, Howler3.ctx.currentTime);
          Howler3.masterGain.connect(Howler3.ctx.destination);
        }
        Howler3._setup();
      };
      if (typeof define === "function" && define.amd) {
        define([], function() {
          return {
            Howler: Howler3,
            Howl: Howl3
          };
        });
      }
      if (typeof exports !== "undefined") {
        exports.Howler = Howler3;
        exports.Howl = Howl3;
      }
      if (typeof global !== "undefined") {
        global.HowlerGlobal = HowlerGlobal2;
        global.Howler = Howler3;
        global.Howl = Howl3;
        global.Sound = Sound2;
      } else if (typeof window !== "undefined") {
        window.HowlerGlobal = HowlerGlobal2;
        window.Howler = Howler3;
        window.Howl = Howl3;
        window.Sound = Sound2;
      }
    })();
    (function() {
      "use strict";
      HowlerGlobal.prototype._pos = [0, 0, 0];
      HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0];
      HowlerGlobal.prototype.stereo = function(pan) {
        var self = this;
        if (!self.ctx || !self.ctx.listener) {
          return self;
        }
        for (var i = self._howls.length - 1; i >= 0; i--) {
          self._howls[i].stereo(pan);
        }
        return self;
      };
      HowlerGlobal.prototype.pos = function(x, y, z) {
        var self = this;
        if (!self.ctx || !self.ctx.listener) {
          return self;
        }
        y = typeof y !== "number" ? self._pos[1] : y;
        z = typeof z !== "number" ? self._pos[2] : z;
        if (typeof x === "number") {
          self._pos = [x, y, z];
          if (typeof self.ctx.listener.positionX !== "undefined") {
            self.ctx.listener.positionX.setTargetAtTime(self._pos[0], Howler.ctx.currentTime, 0.1);
            self.ctx.listener.positionY.setTargetAtTime(self._pos[1], Howler.ctx.currentTime, 0.1);
            self.ctx.listener.positionZ.setTargetAtTime(self._pos[2], Howler.ctx.currentTime, 0.1);
          } else {
            self.ctx.listener.setPosition(self._pos[0], self._pos[1], self._pos[2]);
          }
        } else {
          return self._pos;
        }
        return self;
      };
      HowlerGlobal.prototype.orientation = function(x, y, z, xUp, yUp, zUp) {
        var self = this;
        if (!self.ctx || !self.ctx.listener) {
          return self;
        }
        var or = self._orientation;
        y = typeof y !== "number" ? or[1] : y;
        z = typeof z !== "number" ? or[2] : z;
        xUp = typeof xUp !== "number" ? or[3] : xUp;
        yUp = typeof yUp !== "number" ? or[4] : yUp;
        zUp = typeof zUp !== "number" ? or[5] : zUp;
        if (typeof x === "number") {
          self._orientation = [x, y, z, xUp, yUp, zUp];
          if (typeof self.ctx.listener.forwardX !== "undefined") {
            self.ctx.listener.forwardX.setTargetAtTime(x, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.forwardY.setTargetAtTime(y, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.forwardZ.setTargetAtTime(z, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.upX.setTargetAtTime(xUp, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.upY.setTargetAtTime(yUp, Howler.ctx.currentTime, 0.1);
            self.ctx.listener.upZ.setTargetAtTime(zUp, Howler.ctx.currentTime, 0.1);
          } else {
            self.ctx.listener.setOrientation(x, y, z, xUp, yUp, zUp);
          }
        } else {
          return or;
        }
        return self;
      };
      Howl.prototype.init = /* @__PURE__ */ (function(_super) {
        return function(o) {
          var self = this;
          self._orientation = o.orientation || [1, 0, 0];
          self._stereo = o.stereo || null;
          self._pos = o.pos || null;
          self._pannerAttr = {
            coneInnerAngle: typeof o.coneInnerAngle !== "undefined" ? o.coneInnerAngle : 360,
            coneOuterAngle: typeof o.coneOuterAngle !== "undefined" ? o.coneOuterAngle : 360,
            coneOuterGain: typeof o.coneOuterGain !== "undefined" ? o.coneOuterGain : 0,
            distanceModel: typeof o.distanceModel !== "undefined" ? o.distanceModel : "inverse",
            maxDistance: typeof o.maxDistance !== "undefined" ? o.maxDistance : 1e4,
            panningModel: typeof o.panningModel !== "undefined" ? o.panningModel : "HRTF",
            refDistance: typeof o.refDistance !== "undefined" ? o.refDistance : 1,
            rolloffFactor: typeof o.rolloffFactor !== "undefined" ? o.rolloffFactor : 1
          };
          self._onstereo = o.onstereo ? [{ fn: o.onstereo }] : [];
          self._onpos = o.onpos ? [{ fn: o.onpos }] : [];
          self._onorientation = o.onorientation ? [{ fn: o.onorientation }] : [];
          return _super.call(this, o);
        };
      })(Howl.prototype.init);
      Howl.prototype.stereo = function(pan, id) {
        var self = this;
        if (!self._webAudio) {
          return self;
        }
        if (self._state !== "loaded") {
          self._queue.push({
            event: "stereo",
            action: function() {
              self.stereo(pan, id);
            }
          });
          return self;
        }
        var pannerType = typeof Howler.ctx.createStereoPanner === "undefined" ? "spatial" : "stereo";
        if (typeof id === "undefined") {
          if (typeof pan === "number") {
            self._stereo = pan;
            self._pos = [pan, 0, 0];
          } else {
            return self._stereo;
          }
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          var sound = self._soundById(ids[i]);
          if (sound) {
            if (typeof pan === "number") {
              sound._stereo = pan;
              sound._pos = [pan, 0, 0];
              if (sound._node) {
                sound._pannerAttr.panningModel = "equalpower";
                if (!sound._panner || !sound._panner.pan) {
                  setupPanner(sound, pannerType);
                }
                if (pannerType === "spatial") {
                  if (typeof sound._panner.positionX !== "undefined") {
                    sound._panner.positionX.setValueAtTime(pan, Howler.ctx.currentTime);
                    sound._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime);
                    sound._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime);
                  } else {
                    sound._panner.setPosition(pan, 0, 0);
                  }
                } else {
                  sound._panner.pan.setValueAtTime(pan, Howler.ctx.currentTime);
                }
              }
              self._emit("stereo", sound._id);
            } else {
              return sound._stereo;
            }
          }
        }
        return self;
      };
      Howl.prototype.pos = function(x, y, z, id) {
        var self = this;
        if (!self._webAudio) {
          return self;
        }
        if (self._state !== "loaded") {
          self._queue.push({
            event: "pos",
            action: function() {
              self.pos(x, y, z, id);
            }
          });
          return self;
        }
        y = typeof y !== "number" ? 0 : y;
        z = typeof z !== "number" ? -0.5 : z;
        if (typeof id === "undefined") {
          if (typeof x === "number") {
            self._pos = [x, y, z];
          } else {
            return self._pos;
          }
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          var sound = self._soundById(ids[i]);
          if (sound) {
            if (typeof x === "number") {
              sound._pos = [x, y, z];
              if (sound._node) {
                if (!sound._panner || sound._panner.pan) {
                  setupPanner(sound, "spatial");
                }
                if (typeof sound._panner.positionX !== "undefined") {
                  sound._panner.positionX.setValueAtTime(x, Howler.ctx.currentTime);
                  sound._panner.positionY.setValueAtTime(y, Howler.ctx.currentTime);
                  sound._panner.positionZ.setValueAtTime(z, Howler.ctx.currentTime);
                } else {
                  sound._panner.setPosition(x, y, z);
                }
              }
              self._emit("pos", sound._id);
            } else {
              return sound._pos;
            }
          }
        }
        return self;
      };
      Howl.prototype.orientation = function(x, y, z, id) {
        var self = this;
        if (!self._webAudio) {
          return self;
        }
        if (self._state !== "loaded") {
          self._queue.push({
            event: "orientation",
            action: function() {
              self.orientation(x, y, z, id);
            }
          });
          return self;
        }
        y = typeof y !== "number" ? self._orientation[1] : y;
        z = typeof z !== "number" ? self._orientation[2] : z;
        if (typeof id === "undefined") {
          if (typeof x === "number") {
            self._orientation = [x, y, z];
          } else {
            return self._orientation;
          }
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          var sound = self._soundById(ids[i]);
          if (sound) {
            if (typeof x === "number") {
              sound._orientation = [x, y, z];
              if (sound._node) {
                if (!sound._panner) {
                  if (!sound._pos) {
                    sound._pos = self._pos || [0, 0, -0.5];
                  }
                  setupPanner(sound, "spatial");
                }
                if (typeof sound._panner.orientationX !== "undefined") {
                  sound._panner.orientationX.setValueAtTime(x, Howler.ctx.currentTime);
                  sound._panner.orientationY.setValueAtTime(y, Howler.ctx.currentTime);
                  sound._panner.orientationZ.setValueAtTime(z, Howler.ctx.currentTime);
                } else {
                  sound._panner.setOrientation(x, y, z);
                }
              }
              self._emit("orientation", sound._id);
            } else {
              return sound._orientation;
            }
          }
        }
        return self;
      };
      Howl.prototype.pannerAttr = function() {
        var self = this;
        var args = arguments;
        var o, id, sound;
        if (!self._webAudio) {
          return self;
        }
        if (args.length === 0) {
          return self._pannerAttr;
        } else if (args.length === 1) {
          if (typeof args[0] === "object") {
            o = args[0];
            if (typeof id === "undefined") {
              if (!o.pannerAttr) {
                o.pannerAttr = {
                  coneInnerAngle: o.coneInnerAngle,
                  coneOuterAngle: o.coneOuterAngle,
                  coneOuterGain: o.coneOuterGain,
                  distanceModel: o.distanceModel,
                  maxDistance: o.maxDistance,
                  refDistance: o.refDistance,
                  rolloffFactor: o.rolloffFactor,
                  panningModel: o.panningModel
                };
              }
              self._pannerAttr = {
                coneInnerAngle: typeof o.pannerAttr.coneInnerAngle !== "undefined" ? o.pannerAttr.coneInnerAngle : self._coneInnerAngle,
                coneOuterAngle: typeof o.pannerAttr.coneOuterAngle !== "undefined" ? o.pannerAttr.coneOuterAngle : self._coneOuterAngle,
                coneOuterGain: typeof o.pannerAttr.coneOuterGain !== "undefined" ? o.pannerAttr.coneOuterGain : self._coneOuterGain,
                distanceModel: typeof o.pannerAttr.distanceModel !== "undefined" ? o.pannerAttr.distanceModel : self._distanceModel,
                maxDistance: typeof o.pannerAttr.maxDistance !== "undefined" ? o.pannerAttr.maxDistance : self._maxDistance,
                refDistance: typeof o.pannerAttr.refDistance !== "undefined" ? o.pannerAttr.refDistance : self._refDistance,
                rolloffFactor: typeof o.pannerAttr.rolloffFactor !== "undefined" ? o.pannerAttr.rolloffFactor : self._rolloffFactor,
                panningModel: typeof o.pannerAttr.panningModel !== "undefined" ? o.pannerAttr.panningModel : self._panningModel
              };
            }
          } else {
            sound = self._soundById(parseInt(args[0], 10));
            return sound ? sound._pannerAttr : self._pannerAttr;
          }
        } else if (args.length === 2) {
          o = args[0];
          id = parseInt(args[1], 10);
        }
        var ids = self._getSoundIds(id);
        for (var i = 0; i < ids.length; i++) {
          sound = self._soundById(ids[i]);
          if (sound) {
            var pa = sound._pannerAttr;
            pa = {
              coneInnerAngle: typeof o.coneInnerAngle !== "undefined" ? o.coneInnerAngle : pa.coneInnerAngle,
              coneOuterAngle: typeof o.coneOuterAngle !== "undefined" ? o.coneOuterAngle : pa.coneOuterAngle,
              coneOuterGain: typeof o.coneOuterGain !== "undefined" ? o.coneOuterGain : pa.coneOuterGain,
              distanceModel: typeof o.distanceModel !== "undefined" ? o.distanceModel : pa.distanceModel,
              maxDistance: typeof o.maxDistance !== "undefined" ? o.maxDistance : pa.maxDistance,
              refDistance: typeof o.refDistance !== "undefined" ? o.refDistance : pa.refDistance,
              rolloffFactor: typeof o.rolloffFactor !== "undefined" ? o.rolloffFactor : pa.rolloffFactor,
              panningModel: typeof o.panningModel !== "undefined" ? o.panningModel : pa.panningModel
            };
            var panner = sound._panner;
            if (!panner) {
              if (!sound._pos) {
                sound._pos = self._pos || [0, 0, -0.5];
              }
              setupPanner(sound, "spatial");
              panner = sound._panner;
            }
            panner.coneInnerAngle = pa.coneInnerAngle;
            panner.coneOuterAngle = pa.coneOuterAngle;
            panner.coneOuterGain = pa.coneOuterGain;
            panner.distanceModel = pa.distanceModel;
            panner.maxDistance = pa.maxDistance;
            panner.refDistance = pa.refDistance;
            panner.rolloffFactor = pa.rolloffFactor;
            panner.panningModel = pa.panningModel;
          }
        }
        return self;
      };
      Sound.prototype.init = /* @__PURE__ */ (function(_super) {
        return function() {
          var self = this;
          var parent = self._parent;
          self._orientation = parent._orientation;
          self._stereo = parent._stereo;
          self._pos = parent._pos;
          self._pannerAttr = parent._pannerAttr;
          _super.call(this);
          if (self._stereo) {
            parent.stereo(self._stereo);
          } else if (self._pos) {
            parent.pos(self._pos[0], self._pos[1], self._pos[2], self._id);
          }
        };
      })(Sound.prototype.init);
      Sound.prototype.reset = /* @__PURE__ */ (function(_super) {
        return function() {
          var self = this;
          var parent = self._parent;
          self._orientation = parent._orientation;
          self._stereo = parent._stereo;
          self._pos = parent._pos;
          self._pannerAttr = parent._pannerAttr;
          if (self._stereo) {
            parent.stereo(self._stereo);
          } else if (self._pos) {
            parent.pos(self._pos[0], self._pos[1], self._pos[2], self._id);
          } else if (self._panner) {
            self._panner.disconnect(0);
            self._panner = void 0;
            parent._refreshBuffer(self);
          }
          return _super.call(this);
        };
      })(Sound.prototype.reset);
      var setupPanner = function(sound, type) {
        type = type || "spatial";
        if (type === "spatial") {
          sound._panner = Howler.ctx.createPanner();
          sound._panner.coneInnerAngle = sound._pannerAttr.coneInnerAngle;
          sound._panner.coneOuterAngle = sound._pannerAttr.coneOuterAngle;
          sound._panner.coneOuterGain = sound._pannerAttr.coneOuterGain;
          sound._panner.distanceModel = sound._pannerAttr.distanceModel;
          sound._panner.maxDistance = sound._pannerAttr.maxDistance;
          sound._panner.refDistance = sound._pannerAttr.refDistance;
          sound._panner.rolloffFactor = sound._pannerAttr.rolloffFactor;
          sound._panner.panningModel = sound._pannerAttr.panningModel;
          if (typeof sound._panner.positionX !== "undefined") {
            sound._panner.positionX.setValueAtTime(sound._pos[0], Howler.ctx.currentTime);
            sound._panner.positionY.setValueAtTime(sound._pos[1], Howler.ctx.currentTime);
            sound._panner.positionZ.setValueAtTime(sound._pos[2], Howler.ctx.currentTime);
          } else {
            sound._panner.setPosition(sound._pos[0], sound._pos[1], sound._pos[2]);
          }
          if (typeof sound._panner.orientationX !== "undefined") {
            sound._panner.orientationX.setValueAtTime(sound._orientation[0], Howler.ctx.currentTime);
            sound._panner.orientationY.setValueAtTime(sound._orientation[1], Howler.ctx.currentTime);
            sound._panner.orientationZ.setValueAtTime(sound._orientation[2], Howler.ctx.currentTime);
          } else {
            sound._panner.setOrientation(sound._orientation[0], sound._orientation[1], sound._orientation[2]);
          }
        } else {
          sound._panner = Howler.ctx.createStereoPanner();
          sound._panner.pan.setValueAtTime(sound._stereo, Howler.ctx.currentTime);
        }
        sound._panner.connect(sound._node);
        if (!sound._paused) {
          sound._parent.pause(sound._id, true).play(sound._id, true);
        }
      };
    })();
  }
});

// src/game.ts
import * as THREE2 from "three";

// ../home/sandbox/node_modules/eventemitter3/index.mjs
var import_index = __toESM(require_eventemitter3(), 1);
var eventemitter3_default = import_index.default;

// src/types.ts
var WAND_MARKER_MODES = {
  red: {
    id: "red",
    labelJa: "\u8D64\u30DE\u30FC\u30AB\u30FC",
    shortJa: "\u8D64",
    swatchCss: "#ff4252"
  },
  green: {
    id: "green",
    labelJa: "\u7DD1\u30DE\u30FC\u30AB\u30FC",
    shortJa: "\u7DD1",
    swatchCss: "#38e882"
  },
  blue: {
    id: "blue",
    labelJa: "\u9752\u30DE\u30FC\u30AB\u30FC",
    shortJa: "\u9752",
    swatchCss: "#38c8ff"
  },
  bright: {
    id: "bright",
    labelJa: "\u5149\u6E90\u30FB\u52D5\u304D",
    shortJa: "\u5149",
    swatchCss: "#fff2b0"
  }
};
var SPELLS = {
  ignis: {
    id: "ignis",
    nameJa: "\u30D5\u30A1\u30A4\u30A2",
    roleJa: "\u708E\u6483",
    colorHex: 16739115,
    cssColor: "#ff6b2b",
    cooldown: 0.48,
    keywords: [
      "\u30D5\u30A1\u30A4\u30A2",
      "\u30D5\u30A1\u30A4\u30A2\u30FC",
      "\u30D5\u30A1\u30A4\u30E4\u30FC",
      "\u30D5\u30A1\u30A4\u30E4",
      "\u3075\u3041\u3044\u3042",
      "\u3075\u3041\u3044\u3042\u30FC",
      "\u3075\u3041\u3044\u3084",
      "\u3075\u3041\u3044\u3084\u30FC",
      "\u30D5\u30A1\u30A3\u30A2",
      "\u3075\u3041\u3043\u3042",
      "\u30D5\u30A1\u30A4",
      "\u3075\u3041\u3044",
      "\u30CF\u30A4\u30E4\u30FC",
      "\u306F\u3044\u3084\u30FC",
      "\u30D1\u30A4\u30A2",
      "\u3071\u3044\u3042",
      "\u30D0\u30A4\u30A2",
      "\u3070\u3044\u3042",
      "\u706B",
      "\u708E",
      "\u307B\u306E\u304A",
      "\u706B\u708E",
      "\u304B\u3048\u3093",
      "\u71C3\u3048\u308D",
      "\u3082\u3048\u308D",
      "fire",
      "\u30A4\u30B0\u30CB\u30B9",
      "\u3044\u3050\u306B\u3059",
      "ignis"
    ]
  },
  glacies: {
    id: "glacies",
    nameJa: "\u30A2\u30A4\u30B9",
    roleJa: "\u6C37\u7D50",
    colorHex: 4643071,
    cssColor: "#46d8ff",
    cooldown: 1.6,
    keywords: [
      "\u30A2\u30A4\u30B9",
      "\u3042\u3044\u3059",
      "\u30A2\u30A4\u30BA",
      "\u3042\u3044\u305A",
      "\u30A2\u30A4\u30B7",
      "\u3042\u3044\u3057",
      "\u30A2\u30A4\u30B7\u30AF\u30EB",
      "\u30A2\u30A4\u30B9\u30AF\u30EA\u30FC\u30E0",
      "\u3042\u3044\u3064",
      "\u30A2\u30A4\u30C4",
      "\u30A2\u30EA\u30B9",
      "\u3042\u308A\u3059",
      "\u5408\u56F3",
      "\u6C37",
      "\u3053\u304A\u308A",
      "\u51CD\u308C",
      "\u3053\u304A\u308C",
      "\u30D5\u30EA\u30FC\u30BA",
      "\u3075\u308A\u30FC\u305A",
      "\u6B62\u3081",
      "\u6B62\u307E\u308C",
      "\u3068\u307E\u308C",
      "ice",
      "freeze",
      "\u30B0\u30E9\u30AD\u30A8\u30B9",
      "\u3050\u3089\u304D\u3048\u3059",
      "glacies"
    ]
  },
  ventus: {
    id: "ventus",
    nameJa: "\u30B5\u30F3\u30C0\u30FC",
    roleJa: "\u96F7\u6483",
    colorHex: 12154367,
    cssColor: "#b975ff",
    cooldown: 1.35,
    keywords: [
      "\u30B5\u30F3\u30C0\u30FC",
      "\u3055\u3093\u3060\u30FC",
      "\u30B5\u30F3\u30C0",
      "\u3055\u3093\u3060",
      "\u30B5\u30F3\u30C0\u30A1",
      "\u30B5\u30F3\u30C0\u30FC\u30B9",
      "\u3055\u3093\u3060\u30FC\u3059",
      "\u30B5\u30F3\u30C7\u30FC",
      "\u3055\u3093\u3067\u30FC",
      "\u30B5\u30F3\u30C7",
      "\u3055\u3093\u3067",
      "\u4E09\u6BB5",
      "\u3055\u3093\u3060\u3093",
      "\u6563\u5F3E",
      "\u3055\u3093\u3060\u3093",
      "\u30B5\u30F3\u30C0\u30EB",
      "\u3055\u3093\u3060\u308B",
      "\u30B6\u30F3\u30C0",
      "\u3056\u3093\u3060",
      "\u96F7",
      "\u304B\u307F\u306A\u308A",
      "\u3044\u304B\u305A\u3061",
      "\u96FB\u6483",
      "\u3067\u3093\u3052\u304D",
      "\u30E9\u30A4\u30C8\u30CB\u30F3\u30B0",
      "\u3089\u3044\u3068\u306B\u3093\u3050",
      "\u30DC\u30EB\u30C8",
      "\u307C\u308B\u3068",
      "\u5439\u304D\u98DB",
      "\u5439\u3063\u98DB",
      "thunder",
      "lightning",
      "bolt",
      "\u30F4\u30A7\u30F3\u30C8\u30A5\u30B9",
      "\u30D9\u30F3\u30C8\u30A5\u30B9",
      "ventus"
    ]
  },
  aegis: {
    id: "aegis",
    nameJa: "\u30B7\u30FC\u30EB\u30C9",
    roleJa: "\u9632\u5FA1",
    colorHex: 16240980,
    cssColor: "#f7d154",
    cooldown: 2.6,
    keywords: [
      "\u30B7\u30FC\u30EB\u30C9",
      "\u3057\u30FC\u308B\u3069",
      "\u30B7\u30EB\u30C8",
      "\u3057\u308B\u3068",
      "\u30B7\u30EB\u30C9",
      "\u3057\u308B\u3069",
      "\u30B7\u30FC\u30EB",
      "\u3057\u30FC\u308B",
      "\u30B7\u30FC\u30C9",
      "\u3057\u30FC\u3069",
      "\u30B7\u30E5\u30FC\u30EB\u30C9",
      "\u3057\u3085\u30FC\u308B\u3069",
      "\u30D5\u30A3\u30FC\u30EB\u30C9",
      "\u3075\u3043\u30FC\u308B\u3069",
      "\u76FE",
      "\u9632\u5FA1",
      "\u307C\u3046\u304E\u3087",
      "\u5B88\u308C",
      "\u307E\u3082\u308C",
      "\u30D0\u30EA\u30A2",
      "\u3070\u308A\u3042",
      "\u30AC\u30FC\u30C9",
      "\u304C\u30FC\u3069",
      "shield",
      "guard",
      "barrier",
      "\u30A2\u30A8\u30AE\u30B9",
      "\u3042\u3048\u304E\u3059",
      "aegis"
    ]
  }
};
var SPELL_ORDER = ["ignis", "glacies", "ventus", "aegis"];

// src/platform.ts
var memStore = /* @__PURE__ */ new Map();
var HIGH_SCORE_KEY = "mystic_wand_duel_ar_highscore";
async function loadHighScore() {
  try {
    const pf = window.pillowfort?.storage;
    if (pf?.getItem) {
      const val = await Promise.race([
        Promise.resolve(pf.getItem(HIGH_SCORE_KEY)),
        new Promise((resolve) => setTimeout(() => resolve(null), 300))
      ]);
      if (val) {
        const parsed = parseInt(val, 10);
        return Number.isFinite(parsed) ? parsed : 0;
      }
      return 0;
    }
  } catch {
  }
  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_KEY);
    if (raw) {
      const parsed = parseInt(raw, 10);
      return Number.isFinite(parsed) ? parsed : 0;
    }
  } catch {
    const mem = memStore.get(HIGH_SCORE_KEY);
    return mem ? parseInt(mem, 10) || 0 : 0;
  }
  return 0;
}
function saveHighScore(score) {
  const str = String(Math.max(0, Math.floor(score)));
  memStore.set(HIGH_SCORE_KEY, str);
  try {
    const pf = window.pillowfort?.storage;
    if (pf?.setItem) {
      void pf.setItem(HIGH_SCORE_KEY, str);
      return;
    }
  } catch {
  }
  try {
    window.localStorage.setItem(HIGH_SCORE_KEY, str);
  } catch {
  }
}

// src/systems/mediaPermissions.ts
function isEmbeddedIframe() {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}
function isFeatureBlockedByPolicy(feature) {
  const doc = document;
  try {
    if (doc.permissionsPolicy?.allowsFeature) {
      return doc.permissionsPolicy.allowsFeature(feature) === false;
    }
    if (doc.featurePolicy?.allowsFeature) {
      return doc.featurePolicy.allowsFeature(feature) === false;
    }
  } catch {
  }
  return false;
}
function hasActiveUserGesture() {
  const nav = navigator;
  if (nav.userActivation && typeof nav.userActivation.isActive === "boolean") {
    return nav.userActivation.isActive;
  }
  return true;
}
async function queryPermissionState(name) {
  try {
    if (!navigator.permissions?.query) return "unknown";
    const status = await navigator.permissions.query({ name });
    if (status.state === "granted" || status.state === "denied" || status.state === "prompt") {
      return status.state;
    }
  } catch {
  }
  return "unknown";
}
async function listMediaInputDevices(kind) {
  try {
    if (!navigator.mediaDevices?.enumerateDevices) {
      return { total: -1, deviceIds: [] };
    }
    const devices = await navigator.mediaDevices.enumerateDevices();
    const matched = devices.filter((d) => d.kind === kind);
    const deviceIds = matched.map((d) => d.deviceId).filter((id) => Boolean(id));
    return { total: matched.length, deviceIds };
  } catch {
    return { total: -1, deviceIds: [] };
  }
}

// src/systems/audio.ts
var import_howler = __toESM(require_howler());
var AudioManager = class {
  bgm = null;
  sfx = /* @__PURE__ */ new Map();
  unlocked = false;
  muted = false;
  constructor() {
    this.bgm = new import_howler.Howl({
      src: ["assets/audio/bgm_sanctum.mp3"],
      loop: true,
      volume: 0.34,
      preload: true
    });
    const names = [
      "swing",
      "ignis",
      "glacies",
      "ventus",
      "aegis",
      "block",
      "hit",
      "damage",
      "telegraph",
      "click"
    ];
    for (const name of names) {
      this.sfx.set(
        name,
        new import_howler.Howl({
          src: [`assets/audio/sfx_${name}.wav`],
          volume: name === "swing" ? 0.55 : 0.72,
          preload: true
        })
      );
    }
  }
  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    try {
      if (import_howler.Howler.ctx && import_howler.Howler.ctx.state === "suspended") {
        void import_howler.Howler.ctx.resume();
      }
      if (this.bgm && !this.bgm.playing() && !this.muted) {
        this.bgm.play();
      }
    } catch {
    }
  }
  play(name) {
    if (!this.unlocked || this.muted) return;
    const sound = this.sfx.get(name);
    if (!sound) return;
    try {
      sound.rate(0.95 + Math.random() * 0.1);
      sound.play();
    } catch {
    }
  }
  toggleMute() {
    this.muted = !this.muted;
    import_howler.Howler.mute(this.muted);
    if (!this.muted && this.unlocked && this.bgm && !this.bgm.playing()) {
      this.bgm.play();
    }
    return this.muted;
  }
  isMuted() {
    return this.muted;
  }
};

// src/systems/scene3d.ts
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
var Scene3D = class {
  scene;
  camera;
  renderer;
  composer;
  bloomPass;
  archiveGroup = new THREE.Group();
  arFloorRing;
  brazierLights = [];
  dustPoints;
  // Webcam AR background
  videoTexture = null;
  arMode = false;
  // Loaded templates
  wandTemplate = null;
  golemTemplate = null;
  wispTemplate = null;
  pillarTemplate = null;
  stoneWallTex = null;
  stoneWallNorm = null;
  stoneWallRough = null;
  // First-person Wand Viewmodel
  wandPivot = new THREE.Group();
  wandCrystalMat = null;
  wandTipLight;
  wandSwingAnim = 0;
  wandAimX = 0;
  wandAimY = 0;
  wandDisplayAimX = 0;
  wandDisplayAimY = 0;
  wandTrailTimer = 0;
  aimRaycaster = new THREE.Raycaster();
  aimNdcVec = new THREE.Vector2();
  // Aegis Shield Dome
  shieldGroup = new THREE.Group();
  shieldMesh;
  shieldRing;
  shieldOpacity = 0;
  shieldPulse = 0;
  // Camera shake
  shakeIntensity = 0;
  // Pooled burst particles
  particles = [];
  particleGeo = new THREE.OctahedronGeometry(0.11, 0);
  canvas;
  onResizeBound;
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(1183004);
    this.scene.fog = new THREE.FogExp2(1314336, 0.026);
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(58, w / Math.max(h, 1), 0.08, 90);
    this.camera.position.set(0, 1.65, 0);
    this.scene.add(this.camera);
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.52, 0.45, 0.72);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());
    const hemi = new THREE.HemisphereLight(14207231, 4863014, 1.35);
    this.scene.add(hemi);
    const dir = new THREE.DirectionalLight(16769202, 2.4);
    dir.position.set(5, 11, 6);
    dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    dir.shadow.camera.near = 1;
    dir.shadow.camera.far = 36;
    dir.shadow.camera.left = -12;
    dir.shadow.camera.right = 12;
    dir.shadow.camera.top = 12;
    dir.shadow.camera.bottom = -12;
    this.scene.add(dir);
    const rim = new THREE.DirectionalLight(8037119, 1.1);
    rim.position.set(-4, 6, -24);
    this.scene.add(rim);
    const ringGeo = new THREE.RingGeometry(2.6, 2.95, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 15123064,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    this.arFloorRing = new THREE.Mesh(ringGeo, ringMat);
    this.arFloorRing.rotation.x = -Math.PI / 2;
    this.arFloorRing.position.set(0, 0.03, -10);
    this.scene.add(this.arFloorRing);
    this.dustPoints = this.createDustMotes();
    this.scene.add(this.dustPoints);
    this.wandPivot.position.set(0.36, -0.3, -0.52);
    this.camera.add(this.wandPivot);
    this.wandTipLight = new THREE.PointLight(SPELLS.ignis.colorHex, 2.5, 4.5, 2);
    this.wandTipLight.position.set(0, 0.02, -0.52);
    this.wandPivot.add(this.wandTipLight);
    const shieldGeo = new THREE.IcosahedronGeometry(0.92, 2);
    const shieldMat = new THREE.MeshStandardMaterial({
      color: 16240980,
      emissive: 15250736,
      emissiveIntensity: 1.8,
      transparent: true,
      opacity: 0,
      wireframe: true,
      depthWrite: false
    });
    this.shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    this.shieldMesh.scale.set(1.25, 0.95, 0.45);
    this.shieldGroup.add(this.shieldMesh);
    const sRingGeo = new THREE.TorusGeometry(0.82, 0.016, 12, 48);
    const sRingMat = new THREE.MeshBasicMaterial({
      color: 16773296,
      transparent: true,
      opacity: 0
    });
    this.shieldRing = new THREE.Mesh(sRingGeo, sRingMat);
    this.shieldGroup.add(this.shieldRing);
    this.shieldGroup.position.set(0, -0.02, -1.68);
    this.shieldGroup.visible = false;
    this.camera.add(this.shieldGroup);
    this.scene.add(this.archiveGroup);
    this.onResizeBound = () => this.handleResize();
    window.addEventListener("resize", this.onResizeBound);
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
  }
  async loadAssets() {
    const texLoader = new THREE.TextureLoader();
    const gltfLoader = new GLTFLoader();
    const loadTex = (url, isSRGB, repeatX = 1, repeatY = 1) => texLoader.loadAsync(url).then((tex) => {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    });
    const [
      floorCol,
      floorNorm,
      floorRough,
      wallCol,
      wallNorm,
      wallRough,
      wandGltf,
      golemGltf,
      wispGltf,
      pillarGltf
    ] = await Promise.all([
      loadTex("assets/textures/stone_floor.png", true, 7, 14),
      loadTex("assets/textures/stone_floor_normal.png", false, 7, 14),
      loadTex("assets/textures/stone_floor_roughness.png", false, 7, 14),
      loadTex("assets/textures/stone_wall.png", true, 3, 2),
      loadTex("assets/textures/stone_wall_normal.png", false, 3, 2),
      loadTex("assets/textures/stone_wall_roughness.png", false, 3, 2),
      gltfLoader.loadAsync("assets/models/wand.glb"),
      gltfLoader.loadAsync("assets/models/stone_golem.glb"),
      gltfLoader.loadAsync("assets/models/shadow_wisp.glb"),
      gltfLoader.loadAsync("assets/models/archive_pillar.glb")
    ]);
    this.stoneWallTex = wallCol;
    this.stoneWallNorm = wallNorm;
    this.stoneWallRough = wallRough;
    this.wandTemplate = wandGltf.scene;
    this.golemTemplate = golemGltf.scene;
    this.wispTemplate = wispGltf.scene;
    this.pillarTemplate = pillarGltf.scene;
    this.applyStoneTexture(this.golemTemplate, "GolemStone");
    this.applyStoneTexture(this.pillarTemplate, "PillarStone");
    this.buildArchiveEnvironment(floorCol, floorNorm, floorRough, wallCol, wallNorm, wallRough);
    this.attachWandViewmodel();
  }
  applyStoneTexture(root, matName) {
    if (!this.stoneWallTex) return;
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
        if (obj.material.name.includes(matName)) {
          obj.material.map = this.stoneWallTex;
          obj.material.normalMap = this.stoneWallNorm;
          obj.material.roughnessMap = this.stoneWallRough;
          obj.material.needsUpdate = true;
        }
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }
  buildArchiveEnvironment(floorCol, floorNorm, floorRough, wallCol, wallNorm, wallRough) {
    const floorGeo = new THREE.PlaneGeometry(24, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorCol,
      normalMap: floorNorm,
      roughnessMap: floorRough,
      roughness: 0.85,
      metalness: 0.08
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -18);
    floor.receiveShadow = true;
    this.archiveGroup.add(floor);
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallCol,
      normalMap: wallNorm,
      roughnessMap: wallRough,
      roughness: 0.88,
      metalness: 0.06
    });
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(24, 11), wallMat);
    backWall.position.set(0, 5.2, -32);
    this.archiveGroup.add(backWall);
    for (const sx of [-9.5, 9.5]) {
      const sideWall = new THREE.Mesh(new THREE.PlaneGeometry(42, 11), wallMat);
      sideWall.position.set(sx, 5.2, -16);
      sideWall.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2;
      this.archiveGroup.add(sideWall);
    }
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 1709090,
      roughness: 0.95,
      metalness: 0.05
    });
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(24, 48), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 9.8, -18);
    this.archiveGroup.add(ceiling);
    const backSeal = new THREE.Mesh(
      new THREE.RingGeometry(2.4, 2.75, 48),
      new THREE.MeshBasicMaterial({ color: 15123064, transparent: true, opacity: 0.55 })
    );
    backSeal.position.set(0, 4.2, -31.8);
    this.archiveGroup.add(backSeal);
    if (this.pillarTemplate) {
      const zPositions = [-6, -13, -20, -27];
      for (const z of zPositions) {
        for (const side of [-1, 1]) {
          const p = this.pillarTemplate.clone(true);
          p.position.set(side * 6.8, 0, z);
          p.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
          this.archiveGroup.add(p);
          if (z === -6 || z === -13 || z === -20) {
            const pt = new THREE.PointLight(16751682, 9.5, 14, 2);
            pt.position.set(side * 5.9, 2.75, z);
            this.archiveGroup.add(pt);
            this.brazierLights.push(pt);
          }
        }
      }
    }
  }
  attachWandViewmodel() {
    if (!this.wandTemplate) return;
    const wand = this.wandTemplate.clone(true);
    wand.scale.setScalar(1.35);
    wand.rotation.set(Math.PI / 2, 0.12, 0);
    wand.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
        if (obj.material.name.includes("WandCrystal") || obj.material.name.includes("WandRune")) {
          obj.material = obj.material.clone();
          if (obj.material.name.includes("WandCrystal")) {
            this.wandCrystalMat = obj.material;
          }
        }
      }
    });
    this.wandPivot.add(wand);
    this.setWandSpellColor("ignis");
  }
  createDustMotes() {
    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = 0.4 + Math.random() * 5.2;
      positions[i * 3 + 2] = -2 - Math.random() * 26;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 16242827,
      size: 0.08,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    return new THREE.Points(geo, mat);
  }
  setARWebcamMode(active, videoEl) {
    this.arMode = active;
    this.archiveGroup.visible = !active;
    if (active && videoEl) {
      if (!this.videoTexture) {
        this.videoTexture = new THREE.VideoTexture(videoEl);
        this.videoTexture.colorSpace = THREE.SRGBColorSpace;
        this.videoTexture.wrapS = THREE.RepeatWrapping;
        this.videoTexture.repeat.x = -1;
        this.videoTexture.offset.x = 1;
      } else {
        this.videoTexture.needsUpdate = true;
      }
      this.scene.background = this.videoTexture;
      this.scene.fog = null;
    } else {
      this.scene.background = new THREE.Color(1183004);
      this.scene.fog = new THREE.FogExp2(1314336, 0.026);
    }
  }
  setWandSpellColor(spell) {
    const color = SPELLS[spell].colorHex;
    this.wandTipLight.color.setHex(color);
    if (this.wandCrystalMat) {
      this.wandCrystalMat.color.setHex(color);
      this.wandCrystalMat.emissive.setHex(color);
      this.wandCrystalMat.emissiveIntensity = 3.2;
    }
  }
  setAim(ndcX, ndcY) {
    this.wandAimX = ndcX;
    this.wandAimY = ndcY;
  }
  triggerWandSwing() {
    this.wandSwingAnim = 1;
  }
  getWandTipWorldPosition() {
    this.camera.updateMatrixWorld(true);
    this.wandPivot.updateMatrixWorld(true);
    const localTip = new THREE.Vector3(0, 0.01, -0.62);
    return this.wandPivot.localToWorld(localTip);
  }
  getAimRayDirection(ndcX, ndcY) {
    this.aimNdcVec.set(ndcX, ndcY);
    this.aimRaycaster.setFromCamera(this.aimNdcVec, this.camera);
    return this.aimRaycaster.ray.direction.clone().normalize();
  }
  setShieldActive(active) {
    if (active) {
      this.shieldGroup.visible = true;
      this.shieldOpacity = 1;
    } else {
      this.shieldOpacity = 0;
    }
  }
  pulseShieldBlock() {
    this.shieldPulse = 1;
    this.addCameraShake(0.14);
    const front = new THREE.Vector3(0, 1.55, -1.5);
    this.spawnBurst(front, 16240980, 24, 5.5);
  }
  addCameraShake(amount) {
    this.shakeIntensity = Math.min(0.35, this.shakeIntensity + amount);
  }
  createEnemyVisual(type) {
    const root = new THREE.Group();
    const template = type === "golem" ? this.golemTemplate : this.wispTemplate;
    let model;
    if (template) {
      model = template.clone(true);
      model.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
          obj.material = obj.material.clone();
          obj.castShadow = true;
          obj.receiveShadow = true;
        }
      });
    } else {
      model = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 2.2, 1),
        new THREE.MeshStandardMaterial({ color: 6710903 })
      );
    }
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    box.getSize(size);
    const targetH = type === "golem" ? 2.75 : 1.95;
    const scale = targetH / Math.max(size.y, 0.1);
    model.scale.setScalar(scale);
    const box2 = new THREE.Box3().setFromObject(model);
    const baseY = type === "wisp" ? 0.55 - box2.min.y : -box2.min.y;
    model.position.y = baseY;
    root.add(model);
    const barY = targetH + (type === "wisp" ? 0.85 : 0.42);
    const hpBarBg = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.16),
      new THREE.MeshBasicMaterial({ color: 1051672, transparent: true, opacity: 0.85 })
    );
    hpBarBg.position.set(0, barY, 0);
    root.add(hpBarBg);
    const hpBarFill = new THREE.Mesh(
      new THREE.PlaneGeometry(1.44, 0.1),
      new THREE.MeshBasicMaterial({ color: type === "golem" ? 16739133 : 12086271 })
    );
    hpBarFill.position.set(0, barY, 0.01);
    root.add(hpBarFill);
    const iceGeo = new THREE.OctahedronGeometry(type === "golem" ? 1.55 : 1.05, 1);
    const iceMat = new THREE.MeshStandardMaterial({
      color: 8055039,
      emissive: 2267596,
      emissiveIntensity: 0.9,
      roughness: 0.12,
      metalness: 0.15,
      transparent: true,
      opacity: 0.58
    });
    const iceCage = new THREE.Mesh(iceGeo, iceMat);
    iceCage.scale.set(0.95, 1.35, 0.95);
    iceCage.position.set(0, targetH * 0.52, 0);
    iceCage.visible = false;
    root.add(iceCage);
    const telOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 16, 12),
      new THREE.MeshBasicMaterial({
        color: type === "golem" ? 16732710 : 12997375,
        transparent: true,
        opacity: 0.92
      })
    );
    telOrb.position.set(0, targetH * 0.65, 0.72);
    telOrb.visible = false;
    root.add(telOrb);
    this.scene.add(root);
    return {
      root,
      model,
      hpBarBg,
      hpBarFill,
      iceCage,
      telegraphOrb: telOrb,
      hitFlashTimer: 0,
      baseY,
      type
    };
  }
  removeEnemyVisual(vis) {
    this.scene.remove(vis.root);
  }
  updateEnemyVisual(vis, hpRatio, frozen, telegraphProgress, time, dt) {
    const clamped = Math.max(1e-3, Math.min(1, hpRatio));
    vis.hpBarFill.scale.x = clamped;
    vis.hpBarFill.position.x = -0.72 * (1 - clamped);
    vis.hpBarBg.lookAt(this.camera.position);
    vis.hpBarFill.lookAt(this.camera.position);
    vis.iceCage.visible = frozen;
    if (frozen) {
      vis.iceCage.rotation.y += dt * 0.5;
    } else if (vis.type === "wisp") {
      vis.model.position.y = vis.baseY + Math.sin(time * 3.4 + vis.root.position.x) * 0.22;
      vis.model.rotation.y = Math.sin(time * 1.8) * 0.25;
    } else {
      vis.model.position.y = vis.baseY + Math.abs(Math.sin(time * 3.2)) * 0.08;
      vis.model.rotation.z = Math.sin(time * 3.2) * 0.04;
    }
    if (telegraphProgress > 0) {
      vis.telegraphOrb.visible = true;
      const s = 0.4 + telegraphProgress * 1.35 + Math.sin(time * 24) * 0.1;
      vis.telegraphOrb.scale.setScalar(s);
    } else {
      vis.telegraphOrb.visible = false;
    }
    if (vis.hitFlashTimer > 0) {
      vis.hitFlashTimer = Math.max(0, vis.hitFlashTimer - dt);
      const flash = vis.hitFlashTimer / 0.14;
      vis.model.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
          if (!obj.material.name.includes("Core") && !obj.material.name.includes("Glow")) {
            obj.material.emissive.setRGB(flash * 0.9, flash * 0.5, flash * 0.2);
          }
        }
      });
    }
  }
  createProjectileVisual(kind) {
    const group = new THREE.Group();
    let color = 16739115;
    let radius = 0.22;
    if (kind === "ignis") {
      color = SPELLS.ignis.colorHex;
      radius = 0.24;
    } else if (kind === "glacies") {
      color = SPELLS.glacies.colorHex;
      radius = 0.22;
    } else if (kind === "ventus") {
      color = SPELLS.ventus.colorHex;
      radius = 0.34;
    } else if (kind === "enemy_golem") {
      color = 16726831;
      radius = 0.32;
    } else if (kind === "enemy_wisp") {
      color = 13192191;
      radius = 0.25;
    }
    if (kind === "ventus") {
      for (let i = 0; i < 2; i++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.45 + i * 0.24, 0.045, 10, 24),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.88 })
        );
        ring.position.z = i * 0.22;
        group.add(ring);
      }
    } else if (kind === "glacies") {
      const spear = new THREE.Mesh(
        new THREE.ConeGeometry(0.16, 0.95, 6),
        new THREE.MeshStandardMaterial({
          color: 12580351,
          emissive: color,
          emissiveIntensity: 2.8,
          roughness: 0.1
        })
      );
      spear.rotation.x = -Math.PI / 2;
      group.add(spear);
    } else {
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(radius, 1),
        new THREE.MeshBasicMaterial({ color: 16777215 })
      );
      const aura = new THREE.Mesh(
        new THREE.SphereGeometry(radius * 1.55, 14, 10),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 })
      );
      group.add(core, aura);
    }
    const light = new THREE.PointLight(color, 4, 6.5, 2);
    group.add(light);
    this.scene.add(group);
    return { mesh: group, light, trailTimer: 0 };
  }
  removeProjectileVisual(vis) {
    this.scene.remove(vis.mesh);
  }
  spawnBurst(pos, colorHex, count = 16, speed = 4.2, scaleMul = 1) {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.95 });
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(this.particleGeo, mat.clone());
      mesh.position.copy(pos);
      const scale = (0.45 + Math.random() * 0.95) * scaleMul;
      mesh.scale.setScalar(scale);
      this.scene.add(mesh);
      const dir = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.35,
        Math.random() - 0.5
      ).normalize();
      const spd = speed * (0.45 + Math.random() * 0.85);
      this.particles.push({
        mesh,
        vel: dir.multiplyScalar(spd),
        life: 0.32 + Math.random() * 0.35,
        maxLife: 0.65,
        startScale: scale
      });
    }
  }
  update(dt, elapsed, selectedSpell) {
    for (let i = 0; i < this.brazierLights.length; i++) {
      this.brazierLights[i].intensity = 8.5 + Math.sin(elapsed * 7.2 + i * 2.1) * 1.6;
    }
    this.arFloorRing.rotation.z = elapsed * 0.22;
    this.dustPoints.rotation.y = elapsed * 0.025;
    if (this.wandSwingAnim > 0) {
      this.wandSwingAnim = Math.max(0, this.wandSwingAnim - dt * 3.8);
    }
    const aimAlpha = 1 - Math.exp(-18 * dt);
    this.wandDisplayAimX += (this.wandAimX - this.wandDisplayAimX) * aimAlpha;
    this.wandDisplayAimY += (this.wandAimY - this.wandDisplayAimY) * aimAlpha;
    const swingArc = Math.sin(this.wandSwingAnim * Math.PI);
    const idleBob = Math.sin(elapsed * 2.4) * 0.012;
    const px = 0.34 + this.wandDisplayAimX * 0.18 - swingArc * 0.08;
    const py = -0.28 + this.wandDisplayAimY * 0.14 + idleBob + swingArc * 0.07;
    const pz = -0.5 - swingArc * 0.14;
    this.wandPivot.position.set(px, py, pz);
    const halfFovTan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5));
    const aimDist = 12;
    const targetLocalX = this.wandDisplayAimX * aimDist * halfFovTan * this.camera.aspect;
    const targetLocalY = this.wandDisplayAimY * aimDist * halfFovTan;
    const targetLocalZ = -aimDist;
    const dx = targetLocalX - px;
    const dy = targetLocalY - py;
    const forwardDist = Math.max(0.5, -(targetLocalZ - pz));
    const yaw = THREE.MathUtils.clamp(Math.atan2(-dx, forwardDist), -0.82, 0.82);
    const pitch = THREE.MathUtils.clamp(Math.atan2(dy, Math.hypot(dx, forwardDist)), -0.62, 0.68);
    this.wandPivot.rotation.order = "YXZ";
    this.wandPivot.rotation.set(
      pitch - swingArc * 0.48,
      yaw + swingArc * 0.2,
      -this.wandDisplayAimX * 0.12 + swingArc * 0.3
    );
    this.wandTrailTimer += dt;
    if (this.wandSwingAnim > 0.15 && this.wandTrailTimer > 0.028) {
      this.wandTrailTimer = 0;
      const tipPos = this.getWandTipWorldPosition();
      this.spawnBurst(tipPos, SPELLS[selectedSpell].colorHex, 3, 0.75, 0.16);
    }
    const sMat = this.shieldMesh.material;
    const rMat = this.shieldRing.material;
    const targetOp = this.shieldOpacity;
    const curOp = sMat.opacity;
    const nextOp = curOp + (targetOp * 0.38 - curOp) * Math.min(1, dt * 10);
    sMat.opacity = nextOp;
    rMat.opacity = Math.min(0.9, nextOp * 2.1);
    if (this.shieldPulse > 0) {
      this.shieldPulse = Math.max(0, this.shieldPulse - dt * 4);
      sMat.emissiveIntensity = 1.8 + this.shieldPulse * 4.5;
    } else {
      sMat.emissiveIntensity = 1.8;
    }
    this.shieldMesh.rotation.z += dt * 0.6;
    this.shieldRing.rotation.z -= dt * 1.1;
    this.shieldGroup.visible = nextOp > 0.015;
    if (this.shakeIntensity > 0) {
      this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 1.4);
      this.camera.position.set(
        (Math.random() - 0.5) * this.shakeIntensity,
        1.65 + (Math.random() - 0.5) * this.shakeIntensity,
        0
      );
    } else {
      this.camera.position.set(0, 1.65, 0);
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }
      p.mesh.position.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(0.95);
      const ratio = p.life / p.maxLife;
      p.mesh.scale.setScalar(p.startScale * ratio);
      p.mesh.material.opacity = ratio;
    }
  }
  render() {
    this.composer.render();
  }
  handleResize() {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    if (w <= 0 || h <= 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
  }
  dispose() {
    window.removeEventListener("resize", this.onResizeBound);
    this.renderer.dispose();
  }
};

// src/systems/webcamTracker.ts
var WebcamWandTracker = class {
  video;
  canvas;
  ctx;
  stream = null;
  active = false;
  onUnexpectedStop;
  // 160x90 gives ~14.4k pixels: crisp marker localization with <0.3ms JS cost
  width = 160;
  height = 90;
  gridCols = 16;
  gridRows = 9;
  cellW = 10;
  cellH = 10;
  cellWeights;
  pixelScores;
  prevLuma = null;
  markerMode = "red";
  markerDetected = false;
  lostTimer = 0;
  confidence = 0;
  // Raw target in NDC (-1..1), updated at ~30Hz by CV
  targetX = 0;
  targetY = 0.05;
  hasLastCell = false;
  lastCellX = 8;
  lastCellY = 4;
  // Adaptive smoothed output in NDC, updated every frame (60Hz)
  smoothX = 0;
  smoothY = 0.05;
  prevSmoothX = 0;
  prevSmoothY = 0.05;
  velSpeed = 0;
  swingCooldown = 0;
  sampleAccum = 0;
  constructor(videoEl, onUnexpectedStop) {
    this.video = videoEl;
    this.onUnexpectedStop = onUnexpectedStop;
    this.canvas = document.createElement("canvas");
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    const context = this.canvas.getContext("2d", { willReadFrequently: true });
    if (!context) {
      throw new Error("Could not create 2D context for webcam tracking");
    }
    this.ctx = context;
    this.cellWeights = new Float32Array(this.gridCols * this.gridRows);
    this.pixelScores = new Float32Array(this.width * this.height);
  }
  isActive() {
    return this.active;
  }
  getVideoElement() {
    return this.video;
  }
  getMarkerMode() {
    return this.markerMode;
  }
  setMarkerMode(mode) {
    this.markerMode = mode;
    this.hasLastCell = false;
    this.markerDetected = false;
    this.lostTimer = 0;
    this.confidence = 0;
    this.prevLuma = null;
  }
  isMarkerDetected() {
    return this.active && this.markerDetected;
  }
  setVideoOverlayVisible(visible) {
    this.video.classList.toggle("active", this.active && visible);
  }
  async start(showVideoOverlay = true) {
    if (this.active) {
      this.setVideoOverlayVisible(showVideoOverlay);
      return {
        ok: true,
        reason: "ok",
        messageJa: showVideoOverlay ? "AR\u30AB\u30E1\u30E9\u8FFD\u8DE1 \u958B\u59CB\uFF01" : "\u6756\u30C8\u30E9\u30C3\u30AD\u30F3\u30B0\u958B\u59CB\uFF01"
      };
    }
    if (!window.isSecureContext) {
      return {
        ok: false,
        reason: "insecure_context",
        messageJa: "HTTPS\u74B0\u5883\u304C\u5FC5\u8981\u306A\u305F\u3081\u30AB\u30E1\u30E9\u3092\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093"
      };
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (isEmbeddedIframe()) {
        return {
          ok: false,
          reason: "iframe_policy_blocked",
          messageJa: "\u57CB\u3081\u8FBC\u307F\u74B0\u5883\uFF08iframe\uFF09\u306E\u5236\u9650\u306B\u3088\u308A\u30AB\u30E1\u30E9API\u304C\u5229\u7528\u3067\u304D\u307E\u305B\u3093"
        };
      }
      return {
        ok: false,
        reason: "unsupported",
        messageJa: "\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306F\u30AB\u30E1\u30E9API\u306B\u672A\u5BFE\u5FDC\u3067\u3059\uFF08\u30DE\u30A6\u30B9\u30FB\u30BF\u30C3\u30C1\u3067\u64CD\u4F5C\u53EF\u80FD\uFF09"
      };
    }
    const gestureAtStart = hasActiveUserGesture();
    this.video.muted = true;
    this.video.playsInline = true;
    this.video.setAttribute("playsinline", "");
    this.video.setAttribute("muted", "");
    let acquiredStream;
    try {
      acquiredStream = await this.acquireStreamWithFallbacks();
    } catch (err) {
      this.stop();
      return this.classifyCameraError(err, gestureAtStart);
    }
    this.stream = acquiredStream;
    const primaryTrack = this.stream.getVideoTracks()[0];
    if (primaryTrack) {
      primaryTrack.addEventListener("ended", () => {
        if (this.active) {
          this.stop();
          this.onUnexpectedStop?.();
        }
      });
    }
    this.video.srcObject = this.stream;
    try {
      await this.video.play();
    } catch (playErr) {
      const errName = playErr instanceof Error ? playErr.name : "";
      this.stop();
      if (errName === "NotAllowedError") {
        return {
          ok: false,
          reason: "gesture_required",
          messageJa: "\u300C\u30AB\u30E1\u30E9\u30FB\u30DE\u30A4\u30AF\u3092\u518D\u63A5\u7D9A\u300D\u3092\u62BC\u3057\u3066\u30AB\u30E1\u30E9\u6620\u50CF\u3092\u958B\u59CB\u3057\u3066\u304F\u3060\u3055\u3044"
        };
      }
      return {
        ok: false,
        reason: "unknown",
        messageJa: "\u30AB\u30E1\u30E9\u6620\u50CF\u306E\u518D\u751F\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F"
      };
    }
    this.active = true;
    this.prevLuma = null;
    this.hasLastCell = false;
    this.markerDetected = false;
    this.lostTimer = 0;
    this.confidence = 0;
    this.setVideoOverlayVisible(showVideoOverlay);
    return {
      ok: true,
      reason: "ok",
      messageJa: showVideoOverlay ? "AR\u30AB\u30E1\u30E9\u8FFD\u8DE1 \u958B\u59CB\uFF01" : "\u6756\u30C8\u30E9\u30C3\u30AD\u30F3\u30B0\u958B\u59CB\uFF01"
    };
  }
  async acquireStreamWithFallbacks() {
    try {
      return await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });
    } catch (firstErr) {
      const name = firstErr instanceof Error ? firstErr.name : "";
      const retryable = name === "OverconstrainedError" || name === "ConstraintNotSatisfiedError" || name === "NotFoundError" || name === "DevicesNotFoundError" || name === "AbortError";
      if (!retryable) {
        throw firstErr;
      }
      try {
        return await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false
        });
      } catch (secondErr) {
        const secondName = secondErr instanceof Error ? secondErr.name : "";
        if (secondName === "NotFoundError" || secondName === "DevicesNotFoundError" || secondName === "OverconstrainedError" || secondName === "AbortError") {
          const devs = await listMediaInputDevices("videoinput");
          for (const id of devs.deviceIds) {
            try {
              return await navigator.mediaDevices.getUserMedia({
                video: { deviceId: { exact: id } },
                audio: false
              });
            } catch {
            }
          }
        }
        throw secondErr;
      }
    }
  }
  async classifyCameraError(err, gestureAtStart) {
    const name = err instanceof Error ? err.name : "";
    const msg = err instanceof Error ? err.message.toLowerCase() : "";
    const inIframe = isEmbeddedIframe();
    const policyBlocked = isFeatureBlockedByPolicy("camera");
    const permState = await queryPermissionState("camera");
    const devices = await listMediaInputDevices("videoinput");
    if (policyBlocked || msg.includes("permissions policy") || msg.includes("feature policy")) {
      return {
        ok: false,
        reason: "iframe_policy_blocked",
        messageJa: "\u57CB\u3081\u8FBC\u307F\u74B0\u5883\uFF08iframe\uFF09\u306E\u6A29\u9650\u8A2D\u5B9A\u306B\u3088\u308A\u30AB\u30E1\u30E9\u304C\u5236\u9650\u3055\u308C\u3066\u3044\u307E\u3059"
      };
    }
    if (name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError") {
      if (permState === "granted" && inIframe) {
        return {
          ok: false,
          reason: "iframe_policy_blocked",
          messageJa: "Chrome\u6A29\u9650\u306F\u8A31\u53EF\u6E08\u307F\u3067\u3059\u304C\u3001\u57CB\u3081\u8FBC\u307F\u74B0\u5883\uFF08iframe\uFF09\u3067\u30AB\u30E1\u30E9\u304C\u5236\u9650\u3055\u308C\u3066\u3044\u307E\u3059"
        };
      }
      if (permState === "granted") {
        return {
          ok: false,
          reason: "permission_denied",
          messageJa: "Chrome\u306F\u8A31\u53EF\u6E08\u307F\u3067\u3059\u304C\u3001OS\u306E\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC\u8A2D\u5B9A\u7B49\u3067\u30AB\u30E1\u30E9\u304C\u30D6\u30ED\u30C3\u30AF\u3055\u308C\u3066\u3044\u307E\u3059"
        };
      }
      if (!gestureAtStart && permState === "prompt") {
        return {
          ok: false,
          reason: "gesture_required",
          messageJa: "\u300C\u30AB\u30E1\u30E9\u30FB\u30DE\u30A4\u30AF\u3092\u518D\u63A5\u7D9A\u300D\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u30AB\u30E1\u30E9\u3092\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044"
        };
      }
      if (inIframe) {
        return {
          ok: false,
          reason: "iframe_policy_blocked",
          messageJa: "\u30AB\u30E1\u30E9\u6A29\u9650\u306A\u3057\u3001\u307E\u305F\u306F\u57CB\u3081\u8FBC\u307F\u74B0\u5883\uFF08iframe\uFF09\u3067\u5236\u9650\u3055\u308C\u3066\u3044\u307E\u3059"
        };
      }
      return {
        ok: false,
        reason: "permission_denied",
        messageJa: "\u30AB\u30E1\u30E9\u306E\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002Chrome\u8A2D\u5B9A\u3067\u8A31\u53EF\u5F8C\u300C\u518D\u63A5\u7D9A\u300D\u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044"
      };
    }
    if (name === "NotReadableError" || name === "TrackStartError") {
      return {
        ok: false,
        reason: "device_in_use",
        messageJa: "\u30AB\u30E1\u30E9\u304C\u4ED6\u306E\u30A2\u30D7\u30EA\u3084\u30BF\u30D6\u3067\u4F7F\u7528\u4E2D\u3067\u3059\uFF08\u9589\u3058\u3066\u304B\u3089\u518D\u63A5\u7D9A\u3057\u3066\u304F\u3060\u3055\u3044\uFF09"
      };
    }
    if (name === "NotFoundError" || name === "DevicesNotFoundError") {
      if (devices.total > 0) {
        return {
          ok: false,
          reason: "device_in_use",
          messageJa: "\u30AB\u30E1\u30E9\u6A5F\u5668\u306F\u8A8D\u8B58\u3055\u308C\u3066\u3044\u307E\u3059\u304C\u6620\u50CF\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\uFF08\u4ED6\u30A2\u30D7\u30EA\u4F7F\u7528\u4E2D\u306A\u3069\uFF09"
        };
      }
      return {
        ok: false,
        reason: "not_found",
        messageJa: "\u30AB\u30E1\u30E9\u672A\u691C\u51FA\uFF08\u63A5\u7D9A\u3055\u308C\u3066\u3044\u308B\u30AB\u30E1\u30E9\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\uFF09"
      };
    }
    if (name === "OverconstrainedError" || name === "ConstraintNotSatisfiedError") {
      return {
        ok: false,
        reason: "unknown",
        messageJa: "\u30AB\u30E1\u30E9\u306E\u89E3\u50CF\u5EA6\u8A2D\u5B9A\u306B\u5BFE\u5FDC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F"
      };
    }
    return {
      ok: false,
      reason: "unknown",
      messageJa: "\u30AB\u30E1\u30E9\u3092\u8D77\u52D5\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\uFF08\u518D\u63A5\u7D9A\u30DC\u30BF\u30F3\u3067\u518D\u8A66\u884C\u53EF\u80FD\uFF09"
    };
  }
  stop() {
    if (this.stream) {
      for (const track of this.stream.getTracks()) {
        track.stop();
      }
      this.stream = null;
    }
    this.video.srcObject = null;
    this.video.classList.remove("active");
    this.active = false;
    this.markerDetected = false;
    this.hasLastCell = false;
    this.lostTimer = 0;
    this.confidence = 0;
    this.prevLuma = null;
  }
  update(dt) {
    if (!this.active || this.video.readyState < 2) return null;
    if (this.swingCooldown > 0) {
      this.swingCooldown = Math.max(0, this.swingCooldown - dt);
    }
    const wasDetectedBeforeSample = this.markerDetected;
    this.sampleAccum += dt;
    let swung = false;
    if (this.sampleAccum >= 0.033) {
      this.sampleAccum = 0;
      this.sampleFrame();
    }
    if (!wasDetectedBeforeSample && this.markerDetected) {
      this.smoothX = this.targetX;
      this.smoothY = this.targetY;
      this.prevSmoothX = this.targetX;
      this.prevSmoothY = this.targetY;
      this.velSpeed = 0;
    }
    if (this.markerDetected) {
      const errX = this.targetX - this.smoothX;
      const errY = this.targetY - this.smoothY;
      const errDist = Math.hypot(errX, errY);
      if (errDist > 4e-3) {
        const instSpeed = errDist / Math.max(dt, 0.016);
        this.velSpeed += (instSpeed - this.velSpeed) * Math.min(1, dt * 14);
        const cutoffHz = 2.6 + Math.min(18, this.velSpeed * 4.5);
        const alpha = 1 - Math.exp(-2 * Math.PI * cutoffHz * dt);
        this.smoothX += errX * alpha;
        this.smoothY += errY * alpha;
      } else {
        this.velSpeed *= Math.max(0, 1 - dt * 12);
      }
    } else {
      this.velSpeed *= Math.max(0, 1 - dt * 10);
    }
    const dx = this.smoothX - this.prevSmoothX;
    const screenDy = this.prevSmoothY - this.smoothY;
    const invDt = 1 / Math.max(dt, 0.016);
    const vx = Math.abs(dx) * invDt;
    const downwardVy = screenDy * invDt;
    const speed = Math.hypot(vx, Math.abs(downwardVy));
    this.prevSmoothX = this.smoothX;
    this.prevSmoothY = this.smoothY;
    const verticalSwingThreshold = this.markerMode === "bright" ? 1.65 : 2;
    const isDownwardSwing = downwardVy > verticalSwingThreshold && downwardVy > vx * 1.35;
    if (this.markerDetected && isDownwardSwing && this.swingCooldown <= 0) {
      swung = true;
      this.swingCooldown = 0.44;
    }
    return {
      ndcX: Math.max(-0.94, Math.min(0.94, this.smoothX)),
      ndcY: Math.max(-0.82, Math.min(0.82, this.smoothY)),
      speed,
      swung,
      detected: this.markerDetected,
      confidence: this.confidence
    };
  }
  sampleFrame() {
    this.ctx.drawImage(this.video, 0, 0, this.width, this.height);
    const frame = this.ctx.getImageData(0, 0, this.width, this.height).data;
    if (this.markerMode === "bright") {
      this.detectBrightOrMotion(frame);
    } else {
      this.detectColorMarker(frame, this.markerMode);
    }
  }
  /**
   * HSV + normalized RGB color marker detection with coarse-grid cluster locking
   * and local weighted centroid calculation.
   */
  detectColorMarker(frame, mode) {
    const w = this.width;
    const h = this.height;
    const cols = this.gridCols;
    const rows = this.gridRows;
    const cellW = this.cellW;
    const cellH = this.cellH;
    this.cellWeights.fill(0);
    this.pixelScores.fill(0);
    let totalWeight = 0;
    for (let y = 0; y < h; y++) {
      const cy = y / cellH | 0;
      const rowOffset = y * w;
      const cellRowOffset = cy * cols;
      for (let x = 0; x < w; x++) {
        const pIdx = rowOffset + x;
        const idx = pIdx * 4;
        const r = frame[idx];
        const g = frame[idx + 1];
        const b = frame[idx + 2];
        const max = r > g ? r > b ? r : b : g > b ? g : b;
        if (max < 68) continue;
        const min = r < g ? r < b ? r : b : g < b ? g : b;
        const delta = max - min;
        if (delta < 30) continue;
        const sat = delta / max;
        const val = max / 255;
        let score = 0;
        if (mode === "red") {
          if (r === max && sat >= 0.44 && val >= 0.28) {
            const margin = r - (g > b ? g : b);
            const sum = r + g + b;
            const normR = r / sum;
            if (margin >= 40 && normR >= 0.46) {
              let hue = (g - b) / delta * 60;
              if (hue < 0) hue += 360;
              if (hue <= 16 || hue >= 336) {
                score = sat * sat * margin * (0.4 + 0.6 * val);
              }
            }
          }
        } else if (mode === "green") {
          if (g === max && sat >= 0.36 && val >= 0.24) {
            const margin = g - (r > b ? r : b);
            if (margin >= 30) {
              const hue = (2 + (b - r) / delta) * 60;
              if (hue >= 75 && hue <= 165) {
                score = sat * sat * margin * (0.4 + 0.6 * val);
              }
            }
          }
        } else {
          if ((b === max || g === max && b > r + 40) && sat >= 0.38 && val >= 0.24) {
            const margin = b - r;
            if (margin >= 38) {
              let hue;
              if (b === max) {
                hue = (4 + (r - g) / delta) * 60;
              } else {
                hue = (2 + (b - r) / delta) * 60;
              }
              if (hue >= 172 && hue <= 258) {
                score = sat * sat * margin * (0.4 + 0.6 * val);
              }
            }
          }
        }
        if (score > 0) {
          this.pixelScores[pIdx] = score;
          const cx = x / cellW | 0;
          this.cellWeights[cellRowOffset + cx] += score;
          totalWeight += score;
        }
      }
    }
    const minTotalWeight = 220;
    if (totalWeight < minTotalWeight) {
      this.handleMarkerLost();
      return;
    }
    let bestCx = 0;
    let bestCy = 0;
    let bestClusterScore = 0;
    for (let cy = 0; cy < rows; cy++) {
      for (let cx = 0; cx < cols; cx++) {
        let cluster = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const ny = cy + dy;
          if (ny < 0 || ny >= rows) continue;
          const rOff = ny * cols;
          for (let dx = -1; dx <= 1; dx++) {
            const nx = cx + dx;
            if (nx < 0 || nx >= cols) continue;
            const centerBoost = dx === 0 && dy === 0 ? 1.35 : 0.75;
            cluster += this.cellWeights[rOff + nx] * centerBoost;
          }
        }
        if (cluster <= 0) continue;
        if (this.hasLastCell) {
          const dist = Math.hypot(cx - this.lastCellX, cy - this.lastCellY);
          if (dist <= 3.2) {
            cluster *= 1.35;
          } else if (dist <= 6) {
            cluster *= 1.12;
          }
        }
        if (cluster > bestClusterScore) {
          bestClusterScore = cluster;
          bestCx = cx;
          bestCy = cy;
        }
      }
    }
    if (bestClusterScore < minTotalWeight) {
      this.handleMarkerLost();
      return;
    }
    const winX0 = Math.max(0, bestCx * cellW - cellW);
    const winX1 = Math.min(w - 1, (bestCx + 1) * cellW + cellW);
    const winY0 = Math.max(0, bestCy * cellH - cellH);
    const winY1 = Math.min(h - 1, (bestCy + 1) * cellH + cellH);
    let sumW = 0;
    let sumX = 0;
    let sumY = 0;
    let matchedPixels = 0;
    for (let y = winY0; y <= winY1; y++) {
      const rOff = y * w;
      for (let x = winX0; x <= winX1; x++) {
        const s = this.pixelScores[rOff + x];
        if (s > 0) {
          sumW += s;
          sumX += x * s;
          sumY += y * s;
          matchedPixels++;
        }
      }
    }
    if (sumW < minTotalWeight || matchedPixels < 3) {
      this.handleMarkerLost();
      return;
    }
    const centroidX = sumX / sumW;
    const centroidY = sumY / sumW;
    this.lastCellX = centroidX / cellW;
    this.lastCellY = centroidY / cellH;
    this.hasLastCell = true;
    this.markerDetected = true;
    this.lostTimer = 0;
    this.confidence = Math.min(1, sumW / 2400);
    const rawNdcX = (1 - centroidX / w * 2) * 1.12;
    const rawNdcY = (1 - centroidY / h * 2) * 1.12;
    this.targetX = Math.max(-0.94, Math.min(0.94, rawNdcX));
    this.targetY = Math.max(-0.82, Math.min(0.82, rawNdcY));
  }
  /**
   * Fallback mode: detects a bright light tip (e.g. LED wand / flashlight)
   * or falls back to moving bright/high-contrast centroid.
   */
  detectBrightOrMotion(frame) {
    const w = this.width;
    const h = this.height;
    const pixelCount = w * h;
    const luma = new Uint8Array(pixelCount);
    let brightStaticW = 0;
    let brightStaticX = 0;
    let brightStaticY = 0;
    let motionW = 0;
    let motionX = 0;
    let motionY = 0;
    for (let i = 0; i < pixelCount; i++) {
      const idx = i * 4;
      const yVal = frame[idx] * 77 + frame[idx + 1] * 150 + frame[idx + 2] * 29 >> 8;
      luma[i] = yVal;
      const x = i % w;
      const y = i / w | 0;
      if (yVal >= 238) {
        const bw = (yVal - 230) * (yVal - 230);
        brightStaticW += bw;
        brightStaticX += x * bw;
        brightStaticY += y * bw;
      }
      if (this.prevLuma) {
        const diff = Math.abs(yVal - this.prevLuma[i]);
        if (diff > 26) {
          const mw = diff - 20;
          motionW += mw;
          motionX += x * mw;
          motionY += y * mw;
        }
      }
    }
    this.prevLuma = luma;
    let cx = 0;
    let cy = 0;
    let found = false;
    if (brightStaticW > 900 && brightStaticW < 45e4) {
      cx = brightStaticX / brightStaticW;
      cy = brightStaticY / brightStaticW;
      found = true;
      this.confidence = Math.min(1, brightStaticW / 12e3);
    } else if (motionW > 520) {
      cx = motionX / motionW;
      cy = motionY / motionW;
      found = true;
      this.confidence = Math.min(1, motionW / 4e3);
    }
    if (!found) {
      this.handleMarkerLost();
      return;
    }
    this.markerDetected = true;
    this.lostTimer = 0;
    const rawNdcX = (1 - cx / w * 2) * 1.12;
    const rawNdcY = (1 - cy / h * 2) * 1.12;
    this.targetX = Math.max(-0.94, Math.min(0.94, rawNdcX));
    this.targetY = Math.max(-0.82, Math.min(0.82, rawNdcY));
  }
  handleMarkerLost() {
    this.lostTimer += 0.033;
    if (this.lostTimer > 0.22) {
      this.markerDetected = false;
      this.confidence = 0;
    }
    if (this.lostTimer > 0.8) {
      this.hasLastCell = false;
    }
  }
};

// src/systems/voiceCaster.ts
var VoiceSpellCaster = class {
  recognition = null;
  active = false;
  shouldRun = false;
  callbacks;
  lastSpellTime = /* @__PURE__ */ new Map();
  consumedResultLen = /* @__PURE__ */ new Map();
  restartTimer = 0;
  retriedAfterMicPrime = false;
  constructor(callbacks) {
    this.callbacks = callbacks;
  }
  isSupported() {
    const win = window;
    return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
  }
  isActive() {
    return this.active;
  }
  start() {
    this.retriedAfterMicPrime = false;
    return this.startInternal(hasActiveUserGesture());
  }
  startInternal(hadGesture) {
    if (this.active) return true;
    window.clearTimeout(this.restartTimer);
    if (!window.isSecureContext) {
      this.callbacks.onStatusChange(
        false,
        "HTTPS\u74B0\u5883\u304C\u5FC5\u8981\u306A\u305F\u3081\u97F3\u58F0\u8A8D\u8B58\u3092\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093",
        "insecure_context"
      );
      return false;
    }
    if (isFeatureBlockedByPolicy("microphone")) {
      this.callbacks.onStatusChange(
        false,
        "\u57CB\u3081\u8FBC\u307F\u74B0\u5883\uFF08iframe\uFF09\u306E\u6A29\u9650\u8A2D\u5B9A\u306B\u3088\u308A\u30DE\u30A4\u30AF\u304C\u5236\u9650\u3055\u308C\u3066\u3044\u307E\u3059",
        "iframe_policy_blocked"
      );
      return false;
    }
    const win = window;
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Ctor) {
      this.callbacks.onStatusChange(
        false,
        "\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306F\u97F3\u58F0\u8A8D\u8B58API\u306B\u672A\u5BFE\u5FDC\u3067\u3059\uFF08\u30AD\u30FC1\u301C4\u3067\u8A60\u5531\u53EF\u80FD\uFF09",
        "unsupported"
      );
      return false;
    }
    try {
      const rec = new Ctor();
      rec.lang = "ja-JP";
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 5;
      rec.onstart = () => {
        if (this.recognition !== rec) return;
        this.active = true;
        this.consumedResultLen.clear();
        this.callbacks.onStatusChange(
          true,
          "\u97F3\u58F0\u8A60\u5531\u30AA\u30F3\uFF1A\u300C\u30D5\u30A1\u30A4\u30A2\u300D\u300C\u30A2\u30A4\u30B9\u300D\u300C\u30B5\u30F3\u30C0\u30FC\u300D\u300C\u30B7\u30FC\u30EB\u30C9\u300D",
          "ok"
        );
      };
      rec.onresult = (event) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const primaryText = (res[0]?.transcript ?? "").trim();
          if (!primaryText) continue;
          this.callbacks.onTranscript(primaryText);
          const prevLen = this.consumedResultLen.get(i) ?? 0;
          const altCount = typeof res.length === "number" && res.length > 0 ? res.length : 1;
          let matched = null;
          let matchedText = primaryText;
          for (let a = 0; a < altCount; a++) {
            const altFull = (res[a]?.transcript ?? "").trim();
            if (!altFull) continue;
            const candidate = prevLen > 0 ? altFull.slice(prevLen).trim() : altFull;
            if (!candidate) continue;
            const found = this.matchSpell(candidate);
            if (found) {
              matched = found;
              matchedText = candidate;
              break;
            }
          }
          if (matched) {
            const now = performance.now();
            const last = this.lastSpellTime.get(matched) ?? 0;
            if (now - last > 550) {
              this.lastSpellTime.set(matched, now);
              this.consumedResultLen.set(i, primaryText.length);
              this.callbacks.onSpellHeard(matched, matchedText, res.isFinal);
            }
          }
        }
      };
      rec.onerror = (ev) => {
        if (this.recognition !== rec) return;
        const code = ev.error;
        if (code === "no-speech") {
          return;
        }
        if (code === "aborted" && !this.shouldRun) {
          return;
        }
        if (code === "not-allowed" || code === "service-not-allowed") {
          this.shouldRun = false;
          this.active = false;
          this.recognition = null;
          void this.diagnoseNotAllowed(code, hadGesture);
          return;
        }
        if (code === "audio-capture") {
          this.shouldRun = false;
          this.active = false;
          this.recognition = null;
          void this.diagnoseAudioCapture();
          return;
        }
        if (code === "network") {
          this.shouldRun = false;
          this.active = false;
          this.recognition = null;
          this.callbacks.onStatusChange(
            false,
            "\u97F3\u58F0\u8A8D\u8B58\u30B5\u30FC\u30D0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\uFF08\u30AD\u30FC1\u301C4\u3067\u8A60\u5531\u53EF\u80FD\uFF09",
            "network_error"
          );
          return;
        }
      };
      rec.onend = () => {
        if (this.recognition !== rec) return;
        if (this.shouldRun) {
          this.restartTimer = window.setTimeout(() => {
            if (!this.shouldRun || this.recognition !== rec) return;
            try {
              rec.start();
            } catch {
              this.active = false;
              this.shouldRun = false;
              this.recognition = null;
              this.callbacks.onStatusChange(false, "\u97F3\u58F0\u8A8D\u8B58\u304C\u505C\u6B62\u3057\u307E\u3057\u305F\uFF08\u518D\u63A5\u7D9A\u3067\u518D\u958B\u53EF\u80FD\uFF09", "unknown");
            }
          }, 250);
        } else {
          this.active = false;
        }
      };
      this.recognition = rec;
      this.shouldRun = true;
      rec.start();
      this.active = true;
      this.callbacks.onStatusChange(
        true,
        "\u97F3\u58F0\u8A60\u5531\u30AA\u30F3\uFF1A\u300C\u30D5\u30A1\u30A4\u30A2\u300D\u300C\u30A2\u30A4\u30B9\u300D\u300C\u30B5\u30F3\u30C0\u30FC\u300D\u300C\u30B7\u30FC\u30EB\u30C9\u300D",
        "ok"
      );
      return true;
    } catch (err) {
      this.active = false;
      this.shouldRun = false;
      this.recognition = null;
      const errName = err instanceof Error ? err.name : "";
      if (errName === "NotAllowedError" || errName === "SecurityError") {
        void this.diagnoseNotAllowed("not-allowed", hadGesture);
      } else {
        this.callbacks.onStatusChange(false, "\u97F3\u58F0\u8A8D\u8B58\u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F", "unknown");
      }
      return false;
    }
  }
  async diagnoseAudioCapture() {
    const devs = await listMediaInputDevices("audioinput");
    if (devs.total === 0) {
      this.callbacks.onStatusChange(
        false,
        "\u30DE\u30A4\u30AF\u672A\u691C\u51FA\uFF08\u30DE\u30A4\u30AF\u304C\u63A5\u7D9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093\uFF09",
        "not_found"
      );
      return;
    }
    this.callbacks.onStatusChange(
      false,
      "\u30DE\u30A4\u30AF\u97F3\u58F0\u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093\uFF08\u4ED6\u30A2\u30D7\u30EA\u3067\u4F7F\u7528\u4E2D\u304B\u8A2D\u5B9A\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\uFF09",
      "device_in_use"
    );
  }
  async diagnoseNotAllowed(errorCode, hadGesture) {
    const inIframe = isEmbeddedIframe();
    if (isFeatureBlockedByPolicy("microphone")) {
      this.callbacks.onStatusChange(
        false,
        "\u57CB\u3081\u8FBC\u307F\u74B0\u5883\uFF08iframe\uFF09\u306E\u6A29\u9650\u8A2D\u5B9A\u306B\u3088\u308A\u30DE\u30A4\u30AF\u304C\u5236\u9650\u3055\u308C\u3066\u3044\u307E\u3059",
        "iframe_policy_blocked"
      );
      return;
    }
    const permState = await queryPermissionState("microphone");
    const devs = await listMediaInputDevices("audioinput");
    if (permState !== "denied" && navigator.mediaDevices?.getUserMedia && (hadGesture || hasActiveUserGesture())) {
      try {
        const probeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        for (const track of probeStream.getTracks()) {
          track.stop();
        }
        if (errorCode === "not-allowed" && !this.retriedAfterMicPrime) {
          this.retriedAfterMicPrime = true;
          this.startInternal(true);
          return;
        }
        this.callbacks.onStatusChange(
          false,
          inIframe ? "\u30DE\u30A4\u30AF\u6A29\u9650\u306F\u8A31\u53EF\u6E08\u307F\u3067\u3059\u304C\u3001\u57CB\u3081\u8FBC\u307F\u74B0\u5883\u3067\u97F3\u58F0\u8A8D\u8B58API\u304C\u5236\u9650\u3055\u308C\u3066\u3044\u307E\u3059\uFF08\u30AD\u30FC1\u301C4\u3067\u8A60\u5531\u53EF\u80FD\uFF09" : "\u30DE\u30A4\u30AF\u6A29\u9650\u306F\u8A31\u53EF\u6E08\u307F\u3067\u3059\u304C\u3001\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E\u97F3\u58F0\u8A8D\u8B58\u30B5\u30FC\u30D3\u30B9\u304C\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
          "service_blocked"
        );
        return;
      } catch (gumErr) {
        const gumName = gumErr instanceof Error ? gumErr.name : "";
        if (gumName === "NotFoundError" || gumName === "DevicesNotFoundError") {
          this.callbacks.onStatusChange(
            false,
            "\u30DE\u30A4\u30AF\u672A\u691C\u51FA\uFF08\u30DE\u30A4\u30AF\u304C\u63A5\u7D9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093\uFF09",
            "not_found"
          );
          return;
        }
        if (gumName === "NotReadableError" || gumName === "TrackStartError") {
          this.callbacks.onStatusChange(
            false,
            "\u30DE\u30A4\u30AF\u304C\u4ED6\u306E\u30A2\u30D7\u30EA\u3084\u30BF\u30D6\u3067\u4F7F\u7528\u4E2D\u3067\u3059",
            "device_in_use"
          );
          return;
        }
        if (permState === "granted" && inIframe) {
          this.callbacks.onStatusChange(
            false,
            "Chrome\u6A29\u9650\u306F\u8A31\u53EF\u6E08\u307F\u3067\u3059\u304C\u3001\u57CB\u3081\u8FBC\u307F\u74B0\u5883\uFF08iframe\uFF09\u3067\u30DE\u30A4\u30AF\u304C\u5236\u9650\u3055\u308C\u3066\u3044\u307E\u3059",
            "iframe_policy_blocked"
          );
          return;
        }
        if (permState === "granted") {
          this.callbacks.onStatusChange(
            false,
            "Chrome\u306F\u8A31\u53EF\u6E08\u307F\u3067\u3059\u304C\u3001OS\u5074\u306E\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC\u8A2D\u5B9A\u3067\u30DE\u30A4\u30AF\u304C\u30D6\u30ED\u30C3\u30AF\u3055\u308C\u3066\u3044\u307E\u3059",
            "permission_denied"
          );
          return;
        }
      }
    }
    if (devs.total === 0) {
      this.callbacks.onStatusChange(
        false,
        "\u30DE\u30A4\u30AF\u672A\u691C\u51FA\uFF08\u30DE\u30A4\u30AF\u304C\u63A5\u7D9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093\uFF09",
        "not_found"
      );
      return;
    }
    if (!hadGesture && permState === "prompt") {
      this.callbacks.onStatusChange(
        false,
        "\u300C\u30AB\u30E1\u30E9\u30FB\u30DE\u30A4\u30AF\u3092\u518D\u63A5\u7D9A\u300D\u30DC\u30BF\u30F3\u3092\u62BC\u3057\u3066\u30DE\u30A4\u30AF\u3092\u8A31\u53EF\u3057\u3066\u304F\u3060\u3055\u3044",
        "gesture_required"
      );
      return;
    }
    if (inIframe) {
      this.callbacks.onStatusChange(
        false,
        "\u30DE\u30A4\u30AF\u6A29\u9650\u306A\u3057\u3001\u307E\u305F\u306F\u57CB\u3081\u8FBC\u307F\u74B0\u5883\uFF08iframe\uFF09\u3067\u5236\u9650\u3055\u308C\u3066\u3044\u307E\u3059",
        "iframe_policy_blocked"
      );
      return;
    }
    this.callbacks.onStatusChange(
      false,
      "\u30DE\u30A4\u30AF\u306E\u6A29\u9650\u304C\u3042\u308A\u307E\u305B\u3093\u3002Chrome\u8A2D\u5B9A\u3067\u8A31\u53EF\u5F8C\u300C\u518D\u63A5\u7D9A\u300D\u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044",
      "permission_denied"
    );
  }
  stop() {
    window.clearTimeout(this.restartTimer);
    this.shouldRun = false;
    this.active = false;
    this.consumedResultLen.clear();
    const rec = this.recognition;
    this.recognition = null;
    if (rec) {
      try {
        rec.stop();
      } catch {
      }
    }
    this.callbacks.onStatusChange(false, "\u97F3\u58F0\u8A60\u5531\u30AA\u30D5", "ok");
  }
  /**
   * Public helper for matching and dispatching a transcript string
   * (also useful for deterministic testing without live microphone).
   */
  processTranscript(transcript, isFinal = true) {
    const text = transcript.trim();
    if (!text) return null;
    this.callbacks.onTranscript(text);
    const matched = this.matchSpell(text);
    if (matched) {
      this.callbacks.onSpellHeard(matched, text, isFinal);
    }
    return matched;
  }
  matchSpell(transcript) {
    const normalized = this.normalizeJapanese(transcript);
    if (!normalized) return null;
    for (const id of SPELL_ORDER) {
      const cfg = SPELLS[id];
      for (const kw of cfg.keywords) {
        if (normalized.includes(this.normalizeJapanese(kw))) {
          return id;
        }
      }
    }
    return null;
  }
  normalizeJapanese(input) {
    let out = "";
    const lower = input.toLowerCase();
    for (let i = 0; i < lower.length; i++) {
      const code = lower.charCodeAt(i);
      if (code >= 12449 && code <= 12534) {
        out += String.fromCharCode(code - 96);
      } else {
        out += lower[i];
      }
    }
    return out.replace(/ゔぇ/g, "\u3079").replace(/ゔぁ/g, "\u3070").replace(/ゔぃ/g, "\u3073").replace(/ゔぉ/g, "\u307C").replace(/ゔ/g, "\u3076").replace(/[\s、。,.!！?？・\-]/g, "");
  }
};

// src/game.ts
var WAVE_DIFFICULTY = [
  // Wave 1: Gentle onboarding — slow golem, long windup, plenty of time to aim & cast
  { speedMul: 0.6, hpMul: 0.78, cooldownMul: 1.45, telegraphMul: 1.42, projSpeedMul: 0.68, damageMul: 0.7, weaveSpeed: 1.05 },
  // Wave 2: Introduce Arcane Wisp with generous spacing
  { speedMul: 0.72, hpMul: 0.85, cooldownMul: 1.32, telegraphMul: 1.3, projSpeedMul: 0.76, damageMul: 0.78, weaveSpeed: 1.2 },
  // Wave 3: Moderate ramp-up
  { speedMul: 0.84, hpMul: 0.94, cooldownMul: 1.18, telegraphMul: 1.15, projSpeedMul: 0.86, damageMul: 0.88, weaveSpeed: 1.38 },
  // Wave 4: Tense arcane duel
  { speedMul: 0.94, hpMul: 1, cooldownMul: 1.06, telegraphMul: 1.05, projSpeedMul: 0.95, damageMul: 0.95, weaveSpeed: 1.52 },
  // Wave 5: Climactic finale
  { speedMul: 1.02, hpMul: 1.05, cooldownMul: 0.98, telegraphMul: 1, projSpeedMul: 1, damageMul: 1, weaveSpeed: 1.65 }
];
var WAVES = [
  {
    titleJa: "\u7B2C1\u6CE2\u30FB\u88C5\u7532\u77F3\u30B4\u30FC\u30EC\u30E0",
    spawns: [
      { type: "golem", x: 0, z: -21, delay: 0.6 }
    ]
  },
  {
    titleJa: "\u7B2C2\u6CE2\u30FB\u79D8\u8853\u306E\u4EA1\u970A\u8972\u6765",
    spawns: [
      { type: "wisp", x: -2.6, z: -20, delay: 0.8 },
      { type: "golem", x: 2, z: -23, delay: 4.8 }
    ]
  },
  {
    titleJa: "\u7B2C3\u6CE2\u30FB\u53CC\u982D\u306E\u77F3\u5DE8\u4EBA",
    spawns: [
      { type: "golem", x: -2.8, z: -21, delay: 0.6 },
      { type: "wisp", x: 0.4, z: -20, delay: 4.2 },
      { type: "golem", x: 2.8, z: -23, delay: 8 }
    ]
  },
  {
    titleJa: "\u7B2C4\u6CE2\u30FB\u9B54\u5C0E\u306E\u5305\u56F2\u7DB2",
    spawns: [
      { type: "wisp", x: -3.4, z: -19, delay: 0.6 },
      { type: "golem", x: 0, z: -23, delay: 3.2 },
      { type: "wisp", x: 3.4, z: -20, delay: 6.4 },
      { type: "golem", x: -2.8, z: -25, delay: 9.6 }
    ]
  },
  {
    titleJa: "\u6700\u7D42\u6CE2\u30FB\u53E4\u4EE3\u5B88\u8B77\u8005\u8ECD\u56E3",
    spawns: [
      { type: "golem", x: -3.2, z: -22, delay: 0.6 },
      { type: "wisp", x: 0, z: -19, delay: 2.8 },
      { type: "golem", x: 3.2, z: -22, delay: 5.4 },
      { type: "wisp", x: -3.6, z: -20, delay: 8 },
      { type: "golem", x: 0, z: -25, delay: 10.6 }
    ]
  }
];
var DuelGame = class extends eventemitter3_default {
  scene3d;
  audio;
  webcam;
  voice;
  timer = new THREE2.Timer();
  rafId = 0;
  paused = false;
  elapsed = 0;
  screen = "title";
  hp = 100;
  maxHp = 100;
  score = 0;
  highScore = 0;
  combo = 0;
  waveIndex = 0;
  waveBannerTimer = 0;
  nextWaveTimer = 0;
  selectedSpell = "ignis";
  primedSpell = null;
  primedSpellTimer = 0;
  primeWindowSec = 3;
  recentSwingTimer = 0;
  swingWindowSec = 1.5;
  lastSwingWarnTime = 0;
  cooldowns = {
    ignis: 0,
    glacies: 0,
    ventus: 0,
    aegis: 0
  };
  shieldTimer = 0;
  aimX = 0;
  aimY = 0.05;
  targetLocked = false;
  lastMarkerDetected = false;
  arOverlayEnabled = false;
  keysHeld = /* @__PURE__ */ new Set();
  gamepadCastLatch = false;
  nextEntityId = 1;
  enemies = [];
  projectiles = [];
  pendingSpawns = [];
  lastCameraDiagnostic = null;
  lastVoiceDiagnostic = null;
  // Preview golem on title screen
  titlePreviewGolem = null;
  constructor(canvas, videoEl) {
    super();
    this.scene3d = new Scene3D(canvas);
    this.audio = new AudioManager();
    this.webcam = new WebcamWandTracker(videoEl, () => {
      this.arOverlayEnabled = false;
      this.scene3d.setARWebcamMode(false);
      this.lastCameraDiagnostic = {
        ok: false,
        reason: "device_in_use",
        messageJa: "\u30AB\u30E1\u30E9\u63A5\u7D9A\u304C\u5207\u65AD\u3055\u308C\u307E\u3057\u305F\u3002\u300C\u518D\u63A5\u7D9A\u300D\u3067\u518D\u958B\u3067\u304D\u307E\u3059"
      };
      this.emitMediaDiagnostics();
      this.emitState();
    });
    this.voice = new VoiceSpellCaster({
      onSpellHeard: (spell, transcript, _isFinal) => {
        this.selectSpell(spell);
        if (this.screen !== "playing") {
          this.emit("voiceText", `\u8A60\u5531\u8A8D\u8B58\uFF1A\u300C${transcript}\u300D \u2192 ${SPELLS[spell].nameJa}`);
          return;
        }
        if (this.webcam.isActive()) {
          if (this.recentSwingTimer > 0) {
            this.recentSwingTimer = 0;
            this.primedSpell = null;
            this.primedSpellTimer = 0;
            this.emit("voiceText", `\u8A60\u5531\u767A\u52D5\uFF1A\u300C${transcript}\u300D \u2192 ${SPELLS[spell].nameJa}\uFF01`);
            this.castSpell(spell);
          } else {
            this.primedSpell = spell;
            this.primedSpellTimer = this.primeWindowSec;
            this.audio.unlock();
            this.audio.play("click");
            this.emit("voiceText", `\u2728 \u8A60\u5531\u30C1\u30E3\u30FC\u30B8\uFF1A\u300C${SPELLS[spell].nameJa}\u300D\u2014 \u6756\u3092\u4E0A\u304B\u3089\u4E0B\u3078\u632F\u3063\u3066\u767A\u52D5\uFF01`);
            this.emitState();
          }
        } else {
          this.emit("voiceText", `\u8A60\u5531\u8A8D\u8B58\uFF1A\u300C${transcript}\u300D \u2192 ${SPELLS[spell].nameJa}`);
          this.castSpell(spell);
        }
      },
      onTranscript: (text) => {
        this.emit("voiceText", `\u97F3\u58F0\uFF1A\u300C${text}\u300D`);
      },
      onStatusChange: (active, message, reason) => {
        if (active || !reason || reason === "ok") {
          this.lastVoiceDiagnostic = null;
        } else {
          this.lastVoiceDiagnostic = {
            ok: false,
            reason,
            messageJa: message
          };
        }
        this.emit("voiceStatus", active, message);
        this.emitMediaDiagnostics();
        this.emitState();
      }
    });
  }
  async init() {
    this.highScore = await loadHighScore();
    await this.scene3d.loadAssets();
    this.titlePreviewGolem = this.scene3d.createEnemyVisual("golem");
    this.titlePreviewGolem.root.position.set(0, 0, -11.5);
    this.titlePreviewGolem.hpBarBg.visible = false;
    this.titlePreviewGolem.hpBarFill.visible = false;
    this.registerWindowHandle();
    this.emitState();
    void this.tryAutoStartBackgroundTracking();
    this.timer.reset();
    const loop = (now) => {
      this.rafId = requestAnimationFrame(loop);
      this.timer.update(now);
      const dt = Math.min(this.timer.getDelta(), 0.05);
      if (!this.paused) {
        this.step(dt);
      }
      this.scene3d.render();
    };
    this.rafId = requestAnimationFrame(loop);
  }
  getStateSnapshot() {
    const incoming = this.projectiles.filter((p) => !p.fromPlayer).length;
    const trackingActive = this.webcam.isActive();
    const overlayActive = this.arOverlayEnabled && trackingActive;
    return {
      screen: this.screen,
      score: this.score,
      highScore: this.highScore,
      lives: this.hp > 0 ? 1 : 0,
      hp: this.hp,
      maxHp: this.maxHp,
      wave: this.waveIndex + 1,
      maxWaves: WAVES.length,
      combo: this.combo,
      selectedSpell: this.selectedSpell,
      primedSpell: this.primedSpell,
      primedTimer: Number(this.primedSpellTimer.toFixed(2)),
      shieldActive: this.shieldTimer > 0,
      cameraActive: overlayActive,
      trackingActive,
      voiceActive: this.voice.isActive(),
      markerMode: this.webcam.getMarkerMode(),
      markerDetected: this.webcam.isMarkerDetected(),
      cameraStatus: trackingActive ? overlayActive ? "active" : "background" : this.lastCameraDiagnostic?.reason ?? "off",
      voiceStatus: this.voice.isActive() ? "active" : this.lastVoiceDiagnostic?.reason ?? "off",
      enemyCount: this.enemies.length + this.pendingSpawns.length,
      incomingProjectiles: incoming,
      player: {
        aimX: this.aimX,
        aimY: this.aimY,
        hp: this.hp
      }
    };
  }
  setMarkerMode(mode) {
    this.webcam.setMarkerMode(mode);
    this.lastMarkerDetected = false;
    const cfg = WAND_MARKER_MODES[mode];
    this.emit("callout", `\u8FFD\u8DE1\u30E2\u30FC\u30C9\uFF1A${cfg.labelJa}`, cfg.swatchCss);
    this.emitState();
  }
  emitMediaDiagnostics() {
    this.emit("mediaDiagnostics", {
      camera: this.lastCameraDiagnostic,
      voice: this.lastVoiceDiagnostic
    });
  }
  registerWindowHandle() {
    const self = this;
    window.game = {
      get state() {
        return self.getStateSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          self.step(dt);
        }
        self.scene3d.render();
      },
      pause() {
        self.paused = true;
      },
      resume() {
        self.paused = false;
      },
      castSpell(spell) {
        self.selectSpell(spell);
        self.castSpell(spell);
      },
      selectSpell(spell) {
        self.selectSpell(spell);
      },
      setMarkerMode(mode) {
        self.setMarkerMode(mode);
      },
      setAim(ndcX, ndcY) {
        self.setAimNDC(ndcX, ndcY);
      },
      simulateWandSwing() {
        return self.handleWandSwing();
      },
      simulateVoiceTranscript(text) {
        return self.voice.processTranscript(text, true);
      }
    };
  }
  async tryAutoStartBackgroundTracking() {
    if (this.webcam.isActive()) return;
    if (!window.isSecureContext || isFeatureBlockedByPolicy("camera")) return;
    const permState = await queryPermissionState("camera");
    if (permState !== "granted") return;
    const res = await this.webcam.start(false);
    if (res.ok) {
      this.lastCameraDiagnostic = null;
      this.webcam.setVideoOverlayVisible(this.arOverlayEnabled);
      this.scene3d.setARWebcamMode(
        this.arOverlayEnabled,
        this.arOverlayEnabled ? this.webcam.getVideoElement() : void 0
      );
      this.emitState();
    }
  }
  async toggleCamera() {
    this.audio.unlock();
    if (this.arOverlayEnabled && this.webcam.isActive()) {
      this.arOverlayEnabled = false;
      this.lastCameraDiagnostic = null;
      this.webcam.setVideoOverlayVisible(false);
      this.scene3d.setARWebcamMode(false);
      this.emit("callout", "\u9B54\u5C0E\u66F8\u5EAB\u30E2\u30FC\u30C9\uFF08\u6756\u8FFD\u8DE1\u7D99\u7D9A\uFF09", "#e6c278");
      this.emitMediaDiagnostics();
      this.emitState();
      return false;
    }
    if (this.webcam.isActive()) {
      this.arOverlayEnabled = true;
      this.lastCameraDiagnostic = null;
      this.webcam.setVideoOverlayVisible(true);
      this.scene3d.setARWebcamMode(true, this.webcam.getVideoElement());
      this.emit("callout", "AR\u30AB\u30E1\u30E9\u6620\u50CF \u30AA\u30F3\uFF01", "#42e89d");
      this.emitMediaDiagnostics();
      this.emitState();
      return true;
    }
    const res = await this.webcam.start(true);
    if (res.ok) {
      this.arOverlayEnabled = true;
      this.lastCameraDiagnostic = null;
      this.scene3d.setARWebcamMode(true, this.webcam.getVideoElement());
      this.emit("callout", res.messageJa, "#42e89d");
    } else {
      this.arOverlayEnabled = false;
      this.lastCameraDiagnostic = res;
      this.emit("callout", this.shortMediaCallout(res), "#e6c278");
    }
    this.emitMediaDiagnostics();
    this.emitState();
    return res.ok;
  }
  shortMediaCallout(res) {
    switch (res.reason) {
      case "iframe_policy_blocked":
        return "\u30AB\u30E1\u30E9\u5236\u9650\u4E2D\uFF08\u57CB\u3081\u8FBC\u307F\u8A2D\u5B9A\uFF09";
      case "permission_denied":
        return "\u30AB\u30E1\u30E9\u6A29\u9650\u304C\u5FC5\u8981\u3067\u3059";
      case "gesture_required":
        return "\u518D\u63A5\u7D9A\u30DC\u30BF\u30F3\u3067\u958B\u59CB";
      case "device_in_use":
        return "\u30AB\u30E1\u30E9\u304C\u4ED6\u3067\u4F7F\u7528\u4E2D";
      case "not_found":
        return "\u30AB\u30E1\u30E9\u672A\u691C\u51FA";
      default:
        return "\u30AB\u30E1\u30E9\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093";
    }
  }
  toggleVoice() {
    this.audio.unlock();
    if (this.voice.isActive()) {
      this.voice.stop();
      return false;
    }
    return this.voice.start();
  }
  async reconnectMedia(showAROverlay = true) {
    this.audio.unlock();
    this.lastCameraDiagnostic = null;
    this.lastVoiceDiagnostic = null;
    const voiceStarted = this.voice.isActive() ? true : this.voice.start();
    const shouldShowOverlay = showAROverlay;
    const camPromise = this.webcam.isActive() ? Promise.resolve({ ok: true, reason: "ok", messageJa: "AR\u30AB\u30E1\u30E9\u8FFD\u8DE1 \u958B\u59CB\uFF01" }) : this.webcam.start(shouldShowOverlay);
    const camRes = await camPromise;
    if (camRes.ok) {
      this.lastCameraDiagnostic = null;
      this.arOverlayEnabled = shouldShowOverlay;
      this.webcam.setVideoOverlayVisible(shouldShowOverlay);
      this.scene3d.setARWebcamMode(
        shouldShowOverlay,
        shouldShowOverlay ? this.webcam.getVideoElement() : void 0
      );
    } else {
      this.arOverlayEnabled = false;
      this.lastCameraDiagnostic = camRes;
    }
    if (camRes.ok && (this.voice.isActive() || voiceStarted)) {
      this.emit(
        "callout",
        shouldShowOverlay ? "AR\u30AB\u30E1\u30E9\u30FB\u97F3\u58F0\u8A8D\u8B58 \u63A5\u7D9A\u5B8C\u4E86\uFF01" : "\u6756\u8FFD\u8DE1\u30FB\u97F3\u58F0\u8A8D\u8B58 \u63A5\u7D9A\u5B8C\u4E86\uFF01",
        "#42e89d"
      );
    } else if (camRes.ok) {
      this.emit(
        "callout",
        shouldShowOverlay ? "AR\u30AB\u30E1\u30E9\u8FFD\u8DE1 \u958B\u59CB\uFF01" : "\u6756\u30C8\u30E9\u30C3\u30AD\u30F3\u30B0\u958B\u59CB\uFF01",
        "#42e89d"
      );
    } else {
      this.emit("callout", this.shortMediaCallout(camRes), "#e6c278");
    }
    this.emitMediaDiagnostics();
    this.emitState();
    return { cameraOk: camRes.ok, voiceOk: this.voice.isActive() || voiceStarted };
  }
  async startGame(enableARAndVoice = false) {
    this.audio.unlock();
    this.audio.play("click");
    if (this.titlePreviewGolem) {
      this.scene3d.removeEnemyVisual(this.titlePreviewGolem);
      this.titlePreviewGolem = null;
    }
    this.clearCombatEntities();
    this.screen = "playing";
    this.hp = this.maxHp;
    this.score = 0;
    this.combo = 0;
    this.waveIndex = 0;
    this.nextWaveTimer = 0;
    this.shieldTimer = 0;
    this.primedSpell = null;
    this.primedSpellTimer = 0;
    this.recentSwingTimer = 0;
    this.lastSwingWarnTime = 0;
    this.scene3d.setShieldActive(false);
    for (const id of SPELL_ORDER) {
      this.cooldowns[id] = 0;
    }
    this.selectSpell("ignis");
    this.startWave(0);
    if (enableARAndVoice) {
      void this.reconnectMedia(true);
    } else {
      this.lastCameraDiagnostic = null;
      this.lastVoiceDiagnostic = null;
      this.emitMediaDiagnostics();
      void this.tryAutoStartBackgroundTracking();
    }
    this.emitState();
  }
  selectSpell(spell) {
    this.selectedSpell = spell;
    this.scene3d.setWandSpellColor(spell);
    this.emit("spellSelected", spell);
    this.emitState();
  }
  setAimNDC(ndcX, ndcY) {
    this.aimX = Math.max(-0.94, Math.min(0.94, ndcX));
    this.aimY = Math.max(-0.82, Math.min(0.82, ndcY));
    this.scene3d.setAim(this.aimX, this.aimY);
    this.emit("aim", this.aimX, this.aimY, this.targetLocked);
  }
  isWandMarkerLocked() {
    return this.webcam.isMarkerDetected();
  }
  setKeyHeld(code, down) {
    if (down) this.keysHeld.add(code);
    else this.keysHeld.delete(code);
  }
  /**
   * Handles a physical downward wand swing detected by the webcam tracker.
   * Never auto-fires Ignis (or any spell) on wand swing alone: requires a primed
   * voice incantation, or buffers the swing briefly for simultaneous speech latency.
   */
  handleWandSwing() {
    if (this.screen !== "playing") return false;
    if (this.primedSpell && this.primedSpellTimer > 0) {
      const spell = this.primedSpell;
      this.primedSpell = null;
      this.primedSpellTimer = 0;
      this.recentSwingTimer = 0;
      const fired = this.castSpell(spell);
      this.emitState();
      return fired;
    }
    this.recentSwingTimer = this.swingWindowSec;
    this.scene3d.triggerWandSwing();
    this.audio.unlock();
    this.audio.play("swing");
    if (this.elapsed - this.lastSwingWarnTime > 1.4) {
      this.lastSwingWarnTime = this.elapsed;
      if (this.voice.isActive()) {
        this.emit("voiceText", "\u4E0B\u632F\u308A\u691C\u51FA \u2014 \u546A\u6587\u3092\u5531\u3048\u306A\u304C\u3089\u4E0A\u304B\u3089\u4E0B\u3078\u632F\u308B\u3068\u767A\u52D5\uFF01");
      } else {
        this.emit("voiceText", "\u97F3\u58F0\u8A60\u5531\u304C\u30AA\u30D5\u3067\u3059 \u2014 \u30DE\u30A4\u30AF\u3092\u30AA\u30F3\u306B\u3057\u3066\u546A\u6587\u3092\u5531\u3048\u3088\u3046\uFF08\u30AF\u30EA\u30C3\u30AF / 1\u301C4\u30AD\u30FC\u3082\u53EF\uFF09");
      }
    }
    return false;
  }
  castSpell(spell = this.selectedSpell) {
    if (this.screen !== "playing") return false;
    if (this.cooldowns[spell] > 0) return false;
    this.primedSpell = null;
    this.primedSpellTimer = 0;
    this.recentSwingTimer = 0;
    this.audio.unlock();
    const cfg = SPELLS[spell];
    this.cooldowns[spell] = cfg.cooldown;
    this.scene3d.triggerWandSwing();
    this.audio.play("swing");
    this.audio.play(spell);
    if (spell === "aegis") {
      this.shieldTimer = 2.4;
      this.scene3d.setShieldActive(true);
      this.emit("callout", "\u30B7\u30FC\u30EB\u30C9\u5C55\u958B\uFF01", cfg.cssColor);
      this.emitState();
      return true;
    }
    const startPos = this.scene3d.getWandTipWorldPosition();
    const rayDir = this.scene3d.getAimRayDirection(this.aimX, this.aimY);
    const targetPoint = this.cameraTargetWithAssist(rayDir);
    const dir = targetPoint.sub(startPos).normalize();
    const speed = spell === "ignis" ? 28 : spell === "glacies" ? 26 : 24;
    const damage = spell === "ignis" ? 35 : spell === "glacies" ? 12 : 10;
    const radius = spell === "ventus" ? 1.55 : 0.95;
    const vis = this.scene3d.createProjectileVisual(spell);
    vis.mesh.position.copy(startPos);
    vis.mesh.lookAt(startPos.clone().add(dir));
    this.projectiles.push({
      id: this.nextEntityId++,
      fromPlayer: true,
      kind: spell,
      pos: startPos.clone(),
      vel: dir.multiplyScalar(speed),
      damage,
      radius,
      life: 2.2,
      vis,
      hitEnemyIds: spell === "ventus" ? /* @__PURE__ */ new Set() : void 0
    });
    this.emit("callout", `${cfg.nameJa}\uFF01`, cfg.cssColor);
    this.emitState();
    return true;
  }
  findEnemyUnderRay(rayDir) {
    const camPos = this.scene3d.camera.position;
    let bestEnemy = null;
    let bestPerpDist = 1.65;
    for (const enemy of this.enemies) {
      const center = enemy.pos.clone().add(new THREE2.Vector3(0, enemy.type === "golem" ? 1.5 : 1.35, 0));
      const toEnemy = center.clone().sub(camPos);
      const proj = toEnemy.dot(rayDir);
      if (proj <= 1) continue;
      const closestOnRay = camPos.clone().addScaledVector(rayDir, proj);
      const perp = closestOnRay.distanceTo(center);
      if (perp < bestPerpDist) {
        bestPerpDist = perp;
        bestEnemy = enemy;
      }
    }
    return bestEnemy;
  }
  cameraTargetWithAssist(rayDir) {
    const bestEnemy = this.findEnemyUnderRay(rayDir);
    if (bestEnemy) {
      return bestEnemy.pos.clone().add(new THREE2.Vector3(0, bestEnemy.type === "golem" ? 1.55 : 1.35, 0));
    }
    return this.scene3d.camera.position.clone().addScaledVector(rayDir, 22);
  }
  startWave(index) {
    this.waveIndex = index;
    const def = WAVES[index];
    this.pendingSpawns = def.spawns.map((s) => ({
      type: s.type,
      x: s.x,
      z: s.z,
      timeLeft: s.delay
    }));
    this.waveBannerTimer = 2.6;
    this.emit("waveBanner", def.titleJa);
    this.emit("callout", def.titleJa, "#e6c278");
    this.emitState();
  }
  spawnEnemy(type, x, z) {
    const vis = this.scene3d.createEnemyVisual(type);
    const pos = new THREE2.Vector3(x, 0, z);
    vis.root.position.copy(pos);
    const diff = WAVE_DIFFICULTY[Math.min(this.waveIndex, WAVE_DIFFICULTY.length - 1)];
    const isGolem = type === "golem";
    const maxHp = Math.round((isGolem ? 135 : 62) * diff.hpMul);
    const baseSpeed = isGolem ? 1.12 : 1.95;
    const baseAttackInterval = isGolem ? 3.8 : 3;
    const baseTelegraph = isGolem ? 1.45 : 1.18;
    const baseProjSpeed = isGolem ? 9.2 : 11.4;
    const enemy = {
      id: this.nextEntityId++,
      type,
      pos,
      velZ: 0,
      baseX: x,
      hp: maxHp,
      maxHp,
      speed: baseSpeed * diff.speedMul,
      weaveSpeed: diff.weaveSpeed,
      frozenTimer: 0,
      staggerTimer: 0,
      attackCooldown: (isGolem ? 3.1 + Math.random() * 1.1 : 2.6 + Math.random() * 1.1) * diff.cooldownMul,
      attackInterval: baseAttackInterval * diff.cooldownMul,
      telegraphTimer: 0,
      telegraphDuration: baseTelegraph * diff.telegraphMul,
      projectileSpeed: baseProjSpeed * diff.projSpeedMul,
      projectileDamage: Math.round((isGolem ? 20 : 14) * diff.damageMul),
      meleeDamage: Math.round(18 * diff.damageMul),
      meleeCooldown: 0,
      vis
    };
    this.enemies.push(enemy);
    this.scene3d.spawnBurst(pos.clone().add(new THREE2.Vector3(0, 1.4, 0)), isGolem ? 16742195 : 11817727, 14, 3.6);
  }
  step(dt) {
    this.elapsed += dt;
    this.updateAimControls(dt);
    const track = this.webcam.update(dt);
    if (track) {
      if (track.detected !== this.lastMarkerDetected) {
        this.lastMarkerDetected = track.detected;
        this.emitState();
      }
      if (this.screen === "playing" && track.detected) {
        this.setAimNDC(track.ndcX, track.ndcY);
        if (track.swung) {
          this.handleWandSwing();
        }
      }
    }
    if (this.screen === "title" && this.titlePreviewGolem) {
      this.titlePreviewGolem.root.rotation.y = Math.sin(this.elapsed * 0.55) * 0.35;
      this.scene3d.updateEnemyVisual(this.titlePreviewGolem, 1, false, 0, this.elapsed, dt);
    }
    if (this.screen === "playing") {
      this.stepCombat(dt);
      const rayDir = this.scene3d.getAimRayDirection(this.aimX, this.aimY);
      const locked = this.findEnemyUnderRay(rayDir) !== null;
      if (locked !== this.targetLocked) {
        this.targetLocked = locked;
        this.emit("aim", this.aimX, this.aimY, this.targetLocked);
      }
    }
    this.scene3d.update(dt, this.elapsed, this.selectedSpell);
  }
  updateAimControls(dt) {
    if (this.screen !== "playing") return;
    let dx = 0;
    let dy = 0;
    if (this.keysHeld.has("ArrowLeft") || this.keysHeld.has("KeyA")) dx -= 1;
    if (this.keysHeld.has("ArrowRight") || this.keysHeld.has("KeyD")) dx += 1;
    if (this.keysHeld.has("ArrowUp") || this.keysHeld.has("KeyW")) dy += 1;
    if (this.keysHeld.has("ArrowDown") || this.keysHeld.has("KeyS")) dy -= 1;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (pad) {
      const lx = Math.abs(pad.axes[0] ?? 0) > 0.18 ? pad.axes[0] : 0;
      const ly = Math.abs(pad.axes[1] ?? 0) > 0.18 ? -pad.axes[1] : 0;
      dx += lx;
      dy += ly;
      const firePressed = Boolean(pad.buttons[0]?.pressed || pad.buttons[7]?.pressed);
      if (firePressed && !this.gamepadCastLatch) {
        this.castSpell(this.selectedSpell);
      }
      this.gamepadCastLatch = firePressed;
      if (pad.buttons[2]?.pressed) this.selectSpell("ignis");
      if (pad.buttons[3]?.pressed) this.selectSpell("glacies");
      if (pad.buttons[1]?.pressed) this.selectSpell("ventus");
      if (pad.buttons[4]?.pressed || pad.buttons[5]?.pressed) {
        this.selectSpell("aegis");
        this.castSpell("aegis");
      }
    }
    if (dx !== 0 || dy !== 0) {
      this.setAimNDC(this.aimX + dx * dt * 1.45, this.aimY + dy * dt * 1.25);
    }
  }
  stepCombat(dt) {
    for (const id of SPELL_ORDER) {
      if (this.cooldowns[id] > 0) {
        this.cooldowns[id] = Math.max(0, this.cooldowns[id] - dt);
      }
    }
    this.emit("cooldowns", this.cooldowns);
    if (this.primedSpellTimer > 0) {
      this.primedSpellTimer = Math.max(0, this.primedSpellTimer - dt);
      if (this.primedSpellTimer <= 0 && this.primedSpell !== null) {
        this.primedSpell = null;
        this.emitState();
      }
    }
    if (this.recentSwingTimer > 0) {
      this.recentSwingTimer = Math.max(0, this.recentSwingTimer - dt);
    }
    if (this.shieldTimer > 0) {
      this.shieldTimer = Math.max(0, this.shieldTimer - dt);
      if (this.shieldTimer <= 0) {
        this.scene3d.setShieldActive(false);
        this.emitState();
      }
    }
    if (this.waveBannerTimer > 0) {
      this.waveBannerTimer = Math.max(0, this.waveBannerTimer - dt);
    }
    for (let i = this.pendingSpawns.length - 1; i >= 0; i--) {
      const sp = this.pendingSpawns[i];
      sp.timeLeft -= dt;
      if (sp.timeLeft <= 0) {
        this.spawnEnemy(sp.type, sp.x, sp.z);
        this.pendingSpawns.splice(i, 1);
      }
    }
    for (const enemy of this.enemies) {
      if (enemy.frozenTimer > 0) {
        enemy.frozenTimer = Math.max(0, enemy.frozenTimer - dt);
      }
      if (enemy.staggerTimer > 0) {
        enemy.staggerTimer = Math.max(0, enemy.staggerTimer - dt);
      }
      if (enemy.meleeCooldown > 0) {
        enemy.meleeCooldown = Math.max(0, enemy.meleeCooldown - dt);
      }
      if (Math.abs(enemy.velZ) > 0.05) {
        enemy.pos.z += enemy.velZ * dt;
        enemy.velZ *= Math.pow(0.08, dt);
        enemy.pos.z = Math.max(-28, Math.min(-2.2, enemy.pos.z));
      }
      const isFrozen = enemy.frozenTimer > 0;
      const isStaggered = enemy.staggerTimer > 0;
      if (!isFrozen && !isStaggered) {
        if (enemy.pos.z < -2.6) {
          enemy.pos.z += enemy.speed * dt;
        } else if (enemy.meleeCooldown <= 0) {
          enemy.meleeCooldown = 2.4;
          enemy.velZ = -4.8;
          this.damagePlayer(enemy.meleeDamage, "\u6575\u306E\u8FD1\u63A5\u5F37\u6253\uFF01\u30B5\u30F3\u30C0\u30FC\u3067\u5439\u304D\u98DB\u3070\u305B\uFF01");
        }
        if (enemy.type === "wisp") {
          enemy.pos.x = enemy.baseX + Math.sin(this.elapsed * enemy.weaveSpeed + enemy.id) * 1.65;
        }
        if (enemy.telegraphTimer > 0) {
          enemy.telegraphTimer -= dt;
          if (enemy.telegraphTimer <= 0) {
            this.fireEnemyProjectile(enemy);
            enemy.attackCooldown = enemy.attackInterval;
          }
        } else {
          enemy.attackCooldown -= dt;
          if (enemy.attackCooldown <= 0 && enemy.pos.z < -4.2) {
            enemy.telegraphTimer = enemy.telegraphDuration;
            this.audio.play("telegraph");
          }
        }
      } else {
        enemy.telegraphTimer = 0;
      }
      enemy.vis.root.position.copy(enemy.pos);
      const telProg = enemy.telegraphTimer > 0 ? 1 - enemy.telegraphTimer / enemy.telegraphDuration : 0;
      this.scene3d.updateEnemyVisual(
        enemy.vis,
        enemy.hp / enemy.maxHp,
        isFrozen,
        telProg,
        this.elapsed,
        dt
      );
    }
    let hasIncoming = false;
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.pos.addScaledVector(p.vel, dt);
      p.vis.mesh.position.copy(p.pos);
      p.vis.mesh.rotation.z += dt * 7;
      if (!p.fromPlayer) {
        hasIncoming = true;
        if (p.pos.z >= -1.45) {
          if (this.shieldTimer > 0) {
            this.audio.play("block");
            this.scene3d.pulseShieldBlock();
            this.score += 150;
            this.combo += 1;
            this.emit("screenFx", "block");
            this.emit("callout", "\u5B8C\u74A7\u9632\u5FA1\uFF01 +150", "#f7d154");
            this.emitState();
          } else {
            this.damagePlayer(p.damage, "\u9B54\u5F3E\u3092\u53D7\u3051\u305F\uFF01\u300C\u30B7\u30FC\u30EB\u30C9\u300D\u3067\u9632\u3054\u3046\uFF01");
          }
          this.scene3d.removeProjectileVisual(p.vis);
          this.projectiles.splice(i, 1);
          continue;
        }
      } else {
        let hitSomething = false;
        for (let j = this.enemies.length - 1; j >= 0; j--) {
          const e = this.enemies[j];
          if (p.hitEnemyIds?.has(e.id)) continue;
          const center = e.pos.clone().add(new THREE2.Vector3(0, e.type === "golem" ? 1.45 : 1.35, 0));
          const hitRadius = (e.type === "golem" ? 1.35 : 0.95) + p.radius;
          if (p.pos.distanceTo(center) <= hitRadius) {
            p.hitEnemyIds?.add(e.id);
            this.applySpellHit(e, p);
            hitSomething = true;
            if (p.kind !== "ventus") break;
          }
        }
        if (hitSomething && p.kind !== "ventus") {
          this.scene3d.removeProjectileVisual(p.vis);
          this.projectiles.splice(i, 1);
          continue;
        }
      }
      if (p.life <= 0 || p.pos.z < -36 || p.pos.z > 2) {
        this.scene3d.removeProjectileVisual(p.vis);
        this.projectiles.splice(i, 1);
      }
    }
    this.emit("incomingAlert", hasIncoming);
    if (this.enemies.length === 0 && this.pendingSpawns.length === 0) {
      if (this.nextWaveTimer <= 0) {
        this.nextWaveTimer = 2.6;
        if (this.waveIndex + 1 >= WAVES.length) {
          this.finishGame(true);
        } else {
          this.emit("callout", `\u7B2C${this.waveIndex + 1}\u6CE2 \u6483\u7834\uFF01`, "#42e89d");
        }
      } else {
        this.nextWaveTimer -= dt;
        if (this.nextWaveTimer <= 0 && this.waveIndex + 1 < WAVES.length) {
          this.startWave(this.waveIndex + 1);
        }
      }
    }
  }
  fireEnemyProjectile(enemy) {
    const start = enemy.pos.clone().add(new THREE2.Vector3(0, enemy.type === "golem" ? 1.85 : 1.5, 0.75));
    const target = new THREE2.Vector3(0, 1.45, 0);
    const dir = target.sub(start).normalize();
    const speed = enemy.projectileSpeed;
    const kind = enemy.type === "golem" ? "enemy_golem" : "enemy_wisp";
    const vis = this.scene3d.createProjectileVisual(kind);
    vis.mesh.position.copy(start);
    this.projectiles.push({
      id: this.nextEntityId++,
      fromPlayer: false,
      kind,
      pos: start,
      vel: dir.multiplyScalar(speed),
      damage: enemy.projectileDamage,
      radius: 0.45,
      life: 5.5,
      vis
    });
  }
  applySpellHit(enemy, proj) {
    const spell = proj.kind;
    const hitPos = proj.pos.clone();
    enemy.vis.hitFlashTimer = 0.14;
    this.audio.play("hit");
    let dmg = proj.damage;
    if (spell === "ignis" && enemy.frozenTimer > 0) {
      dmg = 55;
      enemy.frozenTimer = 0;
      this.emit("callout", "\u6C37\u708E\u7C89\u7815\u30B3\u30F3\u30DC\uFF01 +200", "#ff8c42");
      this.score += 200;
    }
    if (spell === "glacies") {
      enemy.frozenTimer = 4.6;
      enemy.telegraphTimer = 0;
      this.emit("callout", "\u30A2\u30A4\u30B9\u30FB\u884C\u52D5\u505C\u6B62\uFF01", "#46d8ff");
    } else if (spell === "ventus") {
      enemy.velZ = enemy.type === "golem" ? -15.5 : -22;
      enemy.staggerTimer = 0.85;
      enemy.telegraphTimer = 0;
      this.emit("callout", "\u30B5\u30F3\u30C0\u30FC\u30FB\u5F8C\u65B9\u6483\u9000\uFF01", "#b975ff");
    }
    enemy.hp -= dmg;
    this.combo += 1;
    this.score += 40 + this.combo * 10;
    this.scene3d.spawnBurst(hitPos, SPELLS[spell].colorHex, 18, 5.2);
    if (enemy.hp <= 0) {
      const idx = this.enemies.indexOf(enemy);
      if (idx !== -1) {
        this.enemies.splice(idx, 1);
      }
      this.scene3d.spawnBurst(
        enemy.pos.clone().add(new THREE2.Vector3(0, 1.4, 0)),
        enemy.type === "golem" ? 16749634 : 13003775,
        30,
        6.8
      );
      this.scene3d.removeEnemyVisual(enemy.vis);
      this.score += enemy.type === "golem" ? 350 : 200;
      this.scene3d.addCameraShake(0.12);
    }
    this.emitState();
  }
  damagePlayer(amount, msg) {
    this.hp = Math.max(0, this.hp - amount);
    this.combo = 0;
    this.audio.play("damage");
    this.scene3d.addCameraShake(0.24);
    this.emit("screenFx", "damage");
    this.emit("callout", msg, "#ff4d6d");
    if (this.hp <= 0) {
      this.finishGame(false);
    } else {
      this.emitState();
    }
  }
  finishGame(victory) {
    this.screen = victory ? "victory" : "gameover";
    if (this.score > this.highScore) {
      this.highScore = this.score;
      saveHighScore(this.highScore);
    }
    this.scene3d.setShieldActive(false);
    this.emit("incomingAlert", false);
    this.emitState();
  }
  clearCombatEntities() {
    for (const e of this.enemies) {
      this.scene3d.removeEnemyVisual(e.vis);
    }
    this.enemies = [];
    for (const p of this.projectiles) {
      this.scene3d.removeProjectileVisual(p.vis);
    }
    this.projectiles = [];
    this.pendingSpawns = [];
  }
  emitState() {
    this.emit("state", this.getStateSnapshot());
  }
  dispose() {
    cancelAnimationFrame(this.rafId);
    this.webcam.stop();
    this.voice.stop();
    this.scene3d.dispose();
  }
};

// src/main.ts
function byId(id) {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing required element #${id}`);
  return el;
}
async function bootstrap() {
  const canvas = byId("game-canvas");
  const video = byId("webcam-video");
  const hud = byId("hud");
  const reticle = byId("reticle");
  const screenFx = byId("screen-fx");
  const hpText = byId("hp-text");
  const hpFill = byId("hp-fill");
  const scoreVal = byId("score-val");
  const comboVal = byId("combo-val");
  const waveBadge = byId("wave-badge");
  const voiceBanner = byId("voice-banner");
  const incomingAlert = byId("incoming-alert");
  const callout = byId("callout");
  const modeHint = byId("mode-hint");
  const mediaAlert = byId("media-alert");
  const mediaAlertText = byId("media-alert-text");
  const btnReconnect = byId("btn-reconnect");
  const btnDismissAlert = byId("btn-dismiss-alert");
  const btnCam = byId("btn-cam");
  const btnMic = byId("btn-mic");
  const btnMute = byId("btn-mute");
  const markerPanel = byId("marker-panel");
  const markerStatus = byId("marker-status");
  const markerButtons = Array.from(document.querySelectorAll(".marker-btn"));
  const titleScreen = byId("title-screen");
  const btnStart = byId("btn-start");
  const btnStartAR = byId("btn-start-ar");
  const titlePolicyNote = byId("title-policy-note");
  const endScreen = byId("end-screen");
  const endSubtitle = byId("end-subtitle");
  const endTitle = byId("end-title");
  const endDesc = byId("end-desc");
  const finalScore = byId("final-score");
  const finalWave = byId("final-wave");
  const bestScore = byId("best-score");
  const btnRetry = byId("btn-retry");
  const spellButtons = Array.from(document.querySelectorAll(".spell-btn"));
  const camBlocked = isFeatureBlockedByPolicy("camera");
  const micBlocked = isFeatureBlockedByPolicy("microphone");
  if (!window.isSecureContext) {
    titlePolicyNote.textContent = "\u203B HTTPS\u74B0\u5883\u3067\u306F\u306A\u3044\u305F\u3081\u30AB\u30E1\u30E9\u30FB\u97F3\u58F0\u6A5F\u80FD\u306F\u5236\u9650\u3055\u308C\u3066\u3044\u307E\u3059\uFF08\u30DE\u30A6\u30B9\u30FB\u30BF\u30C3\u30C1\u30FB\u30AD\u30FC\u64CD\u4F5C\u3067\u30D7\u30EC\u30A4\u53EF\u80FD\uFF09";
    titlePolicyNote.classList.add("visible");
  } else if (camBlocked || micBlocked) {
    const parts = [];
    if (camBlocked) parts.push("\u30AB\u30E1\u30E9");
    if (micBlocked) parts.push("\u30DE\u30A4\u30AF");
    titlePolicyNote.textContent = `\u203B \u73FE\u5728\u306E\u57CB\u3081\u8FBC\u307F\u74B0\u5883\uFF08iframe\uFF09\u306E\u6A29\u9650\u8A2D\u5B9A\u306B\u3088\u308A${parts.join("\u30FB")}\u304C\u5236\u9650\u3055\u308C\u3066\u3044\u307E\u3059\u3002\u5225\u30BF\u30D6\u3067\u958B\u304F\u304B\u3001\u300C\u6C7A\u95D8\u3092\u958B\u59CB\u300D\u304B\u3089\u30DE\u30A6\u30B9\u30FB\u30BF\u30C3\u30C1\u30FB\u30AD\u30FC\u64CD\u4F5C\u3067\u904A\u3079\u307E\u3059\u3002`;
    titlePolicyNote.classList.add("visible");
  }
  const game = new DuelGame(canvas, video);
  let calloutTimer = 0;
  let voiceTimer = 0;
  let fxTimer = 0;
  game.on("state", (s) => {
    const playing = s.screen === "playing";
    hud.classList.toggle("visible", playing);
    reticle.classList.toggle("visible", playing);
    reticle.classList.toggle("wand-locked", s.trackingActive && s.markerDetected);
    reticle.classList.toggle("primed", Boolean(s.primedSpell));
    reticle.style.setProperty(
      "--reticle-color",
      SPELLS[s.primedSpell ?? s.selectedSpell].cssColor
    );
    titleScreen.classList.toggle("hidden", s.screen !== "title");
    endScreen.classList.toggle("hidden", s.screen !== "gameover" && s.screen !== "victory");
    hpText.textContent = `${Math.ceil(s.hp)} / ${s.maxHp}`;
    hpFill.style.width = `${Math.max(0, s.hp / s.maxHp * 100)}%`;
    scoreVal.textContent = String(s.score);
    comboVal.textContent = String(s.combo);
    btnCam.textContent = s.cameraActive ? "\u{1F4F7} AR\u30AB\u30E1\u30E9: \u30AA\u30F3" : "\u{1F4F7} AR\u30AB\u30E1\u30E9: \u30AA\u30D5";
    btnCam.classList.toggle("active", s.cameraActive);
    btnMic.textContent = s.voiceActive ? "\u{1F399}\uFE0F \u97F3\u58F0\u8A60\u5531: \u30AA\u30F3" : "\u{1F399}\uFE0F \u97F3\u58F0\u8A60\u5531: \u30AA\u30D5";
    btnMic.classList.toggle("active", s.voiceActive);
    markerPanel.classList.toggle("visible", s.trackingActive);
    markerStatus.textContent = s.markerDetected ? "\u25CF \u6756\u5148\u6355\u6349\u4E2D" : "\u25CB \u30DE\u30FC\u30AB\u30FC\u63A2\u7D22\u4E2D";
    markerStatus.classList.toggle("locked", s.markerDetected);
    for (const mBtn of markerButtons) {
      mBtn.classList.toggle("selected", mBtn.dataset.marker === s.markerMode);
    }
    if (s.primedSpell) {
      modeHint.textContent = `\u2728\u300C${SPELLS[s.primedSpell].nameJa}\u300D\u8A60\u5531\u30C1\u30E3\u30FC\u30B8\u4E2D\uFF01 \u6756\u3092\u4E0A\u304B\u3089\u4E0B\u3078\u632F\u3063\u3066\u767A\u52D5\uFF01`;
    } else if (s.trackingActive) {
      if (s.voiceActive) {
        modeHint.textContent = s.markerDetected ? "\u546A\u6587\u3092\u5531\u3048\u3066\u6756\u3092\u4E0A\u304B\u3089\u4E0B\u3078\u632F\u308B\u3068\u767A\u52D5\uFF01\uFF08\u30D5\u30A1\u30A4\u30A2 / \u30A2\u30A4\u30B9 / \u30B5\u30F3\u30C0\u30FC / \u30B7\u30FC\u30EB\u30C9\uFF09" : `\u6756\u306E\u5148\u306E${WAND_MARKER_MODES[s.markerMode].labelJa}\u3092\u30AB\u30E1\u30E9\u306B\u5411\u3051\u3066\u7167\u6E96\u64CD\u4F5C\uFF08\u546A\u6587\u8A60\u5531\uFF0B\u6756\u3092\u4E0B\u632F\u308A\u3067\u767A\u52D5\uFF09`;
      } else {
        modeHint.textContent = "\u97F3\u58F0\u8A60\u5531\u3092\u30AA\u30F3\u306B\u3057\u3066\u300C\u546A\u6587\u8A60\u5531\uFF0B\u6756\u3092\u4E0B\u632F\u308A\u300D\u3067\u767A\u52D5 \u30FB \u307E\u305F\u306F\u30AF\u30EA\u30C3\u30AF / [1\u301C4] \u3067\u767A\u52D5";
      }
    } else {
      modeHint.textContent = "\u753B\u9762\u30AF\u30EA\u30C3\u30AF\u30FB\u30C9\u30E9\u30C3\u30B0\u3067\u6756\u3092\u632F\u3063\u3066\u8A60\u5531 \u30FB [1\u301C4] \u546A\u6587\u5207\u66FF / [Space] \u767A\u52D5";
    }
    for (const btn of spellButtons) {
      const id = btn.dataset.spell;
      btn.classList.toggle("selected", id === s.selectedSpell);
      btn.classList.toggle("primed", id === s.primedSpell);
    }
    if (s.screen === "gameover" || s.screen === "victory") {
      const won = s.screen === "victory";
      endSubtitle.textContent = won ? "SANCTUM DEFENDED" : "DUEL DEFEATED";
      endTitle.textContent = won ? "\u9632\u885B\u6210\u529F\uFF01" : "\u529B\u5C3D\u304D\u305F\u2026";
      endDesc.textContent = won ? "\u3059\u3079\u3066\u306E\u9B54\u5C0E\u69CB\u7BC9\u7269\u3092\u6483\u9000\u3057\u3001\u53E4\u4EE3\u66F8\u5EAB\u3092\u5B88\u308A\u629C\u304D\u307E\u3057\u305F\uFF01" : "\u9B54\u5C0E\u69CB\u7BC9\u7269\u306E\u731B\u653B\u306B\u6557\u308C\u307E\u3057\u305F\u3002\u30A2\u30A4\u30B9\u3068\u30B7\u30FC\u30EB\u30C9\u3092\u99C6\u4F7F\u3057\u3066\u518D\u6311\u6226\u3057\u3088\u3046\uFF01";
      finalScore.textContent = String(s.score);
      finalWave.textContent = `${s.wave} / ${s.maxWaves}`;
      bestScore.textContent = String(s.highScore);
    }
  });
  game.on(
    "mediaDiagnostics",
    (diag) => {
      const lines = [];
      if (diag.camera && !diag.camera.ok) {
        lines.push(`\u{1F4F7} ${diag.camera.messageJa}`);
      }
      if (diag.voice && !diag.voice.ok) {
        lines.push(`\u{1F399}\uFE0F ${diag.voice.messageJa}`);
      }
      mediaAlertText.textContent = "";
      if (lines.length > 0) {
        for (const line of lines) {
          const row = document.createElement("div");
          row.textContent = line;
          mediaAlertText.appendChild(row);
        }
        mediaAlert.classList.add("visible");
      } else {
        mediaAlert.classList.remove("visible");
      }
    }
  );
  game.on("waveBanner", (title) => {
    waveBadge.textContent = title;
  });
  game.on("incomingAlert", (show) => {
    incomingAlert.classList.toggle("show", show);
  });
  game.on("callout", (text, color = "#e6c278") => {
    callout.textContent = text;
    callout.style.color = color;
    callout.classList.add("show");
    window.clearTimeout(calloutTimer);
    calloutTimer = window.setTimeout(() => {
      callout.classList.remove("show");
    }, 1150);
  });
  game.on("voiceText", (text) => {
    voiceBanner.textContent = text;
    voiceBanner.classList.add("show");
    window.clearTimeout(voiceTimer);
    voiceTimer = window.setTimeout(() => {
      voiceBanner.classList.remove("show");
    }, 2600);
  });
  game.on("voiceStatus", (_active, message) => {
    voiceBanner.textContent = message;
    voiceBanner.classList.add("show");
    window.clearTimeout(voiceTimer);
    voiceTimer = window.setTimeout(() => {
      voiceBanner.classList.remove("show");
    }, 3400);
  });
  game.on("screenFx", (kind) => {
    screenFx.classList.remove("damage", "block");
    screenFx.classList.add(kind);
    window.clearTimeout(fxTimer);
    fxTimer = window.setTimeout(() => {
      screenFx.classList.remove("damage", "block");
    }, 260);
  });
  game.on("aim", (ndcX, ndcY, targetLocked = false) => {
    const px = (ndcX + 1) * 0.5 * 100;
    const py = (1 - ndcY) * 0.5 * 100;
    reticle.style.left = `${px}%`;
    reticle.style.top = `${py}%`;
    reticle.classList.toggle("target-lock", Boolean(targetLocked));
  });
  game.on("cooldowns", (cds) => {
    for (const btn of spellButtons) {
      const id = btn.dataset.spell;
      const overlay = btn.querySelector(".spell-cd-overlay");
      if (!overlay) continue;
      const ratio = Math.min(1, cds[id] / SPELLS[id].cooldown);
      overlay.style.transform = `scaleY(${ratio})`;
    }
  });
  btnStart.addEventListener("click", () => {
    void game.startGame(false);
  });
  btnStartAR.addEventListener("click", () => {
    void game.startGame(true);
  });
  btnRetry.addEventListener("click", () => {
    void game.startGame(false);
  });
  btnReconnect.addEventListener("click", (e) => {
    e.stopPropagation();
    const s = game.getStateSnapshot();
    void game.reconnectMedia(s.cameraActive || !s.trackingActive);
  });
  btnDismissAlert.addEventListener("click", (e) => {
    e.stopPropagation();
    mediaAlert.classList.remove("visible");
  });
  btnCam.addEventListener("click", () => {
    void game.toggleCamera();
  });
  btnMic.addEventListener("click", () => {
    game.toggleVoice();
  });
  btnMute.addEventListener("click", () => {
    game.audio.unlock();
    const muted = game.audio.toggleMute();
    btnMute.textContent = muted ? "\u{1F507} \u30DF\u30E5\u30FC\u30C8" : "\u{1F50A} \u97F3\u58F0";
  });
  for (const mBtn of markerButtons) {
    mBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      game.audio.unlock();
      game.audio.play("click");
      const mode = mBtn.dataset.marker;
      game.setMarkerMode(mode);
    });
  }
  for (const btn of spellButtons) {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.spell;
      game.audio.unlock();
      const prev = game.getStateSnapshot().selectedSpell;
      game.selectSpell(id);
      if (id === "aegis" || prev === id) {
        game.castSpell(id);
      } else {
        game.audio.play("click");
      }
    });
  }
  let pointerDown = false;
  let downX = 0;
  let downY = 0;
  let flicked = false;
  const updatePointerAim = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = (clientX - rect.left) / rect.width * 2 - 1;
    const ny = -((clientY - rect.top) / rect.height * 2 - 1);
    game.setAimNDC(nx, ny);
  };
  canvas.addEventListener("pointerdown", (e) => {
    if (game.getStateSnapshot().screen !== "playing") return;
    pointerDown = true;
    flicked = false;
    downX = e.clientX;
    downY = e.clientY;
    if (!game.isWandMarkerLocked()) {
      updatePointerAim(e.clientX, e.clientY);
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (game.getStateSnapshot().screen !== "playing") return;
    if (!game.isWandMarkerLocked()) {
      updatePointerAim(e.clientX, e.clientY);
    }
    if (pointerDown && !flicked) {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 44) {
        flicked = true;
        game.castSpell();
      }
    }
  });
  window.addEventListener("pointerup", () => {
    if (pointerDown && !flicked && game.getStateSnapshot().screen === "playing") {
      game.castSpell();
    }
    pointerDown = false;
    flicked = false;
  });
  window.addEventListener("keydown", (e) => {
    if (e.repeat) return;
    game.setKeyHeld(e.code, true);
    const screen = game.getStateSnapshot().screen;
    if (screen !== "playing") {
      if (e.code === "Space" || e.code === "Enter") {
        void game.startGame(false);
      }
      return;
    }
    const numMap = {
      Digit1: SPELL_ORDER[0],
      Digit2: SPELL_ORDER[1],
      Digit3: SPELL_ORDER[2],
      Digit4: SPELL_ORDER[3]
    };
    const spell = numMap[e.code];
    if (spell) {
      game.selectSpell(spell);
      game.castSpell(spell);
      return;
    }
    if (e.code === "Space" || e.code === "Enter") {
      e.preventDefault();
      game.castSpell();
    }
  });
  window.addEventListener("keyup", (e) => {
    game.setKeyHeld(e.code, false);
  });
  await game.init();
}
void bootstrap();
/*! Bundled license information:

howler/dist/howler.js:
  (*!
   *  howler.js v2.2.4
   *  howlerjs.com
   *
   *  (c) 2013-2020, James Simpson of GoldFire Studios
   *  goldfirestudios.com
   *
   *  MIT License
   *)
  (*!
   *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
   *  
   *  howler.js v2.2.4
   *  howlerjs.com
   *
   *  (c) 2013-2020, James Simpson of GoldFire Studios
   *  goldfirestudios.com
   *
   *  MIT License
   *)
*/
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4LmpzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvaG93bGVyL2Rpc3QvaG93bGVyLmpzIiwgIi4uL3NyYy9nYW1lLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3R5cGVzLnRzIiwgIi4uL3NyYy9wbGF0Zm9ybS50cyIsICIuLi9zcmMvc3lzdGVtcy9tZWRpYVBlcm1pc3Npb25zLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL2F1ZGlvLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL3NjZW5lM2QudHMiLCAiLi4vc3JjL3N5c3RlbXMvd2ViY2FtVHJhY2tlci50cyIsICIuLi9zcmMvc3lzdGVtcy92b2ljZUNhc3Rlci50cyIsICIuLi9zcmMvbWFpbi50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgIi8qIVxuICogIGhvd2xlci5qcyB2Mi4yLjRcbiAqICBob3dsZXJqcy5jb21cbiAqXG4gKiAgKGMpIDIwMTMtMjAyMCwgSmFtZXMgU2ltcHNvbiBvZiBHb2xkRmlyZSBTdHVkaW9zXG4gKiAgZ29sZGZpcmVzdHVkaW9zLmNvbVxuICpcbiAqICBNSVQgTGljZW5zZVxuICovXG5cbihmdW5jdGlvbigpIHtcblxuICAndXNlIHN0cmljdCc7XG5cbiAgLyoqIEdsb2JhbCBNZXRob2RzICoqL1xuICAvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuXG4gIC8qKlxuICAgKiBDcmVhdGUgdGhlIGdsb2JhbCBjb250cm9sbGVyLiBBbGwgY29udGFpbmVkIG1ldGhvZHMgYW5kIHByb3BlcnRpZXMgYXBwbHlcbiAgICogdG8gYWxsIHNvdW5kcyB0aGF0IGFyZSBjdXJyZW50bHkgcGxheWluZyBvciB3aWxsIGJlIGluIHRoZSBmdXR1cmUuXG4gICAqL1xuICB2YXIgSG93bGVyR2xvYmFsID0gZnVuY3Rpb24oKSB7XG4gICAgdGhpcy5pbml0KCk7XG4gIH07XG4gIEhvd2xlckdsb2JhbC5wcm90b3R5cGUgPSB7XG4gICAgLyoqXG4gICAgICogSW5pdGlhbGl6ZSB0aGUgZ2xvYmFsIEhvd2xlciBvYmplY3QuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIGluaXQ6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gQ3JlYXRlIGEgZ2xvYmFsIElEIGNvdW50ZXIuXG4gICAgICBzZWxmLl9jb3VudGVyID0gMTAwMDtcblxuICAgICAgLy8gUG9vbCBvZiB1bmxvY2tlZCBIVE1MNSBBdWRpbyBvYmplY3RzLlxuICAgICAgc2VsZi5faHRtbDVBdWRpb1Bvb2wgPSBbXTtcbiAgICAgIHNlbGYuaHRtbDVQb29sU2l6ZSA9IDEwO1xuXG4gICAgICAvLyBJbnRlcm5hbCBwcm9wZXJ0aWVzLlxuICAgICAgc2VsZi5fY29kZWNzID0ge307XG4gICAgICBzZWxmLl9ob3dscyA9IFtdO1xuICAgICAgc2VsZi5fbXV0ZWQgPSBmYWxzZTtcbiAgICAgIHNlbGYuX3ZvbHVtZSA9IDE7XG4gICAgICBzZWxmLl9jYW5QbGF5RXZlbnQgPSAnY2FucGxheXRocm91Z2gnO1xuICAgICAgc2VsZi5fbmF2aWdhdG9yID0gKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnICYmIHdpbmRvdy5uYXZpZ2F0b3IpID8gd2luZG93Lm5hdmlnYXRvciA6IG51bGw7XG5cbiAgICAgIC8vIFB1YmxpYyBwcm9wZXJ0aWVzLlxuICAgICAgc2VsZi5tYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIHNlbGYubm9BdWRpbyA9IGZhbHNlO1xuICAgICAgc2VsZi51c2luZ1dlYkF1ZGlvID0gdHJ1ZTtcbiAgICAgIHNlbGYuYXV0b1N1c3BlbmQgPSB0cnVlO1xuICAgICAgc2VsZi5jdHggPSBudWxsO1xuXG4gICAgICAvLyBTZXQgdG8gZmFsc2UgdG8gZGlzYWJsZSB0aGUgYXV0byBhdWRpbyB1bmxvY2tlci5cbiAgICAgIHNlbGYuYXV0b1VubG9jayA9IHRydWU7XG5cbiAgICAgIC8vIFNldHVwIHRoZSB2YXJpb3VzIHN0YXRlIHZhbHVlcyBmb3IgZ2xvYmFsIHRyYWNraW5nLlxuICAgICAgc2VsZi5fc2V0dXAoKTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEdldC9zZXQgdGhlIGdsb2JhbCB2b2x1bWUgZm9yIGFsbCBzb3VuZHMuXG4gICAgICogQHBhcmFtICB7RmxvYXR9IHZvbCBWb2x1bWUgZnJvbSAwLjAgdG8gMS4wLlxuICAgICAqIEByZXR1cm4ge0hvd2xlci9GbG9hdH0gICAgIFJldHVybnMgc2VsZiBvciBjdXJyZW50IHZvbHVtZS5cbiAgICAgKi9cbiAgICB2b2x1bWU6IGZ1bmN0aW9uKHZvbCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcbiAgICAgIHZvbCA9IHBhcnNlRmxvYXQodm9sKTtcblxuICAgICAgLy8gSWYgd2UgZG9uJ3QgaGF2ZSBhbiBBdWRpb0NvbnRleHQgY3JlYXRlZCB5ZXQsIHJ1biB0aGUgc2V0dXAuXG4gICAgICBpZiAoIXNlbGYuY3R4KSB7XG4gICAgICAgIHNldHVwQXVkaW9Db250ZXh0KCk7XG4gICAgICB9XG5cbiAgICAgIGlmICh0eXBlb2Ygdm9sICE9PSAndW5kZWZpbmVkJyAmJiB2b2wgPj0gMCAmJiB2b2wgPD0gMSkge1xuICAgICAgICBzZWxmLl92b2x1bWUgPSB2b2w7XG5cbiAgICAgICAgLy8gRG9uJ3QgdXBkYXRlIGFueSBvZiB0aGUgbm9kZXMgaWYgd2UgYXJlIG11dGVkLlxuICAgICAgICBpZiAoc2VsZi5fbXV0ZWQpIHtcbiAgICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFdoZW4gdXNpbmcgV2ViIEF1ZGlvLCB3ZSBqdXN0IG5lZWQgdG8gYWRqdXN0IHRoZSBtYXN0ZXIgZ2Fpbi5cbiAgICAgICAgaWYgKHNlbGYudXNpbmdXZWJBdWRpbykge1xuICAgICAgICAgIHNlbGYubWFzdGVyR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKHZvbCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBMb29wIHRocm91Z2ggYW5kIGNoYW5nZSB2b2x1bWUgZm9yIGFsbCBIVE1MNSBhdWRpbyBub2Rlcy5cbiAgICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX2hvd2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgaWYgKCFzZWxmLl9ob3dsc1tpXS5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgIC8vIEdldCBhbGwgb2YgdGhlIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICAgICAgICB2YXIgaWRzID0gc2VsZi5faG93bHNbaV0uX2dldFNvdW5kSWRzKCk7XG5cbiAgICAgICAgICAgIC8vIExvb3AgdGhyb3VnaCBhbGwgc291bmRzIGFuZCBjaGFuZ2UgdGhlIHZvbHVtZXMuXG4gICAgICAgICAgICBmb3IgKHZhciBqPTA7IGo8aWRzLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX2hvd2xzW2ldLl9zb3VuZEJ5SWQoaWRzW2pdKTtcblxuICAgICAgICAgICAgICBpZiAoc291bmQgJiYgc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgICAgICBzb3VuZC5fbm9kZS52b2x1bWUgPSBzb3VuZC5fdm9sdW1lICogdm9sO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmLl92b2x1bWU7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEhhbmRsZSBtdXRpbmcgYW5kIHVubXV0aW5nIGdsb2JhbGx5LlxuICAgICAqIEBwYXJhbSAge0Jvb2xlYW59IG11dGVkIElzIG11dGVkIG9yIG5vdC5cbiAgICAgKi9cbiAgICBtdXRlOiBmdW5jdGlvbihtdXRlZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gSWYgd2UgZG9uJ3QgaGF2ZSBhbiBBdWRpb0NvbnRleHQgY3JlYXRlZCB5ZXQsIHJ1biB0aGUgc2V0dXAuXG4gICAgICBpZiAoIXNlbGYuY3R4KSB7XG4gICAgICAgIHNldHVwQXVkaW9Db250ZXh0KCk7XG4gICAgICB9XG5cbiAgICAgIHNlbGYuX211dGVkID0gbXV0ZWQ7XG5cbiAgICAgIC8vIFdpdGggV2ViIEF1ZGlvLCB3ZSBqdXN0IG5lZWQgdG8gbXV0ZSB0aGUgbWFzdGVyIGdhaW4uXG4gICAgICBpZiAoc2VsZi51c2luZ1dlYkF1ZGlvKSB7XG4gICAgICAgIHNlbGYubWFzdGVyR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKG11dGVkID8gMCA6IHNlbGYuX3ZvbHVtZSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIExvb3AgdGhyb3VnaCBhbmQgbXV0ZSBhbGwgSFRNTDUgQXVkaW8gbm9kZXMuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaWYgKCFzZWxmLl9ob3dsc1tpXS5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAvLyBHZXQgYWxsIG9mIHRoZSBzb3VuZHMgaW4gdGhpcyBIb3dsIGdyb3VwLlxuICAgICAgICAgIHZhciBpZHMgPSBzZWxmLl9ob3dsc1tpXS5fZ2V0U291bmRJZHMoKTtcblxuICAgICAgICAgIC8vIExvb3AgdGhyb3VnaCBhbGwgc291bmRzIGFuZCBtYXJrIHRoZSBhdWRpbyBub2RlIGFzIG11dGVkLlxuICAgICAgICAgIGZvciAodmFyIGo9MDsgajxpZHMubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX2hvd2xzW2ldLl9zb3VuZEJ5SWQoaWRzW2pdKTtcblxuICAgICAgICAgICAgaWYgKHNvdW5kICYmIHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLm11dGVkID0gKG11dGVkKSA/IHRydWUgOiBzb3VuZC5fbXV0ZWQ7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBIYW5kbGUgc3RvcHBpbmcgYWxsIHNvdW5kcyBnbG9iYWxseS5cbiAgICAgKi9cbiAgICBzdG9wOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcyB8fCBIb3dsZXI7XG5cbiAgICAgIC8vIExvb3AgdGhyb3VnaCBhbGwgSG93bHMgYW5kIHN0b3AgdGhlbS5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICBzZWxmLl9ob3dsc1tpXS5zdG9wKCk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBVbmxvYWQgYW5kIGRlc3Ryb3kgYWxsIGN1cnJlbnRseSBsb2FkZWQgSG93bCBvYmplY3RzLlxuICAgICAqIEByZXR1cm4ge0hvd2xlcn1cbiAgICAgKi9cbiAgICB1bmxvYWQ6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgZm9yICh2YXIgaT1zZWxmLl9ob3dscy5sZW5ndGgtMTsgaT49MDsgaS0tKSB7XG4gICAgICAgIHNlbGYuX2hvd2xzW2ldLnVubG9hZCgpO1xuICAgICAgfVxuXG4gICAgICAvLyBDcmVhdGUgYSBuZXcgQXVkaW9Db250ZXh0IHRvIG1ha2Ugc3VyZSBpdCBpcyBmdWxseSByZXNldC5cbiAgICAgIGlmIChzZWxmLnVzaW5nV2ViQXVkaW8gJiYgc2VsZi5jdHggJiYgdHlwZW9mIHNlbGYuY3R4LmNsb3NlICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWxmLmN0eC5jbG9zZSgpO1xuICAgICAgICBzZWxmLmN0eCA9IG51bGw7XG4gICAgICAgIHNldHVwQXVkaW9Db250ZXh0KCk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBDaGVjayBmb3IgY29kZWMgc3VwcG9ydCBvZiBzcGVjaWZpYyBleHRlbnNpb24uXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSBleHQgQXVkaW8gZmlsZSBleHRlbnRpb24uXG4gICAgICogQHJldHVybiB7Qm9vbGVhbn1cbiAgICAgKi9cbiAgICBjb2RlY3M6IGZ1bmN0aW9uKGV4dCkge1xuICAgICAgcmV0dXJuICh0aGlzIHx8IEhvd2xlcikuX2NvZGVjc1tleHQucmVwbGFjZSgvXngtLywgJycpXTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogU2V0dXAgdmFyaW91cyBzdGF0ZSB2YWx1ZXMgZm9yIGdsb2JhbCB0cmFja2luZy5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgX3NldHVwOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcyB8fCBIb3dsZXI7XG5cbiAgICAgIC8vIEtlZXBzIHRyYWNrIG9mIHRoZSBzdXNwZW5kL3Jlc3VtZSBzdGF0ZSBvZiB0aGUgQXVkaW9Db250ZXh0LlxuICAgICAgc2VsZi5zdGF0ZSA9IHNlbGYuY3R4ID8gc2VsZi5jdHguc3RhdGUgfHwgJ3N1c3BlbmRlZCcgOiAnc3VzcGVuZGVkJztcblxuICAgICAgLy8gQXV0b21hdGljYWxseSBiZWdpbiB0aGUgMzAtc2Vjb25kIHN1c3BlbmQgcHJvY2Vzc1xuICAgICAgc2VsZi5fYXV0b1N1c3BlbmQoKTtcblxuICAgICAgLy8gQ2hlY2sgaWYgYXVkaW8gaXMgYXZhaWxhYmxlLlxuICAgICAgaWYgKCFzZWxmLnVzaW5nV2ViQXVkaW8pIHtcbiAgICAgICAgLy8gTm8gYXVkaW8gaXMgYXZhaWxhYmxlIG9uIHRoaXMgc3lzdGVtIGlmIG5vQXVkaW8gaXMgc2V0IHRvIHRydWUuXG4gICAgICAgIGlmICh0eXBlb2YgQXVkaW8gIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHZhciB0ZXN0ID0gbmV3IEF1ZGlvKCk7XG5cbiAgICAgICAgICAgIC8vIENoZWNrIGlmIHRoZSBjYW5wbGF5dGhyb3VnaCBldmVudCBpcyBhdmFpbGFibGUuXG4gICAgICAgICAgICBpZiAodHlwZW9mIHRlc3Qub25jYW5wbGF5dGhyb3VnaCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgc2VsZi5fY2FuUGxheUV2ZW50ID0gJ2NhbnBsYXknO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gY2F0Y2goZSkge1xuICAgICAgICAgICAgc2VsZi5ub0F1ZGlvID0gdHJ1ZTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgc2VsZi5ub0F1ZGlvID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBUZXN0IHRvIG1ha2Ugc3VyZSBhdWRpbyBpc24ndCBkaXNhYmxlZCBpbiBJbnRlcm5ldCBFeHBsb3Jlci5cbiAgICAgIHRyeSB7XG4gICAgICAgIHZhciB0ZXN0ID0gbmV3IEF1ZGlvKCk7XG4gICAgICAgIGlmICh0ZXN0Lm11dGVkKSB7XG4gICAgICAgICAgc2VsZi5ub0F1ZGlvID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfSBjYXRjaCAoZSkge31cblxuICAgICAgLy8gQ2hlY2sgZm9yIHN1cHBvcnRlZCBjb2RlY3MuXG4gICAgICBpZiAoIXNlbGYubm9BdWRpbykge1xuICAgICAgICBzZWxmLl9zZXR1cENvZGVjcygpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQ2hlY2sgZm9yIGJyb3dzZXIgc3VwcG9ydCBmb3IgdmFyaW91cyBjb2RlY3MgYW5kIGNhY2hlIHRoZSByZXN1bHRzLlxuICAgICAqIEByZXR1cm4ge0hvd2xlcn1cbiAgICAgKi9cbiAgICBfc2V0dXBDb2RlY3M6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcbiAgICAgIHZhciBhdWRpb1Rlc3QgPSBudWxsO1xuXG4gICAgICAvLyBNdXN0IHdyYXAgaW4gYSB0cnkvY2F0Y2ggYmVjYXVzZSBJRTExIGluIHNlcnZlciBtb2RlIHRocm93cyBhbiBlcnJvci5cbiAgICAgIHRyeSB7XG4gICAgICAgIGF1ZGlvVGVzdCA9ICh0eXBlb2YgQXVkaW8gIT09ICd1bmRlZmluZWQnKSA/IG5ldyBBdWRpbygpIDogbnVsbDtcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgaWYgKCFhdWRpb1Rlc3QgfHwgdHlwZW9mIGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgdmFyIG1wZWdUZXN0ID0gYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9tcGVnOycpLnJlcGxhY2UoL15ubyQvLCAnJyk7XG5cbiAgICAgIC8vIE9wZXJhIHZlcnNpb24gPDMzIGhhcyBtaXhlZCBNUDMgc3VwcG9ydCwgc28gd2UgbmVlZCB0byBjaGVjayBmb3IgYW5kIGJsb2NrIGl0LlxuICAgICAgdmFyIHVhID0gc2VsZi5fbmF2aWdhdG9yID8gc2VsZi5fbmF2aWdhdG9yLnVzZXJBZ2VudCA6ICcnO1xuICAgICAgdmFyIGNoZWNrT3BlcmEgPSB1YS5tYXRjaCgvT1BSXFwvKFxcZCspL2cpO1xuICAgICAgdmFyIGlzT2xkT3BlcmEgPSAoY2hlY2tPcGVyYSAmJiBwYXJzZUludChjaGVja09wZXJhWzBdLnNwbGl0KCcvJylbMV0sIDEwKSA8IDMzKTtcbiAgICAgIHZhciBjaGVja1NhZmFyaSA9IHVhLmluZGV4T2YoJ1NhZmFyaScpICE9PSAtMSAmJiB1YS5pbmRleE9mKCdDaHJvbWUnKSA9PT0gLTE7XG4gICAgICB2YXIgc2FmYXJpVmVyc2lvbiA9IHVhLm1hdGNoKC9WZXJzaW9uXFwvKC4qPykgLyk7XG4gICAgICB2YXIgaXNPbGRTYWZhcmkgPSAoY2hlY2tTYWZhcmkgJiYgc2FmYXJpVmVyc2lvbiAmJiBwYXJzZUludChzYWZhcmlWZXJzaW9uWzFdLCAxMCkgPCAxNSk7XG5cbiAgICAgIHNlbGYuX2NvZGVjcyA9IHtcbiAgICAgICAgbXAzOiAhISghaXNPbGRPcGVyYSAmJiAobXBlZ1Rlc3QgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9tcDM7JykucmVwbGFjZSgvXm5vJC8sICcnKSkpLFxuICAgICAgICBtcGVnOiAhIW1wZWdUZXN0LFxuICAgICAgICBvcHVzOiAhIWF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vb2dnOyBjb2RlY3M9XCJvcHVzXCInKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBvZ2c6ICEhYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9vZ2c7IGNvZGVjcz1cInZvcmJpc1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgb2dhOiAhIWF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vb2dnOyBjb2RlY3M9XCJ2b3JiaXNcIicpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIHdhdjogISEoYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby93YXY7IGNvZGVjcz1cIjFcIicpIHx8IGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vd2F2JykpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIGFhYzogISFhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL2FhYzsnKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBjYWY6ICEhYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby94LWNhZjsnKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICBtNGE6ICEhKGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8veC1tNGE7JykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9tNGE7JykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9hYWM7JykpLnJlcGxhY2UoL15ubyQvLCAnJyksXG4gICAgICAgIG00YjogISEoYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby94LW00YjsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL200YjsnKSB8fCBhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL2FhYzsnKSkucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgbXA0OiAhIShhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL3gtbXA0OycpIHx8IGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vbXA0OycpIHx8IGF1ZGlvVGVzdC5jYW5QbGF5VHlwZSgnYXVkaW8vYWFjOycpKS5yZXBsYWNlKC9ebm8kLywgJycpLFxuICAgICAgICB3ZWJhOiAhISghaXNPbGRTYWZhcmkgJiYgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby93ZWJtOyBjb2RlY3M9XCJ2b3JiaXNcIicpLnJlcGxhY2UoL15ubyQvLCAnJykpLFxuICAgICAgICB3ZWJtOiAhISghaXNPbGRTYWZhcmkgJiYgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby93ZWJtOyBjb2RlY3M9XCJ2b3JiaXNcIicpLnJlcGxhY2UoL15ubyQvLCAnJykpLFxuICAgICAgICBkb2xieTogISFhdWRpb1Rlc3QuY2FuUGxheVR5cGUoJ2F1ZGlvL21wNDsgY29kZWNzPVwiZWMtM1wiJykucmVwbGFjZSgvXm5vJC8sICcnKSxcbiAgICAgICAgZmxhYzogISEoYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby94LWZsYWM7JykgfHwgYXVkaW9UZXN0LmNhblBsYXlUeXBlKCdhdWRpby9mbGFjOycpKS5yZXBsYWNlKC9ebm8kLywgJycpXG4gICAgICB9O1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogU29tZSBicm93c2Vycy9kZXZpY2VzIHdpbGwgb25seSBhbGxvdyBhdWRpbyB0byBiZSBwbGF5ZWQgYWZ0ZXIgYSB1c2VyIGludGVyYWN0aW9uLlxuICAgICAqIEF0dGVtcHQgdG8gYXV0b21hdGljYWxseSB1bmxvY2sgYXVkaW8gb24gdGhlIGZpcnN0IHVzZXIgaW50ZXJhY3Rpb24uXG4gICAgICogQ29uY2VwdCBmcm9tOiBodHRwOi8vcGF1bGJha2F1cy5jb20vdHV0b3JpYWxzL2h0bWw1L3dlYi1hdWRpby1vbi1pb3MvXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIF91bmxvY2tBdWRpbzogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXMgfHwgSG93bGVyO1xuXG4gICAgICAvLyBPbmx5IHJ1biB0aGlzIGlmIFdlYiBBdWRpbyBpcyBzdXBwb3J0ZWQgYW5kIGl0IGhhc24ndCBhbHJlYWR5IGJlZW4gdW5sb2NrZWQuXG4gICAgICBpZiAoc2VsZi5fYXVkaW9VbmxvY2tlZCB8fCAhc2VsZi5jdHgpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBzZWxmLl9hdWRpb1VubG9ja2VkID0gZmFsc2U7XG4gICAgICBzZWxmLmF1dG9VbmxvY2sgPSBmYWxzZTtcblxuICAgICAgLy8gU29tZSBtb2JpbGUgZGV2aWNlcy9wbGF0Zm9ybXMgaGF2ZSBkaXN0b3J0aW9uIGlzc3VlcyB3aGVuIG9wZW5pbmcvY2xvc2luZyB0YWJzIGFuZC9vciB3ZWIgdmlld3MuXG4gICAgICAvLyBCdWdzIGluIHRoZSBicm93c2VyIChlc3BlY2lhbGx5IE1vYmlsZSBTYWZhcmkpIGNhbiBjYXVzZSB0aGUgc2FtcGxlUmF0ZSB0byBjaGFuZ2UgZnJvbSA0NDEwMCB0byA0ODAwMC5cbiAgICAgIC8vIEJ5IGNhbGxpbmcgSG93bGVyLnVubG9hZCgpLCB3ZSBjcmVhdGUgYSBuZXcgQXVkaW9Db250ZXh0IHdpdGggdGhlIGNvcnJlY3Qgc2FtcGxlUmF0ZS5cbiAgICAgIGlmICghc2VsZi5fbW9iaWxlVW5sb2FkZWQgJiYgc2VsZi5jdHguc2FtcGxlUmF0ZSAhPT0gNDQxMDApIHtcbiAgICAgICAgc2VsZi5fbW9iaWxlVW5sb2FkZWQgPSB0cnVlO1xuICAgICAgICBzZWxmLnVubG9hZCgpO1xuICAgICAgfVxuXG4gICAgICAvLyBTY3JhdGNoIGJ1ZmZlciBmb3IgZW5hYmxpbmcgaU9TIHRvIGRpc3Bvc2Ugb2Ygd2ViIGF1ZGlvIGJ1ZmZlcnMgY29ycmVjdGx5LCBhcyBwZXI6XG4gICAgICAvLyBodHRwOi8vc3RhY2tvdmVyZmxvdy5jb20vcXVlc3Rpb25zLzI0MTE5Njg0XG4gICAgICBzZWxmLl9zY3JhdGNoQnVmZmVyID0gc2VsZi5jdHguY3JlYXRlQnVmZmVyKDEsIDEsIDIyMDUwKTtcblxuICAgICAgLy8gQ2FsbCB0aGlzIG1ldGhvZCBvbiB0b3VjaCBzdGFydCB0byBjcmVhdGUgYW5kIHBsYXkgYSBidWZmZXIsXG4gICAgICAvLyB0aGVuIGNoZWNrIGlmIHRoZSBhdWRpbyBhY3R1YWxseSBwbGF5ZWQgdG8gZGV0ZXJtaW5lIGlmXG4gICAgICAvLyBhdWRpbyBoYXMgbm93IGJlZW4gdW5sb2NrZWQgb24gaU9TLCBBbmRyb2lkLCBldGMuXG4gICAgICB2YXIgdW5sb2NrID0gZnVuY3Rpb24oZSkge1xuICAgICAgICAvLyBDcmVhdGUgYSBwb29sIG9mIHVubG9ja2VkIEhUTUw1IEF1ZGlvIG9iamVjdHMgdGhhdCBjYW5cbiAgICAgICAgLy8gYmUgdXNlZCBmb3IgcGxheWluZyBzb3VuZHMgd2l0aG91dCB1c2VyIGludGVyYWN0aW9uLiBIVE1MNVxuICAgICAgICAvLyBBdWRpbyBvYmplY3RzIG11c3QgYmUgaW5kaXZpZHVhbGx5IHVubG9ja2VkLCBhcyBvcHBvc2VkXG4gICAgICAgIC8vIHRvIHRoZSBXZWJBdWRpbyBBUEkgd2hpY2ggb25seSBuZWVkcyBhIHNpbmdsZSBhY3RpdmF0aW9uLlxuICAgICAgICAvLyBUaGlzIG11c3Qgb2NjdXIgYmVmb3JlIFdlYkF1ZGlvIHNldHVwIG9yIHRoZSBzb3VyY2Uub25lbmRlZFxuICAgICAgICAvLyBldmVudCB3aWxsIG5vdCBmaXJlLlxuICAgICAgICB3aGlsZSAoc2VsZi5faHRtbDVBdWRpb1Bvb2wubGVuZ3RoIDwgc2VsZi5odG1sNVBvb2xTaXplKSB7XG4gICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHZhciBhdWRpb05vZGUgPSBuZXcgQXVkaW8oKTtcblxuICAgICAgICAgICAgLy8gTWFyayB0aGlzIEF1ZGlvIG9iamVjdCBhcyB1bmxvY2tlZCB0byBlbnN1cmUgaXQgY2FuIGdldCByZXR1cm5lZFxuICAgICAgICAgICAgLy8gdG8gdGhlIHVubG9ja2VkIHBvb2wgd2hlbiByZWxlYXNlZC5cbiAgICAgICAgICAgIGF1ZGlvTm9kZS5fdW5sb2NrZWQgPSB0cnVlO1xuXG4gICAgICAgICAgICAvLyBBZGQgdGhlIGF1ZGlvIG5vZGUgdG8gdGhlIHBvb2wuXG4gICAgICAgICAgICBzZWxmLl9yZWxlYXNlSHRtbDVBdWRpbyhhdWRpb05vZGUpO1xuICAgICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIHNlbGYubm9BdWRpbyA9IHRydWU7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBMb29wIHRocm91Z2ggYW55IGFzc2lnbmVkIGF1ZGlvIG5vZGVzIGFuZCB1bmxvY2sgdGhlbS5cbiAgICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX2hvd2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgaWYgKCFzZWxmLl9ob3dsc1tpXS5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAgIC8vIEdldCBhbGwgb2YgdGhlIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICAgICAgICB2YXIgaWRzID0gc2VsZi5faG93bHNbaV0uX2dldFNvdW5kSWRzKCk7XG5cbiAgICAgICAgICAgIC8vIExvb3AgdGhyb3VnaCBhbGwgc291bmRzIGFuZCB1bmxvY2sgdGhlIGF1ZGlvIG5vZGVzLlxuICAgICAgICAgICAgZm9yICh2YXIgaj0wOyBqPGlkcy5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgICB2YXIgc291bmQgPSBzZWxmLl9ob3dsc1tpXS5fc291bmRCeUlkKGlkc1tqXSk7XG5cbiAgICAgICAgICAgICAgaWYgKHNvdW5kICYmIHNvdW5kLl9ub2RlICYmICFzb3VuZC5fbm9kZS5fdW5sb2NrZWQpIHtcbiAgICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5fdW5sb2NrZWQgPSB0cnVlO1xuICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmxvYWQoKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEZpeCBBbmRyb2lkIGNhbiBub3QgcGxheSBpbiBzdXNwZW5kIHN0YXRlLlxuICAgICAgICBzZWxmLl9hdXRvUmVzdW1lKCk7XG5cbiAgICAgICAgLy8gQ3JlYXRlIGFuIGVtcHR5IGJ1ZmZlci5cbiAgICAgICAgdmFyIHNvdXJjZSA9IHNlbGYuY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gc2VsZi5fc2NyYXRjaEJ1ZmZlcjtcbiAgICAgICAgc291cmNlLmNvbm5lY3Qoc2VsZi5jdHguZGVzdGluYXRpb24pO1xuXG4gICAgICAgIC8vIFBsYXkgdGhlIGVtcHR5IGJ1ZmZlci5cbiAgICAgICAgaWYgKHR5cGVvZiBzb3VyY2Uuc3RhcnQgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgc291cmNlLm5vdGVPbigwKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzb3VyY2Uuc3RhcnQoMCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBDYWxsaW5nIHJlc3VtZSgpIG9uIGEgc3RhY2sgaW5pdGlhdGVkIGJ5IHVzZXIgZ2VzdHVyZSBpcyB3aGF0IGFjdHVhbGx5IHVubG9ja3MgdGhlIGF1ZGlvIG9uIEFuZHJvaWQgQ2hyb21lID49IDU1LlxuICAgICAgICBpZiAodHlwZW9mIHNlbGYuY3R4LnJlc3VtZSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgIHNlbGYuY3R4LnJlc3VtZSgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU2V0dXAgYSB0aW1lb3V0IHRvIGNoZWNrIHRoYXQgd2UgYXJlIHVubG9ja2VkIG9uIHRoZSBuZXh0IGV2ZW50IGxvb3AuXG4gICAgICAgIHNvdXJjZS5vbmVuZGVkID0gZnVuY3Rpb24oKSB7XG4gICAgICAgICAgc291cmNlLmRpc2Nvbm5lY3QoMCk7XG5cbiAgICAgICAgICAvLyBVcGRhdGUgdGhlIHVubG9ja2VkIHN0YXRlIGFuZCBwcmV2ZW50IHRoaXMgY2hlY2sgZnJvbSBoYXBwZW5pbmcgYWdhaW4uXG4gICAgICAgICAgc2VsZi5fYXVkaW9VbmxvY2tlZCA9IHRydWU7XG5cbiAgICAgICAgICAvLyBSZW1vdmUgdGhlIHRvdWNoIHN0YXJ0IGxpc3RlbmVyLlxuICAgICAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RvdWNoc3RhcnQnLCB1bmxvY2ssIHRydWUpO1xuICAgICAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3RvdWNoZW5kJywgdW5sb2NrLCB0cnVlKTtcbiAgICAgICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKCdjbGljaycsIHVubG9jaywgdHJ1ZSk7XG4gICAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHVubG9jaywgdHJ1ZSk7XG5cbiAgICAgICAgICAvLyBMZXQgYWxsIHNvdW5kcyBrbm93IHRoYXQgYXVkaW8gaGFzIGJlZW4gdW5sb2NrZWQuXG4gICAgICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX2hvd2xzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBzZWxmLl9ob3dsc1tpXS5fZW1pdCgndW5sb2NrJyk7XG4gICAgICAgICAgfVxuICAgICAgICB9O1xuICAgICAgfTtcblxuICAgICAgLy8gU2V0dXAgYSB0b3VjaCBzdGFydCBsaXN0ZW5lciB0byBhdHRlbXB0IGFuIHVubG9jayBpbi5cbiAgICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3RvdWNoc3RhcnQnLCB1bmxvY2ssIHRydWUpO1xuICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndG91Y2hlbmQnLCB1bmxvY2ssIHRydWUpO1xuICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB1bmxvY2ssIHRydWUpO1xuICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIHVubG9jaywgdHJ1ZSk7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQgYW4gdW5sb2NrZWQgSFRNTDUgQXVkaW8gb2JqZWN0IGZyb20gdGhlIHBvb2wuIElmIG5vbmUgYXJlIGxlZnQsXG4gICAgICogcmV0dXJuIGEgbmV3IEF1ZGlvIG9iamVjdCBhbmQgdGhyb3cgYSB3YXJuaW5nLlxuICAgICAqIEByZXR1cm4ge0F1ZGlvfSBIVE1MNSBBdWRpbyBvYmplY3QuXG4gICAgICovXG4gICAgX29idGFpbkh0bWw1QXVkaW86IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzIHx8IEhvd2xlcjtcblxuICAgICAgLy8gUmV0dXJuIHRoZSBuZXh0IG9iamVjdCBmcm9tIHRoZSBwb29sIGlmIG9uZSBleGlzdHMuXG4gICAgICBpZiAoc2VsZi5faHRtbDVBdWRpb1Bvb2wubGVuZ3RoKSB7XG4gICAgICAgIHJldHVybiBzZWxmLl9odG1sNUF1ZGlvUG9vbC5wb3AoKTtcbiAgICAgIH1cblxuICAgICAgLy8uQ2hlY2sgaWYgdGhlIGF1ZGlvIGlzIGxvY2tlZCBhbmQgdGhyb3cgYSB3YXJuaW5nLlxuICAgICAgdmFyIHRlc3RQbGF5ID0gbmV3IEF1ZGlvKCkucGxheSgpO1xuICAgICAgaWYgKHRlc3RQbGF5ICYmIHR5cGVvZiBQcm9taXNlICE9PSAndW5kZWZpbmVkJyAmJiAodGVzdFBsYXkgaW5zdGFuY2VvZiBQcm9taXNlIHx8IHR5cGVvZiB0ZXN0UGxheS50aGVuID09PSAnZnVuY3Rpb24nKSkge1xuICAgICAgICB0ZXN0UGxheS5jYXRjaChmdW5jdGlvbigpIHtcbiAgICAgICAgICBjb25zb2xlLndhcm4oJ0hUTUw1IEF1ZGlvIHBvb2wgZXhoYXVzdGVkLCByZXR1cm5pbmcgcG90ZW50aWFsbHkgbG9ja2VkIGF1ZGlvIG9iamVjdC4nKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBuZXcgQXVkaW8oKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUmV0dXJuIGFuIGFjdGl2YXRlZCBIVE1MNSBBdWRpbyBvYmplY3QgdG8gdGhlIHBvb2wuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIF9yZWxlYXNlSHRtbDVBdWRpbzogZnVuY3Rpb24oYXVkaW8pIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcyB8fCBIb3dsZXI7XG5cbiAgICAgIC8vIERvbid0IGFkZCBhdWRpbyB0byB0aGUgcG9vbCBpZiB3ZSBkb24ndCBrbm93IGlmIGl0IGhhcyBiZWVuIHVubG9ja2VkLlxuICAgICAgaWYgKGF1ZGlvLl91bmxvY2tlZCkge1xuICAgICAgICBzZWxmLl9odG1sNUF1ZGlvUG9vbC5wdXNoKGF1ZGlvKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEF1dG9tYXRpY2FsbHkgc3VzcGVuZCB0aGUgV2ViIEF1ZGlvIEF1ZGlvQ29udGV4dCBhZnRlciBubyBzb3VuZCBoYXMgcGxheWVkIGZvciAzMCBzZWNvbmRzLlxuICAgICAqIFRoaXMgc2F2ZXMgcHJvY2Vzc2luZy9lbmVyZ3kgYW5kIGZpeGVzIHZhcmlvdXMgYnJvd3Nlci1zcGVjaWZpYyBidWdzIHdpdGggYXVkaW8gZ2V0dGluZyBzdHVjay5cbiAgICAgKiBAcmV0dXJuIHtIb3dsZXJ9XG4gICAgICovXG4gICAgX2F1dG9TdXNwZW5kOiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgaWYgKCFzZWxmLmF1dG9TdXNwZW5kIHx8ICFzZWxmLmN0eCB8fCB0eXBlb2Ygc2VsZi5jdHguc3VzcGVuZCA9PT0gJ3VuZGVmaW5lZCcgfHwgIUhvd2xlci51c2luZ1dlYkF1ZGlvKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgLy8gQ2hlY2sgaWYgYW55IHNvdW5kcyBhcmUgcGxheWluZy5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9ob3dscy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoc2VsZi5faG93bHNbaV0uX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgZm9yICh2YXIgaj0wOyBqPHNlbGYuX2hvd2xzW2ldLl9zb3VuZHMubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgIGlmICghc2VsZi5faG93bHNbaV0uX3NvdW5kc1tqXS5fcGF1c2VkKSB7XG4gICAgICAgICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoc2VsZi5fc3VzcGVuZFRpbWVyKSB7XG4gICAgICAgIGNsZWFyVGltZW91dChzZWxmLl9zdXNwZW5kVGltZXIpO1xuICAgICAgfVxuXG4gICAgICAvLyBJZiBubyBzb3VuZCBoYXMgcGxheWVkIGFmdGVyIDMwIHNlY29uZHMsIHN1c3BlbmQgdGhlIGNvbnRleHQuXG4gICAgICBzZWxmLl9zdXNwZW5kVGltZXIgPSBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuICAgICAgICBpZiAoIXNlbGYuYXV0b1N1c3BlbmQpIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBzZWxmLl9zdXNwZW5kVGltZXIgPSBudWxsO1xuICAgICAgICBzZWxmLnN0YXRlID0gJ3N1c3BlbmRpbmcnO1xuXG4gICAgICAgIC8vIEhhbmRsZSB1cGRhdGluZyB0aGUgc3RhdGUgb2YgdGhlIGF1ZGlvIGNvbnRleHQgYWZ0ZXIgc3VzcGVuZGluZy5cbiAgICAgICAgdmFyIGhhbmRsZVN1c3BlbnNpb24gPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICBzZWxmLnN0YXRlID0gJ3N1c3BlbmRlZCc7XG5cbiAgICAgICAgICBpZiAoc2VsZi5fcmVzdW1lQWZ0ZXJTdXNwZW5kKSB7XG4gICAgICAgICAgICBkZWxldGUgc2VsZi5fcmVzdW1lQWZ0ZXJTdXNwZW5kO1xuICAgICAgICAgICAgc2VsZi5fYXV0b1Jlc3VtZSgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfTtcblxuICAgICAgICAvLyBFaXRoZXIgdGhlIHN0YXRlIGdldHMgc3VzcGVuZGVkIG9yIGl0IGlzIGludGVycnVwdGVkLlxuICAgICAgICAvLyBFaXRoZXIgd2F5LCB3ZSBuZWVkIHRvIHVwZGF0ZSB0aGUgc3RhdGUgdG8gc3VzcGVuZGVkLlxuICAgICAgICBzZWxmLmN0eC5zdXNwZW5kKCkudGhlbihoYW5kbGVTdXNwZW5zaW9uLCBoYW5kbGVTdXNwZW5zaW9uKTtcbiAgICAgIH0sIDMwMDAwKTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEF1dG9tYXRpY2FsbHkgcmVzdW1lIHRoZSBXZWIgQXVkaW8gQXVkaW9Db250ZXh0IHdoZW4gYSBuZXcgc291bmQgaXMgcGxheWVkLlxuICAgICAqIEByZXR1cm4ge0hvd2xlcn1cbiAgICAgKi9cbiAgICBfYXV0b1Jlc3VtZTogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIGlmICghc2VsZi5jdHggfHwgdHlwZW9mIHNlbGYuY3R4LnJlc3VtZSA9PT0gJ3VuZGVmaW5lZCcgfHwgIUhvd2xlci51c2luZ1dlYkF1ZGlvKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHNlbGYuc3RhdGUgPT09ICdydW5uaW5nJyAmJiBzZWxmLmN0eC5zdGF0ZSAhPT0gJ2ludGVycnVwdGVkJyAmJiBzZWxmLl9zdXNwZW5kVGltZXIpIHtcbiAgICAgICAgY2xlYXJUaW1lb3V0KHNlbGYuX3N1c3BlbmRUaW1lcik7XG4gICAgICAgIHNlbGYuX3N1c3BlbmRUaW1lciA9IG51bGw7XG4gICAgICB9IGVsc2UgaWYgKHNlbGYuc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8IHNlbGYuc3RhdGUgPT09ICdydW5uaW5nJyAmJiBzZWxmLmN0eC5zdGF0ZSA9PT0gJ2ludGVycnVwdGVkJykge1xuICAgICAgICBzZWxmLmN0eC5yZXN1bWUoKS50aGVuKGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYuc3RhdGUgPSAncnVubmluZyc7XG5cbiAgICAgICAgICAvLyBFbWl0IHRvIGFsbCBIb3dscyB0aGF0IHRoZSBhdWRpbyBoYXMgcmVzdW1lZC5cbiAgICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHNlbGYuX2hvd2xzW2ldLl9lbWl0KCdyZXN1bWUnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGlmIChzZWxmLl9zdXNwZW5kVGltZXIpIHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQoc2VsZi5fc3VzcGVuZFRpbWVyKTtcbiAgICAgICAgICBzZWxmLl9zdXNwZW5kVGltZXIgPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHNlbGYuc3RhdGUgPT09ICdzdXNwZW5kaW5nJykge1xuICAgICAgICBzZWxmLl9yZXN1bWVBZnRlclN1c3BlbmQgPSB0cnVlO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG4gIH07XG5cbiAgLy8gU2V0dXAgdGhlIGdsb2JhbCBhdWRpbyBjb250cm9sbGVyLlxuICB2YXIgSG93bGVyID0gbmV3IEhvd2xlckdsb2JhbCgpO1xuXG4gIC8qKiBHcm91cCBNZXRob2RzICoqL1xuICAvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuXG4gIC8qKlxuICAgKiBDcmVhdGUgYW4gYXVkaW8gZ3JvdXAgY29udHJvbGxlci5cbiAgICogQHBhcmFtIHtPYmplY3R9IG8gUGFzc2VkIGluIHByb3BlcnRpZXMgZm9yIHRoaXMgZ3JvdXAuXG4gICAqL1xuICB2YXIgSG93bCA9IGZ1bmN0aW9uKG8pIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAvLyBUaHJvdyBhbiBlcnJvciBpZiBubyBzb3VyY2UgaXMgcHJvdmlkZWQuXG4gICAgaWYgKCFvLnNyYyB8fCBvLnNyYy5sZW5ndGggPT09IDApIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ0FuIGFycmF5IG9mIHNvdXJjZSBmaWxlcyBtdXN0IGJlIHBhc3NlZCB3aXRoIGFueSBuZXcgSG93bC4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBzZWxmLmluaXQobyk7XG4gIH07XG4gIEhvd2wucHJvdG90eXBlID0ge1xuICAgIC8qKlxuICAgICAqIEluaXRpYWxpemUgYSBuZXcgSG93bCBncm91cCBvYmplY3QuXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBvIFBhc3NlZCBpbiBwcm9wZXJ0aWVzIGZvciB0aGlzIGdyb3VwLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgaW5pdDogZnVuY3Rpb24obykge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBJZiB3ZSBkb24ndCBoYXZlIGFuIEF1ZGlvQ29udGV4dCBjcmVhdGVkIHlldCwgcnVuIHRoZSBzZXR1cC5cbiAgICAgIGlmICghSG93bGVyLmN0eCkge1xuICAgICAgICBzZXR1cEF1ZGlvQ29udGV4dCgpO1xuICAgICAgfVxuXG4gICAgICAvLyBTZXR1cCB1c2VyLWRlZmluZWQgZGVmYXVsdCBwcm9wZXJ0aWVzLlxuICAgICAgc2VsZi5fYXV0b3BsYXkgPSBvLmF1dG9wbGF5IHx8IGZhbHNlO1xuICAgICAgc2VsZi5fZm9ybWF0ID0gKHR5cGVvZiBvLmZvcm1hdCAhPT0gJ3N0cmluZycpID8gby5mb3JtYXQgOiBbby5mb3JtYXRdO1xuICAgICAgc2VsZi5faHRtbDUgPSBvLmh0bWw1IHx8IGZhbHNlO1xuICAgICAgc2VsZi5fbXV0ZWQgPSBvLm11dGUgfHwgZmFsc2U7XG4gICAgICBzZWxmLl9sb29wID0gby5sb29wIHx8IGZhbHNlO1xuICAgICAgc2VsZi5fcG9vbCA9IG8ucG9vbCB8fCA1O1xuICAgICAgc2VsZi5fcHJlbG9hZCA9ICh0eXBlb2Ygby5wcmVsb2FkID09PSAnYm9vbGVhbicgfHwgby5wcmVsb2FkID09PSAnbWV0YWRhdGEnKSA/IG8ucHJlbG9hZCA6IHRydWU7XG4gICAgICBzZWxmLl9yYXRlID0gby5yYXRlIHx8IDE7XG4gICAgICBzZWxmLl9zcHJpdGUgPSBvLnNwcml0ZSB8fCB7fTtcbiAgICAgIHNlbGYuX3NyYyA9ICh0eXBlb2Ygby5zcmMgIT09ICdzdHJpbmcnKSA/IG8uc3JjIDogW28uc3JjXTtcbiAgICAgIHNlbGYuX3ZvbHVtZSA9IG8udm9sdW1lICE9PSB1bmRlZmluZWQgPyBvLnZvbHVtZSA6IDE7XG4gICAgICBzZWxmLl94aHIgPSB7XG4gICAgICAgIG1ldGhvZDogby54aHIgJiYgby54aHIubWV0aG9kID8gby54aHIubWV0aG9kIDogJ0dFVCcsXG4gICAgICAgIGhlYWRlcnM6IG8ueGhyICYmIG8ueGhyLmhlYWRlcnMgPyBvLnhoci5oZWFkZXJzIDogbnVsbCxcbiAgICAgICAgd2l0aENyZWRlbnRpYWxzOiBvLnhociAmJiBvLnhoci53aXRoQ3JlZGVudGlhbHMgPyBvLnhoci53aXRoQ3JlZGVudGlhbHMgOiBmYWxzZSxcbiAgICAgIH07XG5cbiAgICAgIC8vIFNldHVwIGFsbCBvdGhlciBkZWZhdWx0IHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9kdXJhdGlvbiA9IDA7XG4gICAgICBzZWxmLl9zdGF0ZSA9ICd1bmxvYWRlZCc7XG4gICAgICBzZWxmLl9zb3VuZHMgPSBbXTtcbiAgICAgIHNlbGYuX2VuZFRpbWVycyA9IHt9O1xuICAgICAgc2VsZi5fcXVldWUgPSBbXTtcbiAgICAgIHNlbGYuX3BsYXlMb2NrID0gZmFsc2U7XG5cbiAgICAgIC8vIFNldHVwIGV2ZW50IGxpc3RlbmVycy5cbiAgICAgIHNlbGYuX29uZW5kID0gby5vbmVuZCA/IFt7Zm46IG8ub25lbmR9XSA6IFtdO1xuICAgICAgc2VsZi5fb25mYWRlID0gby5vbmZhZGUgPyBbe2ZuOiBvLm9uZmFkZX1dIDogW107XG4gICAgICBzZWxmLl9vbmxvYWQgPSBvLm9ubG9hZCA/IFt7Zm46IG8ub25sb2FkfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ubG9hZGVycm9yID0gby5vbmxvYWRlcnJvciA/IFt7Zm46IG8ub25sb2FkZXJyb3J9XSA6IFtdO1xuICAgICAgc2VsZi5fb25wbGF5ZXJyb3IgPSBvLm9ucGxheWVycm9yID8gW3tmbjogby5vbnBsYXllcnJvcn1dIDogW107XG4gICAgICBzZWxmLl9vbnBhdXNlID0gby5vbnBhdXNlID8gW3tmbjogby5vbnBhdXNlfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ucGxheSA9IG8ub25wbGF5ID8gW3tmbjogby5vbnBsYXl9XSA6IFtdO1xuICAgICAgc2VsZi5fb25zdG9wID0gby5vbnN0b3AgPyBbe2ZuOiBvLm9uc3RvcH1dIDogW107XG4gICAgICBzZWxmLl9vbm11dGUgPSBvLm9ubXV0ZSA/IFt7Zm46IG8ub25tdXRlfV0gOiBbXTtcbiAgICAgIHNlbGYuX29udm9sdW1lID0gby5vbnZvbHVtZSA/IFt7Zm46IG8ub252b2x1bWV9XSA6IFtdO1xuICAgICAgc2VsZi5fb25yYXRlID0gby5vbnJhdGUgPyBbe2ZuOiBvLm9ucmF0ZX1dIDogW107XG4gICAgICBzZWxmLl9vbnNlZWsgPSBvLm9uc2VlayA/IFt7Zm46IG8ub25zZWVrfV0gOiBbXTtcbiAgICAgIHNlbGYuX29udW5sb2NrID0gby5vbnVubG9jayA/IFt7Zm46IG8ub251bmxvY2t9XSA6IFtdO1xuICAgICAgc2VsZi5fb25yZXN1bWUgPSBbXTtcblxuICAgICAgLy8gV2ViIEF1ZGlvIG9yIEhUTUw1IEF1ZGlvP1xuICAgICAgc2VsZi5fd2ViQXVkaW8gPSBIb3dsZXIudXNpbmdXZWJBdWRpbyAmJiAhc2VsZi5faHRtbDU7XG5cbiAgICAgIC8vIEF1dG9tYXRpY2FsbHkgdHJ5IHRvIGVuYWJsZSBhdWRpby5cbiAgICAgIGlmICh0eXBlb2YgSG93bGVyLmN0eCAhPT0gJ3VuZGVmaW5lZCcgJiYgSG93bGVyLmN0eCAmJiBIb3dsZXIuYXV0b1VubG9jaykge1xuICAgICAgICBIb3dsZXIuX3VubG9ja0F1ZGlvKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIEtlZXAgdHJhY2sgb2YgdGhpcyBIb3dsIGdyb3VwIGluIHRoZSBnbG9iYWwgY29udHJvbGxlci5cbiAgICAgIEhvd2xlci5faG93bHMucHVzaChzZWxmKTtcblxuICAgICAgLy8gSWYgdGhleSBzZWxlY3RlZCBhdXRvcGxheSwgYWRkIGEgcGxheSBldmVudCB0byB0aGUgbG9hZCBxdWV1ZS5cbiAgICAgIGlmIChzZWxmLl9hdXRvcGxheSkge1xuICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICBldmVudDogJ3BsYXknLFxuICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBzZWxmLnBsYXkoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICAvLyBMb2FkIHRoZSBzb3VyY2UgZmlsZSB1bmxlc3Mgb3RoZXJ3aXNlIHNwZWNpZmllZC5cbiAgICAgIGlmIChzZWxmLl9wcmVsb2FkICYmIHNlbGYuX3ByZWxvYWQgIT09ICdub25lJykge1xuICAgICAgICBzZWxmLmxvYWQoKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIExvYWQgdGhlIGF1ZGlvIGZpbGUuXG4gICAgICogQHJldHVybiB7SG93bGVyfVxuICAgICAqL1xuICAgIGxvYWQ6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIHVybCA9IG51bGw7XG5cbiAgICAgIC8vIElmIG5vIGF1ZGlvIGlzIGF2YWlsYWJsZSwgcXVpdCBpbW1lZGlhdGVseS5cbiAgICAgIGlmIChIb3dsZXIubm9BdWRpbykge1xuICAgICAgICBzZWxmLl9lbWl0KCdsb2FkZXJyb3InLCBudWxsLCAnTm8gYXVkaW8gc3VwcG9ydC4nKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBNYWtlIHN1cmUgb3VyIHNvdXJjZSBpcyBpbiBhbiBhcnJheS5cbiAgICAgIGlmICh0eXBlb2Ygc2VsZi5fc3JjID09PSAnc3RyaW5nJykge1xuICAgICAgICBzZWxmLl9zcmMgPSBbc2VsZi5fc3JjXTtcbiAgICAgIH1cblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIHRoZSBzb3VyY2VzIGFuZCBwaWNrIHRoZSBmaXJzdCBvbmUgdGhhdCBpcyBjb21wYXRpYmxlLlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX3NyYy5sZW5ndGg7IGkrKykge1xuICAgICAgICB2YXIgZXh0LCBzdHI7XG5cbiAgICAgICAgaWYgKHNlbGYuX2Zvcm1hdCAmJiBzZWxmLl9mb3JtYXRbaV0pIHtcbiAgICAgICAgICAvLyBJZiBhbiBleHRlbnNpb24gd2FzIHNwZWNpZmllZCwgdXNlIHRoYXQgaW5zdGVhZC5cbiAgICAgICAgICBleHQgPSBzZWxmLl9mb3JtYXRbaV07XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gTWFrZSBzdXJlIHRoZSBzb3VyY2UgaXMgYSBzdHJpbmcuXG4gICAgICAgICAgc3RyID0gc2VsZi5fc3JjW2ldO1xuICAgICAgICAgIGlmICh0eXBlb2Ygc3RyICE9PSAnc3RyaW5nJykge1xuICAgICAgICAgICAgc2VsZi5fZW1pdCgnbG9hZGVycm9yJywgbnVsbCwgJ05vbi1zdHJpbmcgZm91bmQgaW4gc2VsZWN0ZWQgYXVkaW8gc291cmNlcyAtIGlnbm9yaW5nLicpO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gRXh0cmFjdCB0aGUgZmlsZSBleHRlbnNpb24gZnJvbSB0aGUgVVJMIG9yIGJhc2U2NCBkYXRhIFVSSS5cbiAgICAgICAgICBleHQgPSAvXmRhdGE6YXVkaW9cXC8oW147LF0rKTsvaS5leGVjKHN0cik7XG4gICAgICAgICAgaWYgKCFleHQpIHtcbiAgICAgICAgICAgIGV4dCA9IC9cXC4oW14uXSspJC8uZXhlYyhzdHIuc3BsaXQoJz8nLCAxKVswXSk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKGV4dCkge1xuICAgICAgICAgICAgZXh0ID0gZXh0WzFdLnRvTG93ZXJDYXNlKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gTG9nIGEgd2FybmluZyBpZiBubyBleHRlbnNpb24gd2FzIGZvdW5kLlxuICAgICAgICBpZiAoIWV4dCkge1xuICAgICAgICAgIGNvbnNvbGUud2FybignTm8gZmlsZSBleHRlbnNpb24gd2FzIGZvdW5kLiBDb25zaWRlciB1c2luZyB0aGUgXCJmb3JtYXRcIiBwcm9wZXJ0eSBvciBzcGVjaWZ5IGFuIGV4dGVuc2lvbi4nKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENoZWNrIGlmIHRoaXMgZXh0ZW5zaW9uIGlzIGF2YWlsYWJsZS5cbiAgICAgICAgaWYgKGV4dCAmJiBIb3dsZXIuY29kZWNzKGV4dCkpIHtcbiAgICAgICAgICB1cmwgPSBzZWxmLl9zcmNbaV07XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKCF1cmwpIHtcbiAgICAgICAgc2VsZi5fZW1pdCgnbG9hZGVycm9yJywgbnVsbCwgJ05vIGNvZGVjIHN1cHBvcnQgZm9yIHNlbGVjdGVkIGF1ZGlvIHNvdXJjZXMuJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgc2VsZi5fc3JjID0gdXJsO1xuICAgICAgc2VsZi5fc3RhdGUgPSAnbG9hZGluZyc7XG5cbiAgICAgIC8vIElmIHRoZSBob3N0aW5nIHBhZ2UgaXMgSFRUUFMgYW5kIHRoZSBzb3VyY2UgaXNuJ3QsXG4gICAgICAvLyBkcm9wIGRvd24gdG8gSFRNTDUgQXVkaW8gdG8gYXZvaWQgTWl4ZWQgQ29udGVudCBlcnJvcnMuXG4gICAgICBpZiAod2luZG93LmxvY2F0aW9uLnByb3RvY29sID09PSAnaHR0cHM6JyAmJiB1cmwuc2xpY2UoMCwgNSkgPT09ICdodHRwOicpIHtcbiAgICAgICAgc2VsZi5faHRtbDUgPSB0cnVlO1xuICAgICAgICBzZWxmLl93ZWJBdWRpbyA9IGZhbHNlO1xuICAgICAgfVxuXG4gICAgICAvLyBDcmVhdGUgYSBuZXcgc291bmQgb2JqZWN0IGFuZCBhZGQgaXQgdG8gdGhlIHBvb2wuXG4gICAgICBuZXcgU291bmQoc2VsZik7XG5cbiAgICAgIC8vIExvYWQgYW5kIGRlY29kZSB0aGUgYXVkaW8gZGF0YSBmb3IgcGxheWJhY2suXG4gICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgbG9hZEJ1ZmZlcihzZWxmKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFBsYXkgYSBzb3VuZCBvciByZXN1bWUgcHJldmlvdXMgcGxheWJhY2suXG4gICAgICogQHBhcmFtICB7U3RyaW5nL051bWJlcn0gc3ByaXRlICAgU3ByaXRlIG5hbWUgZm9yIHNwcml0ZSBwbGF5YmFjayBvciBzb3VuZCBpZCB0byBjb250aW51ZSBwcmV2aW91cy5cbiAgICAgKiBAcGFyYW0gIHtCb29sZWFufSBpbnRlcm5hbCBJbnRlcm5hbCBVc2U6IHRydWUgcHJldmVudHMgZXZlbnQgZmlyaW5nLlxuICAgICAqIEByZXR1cm4ge051bWJlcn0gICAgICAgICAgU291bmQgSUQuXG4gICAgICovXG4gICAgcGxheTogZnVuY3Rpb24oc3ByaXRlLCBpbnRlcm5hbCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIGlkID0gbnVsbDtcblxuICAgICAgLy8gRGV0ZXJtaW5lIGlmIGEgc3ByaXRlLCBzb3VuZCBpZCBvciBub3RoaW5nIHdhcyBwYXNzZWRcbiAgICAgIGlmICh0eXBlb2Ygc3ByaXRlID09PSAnbnVtYmVyJykge1xuICAgICAgICBpZCA9IHNwcml0ZTtcbiAgICAgICAgc3ByaXRlID0gbnVsbDtcbiAgICAgIH0gZWxzZSBpZiAodHlwZW9mIHNwcml0ZSA9PT0gJ3N0cmluZycgJiYgc2VsZi5fc3RhdGUgPT09ICdsb2FkZWQnICYmICFzZWxmLl9zcHJpdGVbc3ByaXRlXSkge1xuICAgICAgICAvLyBJZiB0aGUgcGFzc2VkIHNwcml0ZSBkb2Vzbid0IGV4aXN0LCBkbyBub3RoaW5nLlxuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZWxzZSBpZiAodHlwZW9mIHNwcml0ZSA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgLy8gVXNlIHRoZSBkZWZhdWx0IHNvdW5kIHNwcml0ZSAocGxheXMgdGhlIGZ1bGwgYXVkaW8gbGVuZ3RoKS5cbiAgICAgICAgc3ByaXRlID0gJ19fZGVmYXVsdCc7XG5cbiAgICAgICAgLy8gQ2hlY2sgaWYgdGhlcmUgaXMgYSBzaW5nbGUgcGF1c2VkIHNvdW5kIHRoYXQgaXNuJ3QgZW5kZWQuXG4gICAgICAgIC8vIElmIHRoZXJlIGlzLCBwbGF5IHRoYXQgc291bmQuIElmIG5vdCwgY29udGludWUgYXMgdXN1YWwuXG4gICAgICAgIGlmICghc2VsZi5fcGxheUxvY2spIHtcbiAgICAgICAgICB2YXIgbnVtID0gMDtcbiAgICAgICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICBpZiAoc2VsZi5fc291bmRzW2ldLl9wYXVzZWQgJiYgIXNlbGYuX3NvdW5kc1tpXS5fZW5kZWQpIHtcbiAgICAgICAgICAgICAgbnVtKys7XG4gICAgICAgICAgICAgIGlkID0gc2VsZi5fc291bmRzW2ldLl9pZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAobnVtID09PSAxKSB7XG4gICAgICAgICAgICBzcHJpdGUgPSBudWxsO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBpZCA9IG51bGw7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIEdldCB0aGUgc2VsZWN0ZWQgbm9kZSwgb3IgZ2V0IG9uZSBmcm9tIHRoZSBwb29sLlxuICAgICAgdmFyIHNvdW5kID0gaWQgPyBzZWxmLl9zb3VuZEJ5SWQoaWQpIDogc2VsZi5faW5hY3RpdmVTb3VuZCgpO1xuXG4gICAgICAvLyBJZiB0aGUgc291bmQgZG9lc24ndCBleGlzdCwgZG8gbm90aGluZy5cbiAgICAgIGlmICghc291bmQpIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9XG5cbiAgICAgIC8vIFNlbGVjdCB0aGUgc3ByaXRlIGRlZmluaXRpb24uXG4gICAgICBpZiAoaWQgJiYgIXNwcml0ZSkge1xuICAgICAgICBzcHJpdGUgPSBzb3VuZC5fc3ByaXRlIHx8ICdfX2RlZmF1bHQnO1xuICAgICAgfVxuXG4gICAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgd2UgbXVzdCB3YWl0IHRvIGdldCB0aGUgYXVkaW8ncyBkdXJhdGlvbi5cbiAgICAgIC8vIFdlIGFsc28gbmVlZCB0byB3YWl0IHRvIG1ha2Ugc3VyZSB3ZSBkb24ndCBydW4gaW50byByYWNlIGNvbmRpdGlvbnMgd2l0aFxuICAgICAgLy8gdGhlIG9yZGVyIG9mIGZ1bmN0aW9uIGNhbGxzLlxuICAgICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJykge1xuICAgICAgICAvLyBTZXQgdGhlIHNwcml0ZSB2YWx1ZSBvbiB0aGlzIHNvdW5kLlxuICAgICAgICBzb3VuZC5fc3ByaXRlID0gc3ByaXRlO1xuXG4gICAgICAgIC8vIE1hcmsgdGhpcyBzb3VuZCBhcyBub3QgZW5kZWQgaW4gY2FzZSBhbm90aGVyIHNvdW5kIGlzIHBsYXllZCBiZWZvcmUgdGhpcyBvbmUgbG9hZHMuXG4gICAgICAgIHNvdW5kLl9lbmRlZCA9IGZhbHNlO1xuXG4gICAgICAgIC8vIEFkZCB0aGUgc291bmQgdG8gdGhlIHF1ZXVlIHRvIGJlIHBsYXllZCBvbiBsb2FkLlxuICAgICAgICB2YXIgc291bmRJZCA9IHNvdW5kLl9pZDtcbiAgICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgICAgZXZlbnQ6ICdwbGF5JyxcbiAgICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgc2VsZi5wbGF5KHNvdW5kSWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHNvdW5kSWQ7XG4gICAgICB9XG5cbiAgICAgIC8vIERvbid0IHBsYXkgdGhlIHNvdW5kIGlmIGFuIGlkIHdhcyBwYXNzZWQgYW5kIGl0IGlzIGFscmVhZHkgcGxheWluZy5cbiAgICAgIGlmIChpZCAmJiAhc291bmQuX3BhdXNlZCkge1xuICAgICAgICAvLyBUcmlnZ2VyIHRoZSBwbGF5IGV2ZW50LCBpbiBvcmRlciB0byBrZWVwIGl0ZXJhdGluZyB0aHJvdWdoIHF1ZXVlLlxuICAgICAgICBpZiAoIWludGVybmFsKSB7XG4gICAgICAgICAgc2VsZi5fbG9hZFF1ZXVlKCdwbGF5Jyk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gc291bmQuX2lkO1xuICAgICAgfVxuXG4gICAgICAvLyBNYWtlIHN1cmUgdGhlIEF1ZGlvQ29udGV4dCBpc24ndCBzdXNwZW5kZWQsIGFuZCByZXN1bWUgaXQgaWYgaXQgaXMuXG4gICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgSG93bGVyLl9hdXRvUmVzdW1lKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIERldGVybWluZSBob3cgbG9uZyB0byBwbGF5IGZvciBhbmQgd2hlcmUgdG8gc3RhcnQgcGxheWluZy5cbiAgICAgIHZhciBzZWVrID0gTWF0aC5tYXgoMCwgc291bmQuX3NlZWsgPiAwID8gc291bmQuX3NlZWsgOiBzZWxmLl9zcHJpdGVbc3ByaXRlXVswXSAvIDEwMDApO1xuICAgICAgdmFyIGR1cmF0aW9uID0gTWF0aC5tYXgoMCwgKChzZWxmLl9zcHJpdGVbc3ByaXRlXVswXSArIHNlbGYuX3Nwcml0ZVtzcHJpdGVdWzFdKSAvIDEwMDApIC0gc2Vlayk7XG4gICAgICB2YXIgdGltZW91dCA9IChkdXJhdGlvbiAqIDEwMDApIC8gTWF0aC5hYnMoc291bmQuX3JhdGUpO1xuICAgICAgdmFyIHN0YXJ0ID0gc2VsZi5fc3ByaXRlW3Nwcml0ZV1bMF0gLyAxMDAwO1xuICAgICAgdmFyIHN0b3AgPSAoc2VsZi5fc3ByaXRlW3Nwcml0ZV1bMF0gKyBzZWxmLl9zcHJpdGVbc3ByaXRlXVsxXSkgLyAxMDAwO1xuICAgICAgc291bmQuX3Nwcml0ZSA9IHNwcml0ZTtcblxuICAgICAgLy8gTWFyayB0aGUgc291bmQgYXMgZW5kZWQgaW5zdGFudGx5IHNvIHRoYXQgdGhpcyBhc3luYyBwbGF5YmFja1xuICAgICAgLy8gZG9lc24ndCBnZXQgZ3JhYmJlZCBieSBhbm90aGVyIGNhbGwgdG8gcGxheSB3aGlsZSB0aGlzIG9uZSB3YWl0cyB0byBzdGFydC5cbiAgICAgIHNvdW5kLl9lbmRlZCA9IGZhbHNlO1xuXG4gICAgICAvLyBVcGRhdGUgdGhlIHBhcmFtZXRlcnMgb2YgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNldFBhcmFtcyA9IGZ1bmN0aW9uKCkge1xuICAgICAgICBzb3VuZC5fcGF1c2VkID0gZmFsc2U7XG4gICAgICAgIHNvdW5kLl9zZWVrID0gc2VlaztcbiAgICAgICAgc291bmQuX3N0YXJ0ID0gc3RhcnQ7XG4gICAgICAgIHNvdW5kLl9zdG9wID0gc3RvcDtcbiAgICAgICAgc291bmQuX2xvb3AgPSAhIShzb3VuZC5fbG9vcCB8fCBzZWxmLl9zcHJpdGVbc3ByaXRlXVsyXSk7XG4gICAgICB9O1xuXG4gICAgICAvLyBFbmQgdGhlIHNvdW5kIGluc3RhbnRseSBpZiBzZWVrIGlzIGF0IHRoZSBlbmQuXG4gICAgICBpZiAoc2VlayA+PSBzdG9wKSB7XG4gICAgICAgIHNlbGYuX2VuZGVkKHNvdW5kKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBCZWdpbiB0aGUgYWN0dWFsIHBsYXliYWNrLlxuICAgICAgdmFyIG5vZGUgPSBzb3VuZC5fbm9kZTtcbiAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICAvLyBGaXJlIHRoaXMgd2hlbiB0aGUgc291bmQgaXMgcmVhZHkgdG8gcGxheSB0byBiZWdpbiBXZWIgQXVkaW8gcGxheWJhY2suXG4gICAgICAgIHZhciBwbGF5V2ViQXVkaW8gPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICBzZWxmLl9wbGF5TG9jayA9IGZhbHNlO1xuICAgICAgICAgIHNldFBhcmFtcygpO1xuICAgICAgICAgIHNlbGYuX3JlZnJlc2hCdWZmZXIoc291bmQpO1xuXG4gICAgICAgICAgLy8gU2V0dXAgdGhlIHBsYXliYWNrIHBhcmFtcy5cbiAgICAgICAgICB2YXIgdm9sID0gKHNvdW5kLl9tdXRlZCB8fCBzZWxmLl9tdXRlZCkgPyAwIDogc291bmQuX3ZvbHVtZTtcbiAgICAgICAgICBub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUodm9sLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICBzb3VuZC5fcGxheVN0YXJ0ID0gSG93bGVyLmN0eC5jdXJyZW50VGltZTtcblxuICAgICAgICAgIC8vIFBsYXkgdGhlIHNvdW5kIHVzaW5nIHRoZSBzdXBwb3J0ZWQgbWV0aG9kLlxuICAgICAgICAgIGlmICh0eXBlb2Ygbm9kZS5idWZmZXJTb3VyY2Uuc3RhcnQgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICBzb3VuZC5fbG9vcCA/IG5vZGUuYnVmZmVyU291cmNlLm5vdGVHcmFpbk9uKDAsIHNlZWssIDg2NDAwKSA6IG5vZGUuYnVmZmVyU291cmNlLm5vdGVHcmFpbk9uKDAsIHNlZWssIGR1cmF0aW9uKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgc291bmQuX2xvb3AgPyBub2RlLmJ1ZmZlclNvdXJjZS5zdGFydCgwLCBzZWVrLCA4NjQwMCkgOiBub2RlLmJ1ZmZlclNvdXJjZS5zdGFydCgwLCBzZWVrLCBkdXJhdGlvbik7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gU3RhcnQgYSBuZXcgdGltZXIgaWYgbm9uZSBpcyBwcmVzZW50LlxuICAgICAgICAgIGlmICh0aW1lb3V0ICE9PSBJbmZpbml0eSkge1xuICAgICAgICAgICAgc2VsZi5fZW5kVGltZXJzW3NvdW5kLl9pZF0gPSBzZXRUaW1lb3V0KHNlbGYuX2VuZGVkLmJpbmQoc2VsZiwgc291bmQpLCB0aW1lb3V0KTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoIWludGVybmFsKSB7XG4gICAgICAgICAgICBzZXRUaW1lb3V0KGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICBzZWxmLl9lbWl0KCdwbGF5Jywgc291bmQuX2lkKTtcbiAgICAgICAgICAgICAgc2VsZi5fbG9hZFF1ZXVlKCk7XG4gICAgICAgICAgICB9LCAwKTtcbiAgICAgICAgICB9XG4gICAgICAgIH07XG5cbiAgICAgICAgaWYgKEhvd2xlci5zdGF0ZSA9PT0gJ3J1bm5pbmcnICYmIEhvd2xlci5jdHguc3RhdGUgIT09ICdpbnRlcnJ1cHRlZCcpIHtcbiAgICAgICAgICBwbGF5V2ViQXVkaW8oKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzZWxmLl9wbGF5TG9jayA9IHRydWU7XG5cbiAgICAgICAgICAvLyBXYWl0IGZvciB0aGUgYXVkaW8gY29udGV4dCB0byByZXN1bWUgYmVmb3JlIHBsYXlpbmcuXG4gICAgICAgICAgc2VsZi5vbmNlKCdyZXN1bWUnLCBwbGF5V2ViQXVkaW8pO1xuXG4gICAgICAgICAgLy8gQ2FuY2VsIHRoZSBlbmQgdGltZXIuXG4gICAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihzb3VuZC5faWQpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBGaXJlIHRoaXMgd2hlbiB0aGUgc291bmQgaXMgcmVhZHkgdG8gcGxheSB0byBiZWdpbiBIVE1MNSBBdWRpbyBwbGF5YmFjay5cbiAgICAgICAgdmFyIHBsYXlIdG1sNSA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIG5vZGUuY3VycmVudFRpbWUgPSBzZWVrO1xuICAgICAgICAgIG5vZGUubXV0ZWQgPSBzb3VuZC5fbXV0ZWQgfHwgc2VsZi5fbXV0ZWQgfHwgSG93bGVyLl9tdXRlZCB8fCBub2RlLm11dGVkO1xuICAgICAgICAgIG5vZGUudm9sdW1lID0gc291bmQuX3ZvbHVtZSAqIEhvd2xlci52b2x1bWUoKTtcbiAgICAgICAgICBub2RlLnBsYXliYWNrUmF0ZSA9IHNvdW5kLl9yYXRlO1xuXG4gICAgICAgICAgLy8gU29tZSBicm93c2VycyB3aWxsIHRocm93IGFuIGVycm9yIGlmIHRoaXMgaXMgY2FsbGVkIHdpdGhvdXQgdXNlciBpbnRlcmFjdGlvbi5cbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgdmFyIHBsYXkgPSBub2RlLnBsYXkoKTtcblxuICAgICAgICAgICAgLy8gU3VwcG9ydCBvbGRlciBicm93c2VycyB0aGF0IGRvbid0IHN1cHBvcnQgcHJvbWlzZXMsIGFuZCB0aHVzIGRvbid0IGhhdmUgdGhpcyBpc3N1ZS5cbiAgICAgICAgICAgIGlmIChwbGF5ICYmIHR5cGVvZiBQcm9taXNlICE9PSAndW5kZWZpbmVkJyAmJiAocGxheSBpbnN0YW5jZW9mIFByb21pc2UgfHwgdHlwZW9mIHBsYXkudGhlbiA9PT0gJ2Z1bmN0aW9uJykpIHtcbiAgICAgICAgICAgICAgLy8gSW1wbGVtZW50cyBhIGxvY2sgdG8gcHJldmVudCBET01FeGNlcHRpb246IFRoZSBwbGF5KCkgcmVxdWVzdCB3YXMgaW50ZXJydXB0ZWQgYnkgYSBjYWxsIHRvIHBhdXNlKCkuXG4gICAgICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gdHJ1ZTtcblxuICAgICAgICAgICAgICAvLyBTZXQgcGFyYW0gdmFsdWVzIGltbWVkaWF0ZWx5LlxuICAgICAgICAgICAgICBzZXRQYXJhbXMoKTtcblxuICAgICAgICAgICAgICAvLyBSZWxlYXNlcyB0aGUgbG9jayBhbmQgZXhlY3V0ZXMgcXVldWVkIGFjdGlvbnMuXG4gICAgICAgICAgICAgIHBsYXlcbiAgICAgICAgICAgICAgICAudGhlbihmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICBub2RlLl91bmxvY2tlZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgICBpZiAoIWludGVybmFsKSB7XG4gICAgICAgICAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3BsYXknLCBzb3VuZC5faWQpO1xuICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgc2VsZi5fbG9hZFF1ZXVlKCk7XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAuY2F0Y2goZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgICAgICBzZWxmLl9wbGF5TG9jayA9IGZhbHNlO1xuICAgICAgICAgICAgICAgICAgc2VsZi5fZW1pdCgncGxheWVycm9yJywgc291bmQuX2lkLCAnUGxheWJhY2sgd2FzIHVuYWJsZSB0byBzdGFydC4gVGhpcyBpcyBtb3N0IGNvbW1vbmx5IGFuIGlzc3VlICcgK1xuICAgICAgICAgICAgICAgICAgICAnb24gbW9iaWxlIGRldmljZXMgYW5kIENocm9tZSB3aGVyZSBwbGF5YmFjayB3YXMgbm90IHdpdGhpbiBhIHVzZXIgaW50ZXJhY3Rpb24uJyk7XG5cbiAgICAgICAgICAgICAgICAgIC8vIFJlc2V0IHRoZSBlbmRlZCBhbmQgcGF1c2VkIHZhbHVlcy5cbiAgICAgICAgICAgICAgICAgIHNvdW5kLl9lbmRlZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgICBzb3VuZC5fcGF1c2VkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoIWludGVybmFsKSB7XG4gICAgICAgICAgICAgIHNlbGYuX3BsYXlMb2NrID0gZmFsc2U7XG4gICAgICAgICAgICAgIHNldFBhcmFtcygpO1xuICAgICAgICAgICAgICBzZWxmLl9lbWl0KCdwbGF5Jywgc291bmQuX2lkKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gU2V0dGluZyByYXRlIGJlZm9yZSBwbGF5aW5nIHdvbid0IHdvcmsgaW4gSUUsIHNvIHdlIHNldCBpdCBhZ2FpbiBoZXJlLlxuICAgICAgICAgICAgbm9kZS5wbGF5YmFja1JhdGUgPSBzb3VuZC5fcmF0ZTtcblxuICAgICAgICAgICAgLy8gSWYgdGhlIG5vZGUgaXMgc3RpbGwgcGF1c2VkLCB0aGVuIHdlIGNhbiBhc3N1bWUgdGhlcmUgd2FzIGEgcGxheWJhY2sgaXNzdWUuXG4gICAgICAgICAgICBpZiAobm9kZS5wYXVzZWQpIHtcbiAgICAgICAgICAgICAgc2VsZi5fZW1pdCgncGxheWVycm9yJywgc291bmQuX2lkLCAnUGxheWJhY2sgd2FzIHVuYWJsZSB0byBzdGFydC4gVGhpcyBpcyBtb3N0IGNvbW1vbmx5IGFuIGlzc3VlICcgK1xuICAgICAgICAgICAgICAgICdvbiBtb2JpbGUgZGV2aWNlcyBhbmQgQ2hyb21lIHdoZXJlIHBsYXliYWNrIHdhcyBub3Qgd2l0aGluIGEgdXNlciBpbnRlcmFjdGlvbi4nKTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBTZXR1cCB0aGUgZW5kIHRpbWVyIG9uIHNwcml0ZXMgb3IgbGlzdGVuIGZvciB0aGUgZW5kZWQgZXZlbnQuXG4gICAgICAgICAgICBpZiAoc3ByaXRlICE9PSAnX19kZWZhdWx0JyB8fCBzb3VuZC5fbG9vcCkge1xuICAgICAgICAgICAgICBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSA9IHNldFRpbWVvdXQoc2VsZi5fZW5kZWQuYmluZChzZWxmLCBzb3VuZCksIHRpbWVvdXQpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgc2VsZi5fZW5kVGltZXJzW3NvdW5kLl9pZF0gPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgICAvLyBGaXJlIGVuZGVkIG9uIHRoaXMgYXVkaW8gbm9kZS5cbiAgICAgICAgICAgICAgICBzZWxmLl9lbmRlZChzb3VuZCk7XG5cbiAgICAgICAgICAgICAgICAvLyBDbGVhciB0aGlzIGxpc3RlbmVyLlxuICAgICAgICAgICAgICAgIG5vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcignZW5kZWQnLCBzZWxmLl9lbmRUaW1lcnNbc291bmQuX2lkXSwgZmFsc2UpO1xuICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICBub2RlLmFkZEV2ZW50TGlzdGVuZXIoJ2VuZGVkJywgc2VsZi5fZW5kVGltZXJzW3NvdW5kLl9pZF0sIGZhbHNlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3BsYXllcnJvcicsIHNvdW5kLl9pZCwgZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH07XG5cbiAgICAgICAgLy8gSWYgdGhpcyBpcyBzdHJlYW1pbmcgYXVkaW8sIG1ha2Ugc3VyZSB0aGUgc3JjIGlzIHNldCBhbmQgbG9hZCBhZ2Fpbi5cbiAgICAgICAgaWYgKG5vZGUuc3JjID09PSAnZGF0YTphdWRpby93YXY7YmFzZTY0LFVrbEdSaWdBQUFCWFFWWkZabTEwSUJJQUFBQUJBQUVBUkt3QUFJaFlBUUFDQUJBQUFBQmtZWFJoQWdBQUFBRUEnKSB7XG4gICAgICAgICAgbm9kZS5zcmMgPSBzZWxmLl9zcmM7XG4gICAgICAgICAgbm9kZS5sb2FkKCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBQbGF5IGltbWVkaWF0ZWx5IGlmIHJlYWR5LCBvciB3YWl0IGZvciB0aGUgJ2NhbnBsYXl0aHJvdWdoJ2UgdmVudC5cbiAgICAgICAgdmFyIGxvYWRlZE5vUmVhZHlTdGF0ZSA9ICh3aW5kb3cgJiYgd2luZG93LmVqZWN0YSkgfHwgKCFub2RlLnJlYWR5U3RhdGUgJiYgSG93bGVyLl9uYXZpZ2F0b3IuaXNDb2Nvb25KUyk7XG4gICAgICAgIGlmIChub2RlLnJlYWR5U3RhdGUgPj0gMyB8fCBsb2FkZWROb1JlYWR5U3RhdGUpIHtcbiAgICAgICAgICBwbGF5SHRtbDUoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzZWxmLl9wbGF5TG9jayA9IHRydWU7XG4gICAgICAgICAgc2VsZi5fc3RhdGUgPSAnbG9hZGluZyc7XG5cbiAgICAgICAgICB2YXIgbGlzdGVuZXIgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYuX3N0YXRlID0gJ2xvYWRlZCc7XG4gICAgICAgICAgICBcbiAgICAgICAgICAgIC8vIEJlZ2luIHBsYXliYWNrLlxuICAgICAgICAgICAgcGxheUh0bWw1KCk7XG5cbiAgICAgICAgICAgIC8vIENsZWFyIHRoaXMgbGlzdGVuZXIuXG4gICAgICAgICAgICBub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoSG93bGVyLl9jYW5QbGF5RXZlbnQsIGxpc3RlbmVyLCBmYWxzZSk7XG4gICAgICAgICAgfTtcbiAgICAgICAgICBub2RlLmFkZEV2ZW50TGlzdGVuZXIoSG93bGVyLl9jYW5QbGF5RXZlbnQsIGxpc3RlbmVyLCBmYWxzZSk7XG5cbiAgICAgICAgICAvLyBDYW5jZWwgdGhlIGVuZCB0aW1lci5cbiAgICAgICAgICBzZWxmLl9jbGVhclRpbWVyKHNvdW5kLl9pZCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNvdW5kLl9pZDtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUGF1c2UgcGxheWJhY2sgYW5kIHNhdmUgY3VycmVudCBwb3NpdGlvbi5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkIFRoZSBzb3VuZCBJRCAoZW1wdHkgdG8gcGF1c2UgYWxsIGluIGdyb3VwKS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIHBhdXNlOiBmdW5jdGlvbihpZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCBvciBhIHBsYXkoKSBwcm9taXNlIGlzIHBlbmRpbmcsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBwYXVzZSB3aGVuIGNhcGFibGUuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnIHx8IHNlbGYuX3BsYXlMb2NrKSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAncGF1c2UnLFxuICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBzZWxmLnBhdXNlKGlkKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICAvLyBJZiBubyBpZCBpcyBwYXNzZWQsIGdldCBhbGwgSUQncyB0byBiZSBwYXVzZWQuXG4gICAgICB2YXIgaWRzID0gc2VsZi5fZ2V0U291bmRJZHMoaWQpO1xuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIENsZWFyIHRoZSBlbmQgdGltZXIuXG4gICAgICAgIHNlbGYuX2NsZWFyVGltZXIoaWRzW2ldKTtcblxuICAgICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWRzW2ldKTtcblxuICAgICAgICBpZiAoc291bmQgJiYgIXNvdW5kLl9wYXVzZWQpIHtcbiAgICAgICAgICAvLyBSZXNldCB0aGUgc2VlayBwb3NpdGlvbi5cbiAgICAgICAgICBzb3VuZC5fc2VlayA9IHNlbGYuc2VlayhpZHNbaV0pO1xuICAgICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IDA7XG4gICAgICAgICAgc291bmQuX3BhdXNlZCA9IHRydWU7XG5cbiAgICAgICAgICAvLyBTdG9wIGN1cnJlbnRseSBydW5uaW5nIGZhZGVzLlxuICAgICAgICAgIHNlbGYuX3N0b3BGYWRlKGlkc1tpXSk7XG5cbiAgICAgICAgICBpZiAoc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICAgICAgICAvLyBNYWtlIHN1cmUgdGhlIHNvdW5kIGhhcyBiZWVuIGNyZWF0ZWQuXG4gICAgICAgICAgICAgIGlmICghc291bmQuX25vZGUuYnVmZmVyU291cmNlKSB7XG4gICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICBpZiAodHlwZW9mIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5zdG9wID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5ub3RlT2ZmKDApO1xuICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5zdG9wKDApO1xuICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgLy8gQ2xlYW4gdXAgdGhlIGJ1ZmZlciBzb3VyY2UuXG4gICAgICAgICAgICAgIHNlbGYuX2NsZWFuQnVmZmVyKHNvdW5kLl9ub2RlKTtcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoIWlzTmFOKHNvdW5kLl9ub2RlLmR1cmF0aW9uKSB8fCBzb3VuZC5fbm9kZS5kdXJhdGlvbiA9PT0gSW5maW5pdHkpIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUucGF1c2UoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBGaXJlIHRoZSBwYXVzZSBldmVudCwgdW5sZXNzIGB0cnVlYCBpcyBwYXNzZWQgYXMgdGhlIDJuZCBhcmd1bWVudC5cbiAgICAgICAgaWYgKCFhcmd1bWVudHNbMV0pIHtcbiAgICAgICAgICBzZWxmLl9lbWl0KCdwYXVzZScsIHNvdW5kID8gc291bmQuX2lkIDogbnVsbCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFN0b3AgcGxheWJhY2sgYW5kIHJlc2V0IHRvIHN0YXJ0LlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIElEIChlbXB0eSB0byBzdG9wIGFsbCBpbiBncm91cCkuXG4gICAgICogQHBhcmFtICB7Qm9vbGVhbn0gaW50ZXJuYWwgSW50ZXJuYWwgVXNlOiB0cnVlIHByZXZlbnRzIGV2ZW50IGZpcmluZy5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIHN0b3A6IGZ1bmN0aW9uKGlkLCBpbnRlcm5hbCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIHN0b3Agd2hlbiBjYXBhYmxlLlxuICAgICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJyB8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICBldmVudDogJ3N0b3AnLFxuICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBzZWxmLnN0b3AoaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIG5vIGlkIGlzIHBhc3NlZCwgZ2V0IGFsbCBJRCdzIHRvIGJlIHN0b3BwZWQuXG4gICAgICB2YXIgaWRzID0gc2VsZi5fZ2V0U291bmRJZHMoaWQpO1xuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIENsZWFyIHRoZSBlbmQgdGltZXIuXG4gICAgICAgIHNlbGYuX2NsZWFyVGltZXIoaWRzW2ldKTtcblxuICAgICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWRzW2ldKTtcblxuICAgICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgICAvLyBSZXNldCB0aGUgc2VlayBwb3NpdGlvbi5cbiAgICAgICAgICBzb3VuZC5fc2VlayA9IHNvdW5kLl9zdGFydCB8fCAwO1xuICAgICAgICAgIHNvdW5kLl9yYXRlU2VlayA9IDA7XG4gICAgICAgICAgc291bmQuX3BhdXNlZCA9IHRydWU7XG4gICAgICAgICAgc291bmQuX2VuZGVkID0gdHJ1ZTtcblxuICAgICAgICAgIC8vIFN0b3AgY3VycmVudGx5IHJ1bm5pbmcgZmFkZXMuXG4gICAgICAgICAgc2VsZi5fc3RvcEZhZGUoaWRzW2ldKTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgICAgIC8vIE1ha2Ugc3VyZSB0aGUgc291bmQncyBBdWRpb0J1ZmZlclNvdXJjZU5vZGUgaGFzIGJlZW4gY3JlYXRlZC5cbiAgICAgICAgICAgICAgaWYgKHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICAgICAgICAgIGlmICh0eXBlb2Ygc291bmQuX25vZGUuYnVmZmVyU291cmNlLnN0b3AgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2Uubm90ZU9mZigwKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLnN0b3AoMCk7XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgLy8gQ2xlYW4gdXAgdGhlIGJ1ZmZlciBzb3VyY2UuXG4gICAgICAgICAgICAgICAgc2VsZi5fY2xlYW5CdWZmZXIoc291bmQuX25vZGUpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2UgaWYgKCFpc05hTihzb3VuZC5fbm9kZS5kdXJhdGlvbikgfHwgc291bmQuX25vZGUuZHVyYXRpb24gPT09IEluZmluaXR5KSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmN1cnJlbnRUaW1lID0gc291bmQuX3N0YXJ0IHx8IDA7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLnBhdXNlKCk7XG5cbiAgICAgICAgICAgICAgLy8gSWYgdGhpcyBpcyBhIGxpdmUgc3RyZWFtLCBzdG9wIGRvd25sb2FkIG9uY2UgdGhlIGF1ZGlvIGlzIHN0b3BwZWQuXG4gICAgICAgICAgICAgIGlmIChzb3VuZC5fbm9kZS5kdXJhdGlvbiA9PT0gSW5maW5pdHkpIHtcbiAgICAgICAgICAgICAgICBzZWxmLl9jbGVhclNvdW5kKHNvdW5kLl9ub2RlKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmICghaW50ZXJuYWwpIHtcbiAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3N0b3AnLCBzb3VuZC5faWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogTXV0ZS91bm11dGUgYSBzaW5nbGUgc291bmQgb3IgYWxsIHNvdW5kcyBpbiB0aGlzIEhvd2wgZ3JvdXAuXG4gICAgICogQHBhcmFtICB7Qm9vbGVhbn0gbXV0ZWQgU2V0IHRvIHRydWUgdG8gbXV0ZSBhbmQgZmFsc2UgdG8gdW5tdXRlLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgICAgVGhlIHNvdW5kIElEIHRvIHVwZGF0ZSAob21pdCB0byBtdXRlL3VubXV0ZSBhbGwpLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgbXV0ZTogZnVuY3Rpb24obXV0ZWQsIGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gbXV0ZSB3aGVuIGNhcGFibGUuXG4gICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnfHwgc2VsZi5fcGxheUxvY2spIHtcbiAgICAgICAgc2VsZi5fcXVldWUucHVzaCh7XG4gICAgICAgICAgZXZlbnQ6ICdtdXRlJyxcbiAgICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgc2VsZi5tdXRlKG11dGVkLCBpZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgYXBwbHlpbmcgbXV0ZS91bm11dGUgdG8gYWxsIHNvdW5kcywgdXBkYXRlIHRoZSBncm91cCdzIHZhbHVlLlxuICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBtdXRlZCA9PT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgICAgc2VsZi5fbXV0ZWQgPSBtdXRlZDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZXR1cm4gc2VsZi5fbXV0ZWQ7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gSWYgbm8gaWQgaXMgcGFzc2VkLCBnZXQgYWxsIElEJ3MgdG8gYmUgbXV0ZWQuXG4gICAgICB2YXIgaWRzID0gc2VsZi5fZ2V0U291bmRJZHMoaWQpO1xuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIC8vIEdldCB0aGUgc291bmQuXG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICAgIHNvdW5kLl9tdXRlZCA9IG11dGVkO1xuXG4gICAgICAgICAgLy8gQ2FuY2VsIGFjdGl2ZSBmYWRlIGFuZCBzZXQgdGhlIHZvbHVtZSB0byB0aGUgZW5kIHZhbHVlLlxuICAgICAgICAgIGlmIChzb3VuZC5faW50ZXJ2YWwpIHtcbiAgICAgICAgICAgIHNlbGYuX3N0b3BGYWRlKHNvdW5kLl9pZCk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIHNvdW5kLl9ub2RlKSB7XG4gICAgICAgICAgICBzb3VuZC5fbm9kZS5nYWluLnNldFZhbHVlQXRUaW1lKG11dGVkID8gMCA6IHNvdW5kLl92b2x1bWUsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgIH0gZWxzZSBpZiAoc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgIHNvdW5kLl9ub2RlLm11dGVkID0gSG93bGVyLl9tdXRlZCA/IHRydWUgOiBtdXRlZDtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBzZWxmLl9lbWl0KCdtdXRlJywgc291bmQuX2lkKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogR2V0L3NldCB0aGUgdm9sdW1lIG9mIHRoaXMgc291bmQgb3Igb2YgdGhlIEhvd2wgZ3JvdXAuIFRoaXMgbWV0aG9kIGNhbiBvcHRpb25hbGx5IHRha2UgMCwgMSBvciAyIGFyZ3VtZW50cy5cbiAgICAgKiAgIHZvbHVtZSgpIC0+IFJldHVybnMgdGhlIGdyb3VwJ3Mgdm9sdW1lIHZhbHVlLlxuICAgICAqICAgdm9sdW1lKGlkKSAtPiBSZXR1cm5zIHRoZSBzb3VuZCBpZCdzIGN1cnJlbnQgdm9sdW1lLlxuICAgICAqICAgdm9sdW1lKHZvbCkgLT4gU2V0cyB0aGUgdm9sdW1lIG9mIGFsbCBzb3VuZHMgaW4gdGhpcyBIb3dsIGdyb3VwLlxuICAgICAqICAgdm9sdW1lKHZvbCwgaWQpIC0+IFNldHMgdGhlIHZvbHVtZSBvZiBwYXNzZWQgc291bmQgaWQuXG4gICAgICogQHJldHVybiB7SG93bC9OdW1iZXJ9IFJldHVybnMgc2VsZiBvciBjdXJyZW50IHZvbHVtZS5cbiAgICAgKi9cbiAgICB2b2x1bWU6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIGFyZ3MgPSBhcmd1bWVudHM7XG4gICAgICB2YXIgdm9sLCBpZDtcblxuICAgICAgLy8gRGV0ZXJtaW5lIHRoZSB2YWx1ZXMgYmFzZWQgb24gYXJndW1lbnRzLlxuICAgICAgaWYgKGFyZ3MubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIC8vIFJldHVybiB0aGUgdmFsdWUgb2YgdGhlIGdyb3Vwcycgdm9sdW1lLlxuICAgICAgICByZXR1cm4gc2VsZi5fdm9sdW1lO1xuICAgICAgfSBlbHNlIGlmIChhcmdzLmxlbmd0aCA9PT0gMSB8fCBhcmdzLmxlbmd0aCA9PT0gMiAmJiB0eXBlb2YgYXJnc1sxXSA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgLy8gRmlyc3QgY2hlY2sgaWYgdGhpcyBpcyBhbiBJRCwgYW5kIGlmIG5vdCwgYXNzdW1lIGl0IGlzIGEgbmV3IHZvbHVtZS5cbiAgICAgICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKCk7XG4gICAgICAgIHZhciBpbmRleCA9IGlkcy5pbmRleE9mKGFyZ3NbMF0pO1xuICAgICAgICBpZiAoaW5kZXggPj0gMCkge1xuICAgICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1swXSwgMTApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHZvbCA9IHBhcnNlRmxvYXQoYXJnc1swXSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPj0gMikge1xuICAgICAgICB2b2wgPSBwYXJzZUZsb2F0KGFyZ3NbMF0pO1xuICAgICAgICBpZCA9IHBhcnNlSW50KGFyZ3NbMV0sIDEwKTtcbiAgICAgIH1cblxuICAgICAgLy8gVXBkYXRlIHRoZSB2b2x1bWUgb3IgcmV0dXJuIHRoZSBjdXJyZW50IHZvbHVtZS5cbiAgICAgIHZhciBzb3VuZDtcbiAgICAgIGlmICh0eXBlb2Ygdm9sICE9PSAndW5kZWZpbmVkJyAmJiB2b2wgPj0gMCAmJiB2b2wgPD0gMSkge1xuICAgICAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIGNoYW5nZSB2b2x1bWUgd2hlbiBjYXBhYmxlLlxuICAgICAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnfHwgc2VsZi5fcGxheUxvY2spIHtcbiAgICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICAgIGV2ZW50OiAndm9sdW1lJyxcbiAgICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICAgIHNlbGYudm9sdW1lLmFwcGx5KHNlbGYsIGFyZ3MpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuXG4gICAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTZXQgdGhlIGdyb3VwIHZvbHVtZS5cbiAgICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICBzZWxmLl92b2x1bWUgPSB2b2w7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBVcGRhdGUgb25lIG9yIGFsbCB2b2x1bWVzLlxuICAgICAgICBpZCA9IHNlbGYuX2dldFNvdW5kSWRzKGlkKTtcbiAgICAgICAgZm9yICh2YXIgaT0wOyBpPGlkLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgLy8gR2V0IHRoZSBzb3VuZC5cbiAgICAgICAgICBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZFtpXSk7XG5cbiAgICAgICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgICAgIHNvdW5kLl92b2x1bWUgPSB2b2w7XG5cbiAgICAgICAgICAgIC8vIFN0b3AgY3VycmVudGx5IHJ1bm5pbmcgZmFkZXMuXG4gICAgICAgICAgICBpZiAoIWFyZ3NbMl0pIHtcbiAgICAgICAgICAgICAgc2VsZi5fc3RvcEZhZGUoaWRbaV0pO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8gJiYgc291bmQuX25vZGUgJiYgIXNvdW5kLl9tdXRlZCkge1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5nYWluLnNldFZhbHVlQXRUaW1lKHZvbCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHNvdW5kLl9ub2RlICYmICFzb3VuZC5fbXV0ZWQpIHtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUudm9sdW1lID0gdm9sICogSG93bGVyLnZvbHVtZSgpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBzZWxmLl9lbWl0KCd2b2x1bWUnLCBzb3VuZC5faWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc291bmQgPSBpZCA/IHNlbGYuX3NvdW5kQnlJZChpZCkgOiBzZWxmLl9zb3VuZHNbMF07XG4gICAgICAgIHJldHVybiBzb3VuZCA/IHNvdW5kLl92b2x1bWUgOiAwO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogRmFkZSBhIGN1cnJlbnRseSBwbGF5aW5nIHNvdW5kIGJldHdlZW4gdHdvIHZvbHVtZXMgKGlmIG5vIGlkIGlzIHBhc3NlZCwgYWxsIHNvdW5kcyB3aWxsIGZhZGUpLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gZnJvbSBUaGUgdmFsdWUgdG8gZmFkZSBmcm9tICgwLjAgdG8gMS4wKS5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHRvICAgVGhlIHZvbHVtZSB0byBmYWRlIHRvICgwLjAgdG8gMS4wKS5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGxlbiAgVGltZSBpbiBtaWxsaXNlY29uZHMgdG8gZmFkZS5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkICAgVGhlIHNvdW5kIGlkIChvbWl0IHRvIGZhZGUgYWxsIHNvdW5kcykuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBmYWRlOiBmdW5jdGlvbihmcm9tLCB0bywgbGVuLCBpZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIGZhZGUgd2hlbiBjYXBhYmxlLlxuICAgICAgaWYgKHNlbGYuX3N0YXRlICE9PSAnbG9hZGVkJyB8fCBzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICBldmVudDogJ2ZhZGUnLFxuICAgICAgICAgIGFjdGlvbjogZnVuY3Rpb24oKSB7XG4gICAgICAgICAgICBzZWxmLmZhZGUoZnJvbSwgdG8sIGxlbiwgaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIC8vIE1ha2Ugc3VyZSB0aGUgdG8vZnJvbS9sZW4gdmFsdWVzIGFyZSBudW1iZXJzLlxuICAgICAgZnJvbSA9IE1hdGgubWluKE1hdGgubWF4KDAsIHBhcnNlRmxvYXQoZnJvbSkpLCAxKTtcbiAgICAgIHRvID0gTWF0aC5taW4oTWF0aC5tYXgoMCwgcGFyc2VGbG9hdCh0bykpLCAxKTtcbiAgICAgIGxlbiA9IHBhcnNlRmxvYXQobGVuKTtcblxuICAgICAgLy8gU2V0IHRoZSB2b2x1bWUgdG8gdGhlIHN0YXJ0IHBvc2l0aW9uLlxuICAgICAgc2VsZi52b2x1bWUoZnJvbSwgaWQpO1xuXG4gICAgICAvLyBGYWRlIHRoZSB2b2x1bWUgb2Ygb25lIG9yIGFsbCBzb3VuZHMuXG4gICAgICB2YXIgaWRzID0gc2VsZi5fZ2V0U291bmRJZHMoaWQpO1xuICAgICAgZm9yICh2YXIgaT0wOyBpPGlkcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgICB2YXIgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWRzW2ldKTtcblxuICAgICAgICAvLyBDcmVhdGUgYSBsaW5lYXIgZmFkZSBvciBmYWxsIGJhY2sgdG8gdGltZW91dHMgd2l0aCBIVE1MNSBBdWRpby5cbiAgICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgICAgLy8gU3RvcCB0aGUgcHJldmlvdXMgZmFkZSBpZiBubyBzcHJpdGUgaXMgYmVpbmcgdXNlZCAob3RoZXJ3aXNlLCB2b2x1bWUgaGFuZGxlcyB0aGlzKS5cbiAgICAgICAgICBpZiAoIWlkKSB7XG4gICAgICAgICAgICBzZWxmLl9zdG9wRmFkZShpZHNbaV0pO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIElmIHdlIGFyZSB1c2luZyBXZWIgQXVkaW8sIGxldCB0aGUgbmF0aXZlIG1ldGhvZHMgZG8gdGhlIGFjdHVhbCBmYWRlLlxuICAgICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbyAmJiAhc291bmQuX211dGVkKSB7XG4gICAgICAgICAgICB2YXIgY3VycmVudFRpbWUgPSBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICAgICAgdmFyIGVuZCA9IGN1cnJlbnRUaW1lICsgKGxlbiAvIDEwMDApO1xuICAgICAgICAgICAgc291bmQuX3ZvbHVtZSA9IGZyb207XG4gICAgICAgICAgICBzb3VuZC5fbm9kZS5nYWluLnNldFZhbHVlQXRUaW1lKGZyb20sIGN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgIHNvdW5kLl9ub2RlLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodG8sIGVuZCk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgc2VsZi5fc3RhcnRGYWRlSW50ZXJ2YWwoc291bmQsIGZyb20sIHRvLCBsZW4sIGlkc1tpXSwgdHlwZW9mIGlkID09PSAndW5kZWZpbmVkJyk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFN0YXJ0cyB0aGUgaW50ZXJuYWwgaW50ZXJ2YWwgdG8gZmFkZSBhIHNvdW5kLlxuICAgICAqIEBwYXJhbSAge09iamVjdH0gc291bmQgUmVmZXJlbmNlIHRvIHNvdW5kIHRvIGZhZGUuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSBmcm9tIFRoZSB2YWx1ZSB0byBmYWRlIGZyb20gKDAuMCB0byAxLjApLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gdG8gICBUaGUgdm9sdW1lIHRvIGZhZGUgdG8gKDAuMCB0byAxLjApLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gbGVuICBUaW1lIGluIG1pbGxpc2Vjb25kcyB0byBmYWRlLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgICBUaGUgc291bmQgaWQgdG8gZmFkZS5cbiAgICAgKiBAcGFyYW0gIHtCb29sZWFufSBpc0dyb3VwICAgSWYgdHJ1ZSwgc2V0IHRoZSB2b2x1bWUgb24gdGhlIGdyb3VwLlxuICAgICAqL1xuICAgIF9zdGFydEZhZGVJbnRlcnZhbDogZnVuY3Rpb24oc291bmQsIGZyb20sIHRvLCBsZW4sIGlkLCBpc0dyb3VwKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgdm9sID0gZnJvbTtcbiAgICAgIHZhciBkaWZmID0gdG8gLSBmcm9tO1xuICAgICAgdmFyIHN0ZXBzID0gTWF0aC5hYnMoZGlmZiAvIDAuMDEpO1xuICAgICAgdmFyIHN0ZXBMZW4gPSBNYXRoLm1heCg0LCAoc3RlcHMgPiAwKSA/IGxlbiAvIHN0ZXBzIDogbGVuKTtcbiAgICAgIHZhciBsYXN0VGljayA9IERhdGUubm93KCk7XG5cbiAgICAgIC8vIFN0b3JlIHRoZSB2YWx1ZSBiZWluZyBmYWRlZCB0by5cbiAgICAgIHNvdW5kLl9mYWRlVG8gPSB0bztcblxuICAgICAgLy8gVXBkYXRlIHRoZSB2b2x1bWUgdmFsdWUgb24gZWFjaCBpbnRlcnZhbCB0aWNrLlxuICAgICAgc291bmQuX2ludGVydmFsID0gc2V0SW50ZXJ2YWwoZnVuY3Rpb24oKSB7XG4gICAgICAgIC8vIFVwZGF0ZSB0aGUgdm9sdW1lIGJhc2VkIG9uIHRoZSB0aW1lIHNpbmNlIHRoZSBsYXN0IHRpY2suXG4gICAgICAgIHZhciB0aWNrID0gKERhdGUubm93KCkgLSBsYXN0VGljaykgLyBsZW47XG4gICAgICAgIGxhc3RUaWNrID0gRGF0ZS5ub3coKTtcbiAgICAgICAgdm9sICs9IGRpZmYgKiB0aWNrO1xuXG4gICAgICAgIC8vIFJvdW5kIHRvIHdpdGhpbiAyIGRlY2ltYWwgcG9pbnRzLlxuICAgICAgICB2b2wgPSBNYXRoLnJvdW5kKHZvbCAqIDEwMCkgLyAxMDA7XG5cbiAgICAgICAgLy8gTWFrZSBzdXJlIHRoZSB2b2x1bWUgaXMgaW4gdGhlIHJpZ2h0IGJvdW5kcy5cbiAgICAgICAgaWYgKGRpZmYgPCAwKSB7XG4gICAgICAgICAgdm9sID0gTWF0aC5tYXgodG8sIHZvbCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdm9sID0gTWF0aC5taW4odG8sIHZvbCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBDaGFuZ2UgdGhlIHZvbHVtZS5cbiAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgc291bmQuX3ZvbHVtZSA9IHZvbDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzZWxmLnZvbHVtZSh2b2wsIHNvdW5kLl9pZCwgdHJ1ZSk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTZXQgdGhlIGdyb3VwJ3Mgdm9sdW1lLlxuICAgICAgICBpZiAoaXNHcm91cCkge1xuICAgICAgICAgIHNlbGYuX3ZvbHVtZSA9IHZvbDtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFdoZW4gdGhlIGZhZGUgaXMgY29tcGxldGUsIHN0b3AgaXQgYW5kIGZpcmUgZXZlbnQuXG4gICAgICAgIGlmICgodG8gPCBmcm9tICYmIHZvbCA8PSB0bykgfHwgKHRvID4gZnJvbSAmJiB2b2wgPj0gdG8pKSB7XG4gICAgICAgICAgY2xlYXJJbnRlcnZhbChzb3VuZC5faW50ZXJ2YWwpO1xuICAgICAgICAgIHNvdW5kLl9pbnRlcnZhbCA9IG51bGw7XG4gICAgICAgICAgc291bmQuX2ZhZGVUbyA9IG51bGw7XG4gICAgICAgICAgc2VsZi52b2x1bWUodG8sIHNvdW5kLl9pZCk7XG4gICAgICAgICAgc2VsZi5fZW1pdCgnZmFkZScsIHNvdW5kLl9pZCk7XG4gICAgICAgIH1cbiAgICAgIH0sIHN0ZXBMZW4pO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBJbnRlcm5hbCBtZXRob2QgdGhhdCBzdG9wcyB0aGUgY3VycmVudGx5IHBsYXlpbmcgZmFkZSB3aGVuXG4gICAgICogYSBuZXcgZmFkZSBzdGFydHMsIHZvbHVtZSBpcyBjaGFuZ2VkIG9yIHRoZSBzb3VuZCBpcyBzdG9wcGVkLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgVGhlIHNvdW5kIGlkLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgX3N0b3BGYWRlOiBmdW5jdGlvbihpZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkKTtcblxuICAgICAgaWYgKHNvdW5kICYmIHNvdW5kLl9pbnRlcnZhbCkge1xuICAgICAgICBpZiAoc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICBzb3VuZC5fbm9kZS5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcyhIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNsZWFySW50ZXJ2YWwoc291bmQuX2ludGVydmFsKTtcbiAgICAgICAgc291bmQuX2ludGVydmFsID0gbnVsbDtcbiAgICAgICAgc2VsZi52b2x1bWUoc291bmQuX2ZhZGVUbywgaWQpO1xuICAgICAgICBzb3VuZC5fZmFkZVRvID0gbnVsbDtcbiAgICAgICAgc2VsZi5fZW1pdCgnZmFkZScsIGlkKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEdldC9zZXQgdGhlIGxvb3AgcGFyYW1ldGVyIG9uIGEgc291bmQuIFRoaXMgbWV0aG9kIGNhbiBvcHRpb25hbGx5IHRha2UgMCwgMSBvciAyIGFyZ3VtZW50cy5cbiAgICAgKiAgIGxvb3AoKSAtPiBSZXR1cm5zIHRoZSBncm91cCdzIGxvb3AgdmFsdWUuXG4gICAgICogICBsb29wKGlkKSAtPiBSZXR1cm5zIHRoZSBzb3VuZCBpZCdzIGxvb3AgdmFsdWUuXG4gICAgICogICBsb29wKGxvb3ApIC0+IFNldHMgdGhlIGxvb3AgdmFsdWUgZm9yIGFsbCBzb3VuZHMgaW4gdGhpcyBIb3dsIGdyb3VwLlxuICAgICAqICAgbG9vcChsb29wLCBpZCkgLT4gU2V0cyB0aGUgbG9vcCB2YWx1ZSBvZiBwYXNzZWQgc291bmQgaWQuXG4gICAgICogQHJldHVybiB7SG93bC9Cb29sZWFufSBSZXR1cm5zIHNlbGYgb3IgY3VycmVudCBsb29wIHZhbHVlLlxuICAgICAqL1xuICAgIGxvb3A6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIGFyZ3MgPSBhcmd1bWVudHM7XG4gICAgICB2YXIgbG9vcCwgaWQsIHNvdW5kO1xuXG4gICAgICAvLyBEZXRlcm1pbmUgdGhlIHZhbHVlcyBmb3IgbG9vcCBhbmQgaWQuXG4gICAgICBpZiAoYXJncy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgLy8gUmV0dXJuIHRoZSBncm91J3MgbG9vcCB2YWx1ZS5cbiAgICAgICAgcmV0dXJuIHNlbGYuX2xvb3A7XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAxKSB7XG4gICAgICAgIGlmICh0eXBlb2YgYXJnc1swXSA9PT0gJ2Jvb2xlYW4nKSB7XG4gICAgICAgICAgbG9vcCA9IGFyZ3NbMF07XG4gICAgICAgICAgc2VsZi5fbG9vcCA9IGxvb3A7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gUmV0dXJuIHRoaXMgc291bmQncyBsb29wIHZhbHVlLlxuICAgICAgICAgIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKHBhcnNlSW50KGFyZ3NbMF0sIDEwKSk7XG4gICAgICAgICAgcmV0dXJuIHNvdW5kID8gc291bmQuX2xvb3AgOiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChhcmdzLmxlbmd0aCA9PT0gMikge1xuICAgICAgICBsb29wID0gYXJnc1swXTtcbiAgICAgICAgaWQgPSBwYXJzZUludChhcmdzWzFdLCAxMCk7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIG5vIGlkIGlzIHBhc3NlZCwgZ2V0IGFsbCBJRCdzIHRvIGJlIGxvb3BlZC5cbiAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgICBmb3IgKHZhciBpPTA7IGk8aWRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkc1tpXSk7XG5cbiAgICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgICAgc291bmQuX2xvb3AgPSBsb29wO1xuICAgICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbyAmJiBzb3VuZC5fbm9kZSAmJiBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UpIHtcbiAgICAgICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5sb29wID0gbG9vcDtcbiAgICAgICAgICAgIGlmIChsb29wKSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5sb29wU3RhcnQgPSBzb3VuZC5fc3RhcnQgfHwgMDtcbiAgICAgICAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3BFbmQgPSBzb3VuZC5fc3RvcDtcblxuICAgICAgICAgICAgICAvLyBJZiBwbGF5aW5nLCByZXN0YXJ0IHBsYXliYWNrIHRvIGVuc3VyZSBsb29waW5nIHVwZGF0ZXMuXG4gICAgICAgICAgICAgIGlmIChzZWxmLnBsYXlpbmcoaWRzW2ldKSkge1xuICAgICAgICAgICAgICAgIHNlbGYucGF1c2UoaWRzW2ldLCB0cnVlKTtcbiAgICAgICAgICAgICAgICBzZWxmLnBsYXkoaWRzW2ldLCB0cnVlKTtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogR2V0L3NldCB0aGUgcGxheWJhY2sgcmF0ZSBvZiBhIHNvdW5kLiBUaGlzIG1ldGhvZCBjYW4gb3B0aW9uYWxseSB0YWtlIDAsIDEgb3IgMiBhcmd1bWVudHMuXG4gICAgICogICByYXRlKCkgLT4gUmV0dXJucyB0aGUgZmlyc3Qgc291bmQgbm9kZSdzIGN1cnJlbnQgcGxheWJhY2sgcmF0ZS5cbiAgICAgKiAgIHJhdGUoaWQpIC0+IFJldHVybnMgdGhlIHNvdW5kIGlkJ3MgY3VycmVudCBwbGF5YmFjayByYXRlLlxuICAgICAqICAgcmF0ZShyYXRlKSAtPiBTZXRzIHRoZSBwbGF5YmFjayByYXRlIG9mIGFsbCBzb3VuZHMgaW4gdGhpcyBIb3dsIGdyb3VwLlxuICAgICAqICAgcmF0ZShyYXRlLCBpZCkgLT4gU2V0cyB0aGUgcGxheWJhY2sgcmF0ZSBvZiBwYXNzZWQgc291bmQgaWQuXG4gICAgICogQHJldHVybiB7SG93bC9OdW1iZXJ9IFJldHVybnMgc2VsZiBvciB0aGUgY3VycmVudCBwbGF5YmFjayByYXRlLlxuICAgICAqL1xuICAgIHJhdGU6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIGFyZ3MgPSBhcmd1bWVudHM7XG4gICAgICB2YXIgcmF0ZSwgaWQ7XG5cbiAgICAgIC8vIERldGVybWluZSB0aGUgdmFsdWVzIGJhc2VkIG9uIGFyZ3VtZW50cy5cbiAgICAgIGlmIChhcmdzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAvLyBXZSB3aWxsIHNpbXBseSByZXR1cm4gdGhlIGN1cnJlbnQgcmF0ZSBvZiB0aGUgZmlyc3Qgbm9kZS5cbiAgICAgICAgaWQgPSBzZWxmLl9zb3VuZHNbMF0uX2lkO1xuICAgICAgfSBlbHNlIGlmIChhcmdzLmxlbmd0aCA9PT0gMSkge1xuICAgICAgICAvLyBGaXJzdCBjaGVjayBpZiB0aGlzIGlzIGFuIElELCBhbmQgaWYgbm90LCBhc3N1bWUgaXQgaXMgYSBuZXcgcmF0ZSB2YWx1ZS5cbiAgICAgICAgdmFyIGlkcyA9IHNlbGYuX2dldFNvdW5kSWRzKCk7XG4gICAgICAgIHZhciBpbmRleCA9IGlkcy5pbmRleE9mKGFyZ3NbMF0pO1xuICAgICAgICBpZiAoaW5kZXggPj0gMCkge1xuICAgICAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1swXSwgMTApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJhdGUgPSBwYXJzZUZsb2F0KGFyZ3NbMF0pO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAyKSB7XG4gICAgICAgIHJhdGUgPSBwYXJzZUZsb2F0KGFyZ3NbMF0pO1xuICAgICAgICBpZCA9IHBhcnNlSW50KGFyZ3NbMV0sIDEwKTtcbiAgICAgIH1cblxuICAgICAgLy8gVXBkYXRlIHRoZSBwbGF5YmFjayByYXRlIG9yIHJldHVybiB0aGUgY3VycmVudCB2YWx1ZS5cbiAgICAgIHZhciBzb3VuZDtcbiAgICAgIGlmICh0eXBlb2YgcmF0ZSA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBjaGFuZ2UgcGxheWJhY2sgcmF0ZSB3aGVuIGNhcGFibGUuXG4gICAgICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcgfHwgc2VsZi5fcGxheUxvY2spIHtcbiAgICAgICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgICAgIGV2ZW50OiAncmF0ZScsXG4gICAgICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgICAgICBzZWxmLnJhdGUuYXBwbHkoc2VsZiwgYXJncyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG5cbiAgICAgICAgICByZXR1cm4gc2VsZjtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNldCB0aGUgZ3JvdXAgcmF0ZS5cbiAgICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICBzZWxmLl9yYXRlID0gcmF0ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFVwZGF0ZSBvbmUgb3IgYWxsIHZvbHVtZXMuXG4gICAgICAgIGlkID0gc2VsZi5fZ2V0U291bmRJZHMoaWQpO1xuICAgICAgICBmb3IgKHZhciBpPTA7IGk8aWQubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgICAgIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkW2ldKTtcblxuICAgICAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICAgICAgLy8gS2VlcCB0cmFjayBvZiBvdXIgcG9zaXRpb24gd2hlbiB0aGUgcmF0ZSBjaGFuZ2VkIGFuZCB1cGRhdGUgdGhlIHBsYXliYWNrXG4gICAgICAgICAgICAvLyBzdGFydCBwb3NpdGlvbiBzbyB3ZSBjYW4gcHJvcGVybHkgYWRqdXN0IHRoZSBzZWVrIHBvc2l0aW9uIGZvciB0aW1lIGVsYXBzZWQuXG4gICAgICAgICAgICBpZiAoc2VsZi5wbGF5aW5nKGlkW2ldKSkge1xuICAgICAgICAgICAgICBzb3VuZC5fcmF0ZVNlZWsgPSBzZWxmLnNlZWsoaWRbaV0pO1xuICAgICAgICAgICAgICBzb3VuZC5fcGxheVN0YXJ0ID0gc2VsZi5fd2ViQXVkaW8gPyBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lIDogc291bmQuX3BsYXlTdGFydDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHNvdW5kLl9yYXRlID0gcmF0ZTtcblxuICAgICAgICAgICAgLy8gQ2hhbmdlIHRoZSBwbGF5YmFjayByYXRlLlxuICAgICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmIHNvdW5kLl9ub2RlICYmIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZSkge1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UucGxheWJhY2tSYXRlLnNldFZhbHVlQXRUaW1lKHJhdGUsIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgICBzb3VuZC5fbm9kZS5wbGF5YmFja1JhdGUgPSByYXRlO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAvLyBSZXNldCB0aGUgdGltZXJzLlxuICAgICAgICAgICAgdmFyIHNlZWsgPSBzZWxmLnNlZWsoaWRbaV0pO1xuICAgICAgICAgICAgdmFyIGR1cmF0aW9uID0gKChzZWxmLl9zcHJpdGVbc291bmQuX3Nwcml0ZV1bMF0gKyBzZWxmLl9zcHJpdGVbc291bmQuX3Nwcml0ZV1bMV0pIC8gMTAwMCkgLSBzZWVrO1xuICAgICAgICAgICAgdmFyIHRpbWVvdXQgPSAoZHVyYXRpb24gKiAxMDAwKSAvIE1hdGguYWJzKHNvdW5kLl9yYXRlKTtcblxuICAgICAgICAgICAgLy8gU3RhcnQgYSBuZXcgZW5kIHRpbWVyIGlmIHNvdW5kIGlzIGFscmVhZHkgcGxheWluZy5cbiAgICAgICAgICAgIGlmIChzZWxmLl9lbmRUaW1lcnNbaWRbaV1dIHx8ICFzb3VuZC5fcGF1c2VkKSB7XG4gICAgICAgICAgICAgIHNlbGYuX2NsZWFyVGltZXIoaWRbaV0pO1xuICAgICAgICAgICAgICBzZWxmLl9lbmRUaW1lcnNbaWRbaV1dID0gc2V0VGltZW91dChzZWxmLl9lbmRlZC5iaW5kKHNlbGYsIHNvdW5kKSwgdGltZW91dCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3JhdGUnLCBzb3VuZC5faWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWQpO1xuICAgICAgICByZXR1cm4gc291bmQgPyBzb3VuZC5fcmF0ZSA6IHNlbGYuX3JhdGU7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBHZXQvc2V0IHRoZSBzZWVrIHBvc2l0aW9uIG9mIGEgc291bmQuIFRoaXMgbWV0aG9kIGNhbiBvcHRpb25hbGx5IHRha2UgMCwgMSBvciAyIGFyZ3VtZW50cy5cbiAgICAgKiAgIHNlZWsoKSAtPiBSZXR1cm5zIHRoZSBmaXJzdCBzb3VuZCBub2RlJ3MgY3VycmVudCBzZWVrIHBvc2l0aW9uLlxuICAgICAqICAgc2VlayhpZCkgLT4gUmV0dXJucyB0aGUgc291bmQgaWQncyBjdXJyZW50IHNlZWsgcG9zaXRpb24uXG4gICAgICogICBzZWVrKHNlZWspIC0+IFNldHMgdGhlIHNlZWsgcG9zaXRpb24gb2YgdGhlIGZpcnN0IHNvdW5kIG5vZGUuXG4gICAgICogICBzZWVrKHNlZWssIGlkKSAtPiBTZXRzIHRoZSBzZWVrIHBvc2l0aW9uIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsL051bWJlcn0gUmV0dXJucyBzZWxmIG9yIHRoZSBjdXJyZW50IHNlZWsgcG9zaXRpb24uXG4gICAgICovXG4gICAgc2VlazogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgYXJncyA9IGFyZ3VtZW50cztcbiAgICAgIHZhciBzZWVrLCBpZDtcblxuICAgICAgLy8gRGV0ZXJtaW5lIHRoZSB2YWx1ZXMgYmFzZWQgb24gYXJndW1lbnRzLlxuICAgICAgaWYgKGFyZ3MubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIC8vIFdlIHdpbGwgc2ltcGx5IHJldHVybiB0aGUgY3VycmVudCBwb3NpdGlvbiBvZiB0aGUgZmlyc3Qgbm9kZS5cbiAgICAgICAgaWYgKHNlbGYuX3NvdW5kcy5sZW5ndGgpIHtcbiAgICAgICAgICBpZCA9IHNlbGYuX3NvdW5kc1swXS5faWQ7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoYXJncy5sZW5ndGggPT09IDEpIHtcbiAgICAgICAgLy8gRmlyc3QgY2hlY2sgaWYgdGhpcyBpcyBhbiBJRCwgYW5kIGlmIG5vdCwgYXNzdW1lIGl0IGlzIGEgbmV3IHNlZWsgcG9zaXRpb24uXG4gICAgICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcygpO1xuICAgICAgICB2YXIgaW5kZXggPSBpZHMuaW5kZXhPZihhcmdzWzBdKTtcbiAgICAgICAgaWYgKGluZGV4ID49IDApIHtcbiAgICAgICAgICBpZCA9IHBhcnNlSW50KGFyZ3NbMF0sIDEwKTtcbiAgICAgICAgfSBlbHNlIGlmIChzZWxmLl9zb3VuZHMubGVuZ3RoKSB7XG4gICAgICAgICAgaWQgPSBzZWxmLl9zb3VuZHNbMF0uX2lkO1xuICAgICAgICAgIHNlZWsgPSBwYXJzZUZsb2F0KGFyZ3NbMF0pO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAyKSB7XG4gICAgICAgIHNlZWsgPSBwYXJzZUZsb2F0KGFyZ3NbMF0pO1xuICAgICAgICBpZCA9IHBhcnNlSW50KGFyZ3NbMV0sIDEwKTtcbiAgICAgIH1cblxuICAgICAgLy8gSWYgdGhlcmUgaXMgbm8gSUQsIGJhaWwgb3V0LlxuICAgICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgcmV0dXJuIDA7XG4gICAgICB9XG5cbiAgICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gc2VlayB3aGVuIGNhcGFibGUuXG4gICAgICBpZiAodHlwZW9mIHNlZWsgPT09ICdudW1iZXInICYmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcgfHwgc2VsZi5fcGxheUxvY2spKSB7XG4gICAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICAgIGV2ZW50OiAnc2VlaycsXG4gICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIHNlbGYuc2Vlay5hcHBseShzZWxmLCBhcmdzKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICAvLyBHZXQgdGhlIHNvdW5kLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkKTtcblxuICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgIGlmICh0eXBlb2Ygc2VlayA9PT0gJ251bWJlcicgJiYgc2VlayA+PSAwKSB7XG4gICAgICAgICAgLy8gUGF1c2UgdGhlIHNvdW5kIGFuZCB1cGRhdGUgcG9zaXRpb24gZm9yIHJlc3RhcnRpbmcgcGxheWJhY2suXG4gICAgICAgICAgdmFyIHBsYXlpbmcgPSBzZWxmLnBsYXlpbmcoaWQpO1xuICAgICAgICAgIGlmIChwbGF5aW5nKSB7XG4gICAgICAgICAgICBzZWxmLnBhdXNlKGlkLCB0cnVlKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBNb3ZlIHRoZSBwb3NpdGlvbiBvZiB0aGUgdHJhY2sgYW5kIGNhbmNlbCB0aW1lci5cbiAgICAgICAgICBzb3VuZC5fc2VlayA9IHNlZWs7XG4gICAgICAgICAgc291bmQuX2VuZGVkID0gZmFsc2U7XG4gICAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihpZCk7XG5cbiAgICAgICAgICAvLyBVcGRhdGUgdGhlIHNlZWsgcG9zaXRpb24gZm9yIEhUTUw1IEF1ZGlvLlxuICAgICAgICAgIGlmICghc2VsZi5fd2ViQXVkaW8gJiYgc291bmQuX25vZGUgJiYgIWlzTmFOKHNvdW5kLl9ub2RlLmR1cmF0aW9uKSkge1xuICAgICAgICAgICAgc291bmQuX25vZGUuY3VycmVudFRpbWUgPSBzZWVrO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIFNlZWsgYW5kIGVtaXQgd2hlbiByZWFkeS5cbiAgICAgICAgICB2YXIgc2Vla0FuZEVtaXQgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgIC8vIFJlc3RhcnQgdGhlIHBsYXliYWNrIGlmIHRoZSBzb3VuZCB3YXMgcGxheWluZy5cbiAgICAgICAgICAgIGlmIChwbGF5aW5nKSB7XG4gICAgICAgICAgICAgIHNlbGYucGxheShpZCwgdHJ1ZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHNlbGYuX2VtaXQoJ3NlZWsnLCBpZCk7XG4gICAgICAgICAgfTtcblxuICAgICAgICAgIC8vIFdhaXQgZm9yIHRoZSBwbGF5IGxvY2sgdG8gYmUgdW5zZXQgYmVmb3JlIGVtaXR0aW5nIChIVE1MNSBBdWRpbykuXG4gICAgICAgICAgaWYgKHBsYXlpbmcgJiYgIXNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgICB2YXIgZW1pdFNlZWsgPSBmdW5jdGlvbigpIHtcbiAgICAgICAgICAgICAgaWYgKCFzZWxmLl9wbGF5TG9jaykge1xuICAgICAgICAgICAgICAgIHNlZWtBbmRFbWl0KCk7XG4gICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgc2V0VGltZW91dChlbWl0U2VlaywgMCk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBzZXRUaW1lb3V0KGVtaXRTZWVrLCAwKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgc2Vla0FuZEVtaXQoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICAgICAgICB2YXIgcmVhbFRpbWUgPSBzZWxmLnBsYXlpbmcoaWQpID8gSG93bGVyLmN0eC5jdXJyZW50VGltZSAtIHNvdW5kLl9wbGF5U3RhcnQgOiAwO1xuICAgICAgICAgICAgdmFyIHJhdGVTZWVrID0gc291bmQuX3JhdGVTZWVrID8gc291bmQuX3JhdGVTZWVrIC0gc291bmQuX3NlZWsgOiAwO1xuICAgICAgICAgICAgcmV0dXJuIHNvdW5kLl9zZWVrICsgKHJhdGVTZWVrICsgcmVhbFRpbWUgKiBNYXRoLmFicyhzb3VuZC5fcmF0ZSkpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXR1cm4gc291bmQuX25vZGUuY3VycmVudFRpbWU7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBDaGVjayBpZiBhIHNwZWNpZmljIHNvdW5kIGlzIGN1cnJlbnRseSBwbGF5aW5nIG9yIG5vdCAoaWYgaWQgaXMgcHJvdmlkZWQpLCBvciBjaGVjayBpZiBhdCBsZWFzdCBvbmUgb2YgdGhlIHNvdW5kcyBpbiB0aGUgZ3JvdXAgaXMgcGxheWluZyBvciBub3QuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSAgaWQgVGhlIHNvdW5kIGlkIHRvIGNoZWNrLiBJZiBub25lIGlzIHBhc3NlZCwgdGhlIHdob2xlIHNvdW5kIGdyb3VwIGlzIGNoZWNrZWQuXG4gICAgICogQHJldHVybiB7Qm9vbGVhbn0gVHJ1ZSBpZiBwbGF5aW5nIGFuZCBmYWxzZSBpZiBub3QuXG4gICAgICovXG4gICAgcGxheWluZzogZnVuY3Rpb24oaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gQ2hlY2sgdGhlIHBhc3NlZCBzb3VuZCBJRCAoaWYgYW55KS5cbiAgICAgIGlmICh0eXBlb2YgaWQgPT09ICdudW1iZXInKSB7XG4gICAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZCk7XG4gICAgICAgIHJldHVybiBzb3VuZCA/ICFzb3VuZC5fcGF1c2VkIDogZmFsc2U7XG4gICAgICB9XG5cbiAgICAgIC8vIE90aGVyd2lzZSwgbG9vcCB0aHJvdWdoIGFsbCBzb3VuZHMgYW5kIGNoZWNrIGlmIGFueSBhcmUgcGxheWluZy5cbiAgICAgIGZvciAodmFyIGk9MDsgaTxzZWxmLl9zb3VuZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaWYgKCFzZWxmLl9zb3VuZHNbaV0uX3BhdXNlZCkge1xuICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogR2V0IHRoZSBkdXJhdGlvbiBvZiB0aGlzIHNvdW5kLiBQYXNzaW5nIGEgc291bmQgaWQgd2lsbCByZXR1cm4gdGhlIHNwcml0ZSBkdXJhdGlvbi5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkIFRoZSBzb3VuZCBpZCB0byBjaGVjay4gSWYgbm9uZSBpcyBwYXNzZWQsIHJldHVybiBmdWxsIHNvdXJjZSBkdXJhdGlvbi5cbiAgICAgKiBAcmV0dXJuIHtOdW1iZXJ9IEF1ZGlvIGR1cmF0aW9uIGluIHNlY29uZHMuXG4gICAgICovXG4gICAgZHVyYXRpb246IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgZHVyYXRpb24gPSBzZWxmLl9kdXJhdGlvbjtcblxuICAgICAgLy8gSWYgd2UgcGFzcyBhbiBJRCwgZ2V0IHRoZSBzb3VuZCBhbmQgcmV0dXJuIHRoZSBzcHJpdGUgbGVuZ3RoLlxuICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkKTtcbiAgICAgIGlmIChzb3VuZCkge1xuICAgICAgICBkdXJhdGlvbiA9IHNlbGYuX3Nwcml0ZVtzb3VuZC5fc3ByaXRlXVsxXSAvIDEwMDA7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBkdXJhdGlvbjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUmV0dXJucyB0aGUgY3VycmVudCBsb2FkZWQgc3RhdGUgb2YgdGhpcyBIb3dsLlxuICAgICAqIEByZXR1cm4ge1N0cmluZ30gJ3VubG9hZGVkJywgJ2xvYWRpbmcnLCAnbG9hZGVkJ1xuICAgICAqL1xuICAgIHN0YXRlOiBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLl9zdGF0ZTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogVW5sb2FkIGFuZCBkZXN0cm95IHRoZSBjdXJyZW50IEhvd2wgb2JqZWN0LlxuICAgICAqIFRoaXMgd2lsbCBpbW1lZGlhdGVseSBzdG9wIGFsbCBzb3VuZCBpbnN0YW5jZXMgYXR0YWNoZWQgdG8gdGhpcyBncm91cC5cbiAgICAgKi9cbiAgICB1bmxvYWQ6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBTdG9wIHBsYXlpbmcgYW55IGFjdGl2ZSBzb3VuZHMuXG4gICAgICB2YXIgc291bmRzID0gc2VsZi5fc291bmRzO1xuICAgICAgZm9yICh2YXIgaT0wOyBpPHNvdW5kcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAvLyBTdG9wIHRoZSBzb3VuZCBpZiBpdCBpcyBjdXJyZW50bHkgcGxheWluZy5cbiAgICAgICAgaWYgKCFzb3VuZHNbaV0uX3BhdXNlZCkge1xuICAgICAgICAgIHNlbGYuc3RvcChzb3VuZHNbaV0uX2lkKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFJlbW92ZSB0aGUgc291cmNlIG9yIGRpc2Nvbm5lY3QuXG4gICAgICAgIGlmICghc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgICAgICAvLyBTZXQgdGhlIHNvdXJjZSB0byAwLXNlY29uZCBzaWxlbmNlIHRvIHN0b3AgYW55IGRvd25sb2FkaW5nIChleGNlcHQgaW4gSUUpLlxuICAgICAgICAgIHNlbGYuX2NsZWFyU291bmQoc291bmRzW2ldLl9ub2RlKTtcblxuICAgICAgICAgIC8vIFJlbW92ZSBhbnkgZXZlbnQgbGlzdGVuZXJzLlxuICAgICAgICAgIHNvdW5kc1tpXS5fbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKCdlcnJvcicsIHNvdW5kc1tpXS5fZXJyb3JGbiwgZmFsc2UpO1xuICAgICAgICAgIHNvdW5kc1tpXS5fbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKEhvd2xlci5fY2FuUGxheUV2ZW50LCBzb3VuZHNbaV0uX2xvYWRGbiwgZmFsc2UpO1xuICAgICAgICAgIHNvdW5kc1tpXS5fbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKCdlbmRlZCcsIHNvdW5kc1tpXS5fZW5kRm4sIGZhbHNlKTtcblxuICAgICAgICAgIC8vIFJlbGVhc2UgdGhlIEF1ZGlvIG9iamVjdCBiYWNrIHRvIHRoZSBwb29sLlxuICAgICAgICAgIEhvd2xlci5fcmVsZWFzZUh0bWw1QXVkaW8oc291bmRzW2ldLl9ub2RlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEVtcHR5IG91dCBhbGwgb2YgdGhlIG5vZGVzLlxuICAgICAgICBkZWxldGUgc291bmRzW2ldLl9ub2RlO1xuXG4gICAgICAgIC8vIE1ha2Ugc3VyZSBhbGwgdGltZXJzIGFyZSBjbGVhcmVkIG91dC5cbiAgICAgICAgc2VsZi5fY2xlYXJUaW1lcihzb3VuZHNbaV0uX2lkKTtcbiAgICAgIH1cblxuICAgICAgLy8gUmVtb3ZlIHRoZSByZWZlcmVuY2VzIGluIHRoZSBnbG9iYWwgSG93bGVyIG9iamVjdC5cbiAgICAgIHZhciBpbmRleCA9IEhvd2xlci5faG93bHMuaW5kZXhPZihzZWxmKTtcbiAgICAgIGlmIChpbmRleCA+PSAwKSB7XG4gICAgICAgIEhvd2xlci5faG93bHMuc3BsaWNlKGluZGV4LCAxKTtcbiAgICAgIH1cblxuICAgICAgLy8gRGVsZXRlIHRoaXMgc291bmQgZnJvbSB0aGUgY2FjaGUgKGlmIG5vIG90aGVyIEhvd2wgaXMgdXNpbmcgaXQpLlxuICAgICAgdmFyIHJlbUNhY2hlID0gdHJ1ZTtcbiAgICAgIGZvciAoaT0wOyBpPEhvd2xlci5faG93bHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaWYgKEhvd2xlci5faG93bHNbaV0uX3NyYyA9PT0gc2VsZi5fc3JjIHx8IHNlbGYuX3NyYy5pbmRleE9mKEhvd2xlci5faG93bHNbaV0uX3NyYykgPj0gMCkge1xuICAgICAgICAgIHJlbUNhY2hlID0gZmFsc2U7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKGNhY2hlICYmIHJlbUNhY2hlKSB7XG4gICAgICAgIGRlbGV0ZSBjYWNoZVtzZWxmLl9zcmNdO1xuICAgICAgfVxuXG4gICAgICAvLyBDbGVhciBnbG9iYWwgZXJyb3JzLlxuICAgICAgSG93bGVyLm5vQXVkaW8gPSBmYWxzZTtcblxuICAgICAgLy8gQ2xlYXIgb3V0IGBzZWxmYC5cbiAgICAgIHNlbGYuX3N0YXRlID0gJ3VubG9hZGVkJztcbiAgICAgIHNlbGYuX3NvdW5kcyA9IFtdO1xuICAgICAgc2VsZiA9IG51bGw7XG5cbiAgICAgIHJldHVybiBudWxsO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBMaXN0ZW4gdG8gYSBjdXN0b20gZXZlbnQuXG4gICAgICogQHBhcmFtICB7U3RyaW5nfSAgIGV2ZW50IEV2ZW50IG5hbWUuXG4gICAgICogQHBhcmFtICB7RnVuY3Rpb259IGZuICAgIExpc3RlbmVyIHRvIGNhbGwuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSAgIGlkICAgIChvcHRpb25hbCkgT25seSBsaXN0ZW4gdG8gZXZlbnRzIGZvciB0aGlzIHNvdW5kLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gICBvbmNlICAoSU5URVJOQUwpIE1hcmtzIGV2ZW50IHRvIGZpcmUgb25seSBvbmNlLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgb246IGZ1bmN0aW9uKGV2ZW50LCBmbiwgaWQsIG9uY2UpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBldmVudHMgPSBzZWxmWydfb24nICsgZXZlbnRdO1xuXG4gICAgICBpZiAodHlwZW9mIGZuID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKG9uY2UgPyB7aWQ6IGlkLCBmbjogZm4sIG9uY2U6IG9uY2V9IDoge2lkOiBpZCwgZm46IGZufSk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZW1vdmUgYSBjdXN0b20gZXZlbnQuIENhbGwgd2l0aG91dCBwYXJhbWV0ZXJzIHRvIHJlbW92ZSBhbGwgZXZlbnRzLlxuICAgICAqIEBwYXJhbSAge1N0cmluZ30gICBldmVudCBFdmVudCBuYW1lLlxuICAgICAqIEBwYXJhbSAge0Z1bmN0aW9ufSBmbiAgICBMaXN0ZW5lciB0byByZW1vdmUuIExlYXZlIGVtcHR5IHRvIHJlbW92ZSBhbGwuXG4gICAgICogQHBhcmFtICB7TnVtYmVyfSAgIGlkICAgIChvcHRpb25hbCkgT25seSByZW1vdmUgZXZlbnRzIGZvciB0aGlzIHNvdW5kLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgb2ZmOiBmdW5jdGlvbihldmVudCwgZm4sIGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgZXZlbnRzID0gc2VsZlsnX29uJyArIGV2ZW50XTtcbiAgICAgIHZhciBpID0gMDtcblxuICAgICAgLy8gQWxsb3cgcGFzc2luZyBqdXN0IGFuIGV2ZW50IGFuZCBJRC5cbiAgICAgIGlmICh0eXBlb2YgZm4gPT09ICdudW1iZXInKSB7XG4gICAgICAgIGlkID0gZm47XG4gICAgICAgIGZuID0gbnVsbDtcbiAgICAgIH1cblxuICAgICAgaWYgKGZuIHx8IGlkKSB7XG4gICAgICAgIC8vIExvb3AgdGhyb3VnaCBldmVudCBzdG9yZSBhbmQgcmVtb3ZlIHRoZSBwYXNzZWQgZnVuY3Rpb24uXG4gICAgICAgIGZvciAoaT0wOyBpPGV2ZW50cy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgIHZhciBpc0lkID0gKGlkID09PSBldmVudHNbaV0uaWQpO1xuICAgICAgICAgIGlmIChmbiA9PT0gZXZlbnRzW2ldLmZuICYmIGlzSWQgfHwgIWZuICYmIGlzSWQpIHtcbiAgICAgICAgICAgIGV2ZW50cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZXZlbnQpIHtcbiAgICAgICAgLy8gQ2xlYXIgb3V0IGFsbCBldmVudHMgb2YgdGhpcyB0eXBlLlxuICAgICAgICBzZWxmWydfb24nICsgZXZlbnRdID0gW107XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBDbGVhciBvdXQgYWxsIGV2ZW50cyBvZiBldmVyeSB0eXBlLlxuICAgICAgICB2YXIga2V5cyA9IE9iamVjdC5rZXlzKHNlbGYpO1xuICAgICAgICBmb3IgKGk9MDsgaTxrZXlzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgaWYgKChrZXlzW2ldLmluZGV4T2YoJ19vbicpID09PSAwKSAmJiBBcnJheS5pc0FycmF5KHNlbGZba2V5c1tpXV0pKSB7XG4gICAgICAgICAgICBzZWxmW2tleXNbaV1dID0gW107XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBMaXN0ZW4gdG8gYSBjdXN0b20gZXZlbnQgYW5kIHJlbW92ZSBpdCBvbmNlIGZpcmVkLlxuICAgICAqIEBwYXJhbSAge1N0cmluZ30gICBldmVudCBFdmVudCBuYW1lLlxuICAgICAqIEBwYXJhbSAge0Z1bmN0aW9ufSBmbiAgICBMaXN0ZW5lciB0byBjYWxsLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gICBpZCAgICAob3B0aW9uYWwpIE9ubHkgbGlzdGVuIHRvIGV2ZW50cyBmb3IgdGhpcyBzb3VuZC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIG9uY2U6IGZ1bmN0aW9uKGV2ZW50LCBmbiwgaWQpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgICAgLy8gU2V0dXAgdGhlIGV2ZW50IGxpc3RlbmVyLlxuICAgICAgc2VsZi5vbihldmVudCwgZm4sIGlkLCAxKTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEVtaXQgYWxsIGV2ZW50cyBvZiBhIHNwZWNpZmljIHR5cGUgYW5kIHBhc3MgdGhlIHNvdW5kIGlkLlxuICAgICAqIEBwYXJhbSAge1N0cmluZ30gZXZlbnQgRXZlbnQgbmFtZS5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkICAgIFNvdW5kIElELlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gbXNnICAgTWVzc2FnZSB0byBnbyB3aXRoIGV2ZW50LlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgX2VtaXQ6IGZ1bmN0aW9uKGV2ZW50LCBpZCwgbXNnKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgZXZlbnRzID0gc2VsZlsnX29uJyArIGV2ZW50XTtcblxuICAgICAgLy8gTG9vcCB0aHJvdWdoIGV2ZW50IHN0b3JlIGFuZCBmaXJlIGFsbCBmdW5jdGlvbnMuXG4gICAgICBmb3IgKHZhciBpPWV2ZW50cy5sZW5ndGgtMTsgaT49MDsgaS0tKSB7XG4gICAgICAgIC8vIE9ubHkgZmlyZSB0aGUgbGlzdGVuZXIgaWYgdGhlIGNvcnJlY3QgSUQgaXMgdXNlZC5cbiAgICAgICAgaWYgKCFldmVudHNbaV0uaWQgfHwgZXZlbnRzW2ldLmlkID09PSBpZCB8fCBldmVudCA9PT0gJ2xvYWQnKSB7XG4gICAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbihmbikge1xuICAgICAgICAgICAgZm4uY2FsbCh0aGlzLCBpZCwgbXNnKTtcbiAgICAgICAgICB9LmJpbmQoc2VsZiwgZXZlbnRzW2ldLmZuKSwgMCk7XG5cbiAgICAgICAgICAvLyBJZiB0aGlzIGV2ZW50IHdhcyBzZXR1cCB3aXRoIGBvbmNlYCwgcmVtb3ZlIGl0LlxuICAgICAgICAgIGlmIChldmVudHNbaV0ub25jZSkge1xuICAgICAgICAgICAgc2VsZi5vZmYoZXZlbnQsIGV2ZW50c1tpXS5mbiwgZXZlbnRzW2ldLmlkKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gUGFzcyB0aGUgZXZlbnQgdHlwZSBpbnRvIGxvYWQgcXVldWUgc28gdGhhdCBpdCBjYW4gY29udGludWUgc3RlcHBpbmcuXG4gICAgICBzZWxmLl9sb2FkUXVldWUoZXZlbnQpO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUXVldWUgb2YgYWN0aW9ucyBpbml0aWF0ZWQgYmVmb3JlIHRoZSBzb3VuZCBoYXMgbG9hZGVkLlxuICAgICAqIFRoZXNlIHdpbGwgYmUgY2FsbGVkIGluIHNlcXVlbmNlLCB3aXRoIHRoZSBuZXh0IG9ubHkgZmlyaW5nXG4gICAgICogYWZ0ZXIgdGhlIHByZXZpb3VzIGhhcyBmaW5pc2hlZCBleGVjdXRpbmcgKGV2ZW4gaWYgYXN5bmMgbGlrZSBwbGF5KS5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIF9sb2FkUXVldWU6IGZ1bmN0aW9uKGV2ZW50KSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIGlmIChzZWxmLl9xdWV1ZS5sZW5ndGggPiAwKSB7XG4gICAgICAgIHZhciB0YXNrID0gc2VsZi5fcXVldWVbMF07XG5cbiAgICAgICAgLy8gUmVtb3ZlIHRoaXMgdGFzayBpZiBhIG1hdGNoaW5nIGV2ZW50IHdhcyBwYXNzZWQuXG4gICAgICAgIGlmICh0YXNrLmV2ZW50ID09PSBldmVudCkge1xuICAgICAgICAgIHNlbGYuX3F1ZXVlLnNoaWZ0KCk7XG4gICAgICAgICAgc2VsZi5fbG9hZFF1ZXVlKCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBSdW4gdGhlIHRhc2sgaWYgbm8gZXZlbnQgdHlwZSBpcyBwYXNzZWQuXG4gICAgICAgIGlmICghZXZlbnQpIHtcbiAgICAgICAgICB0YXNrLmFjdGlvbigpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBGaXJlZCB3aGVuIHBsYXliYWNrIGVuZHMgYXQgdGhlIGVuZCBvZiB0aGUgZHVyYXRpb24uXG4gICAgICogQHBhcmFtICB7U291bmR9IHNvdW5kIFRoZSBzb3VuZCBvYmplY3QgdG8gd29yayB3aXRoLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgX2VuZGVkOiBmdW5jdGlvbihzb3VuZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIHNwcml0ZSA9IHNvdW5kLl9zcHJpdGU7XG5cbiAgICAgIC8vIElmIHdlIGFyZSB1c2luZyBJRSBhbmQgdGhlcmUgd2FzIG5ldHdvcmsgbGF0ZW5jeSB3ZSBtYXkgYmUgY2xpcHBpbmdcbiAgICAgIC8vIGF1ZGlvIGJlZm9yZSBpdCBjb21wbGV0ZXMgcGxheWluZy4gTGV0cyBjaGVjayB0aGUgbm9kZSB0byBtYWtlIHN1cmUgaXRcbiAgICAgIC8vIGJlbGlldmVzIGl0IGhhcyBjb21wbGV0ZWQsIGJlZm9yZSBlbmRpbmcgdGhlIHBsYXliYWNrLlxuICAgICAgaWYgKCFzZWxmLl93ZWJBdWRpbyAmJiBzb3VuZC5fbm9kZSAmJiAhc291bmQuX25vZGUucGF1c2VkICYmICFzb3VuZC5fbm9kZS5lbmRlZCAmJiBzb3VuZC5fbm9kZS5jdXJyZW50VGltZSA8IHNvdW5kLl9zdG9wKSB7XG4gICAgICAgIHNldFRpbWVvdXQoc2VsZi5fZW5kZWQuYmluZChzZWxmLCBzb3VuZCksIDEwMCk7XG4gICAgICAgIHJldHVybiBzZWxmO1xuICAgICAgfVxuXG4gICAgICAvLyBTaG91bGQgdGhpcyBzb3VuZCBsb29wP1xuICAgICAgdmFyIGxvb3AgPSAhIShzb3VuZC5fbG9vcCB8fCBzZWxmLl9zcHJpdGVbc3ByaXRlXVsyXSk7XG5cbiAgICAgIC8vIEZpcmUgdGhlIGVuZGVkIGV2ZW50LlxuICAgICAgc2VsZi5fZW1pdCgnZW5kJywgc291bmQuX2lkKTtcblxuICAgICAgLy8gUmVzdGFydCB0aGUgcGxheWJhY2sgZm9yIEhUTUw1IEF1ZGlvIGxvb3AuXG4gICAgICBpZiAoIXNlbGYuX3dlYkF1ZGlvICYmIGxvb3ApIHtcbiAgICAgICAgc2VsZi5zdG9wKHNvdW5kLl9pZCwgdHJ1ZSkucGxheShzb3VuZC5faWQpO1xuICAgICAgfVxuXG4gICAgICAvLyBSZXN0YXJ0IHRoaXMgdGltZXIgaWYgb24gYSBXZWIgQXVkaW8gbG9vcC5cbiAgICAgIGlmIChzZWxmLl93ZWJBdWRpbyAmJiBsb29wKSB7XG4gICAgICAgIHNlbGYuX2VtaXQoJ3BsYXknLCBzb3VuZC5faWQpO1xuICAgICAgICBzb3VuZC5fc2VlayA9IHNvdW5kLl9zdGFydCB8fCAwO1xuICAgICAgICBzb3VuZC5fcmF0ZVNlZWsgPSAwO1xuICAgICAgICBzb3VuZC5fcGxheVN0YXJ0ID0gSG93bGVyLmN0eC5jdXJyZW50VGltZTtcblxuICAgICAgICB2YXIgdGltZW91dCA9ICgoc291bmQuX3N0b3AgLSBzb3VuZC5fc3RhcnQpICogMTAwMCkgLyBNYXRoLmFicyhzb3VuZC5fcmF0ZSk7XG4gICAgICAgIHNlbGYuX2VuZFRpbWVyc1tzb3VuZC5faWRdID0gc2V0VGltZW91dChzZWxmLl9lbmRlZC5iaW5kKHNlbGYsIHNvdW5kKSwgdGltZW91dCk7XG4gICAgICB9XG5cbiAgICAgIC8vIE1hcmsgdGhlIG5vZGUgYXMgcGF1c2VkLlxuICAgICAgaWYgKHNlbGYuX3dlYkF1ZGlvICYmICFsb29wKSB7XG4gICAgICAgIHNvdW5kLl9wYXVzZWQgPSB0cnVlO1xuICAgICAgICBzb3VuZC5fZW5kZWQgPSB0cnVlO1xuICAgICAgICBzb3VuZC5fc2VlayA9IHNvdW5kLl9zdGFydCB8fCAwO1xuICAgICAgICBzb3VuZC5fcmF0ZVNlZWsgPSAwO1xuICAgICAgICBzZWxmLl9jbGVhclRpbWVyKHNvdW5kLl9pZCk7XG5cbiAgICAgICAgLy8gQ2xlYW4gdXAgdGhlIGJ1ZmZlciBzb3VyY2UuXG4gICAgICAgIHNlbGYuX2NsZWFuQnVmZmVyKHNvdW5kLl9ub2RlKTtcblxuICAgICAgICAvLyBBdHRlbXB0IHRvIGF1dG8tc3VzcGVuZCBBdWRpb0NvbnRleHQgaWYgbm8gc291bmRzIGFyZSBzdGlsbCBwbGF5aW5nLlxuICAgICAgICBIb3dsZXIuX2F1dG9TdXNwZW5kKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIFdoZW4gdXNpbmcgYSBzcHJpdGUsIGVuZCB0aGUgdHJhY2suXG4gICAgICBpZiAoIXNlbGYuX3dlYkF1ZGlvICYmICFsb29wKSB7XG4gICAgICAgIHNlbGYuc3RvcChzb3VuZC5faWQsIHRydWUpO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQ2xlYXIgdGhlIGVuZCB0aW1lciBmb3IgYSBzb3VuZCBwbGF5YmFjay5cbiAgICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkIFRoZSBzb3VuZCBJRC5cbiAgICAgKiBAcmV0dXJuIHtIb3dsfVxuICAgICAqL1xuICAgIF9jbGVhclRpbWVyOiBmdW5jdGlvbihpZCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICBpZiAoc2VsZi5fZW5kVGltZXJzW2lkXSkge1xuICAgICAgICAvLyBDbGVhciB0aGUgdGltZW91dCBvciByZW1vdmUgdGhlIGVuZGVkIGxpc3RlbmVyLlxuICAgICAgICBpZiAodHlwZW9mIHNlbGYuX2VuZFRpbWVyc1tpZF0gIT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQoc2VsZi5fZW5kVGltZXJzW2lkXSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdmFyIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKGlkKTtcbiAgICAgICAgICBpZiAoc291bmQgJiYgc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgIHNvdW5kLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2VuZGVkJywgc2VsZi5fZW5kVGltZXJzW2lkXSwgZmFsc2UpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGRlbGV0ZSBzZWxmLl9lbmRUaW1lcnNbaWRdO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogUmV0dXJuIHRoZSBzb3VuZCBpZGVudGlmaWVkIGJ5IHRoaXMgSUQsIG9yIHJldHVybiBudWxsLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgU291bmQgSURcbiAgICAgKiBAcmV0dXJuIHtPYmplY3R9ICAgIFNvdW5kIG9iamVjdCBvciBudWxsLlxuICAgICAqL1xuICAgIF9zb3VuZEJ5SWQ6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIExvb3AgdGhyb3VnaCBhbGwgc291bmRzIGFuZCBmaW5kIHRoZSBvbmUgd2l0aCB0aGlzIElELlxuICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX3NvdW5kcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoaWQgPT09IHNlbGYuX3NvdW5kc1tpXS5faWQpIHtcbiAgICAgICAgICByZXR1cm4gc2VsZi5fc291bmRzW2ldO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBudWxsO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBSZXR1cm4gYW4gaW5hY3RpdmUgc291bmQgZnJvbSB0aGUgcG9vbCBvciBjcmVhdGUgYSBuZXcgb25lLlxuICAgICAqIEByZXR1cm4ge1NvdW5kfSBTb3VuZCBwbGF5YmFjayBvYmplY3QuXG4gICAgICovXG4gICAgX2luYWN0aXZlU291bmQ6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICBzZWxmLl9kcmFpbigpO1xuXG4gICAgICAvLyBGaW5kIHRoZSBmaXJzdCBpbmFjdGl2ZSBub2RlIHRvIHJlY3ljbGUuXG4gICAgICBmb3IgKHZhciBpPTA7IGk8c2VsZi5fc291bmRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGlmIChzZWxmLl9zb3VuZHNbaV0uX2VuZGVkKSB7XG4gICAgICAgICAgcmV0dXJuIHNlbGYuX3NvdW5kc1tpXS5yZXNldCgpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIElmIG5vIGluYWN0aXZlIG5vZGUgd2FzIGZvdW5kLCBjcmVhdGUgYSBuZXcgb25lLlxuICAgICAgcmV0dXJuIG5ldyBTb3VuZChzZWxmKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogRHJhaW4gZXhjZXNzIGluYWN0aXZlIHNvdW5kcyBmcm9tIHRoZSBwb29sLlxuICAgICAqL1xuICAgIF9kcmFpbjogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgbGltaXQgPSBzZWxmLl9wb29sO1xuICAgICAgdmFyIGNudCA9IDA7XG4gICAgICB2YXIgaSA9IDA7XG5cbiAgICAgIC8vIElmIHRoZXJlIGFyZSBsZXNzIHNvdW5kcyB0aGFuIHRoZSBtYXggcG9vbCBzaXplLCB3ZSBhcmUgZG9uZS5cbiAgICAgIGlmIChzZWxmLl9zb3VuZHMubGVuZ3RoIDwgbGltaXQpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICAvLyBDb3VudCB0aGUgbnVtYmVyIG9mIGluYWN0aXZlIHNvdW5kcy5cbiAgICAgIGZvciAoaT0wOyBpPHNlbGYuX3NvdW5kcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoc2VsZi5fc291bmRzW2ldLl9lbmRlZCkge1xuICAgICAgICAgIGNudCsrO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFJlbW92ZSBleGNlc3MgaW5hY3RpdmUgc291bmRzLCBnb2luZyBpbiByZXZlcnNlIG9yZGVyLlxuICAgICAgZm9yIChpPXNlbGYuX3NvdW5kcy5sZW5ndGggLSAxOyBpPj0wOyBpLS0pIHtcbiAgICAgICAgaWYgKGNudCA8PSBsaW1pdCkge1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChzZWxmLl9zb3VuZHNbaV0uX2VuZGVkKSB7XG4gICAgICAgICAgLy8gRGlzY29ubmVjdCB0aGUgYXVkaW8gc291cmNlIHdoZW4gdXNpbmcgV2ViIEF1ZGlvLlxuICAgICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbyAmJiBzZWxmLl9zb3VuZHNbaV0uX25vZGUpIHtcbiAgICAgICAgICAgIHNlbGYuX3NvdW5kc1tpXS5fbm9kZS5kaXNjb25uZWN0KDApO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIFJlbW92ZSBzb3VuZHMgdW50aWwgd2UgaGF2ZSB0aGUgcG9vbCBzaXplLlxuICAgICAgICAgIHNlbGYuX3NvdW5kcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgICAgY250LS07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogR2V0IGFsbCBJRCdzIGZyb20gdGhlIHNvdW5kcyBwb29sLlxuICAgICAqIEBwYXJhbSAge051bWJlcn0gaWQgT25seSByZXR1cm4gb25lIElEIGlmIG9uZSBpcyBwYXNzZWQuXG4gICAgICogQHJldHVybiB7QXJyYXl9ICAgIEFycmF5IG9mIElEcy5cbiAgICAgKi9cbiAgICBfZ2V0U291bmRJZHM6IGZ1bmN0aW9uKGlkKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIGlmICh0eXBlb2YgaWQgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHZhciBpZHMgPSBbXTtcbiAgICAgICAgZm9yICh2YXIgaT0wOyBpPHNlbGYuX3NvdW5kcy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgIGlkcy5wdXNoKHNlbGYuX3NvdW5kc1tpXS5faWQpO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGlkcztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHJldHVybiBbaWRdO1xuICAgICAgfVxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBMb2FkIHRoZSBzb3VuZCBiYWNrIGludG8gdGhlIGJ1ZmZlciBzb3VyY2UuXG4gICAgICogQHBhcmFtICB7U291bmR9IHNvdW5kIFRoZSBzb3VuZCBvYmplY3QgdG8gd29yayB3aXRoLlxuICAgICAqIEByZXR1cm4ge0hvd2x9XG4gICAgICovXG4gICAgX3JlZnJlc2hCdWZmZXI6IGZ1bmN0aW9uKHNvdW5kKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIFNldHVwIHRoZSBidWZmZXIgc291cmNlIGZvciBwbGF5YmFjay5cbiAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZSA9IEhvd2xlci5jdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UuYnVmZmVyID0gY2FjaGVbc2VsZi5fc3JjXTtcblxuICAgICAgLy8gQ29ubmVjdCB0byB0aGUgY29ycmVjdCBub2RlLlxuICAgICAgaWYgKHNvdW5kLl9wYW5uZXIpIHtcbiAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmNvbm5lY3Qoc291bmQuX3Bhbm5lcik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UuY29ubmVjdChzb3VuZC5fbm9kZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIFNldHVwIGxvb3BpbmcgYW5kIHBsYXliYWNrIHJhdGUuXG4gICAgICBzb3VuZC5fbm9kZS5idWZmZXJTb3VyY2UubG9vcCA9IHNvdW5kLl9sb29wO1xuICAgICAgaWYgKHNvdW5kLl9sb29wKSB7XG4gICAgICAgIHNvdW5kLl9ub2RlLmJ1ZmZlclNvdXJjZS5sb29wU3RhcnQgPSBzb3VuZC5fc3RhcnQgfHwgMDtcbiAgICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLmxvb3BFbmQgPSBzb3VuZC5fc3RvcCB8fCAwO1xuICAgICAgfVxuICAgICAgc291bmQuX25vZGUuYnVmZmVyU291cmNlLnBsYXliYWNrUmF0ZS5zZXRWYWx1ZUF0VGltZShzb3VuZC5fcmF0ZSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBQcmV2ZW50IG1lbW9yeSBsZWFrcyBieSBjbGVhbmluZyB1cCB0aGUgYnVmZmVyIHNvdXJjZSBhZnRlciBwbGF5YmFjay5cbiAgICAgKiBAcGFyYW0gIHtPYmplY3R9IG5vZGUgU291bmQncyBhdWRpbyBub2RlIGNvbnRhaW5pbmcgdGhlIGJ1ZmZlciBzb3VyY2UuXG4gICAgICogQHJldHVybiB7SG93bH1cbiAgICAgKi9cbiAgICBfY2xlYW5CdWZmZXI6IGZ1bmN0aW9uKG5vZGUpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBpc0lPUyA9IEhvd2xlci5fbmF2aWdhdG9yICYmIEhvd2xlci5fbmF2aWdhdG9yLnZlbmRvci5pbmRleE9mKCdBcHBsZScpID49IDA7XG5cbiAgICAgIGlmICghbm9kZS5idWZmZXJTb3VyY2UpIHtcbiAgICAgICAgcmV0dXJuIHNlbGY7XG4gICAgICB9XG5cbiAgICAgIGlmIChIb3dsZXIuX3NjcmF0Y2hCdWZmZXIgJiYgbm9kZS5idWZmZXJTb3VyY2UpIHtcbiAgICAgICAgbm9kZS5idWZmZXJTb3VyY2Uub25lbmRlZCA9IG51bGw7XG4gICAgICAgIG5vZGUuYnVmZmVyU291cmNlLmRpc2Nvbm5lY3QoMCk7XG4gICAgICAgIGlmIChpc0lPUykge1xuICAgICAgICAgIHRyeSB7IG5vZGUuYnVmZmVyU291cmNlLmJ1ZmZlciA9IEhvd2xlci5fc2NyYXRjaEJ1ZmZlcjsgfSBjYXRjaChlKSB7fVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBub2RlLmJ1ZmZlclNvdXJjZSA9IG51bGw7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBTZXQgdGhlIHNvdXJjZSB0byBhIDAtc2Vjb25kIHNpbGVuY2UgdG8gc3RvcCBhbnkgZG93bmxvYWRpbmcgKGV4Y2VwdCBpbiBJRSkuXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBub2RlIEF1ZGlvIG5vZGUgdG8gY2xlYXIuXG4gICAgICovXG4gICAgX2NsZWFyU291bmQ6IGZ1bmN0aW9uKG5vZGUpIHtcbiAgICAgIHZhciBjaGVja0lFID0gL01TSUUgfFRyaWRlbnRcXC8vLnRlc3QoSG93bGVyLl9uYXZpZ2F0b3IgJiYgSG93bGVyLl9uYXZpZ2F0b3IudXNlckFnZW50KTtcbiAgICAgIGlmICghY2hlY2tJRSkge1xuICAgICAgICBub2RlLnNyYyA9ICdkYXRhOmF1ZGlvL3dhdjtiYXNlNjQsVWtsR1JpZ0FBQUJYUVZaRlptMTBJQklBQUFBQkFBRUFSS3dBQUloWUFRQUNBQkFBQUFCa1lYUmhBZ0FBQUFFQSc7XG4gICAgICB9XG4gICAgfVxuICB9O1xuXG4gIC8qKiBTaW5nbGUgU291bmQgTWV0aG9kcyAqKi9cbiAgLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cblxuICAvKipcbiAgICogU2V0dXAgdGhlIHNvdW5kIG9iamVjdCwgd2hpY2ggZWFjaCBub2RlIGF0dGFjaGVkIHRvIGEgSG93bCBncm91cCBpcyBjb250YWluZWQgaW4uXG4gICAqIEBwYXJhbSB7T2JqZWN0fSBob3dsIFRoZSBIb3dsIHBhcmVudCBncm91cC5cbiAgICovXG4gIHZhciBTb3VuZCA9IGZ1bmN0aW9uKGhvd2wpIHtcbiAgICB0aGlzLl9wYXJlbnQgPSBob3dsO1xuICAgIHRoaXMuaW5pdCgpO1xuICB9O1xuICBTb3VuZC5wcm90b3R5cGUgPSB7XG4gICAgLyoqXG4gICAgICogSW5pdGlhbGl6ZSBhIG5ldyBTb3VuZCBvYmplY3QuXG4gICAgICogQHJldHVybiB7U291bmR9XG4gICAgICovXG4gICAgaW5pdDogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuXG4gICAgICAvLyBTZXR1cCB0aGUgZGVmYXVsdCBwYXJhbWV0ZXJzLlxuICAgICAgc2VsZi5fbXV0ZWQgPSBwYXJlbnQuX211dGVkO1xuICAgICAgc2VsZi5fbG9vcCA9IHBhcmVudC5fbG9vcDtcbiAgICAgIHNlbGYuX3ZvbHVtZSA9IHBhcmVudC5fdm9sdW1lO1xuICAgICAgc2VsZi5fcmF0ZSA9IHBhcmVudC5fcmF0ZTtcbiAgICAgIHNlbGYuX3NlZWsgPSAwO1xuICAgICAgc2VsZi5fcGF1c2VkID0gdHJ1ZTtcbiAgICAgIHNlbGYuX2VuZGVkID0gdHJ1ZTtcbiAgICAgIHNlbGYuX3Nwcml0ZSA9ICdfX2RlZmF1bHQnO1xuXG4gICAgICAvLyBHZW5lcmF0ZSBhIHVuaXF1ZSBJRCBmb3IgdGhpcyBzb3VuZC5cbiAgICAgIHNlbGYuX2lkID0gKytIb3dsZXIuX2NvdW50ZXI7XG5cbiAgICAgIC8vIEFkZCBpdHNlbGYgdG8gdGhlIHBhcmVudCdzIHBvb2wuXG4gICAgICBwYXJlbnQuX3NvdW5kcy5wdXNoKHNlbGYpO1xuXG4gICAgICAvLyBDcmVhdGUgdGhlIG5ldyBub2RlLlxuICAgICAgc2VsZi5jcmVhdGUoKTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIENyZWF0ZSBhbmQgc2V0dXAgYSBuZXcgc291bmQgb2JqZWN0LCB3aGV0aGVyIEhUTUw1IEF1ZGlvIG9yIFdlYiBBdWRpby5cbiAgICAgKiBAcmV0dXJuIHtTb3VuZH1cbiAgICAgKi9cbiAgICBjcmVhdGU6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIHBhcmVudCA9IHNlbGYuX3BhcmVudDtcbiAgICAgIHZhciB2b2x1bWUgPSAoSG93bGVyLl9tdXRlZCB8fCBzZWxmLl9tdXRlZCB8fCBzZWxmLl9wYXJlbnQuX211dGVkKSA/IDAgOiBzZWxmLl92b2x1bWU7XG5cbiAgICAgIGlmIChwYXJlbnQuX3dlYkF1ZGlvKSB7XG4gICAgICAgIC8vIENyZWF0ZSB0aGUgZ2FpbiBub2RlIGZvciBjb250cm9sbGluZyB2b2x1bWUgKHRoZSBzb3VyY2Ugd2lsbCBjb25uZWN0IHRvIHRoaXMpLlxuICAgICAgICBzZWxmLl9ub2RlID0gKHR5cGVvZiBIb3dsZXIuY3R4LmNyZWF0ZUdhaW4gPT09ICd1bmRlZmluZWQnKSA/IEhvd2xlci5jdHguY3JlYXRlR2Fpbk5vZGUoKSA6IEhvd2xlci5jdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzZWxmLl9ub2RlLmdhaW4uc2V0VmFsdWVBdFRpbWUodm9sdW1lLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgc2VsZi5fbm9kZS5wYXVzZWQgPSB0cnVlO1xuICAgICAgICBzZWxmLl9ub2RlLmNvbm5lY3QoSG93bGVyLm1hc3RlckdhaW4pO1xuICAgICAgfSBlbHNlIGlmICghSG93bGVyLm5vQXVkaW8pIHtcbiAgICAgICAgLy8gR2V0IGFuIHVubG9ja2VkIEF1ZGlvIG9iamVjdCBmcm9tIHRoZSBwb29sLlxuICAgICAgICBzZWxmLl9ub2RlID0gSG93bGVyLl9vYnRhaW5IdG1sNUF1ZGlvKCk7XG5cbiAgICAgICAgLy8gTGlzdGVuIGZvciBlcnJvcnMgKGh0dHA6Ly9kZXYudzMub3JnL2h0bWw1L3NwZWMtYXV0aG9yLXZpZXcvc3BlYy5odG1sI21lZGlhZXJyb3IpLlxuICAgICAgICBzZWxmLl9lcnJvckZuID0gc2VsZi5fZXJyb3JMaXN0ZW5lci5iaW5kKHNlbGYpO1xuICAgICAgICBzZWxmLl9ub2RlLmFkZEV2ZW50TGlzdGVuZXIoJ2Vycm9yJywgc2VsZi5fZXJyb3JGbiwgZmFsc2UpO1xuXG4gICAgICAgIC8vIExpc3RlbiBmb3IgJ2NhbnBsYXl0aHJvdWdoJyBldmVudCB0byBsZXQgdXMga25vdyB0aGUgc291bmQgaXMgcmVhZHkuXG4gICAgICAgIHNlbGYuX2xvYWRGbiA9IHNlbGYuX2xvYWRMaXN0ZW5lci5iaW5kKHNlbGYpO1xuICAgICAgICBzZWxmLl9ub2RlLmFkZEV2ZW50TGlzdGVuZXIoSG93bGVyLl9jYW5QbGF5RXZlbnQsIHNlbGYuX2xvYWRGbiwgZmFsc2UpO1xuXG4gICAgICAgIC8vIExpc3RlbiBmb3IgdGhlICdlbmRlZCcgZXZlbnQgb24gdGhlIHNvdW5kIHRvIGFjY291bnQgZm9yIGVkZ2UtY2FzZSB3aGVyZVxuICAgICAgICAvLyBhIGZpbml0ZSBzb3VuZCBoYXMgYSBkdXJhdGlvbiBvZiBJbmZpbml0eS5cbiAgICAgICAgc2VsZi5fZW5kRm4gPSBzZWxmLl9lbmRMaXN0ZW5lci5iaW5kKHNlbGYpO1xuICAgICAgICBzZWxmLl9ub2RlLmFkZEV2ZW50TGlzdGVuZXIoJ2VuZGVkJywgc2VsZi5fZW5kRm4sIGZhbHNlKTtcblxuICAgICAgICAvLyBTZXR1cCB0aGUgbmV3IGF1ZGlvIG5vZGUuXG4gICAgICAgIHNlbGYuX25vZGUuc3JjID0gcGFyZW50Ll9zcmM7XG4gICAgICAgIHNlbGYuX25vZGUucHJlbG9hZCA9IHBhcmVudC5fcHJlbG9hZCA9PT0gdHJ1ZSA/ICdhdXRvJyA6IHBhcmVudC5fcHJlbG9hZDtcbiAgICAgICAgc2VsZi5fbm9kZS52b2x1bWUgPSB2b2x1bWUgKiBIb3dsZXIudm9sdW1lKCk7XG5cbiAgICAgICAgLy8gQmVnaW4gbG9hZGluZyB0aGUgc291cmNlLlxuICAgICAgICBzZWxmLl9ub2RlLmxvYWQoKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIFJlc2V0IHRoZSBwYXJhbWV0ZXJzIG9mIHRoaXMgc291bmQgdG8gdGhlIG9yaWdpbmFsIHN0YXRlIChmb3IgcmVjeWNsZSkuXG4gICAgICogQHJldHVybiB7U291bmR9XG4gICAgICovXG4gICAgcmVzZXQ6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIHBhcmVudCA9IHNlbGYuX3BhcmVudDtcblxuICAgICAgLy8gUmVzZXQgYWxsIG9mIHRoZSBwYXJhbWV0ZXJzIG9mIHRoaXMgc291bmQuXG4gICAgICBzZWxmLl9tdXRlZCA9IHBhcmVudC5fbXV0ZWQ7XG4gICAgICBzZWxmLl9sb29wID0gcGFyZW50Ll9sb29wO1xuICAgICAgc2VsZi5fdm9sdW1lID0gcGFyZW50Ll92b2x1bWU7XG4gICAgICBzZWxmLl9yYXRlID0gcGFyZW50Ll9yYXRlO1xuICAgICAgc2VsZi5fc2VlayA9IDA7XG4gICAgICBzZWxmLl9yYXRlU2VlayA9IDA7XG4gICAgICBzZWxmLl9wYXVzZWQgPSB0cnVlO1xuICAgICAgc2VsZi5fZW5kZWQgPSB0cnVlO1xuICAgICAgc2VsZi5fc3ByaXRlID0gJ19fZGVmYXVsdCc7XG5cbiAgICAgIC8vIEdlbmVyYXRlIGEgbmV3IElEIHNvIHRoYXQgaXQgaXNuJ3QgY29uZnVzZWQgd2l0aCB0aGUgcHJldmlvdXMgc291bmQuXG4gICAgICBzZWxmLl9pZCA9ICsrSG93bGVyLl9jb3VudGVyO1xuXG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogSFRNTDUgQXVkaW8gZXJyb3IgbGlzdGVuZXIgY2FsbGJhY2suXG4gICAgICovXG4gICAgX2Vycm9yTGlzdGVuZXI6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgICAvLyBGaXJlIGFuIGVycm9yIGV2ZW50IGFuZCBwYXNzIGJhY2sgdGhlIGNvZGUuXG4gICAgICBzZWxmLl9wYXJlbnQuX2VtaXQoJ2xvYWRlcnJvcicsIHNlbGYuX2lkLCBzZWxmLl9ub2RlLmVycm9yID8gc2VsZi5fbm9kZS5lcnJvci5jb2RlIDogMCk7XG5cbiAgICAgIC8vIENsZWFyIHRoZSBldmVudCBsaXN0ZW5lci5cbiAgICAgIHNlbGYuX25vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcignZXJyb3InLCBzZWxmLl9lcnJvckZuLCBmYWxzZSk7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEhUTUw1IEF1ZGlvIGNhbnBsYXl0aHJvdWdoIGxpc3RlbmVyIGNhbGxiYWNrLlxuICAgICAqL1xuICAgIF9sb2FkTGlzdGVuZXI6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgICAgdmFyIHBhcmVudCA9IHNlbGYuX3BhcmVudDtcblxuICAgICAgLy8gUm91bmQgdXAgdGhlIGR1cmF0aW9uIHRvIGFjY291bnQgZm9yIHRoZSBsb3dlciBwcmVjaXNpb24gaW4gSFRNTDUgQXVkaW8uXG4gICAgICBwYXJlbnQuX2R1cmF0aW9uID0gTWF0aC5jZWlsKHNlbGYuX25vZGUuZHVyYXRpb24gKiAxMCkgLyAxMDtcblxuICAgICAgLy8gU2V0dXAgYSBzcHJpdGUgaWYgbm9uZSBpcyBkZWZpbmVkLlxuICAgICAgaWYgKE9iamVjdC5rZXlzKHBhcmVudC5fc3ByaXRlKS5sZW5ndGggPT09IDApIHtcbiAgICAgICAgcGFyZW50Ll9zcHJpdGUgPSB7X19kZWZhdWx0OiBbMCwgcGFyZW50Ll9kdXJhdGlvbiAqIDEwMDBdfTtcbiAgICAgIH1cblxuICAgICAgaWYgKHBhcmVudC5fc3RhdGUgIT09ICdsb2FkZWQnKSB7XG4gICAgICAgIHBhcmVudC5fc3RhdGUgPSAnbG9hZGVkJztcbiAgICAgICAgcGFyZW50Ll9lbWl0KCdsb2FkJyk7XG4gICAgICAgIHBhcmVudC5fbG9hZFF1ZXVlKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIENsZWFyIHRoZSBldmVudCBsaXN0ZW5lci5cbiAgICAgIHNlbGYuX25vZGUucmVtb3ZlRXZlbnRMaXN0ZW5lcihIb3dsZXIuX2NhblBsYXlFdmVudCwgc2VsZi5fbG9hZEZuLCBmYWxzZSk7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIEhUTUw1IEF1ZGlvIGVuZGVkIGxpc3RlbmVyIGNhbGxiYWNrLlxuICAgICAqL1xuICAgIF9lbmRMaXN0ZW5lcjogZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuXG4gICAgICAvLyBPbmx5IGhhbmRsZSB0aGUgYGVuZGVkYGAgZXZlbnQgaWYgdGhlIGR1cmF0aW9uIGlzIEluZmluaXR5LlxuICAgICAgaWYgKHBhcmVudC5fZHVyYXRpb24gPT09IEluZmluaXR5KSB7XG4gICAgICAgIC8vIFVwZGF0ZSB0aGUgcGFyZW50IGR1cmF0aW9uIHRvIG1hdGNoIHRoZSByZWFsIGF1ZGlvIGR1cmF0aW9uLlxuICAgICAgICAvLyBSb3VuZCB1cCB0aGUgZHVyYXRpb24gdG8gYWNjb3VudCBmb3IgdGhlIGxvd2VyIHByZWNpc2lvbiBpbiBIVE1MNSBBdWRpby5cbiAgICAgICAgcGFyZW50Ll9kdXJhdGlvbiA9IE1hdGguY2VpbChzZWxmLl9ub2RlLmR1cmF0aW9uICogMTApIC8gMTA7XG5cbiAgICAgICAgLy8gVXBkYXRlIHRoZSBzcHJpdGUgdGhhdCBjb3JyZXNwb25kcyB0byB0aGUgcmVhbCBkdXJhdGlvbi5cbiAgICAgICAgaWYgKHBhcmVudC5fc3ByaXRlLl9fZGVmYXVsdFsxXSA9PT0gSW5maW5pdHkpIHtcbiAgICAgICAgICBwYXJlbnQuX3Nwcml0ZS5fX2RlZmF1bHRbMV0gPSBwYXJlbnQuX2R1cmF0aW9uICogMTAwMDtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFJ1biB0aGUgcmVndWxhciBlbmRlZCBtZXRob2QuXG4gICAgICAgIHBhcmVudC5fZW5kZWQoc2VsZik7XG4gICAgICB9XG5cbiAgICAgIC8vIENsZWFyIHRoZSBldmVudCBsaXN0ZW5lciBzaW5jZSB0aGUgZHVyYXRpb24gaXMgbm93IGNvcnJlY3QuXG4gICAgICBzZWxmLl9ub2RlLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2VuZGVkJywgc2VsZi5fZW5kRm4sIGZhbHNlKTtcbiAgICB9XG4gIH07XG5cbiAgLyoqIEhlbHBlciBNZXRob2RzICoqL1xuICAvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuXG4gIHZhciBjYWNoZSA9IHt9O1xuXG4gIC8qKlxuICAgKiBCdWZmZXIgYSBzb3VuZCBmcm9tIFVSTCwgRGF0YSBVUkkgb3IgY2FjaGUgYW5kIGRlY29kZSB0byBhdWRpbyBzb3VyY2UgKFdlYiBBdWRpbyBBUEkpLlxuICAgKiBAcGFyYW0gIHtIb3dsfSBzZWxmXG4gICAqL1xuICB2YXIgbG9hZEJ1ZmZlciA9IGZ1bmN0aW9uKHNlbGYpIHtcbiAgICB2YXIgdXJsID0gc2VsZi5fc3JjO1xuXG4gICAgLy8gQ2hlY2sgaWYgdGhlIGJ1ZmZlciBoYXMgYWxyZWFkeSBiZWVuIGNhY2hlZCBhbmQgdXNlIGl0IGluc3RlYWQuXG4gICAgaWYgKGNhY2hlW3VybF0pIHtcbiAgICAgIC8vIFNldCB0aGUgZHVyYXRpb24gZnJvbSB0aGUgY2FjaGUuXG4gICAgICBzZWxmLl9kdXJhdGlvbiA9IGNhY2hlW3VybF0uZHVyYXRpb247XG5cbiAgICAgIC8vIExvYWQgdGhlIHNvdW5kIGludG8gdGhpcyBIb3dsLlxuICAgICAgbG9hZFNvdW5kKHNlbGYpO1xuXG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKC9eZGF0YTpbXjtdKztiYXNlNjQsLy50ZXN0KHVybCkpIHtcbiAgICAgIC8vIERlY29kZSB0aGUgYmFzZTY0IGRhdGEgVVJJIHdpdGhvdXQgWEhSLCBzaW5jZSBzb21lIGJyb3dzZXJzIGRvbid0IHN1cHBvcnQgaXQuXG4gICAgICB2YXIgZGF0YSA9IGF0b2IodXJsLnNwbGl0KCcsJylbMV0pO1xuICAgICAgdmFyIGRhdGFWaWV3ID0gbmV3IFVpbnQ4QXJyYXkoZGF0YS5sZW5ndGgpO1xuICAgICAgZm9yICh2YXIgaT0wOyBpPGRhdGEubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgZGF0YVZpZXdbaV0gPSBkYXRhLmNoYXJDb2RlQXQoaSk7XG4gICAgICB9XG5cbiAgICAgIGRlY29kZUF1ZGlvRGF0YShkYXRhVmlldy5idWZmZXIsIHNlbGYpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBMb2FkIHRoZSBidWZmZXIgZnJvbSB0aGUgVVJMLlxuICAgICAgdmFyIHhociA9IG5ldyBYTUxIdHRwUmVxdWVzdCgpO1xuICAgICAgeGhyLm9wZW4oc2VsZi5feGhyLm1ldGhvZCwgdXJsLCB0cnVlKTtcbiAgICAgIHhoci53aXRoQ3JlZGVudGlhbHMgPSBzZWxmLl94aHIud2l0aENyZWRlbnRpYWxzO1xuICAgICAgeGhyLnJlc3BvbnNlVHlwZSA9ICdhcnJheWJ1ZmZlcic7XG5cbiAgICAgIC8vIEFwcGx5IGFueSBjdXN0b20gaGVhZGVycyB0byB0aGUgcmVxdWVzdC5cbiAgICAgIGlmIChzZWxmLl94aHIuaGVhZGVycykge1xuICAgICAgICBPYmplY3Qua2V5cyhzZWxmLl94aHIuaGVhZGVycykuZm9yRWFjaChmdW5jdGlvbihrZXkpIHtcbiAgICAgICAgICB4aHIuc2V0UmVxdWVzdEhlYWRlcihrZXksIHNlbGYuX3hoci5oZWFkZXJzW2tleV0pO1xuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgeGhyLm9ubG9hZCA9IGZ1bmN0aW9uKCkge1xuICAgICAgICAvLyBNYWtlIHN1cmUgd2UgZ2V0IGEgc3VjY2Vzc2Z1bCByZXNwb25zZSBiYWNrLlxuICAgICAgICB2YXIgY29kZSA9ICh4aHIuc3RhdHVzICsgJycpWzBdO1xuICAgICAgICBpZiAoY29kZSAhPT0gJzAnICYmIGNvZGUgIT09ICcyJyAmJiBjb2RlICE9PSAnMycpIHtcbiAgICAgICAgICBzZWxmLl9lbWl0KCdsb2FkZXJyb3InLCBudWxsLCAnRmFpbGVkIGxvYWRpbmcgYXVkaW8gZmlsZSB3aXRoIHN0YXR1czogJyArIHhoci5zdGF0dXMgKyAnLicpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGRlY29kZUF1ZGlvRGF0YSh4aHIucmVzcG9uc2UsIHNlbGYpO1xuICAgICAgfTtcbiAgICAgIHhoci5vbmVycm9yID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIC8vIElmIHRoZXJlIGlzIGFuIGVycm9yLCBzd2l0Y2ggdG8gSFRNTDUgQXVkaW8uXG4gICAgICAgIGlmIChzZWxmLl93ZWJBdWRpbykge1xuICAgICAgICAgIHNlbGYuX2h0bWw1ID0gdHJ1ZTtcbiAgICAgICAgICBzZWxmLl93ZWJBdWRpbyA9IGZhbHNlO1xuICAgICAgICAgIHNlbGYuX3NvdW5kcyA9IFtdO1xuICAgICAgICAgIGRlbGV0ZSBjYWNoZVt1cmxdO1xuICAgICAgICAgIHNlbGYubG9hZCgpO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc2FmZVhoclNlbmQoeGhyKTtcbiAgICB9XG4gIH07XG5cbiAgLyoqXG4gICAqIFNlbmQgdGhlIFhIUiByZXF1ZXN0IHdyYXBwZWQgaW4gYSB0cnkvY2F0Y2guXG4gICAqIEBwYXJhbSAge09iamVjdH0geGhyIFhIUiB0byBzZW5kLlxuICAgKi9cbiAgdmFyIHNhZmVYaHJTZW5kID0gZnVuY3Rpb24oeGhyKSB7XG4gICAgdHJ5IHtcbiAgICAgIHhoci5zZW5kKCk7XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgeGhyLm9uZXJyb3IoKTtcbiAgICB9XG4gIH07XG5cbiAgLyoqXG4gICAqIERlY29kZSBhdWRpbyBkYXRhIGZyb20gYW4gYXJyYXkgYnVmZmVyLlxuICAgKiBAcGFyYW0gIHtBcnJheUJ1ZmZlcn0gYXJyYXlidWZmZXIgVGhlIGF1ZGlvIGRhdGEuXG4gICAqIEBwYXJhbSAge0hvd2x9ICAgICAgICBzZWxmXG4gICAqL1xuICB2YXIgZGVjb2RlQXVkaW9EYXRhID0gZnVuY3Rpb24oYXJyYXlidWZmZXIsIHNlbGYpIHtcbiAgICAvLyBGaXJlIGEgbG9hZCBlcnJvciBpZiBzb21ldGhpbmcgYnJva2UuXG4gICAgdmFyIGVycm9yID0gZnVuY3Rpb24oKSB7XG4gICAgICBzZWxmLl9lbWl0KCdsb2FkZXJyb3InLCBudWxsLCAnRGVjb2RpbmcgYXVkaW8gZGF0YSBmYWlsZWQuJyk7XG4gICAgfTtcblxuICAgIC8vIExvYWQgdGhlIHNvdW5kIG9uIHN1Y2Nlc3MuXG4gICAgdmFyIHN1Y2Nlc3MgPSBmdW5jdGlvbihidWZmZXIpIHtcbiAgICAgIGlmIChidWZmZXIgJiYgc2VsZi5fc291bmRzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY2FjaGVbc2VsZi5fc3JjXSA9IGJ1ZmZlcjtcbiAgICAgICAgbG9hZFNvdW5kKHNlbGYsIGJ1ZmZlcik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBlcnJvcigpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICAvLyBEZWNvZGUgdGhlIGJ1ZmZlciBpbnRvIGFuIGF1ZGlvIHNvdXJjZS5cbiAgICBpZiAodHlwZW9mIFByb21pc2UgIT09ICd1bmRlZmluZWQnICYmIEhvd2xlci5jdHguZGVjb2RlQXVkaW9EYXRhLmxlbmd0aCA9PT0gMSkge1xuICAgICAgSG93bGVyLmN0eC5kZWNvZGVBdWRpb0RhdGEoYXJyYXlidWZmZXIpLnRoZW4oc3VjY2VzcykuY2F0Y2goZXJyb3IpO1xuICAgIH0gZWxzZSB7XG4gICAgICBIb3dsZXIuY3R4LmRlY29kZUF1ZGlvRGF0YShhcnJheWJ1ZmZlciwgc3VjY2VzcywgZXJyb3IpO1xuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBTb3VuZCBpcyBub3cgbG9hZGVkLCBzbyBmaW5pc2ggc2V0dGluZyBldmVyeXRoaW5nIHVwIGFuZCBmaXJlIHRoZSBsb2FkZWQgZXZlbnQuXG4gICAqIEBwYXJhbSAge0hvd2x9IHNlbGZcbiAgICogQHBhcmFtICB7T2JqZWN0fSBidWZmZXIgVGhlIGRlY29kZWQgYnVmZmVyIHNvdW5kIHNvdXJjZS5cbiAgICovXG4gIHZhciBsb2FkU291bmQgPSBmdW5jdGlvbihzZWxmLCBidWZmZXIpIHtcbiAgICAvLyBTZXQgdGhlIGR1cmF0aW9uLlxuICAgIGlmIChidWZmZXIgJiYgIXNlbGYuX2R1cmF0aW9uKSB7XG4gICAgICBzZWxmLl9kdXJhdGlvbiA9IGJ1ZmZlci5kdXJhdGlvbjtcbiAgICB9XG5cbiAgICAvLyBTZXR1cCBhIHNwcml0ZSBpZiBub25lIGlzIGRlZmluZWQuXG4gICAgaWYgKE9iamVjdC5rZXlzKHNlbGYuX3Nwcml0ZSkubGVuZ3RoID09PSAwKSB7XG4gICAgICBzZWxmLl9zcHJpdGUgPSB7X19kZWZhdWx0OiBbMCwgc2VsZi5fZHVyYXRpb24gKiAxMDAwXX07XG4gICAgfVxuXG4gICAgLy8gRmlyZSB0aGUgbG9hZGVkIGV2ZW50LlxuICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgIHNlbGYuX3N0YXRlID0gJ2xvYWRlZCc7XG4gICAgICBzZWxmLl9lbWl0KCdsb2FkJyk7XG4gICAgICBzZWxmLl9sb2FkUXVldWUoKTtcbiAgICB9XG4gIH07XG5cbiAgLyoqXG4gICAqIFNldHVwIHRoZSBhdWRpbyBjb250ZXh0IHdoZW4gYXZhaWxhYmxlLCBvciBzd2l0Y2ggdG8gSFRNTDUgQXVkaW8gbW9kZS5cbiAgICovXG4gIHZhciBzZXR1cEF1ZGlvQ29udGV4dCA9IGZ1bmN0aW9uKCkge1xuICAgIC8vIElmIHdlIGhhdmUgYWxyZWFkeSBkZXRlY3RlZCB0aGF0IFdlYiBBdWRpbyBpc24ndCBzdXBwb3J0ZWQsIGRvbid0IHJ1biB0aGlzIHN0ZXAgYWdhaW4uXG4gICAgaWYgKCFIb3dsZXIudXNpbmdXZWJBdWRpbykge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGlmIHdlIGFyZSB1c2luZyBXZWIgQXVkaW8gYW5kIHNldHVwIHRoZSBBdWRpb0NvbnRleHQgaWYgd2UgYXJlLlxuICAgIHRyeSB7XG4gICAgICBpZiAodHlwZW9mIEF1ZGlvQ29udGV4dCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgSG93bGVyLmN0eCA9IG5ldyBBdWRpb0NvbnRleHQoKTtcbiAgICAgIH0gZWxzZSBpZiAodHlwZW9mIHdlYmtpdEF1ZGlvQ29udGV4dCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgSG93bGVyLmN0eCA9IG5ldyB3ZWJraXRBdWRpb0NvbnRleHQoKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIEhvd2xlci51c2luZ1dlYkF1ZGlvID0gZmFsc2U7XG4gICAgICB9XG4gICAgfSBjYXRjaChlKSB7XG4gICAgICBIb3dsZXIudXNpbmdXZWJBdWRpbyA9IGZhbHNlO1xuICAgIH1cblxuICAgIC8vIElmIHRoZSBhdWRpbyBjb250ZXh0IGNyZWF0aW9uIHN0aWxsIGZhaWxlZCwgc2V0IHVzaW5nIHdlYiBhdWRpbyB0byBmYWxzZS5cbiAgICBpZiAoIUhvd2xlci5jdHgpIHtcbiAgICAgIEhvd2xlci51c2luZ1dlYkF1ZGlvID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgaWYgYSB3ZWJ2aWV3IGlzIGJlaW5nIHVzZWQgb24gaU9TOCBvciBlYXJsaWVyIChyYXRoZXIgdGhhbiB0aGUgYnJvd3NlcikuXG4gICAgLy8gSWYgaXQgaXMsIGRpc2FibGUgV2ViIEF1ZGlvIGFzIGl0IGNhdXNlcyBjcmFzaGluZy5cbiAgICB2YXIgaU9TID0gKC9pUChob25lfG9kfGFkKS8udGVzdChIb3dsZXIuX25hdmlnYXRvciAmJiBIb3dsZXIuX25hdmlnYXRvci5wbGF0Zm9ybSkpO1xuICAgIHZhciBhcHBWZXJzaW9uID0gSG93bGVyLl9uYXZpZ2F0b3IgJiYgSG93bGVyLl9uYXZpZ2F0b3IuYXBwVmVyc2lvbi5tYXRjaCgvT1MgKFxcZCspXyhcXGQrKV8/KFxcZCspPy8pO1xuICAgIHZhciB2ZXJzaW9uID0gYXBwVmVyc2lvbiA/IHBhcnNlSW50KGFwcFZlcnNpb25bMV0sIDEwKSA6IG51bGw7XG4gICAgaWYgKGlPUyAmJiB2ZXJzaW9uICYmIHZlcnNpb24gPCA5KSB7XG4gICAgICB2YXIgc2FmYXJpID0gL3NhZmFyaS8udGVzdChIb3dsZXIuX25hdmlnYXRvciAmJiBIb3dsZXIuX25hdmlnYXRvci51c2VyQWdlbnQudG9Mb3dlckNhc2UoKSk7XG4gICAgICBpZiAoSG93bGVyLl9uYXZpZ2F0b3IgJiYgIXNhZmFyaSkge1xuICAgICAgICBIb3dsZXIudXNpbmdXZWJBdWRpbyA9IGZhbHNlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIENyZWF0ZSBhbmQgZXhwb3NlIHRoZSBtYXN0ZXIgR2Fpbk5vZGUgd2hlbiB1c2luZyBXZWIgQXVkaW8gKHVzZWZ1bCBmb3IgcGx1Z2lucyBvciBhZHZhbmNlZCB1c2FnZSkuXG4gICAgaWYgKEhvd2xlci51c2luZ1dlYkF1ZGlvKSB7XG4gICAgICBIb3dsZXIubWFzdGVyR2FpbiA9ICh0eXBlb2YgSG93bGVyLmN0eC5jcmVhdGVHYWluID09PSAndW5kZWZpbmVkJykgPyBIb3dsZXIuY3R4LmNyZWF0ZUdhaW5Ob2RlKCkgOiBIb3dsZXIuY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIEhvd2xlci5tYXN0ZXJHYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoSG93bGVyLl9tdXRlZCA/IDAgOiBIb3dsZXIuX3ZvbHVtZSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICBIb3dsZXIubWFzdGVyR2Fpbi5jb25uZWN0KEhvd2xlci5jdHguZGVzdGluYXRpb24pO1xuICAgIH1cblxuICAgIC8vIFJlLXJ1biB0aGUgc2V0dXAgb24gSG93bGVyLlxuICAgIEhvd2xlci5fc2V0dXAoKTtcbiAgfTtcblxuICAvLyBBZGQgc3VwcG9ydCBmb3IgQU1EIChBc3luY2hyb25vdXMgTW9kdWxlIERlZmluaXRpb24pIGxpYnJhcmllcyBzdWNoIGFzIHJlcXVpcmUuanMuXG4gIGlmICh0eXBlb2YgZGVmaW5lID09PSAnZnVuY3Rpb24nICYmIGRlZmluZS5hbWQpIHtcbiAgICBkZWZpbmUoW10sIGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgSG93bGVyOiBIb3dsZXIsXG4gICAgICAgIEhvd2w6IEhvd2xcbiAgICAgIH07XG4gICAgfSk7XG4gIH1cblxuICAvLyBBZGQgc3VwcG9ydCBmb3IgQ29tbW9uSlMgbGlicmFyaWVzIHN1Y2ggYXMgYnJvd3NlcmlmeS5cbiAgaWYgKHR5cGVvZiBleHBvcnRzICE9PSAndW5kZWZpbmVkJykge1xuICAgIGV4cG9ydHMuSG93bGVyID0gSG93bGVyO1xuICAgIGV4cG9ydHMuSG93bCA9IEhvd2w7XG4gIH1cblxuICAvLyBBZGQgdG8gZ2xvYmFsIGluIE5vZGUuanMgKGZvciB0ZXN0aW5nLCBldGMpLlxuICBpZiAodHlwZW9mIGdsb2JhbCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICBnbG9iYWwuSG93bGVyR2xvYmFsID0gSG93bGVyR2xvYmFsO1xuICAgIGdsb2JhbC5Ib3dsZXIgPSBIb3dsZXI7XG4gICAgZ2xvYmFsLkhvd2wgPSBIb3dsO1xuICAgIGdsb2JhbC5Tb3VuZCA9IFNvdW5kO1xuICB9IGVsc2UgaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnKSB7ICAvLyBEZWZpbmUgZ2xvYmFsbHkgaW4gY2FzZSBBTUQgaXMgbm90IGF2YWlsYWJsZSBvciB1bnVzZWQuXG4gICAgd2luZG93Lkhvd2xlckdsb2JhbCA9IEhvd2xlckdsb2JhbDtcbiAgICB3aW5kb3cuSG93bGVyID0gSG93bGVyO1xuICAgIHdpbmRvdy5Ib3dsID0gSG93bDtcbiAgICB3aW5kb3cuU291bmQgPSBTb3VuZDtcbiAgfVxufSkoKTtcblxuXG4vKiFcbiAqICBTcGF0aWFsIFBsdWdpbiAtIEFkZHMgc3VwcG9ydCBmb3Igc3RlcmVvIGFuZCAzRCBhdWRpbyB3aGVyZSBXZWIgQXVkaW8gaXMgc3VwcG9ydGVkLlxuICogIFxuICogIGhvd2xlci5qcyB2Mi4yLjRcbiAqICBob3dsZXJqcy5jb21cbiAqXG4gKiAgKGMpIDIwMTMtMjAyMCwgSmFtZXMgU2ltcHNvbiBvZiBHb2xkRmlyZSBTdHVkaW9zXG4gKiAgZ29sZGZpcmVzdHVkaW9zLmNvbVxuICpcbiAqICBNSVQgTGljZW5zZVxuICovXG5cbihmdW5jdGlvbigpIHtcblxuICAndXNlIHN0cmljdCc7XG5cbiAgLy8gU2V0dXAgZGVmYXVsdCBwcm9wZXJ0aWVzLlxuICBIb3dsZXJHbG9iYWwucHJvdG90eXBlLl9wb3MgPSBbMCwgMCwgMF07XG4gIEhvd2xlckdsb2JhbC5wcm90b3R5cGUuX29yaWVudGF0aW9uID0gWzAsIDAsIC0xLCAwLCAxLCAwXTtcblxuICAvKiogR2xvYmFsIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIEhlbHBlciBtZXRob2QgdG8gdXBkYXRlIHRoZSBzdGVyZW8gcGFubmluZyBwb3NpdGlvbiBvZiBhbGwgY3VycmVudCBIb3dscy5cbiAgICogRnV0dXJlIEhvd2xzIHdpbGwgbm90IHVzZSB0aGlzIHZhbHVlIHVubGVzcyBleHBsaWNpdGx5IHNldC5cbiAgICogQHBhcmFtICB7TnVtYmVyfSBwYW4gQSB2YWx1ZSBvZiAtMS4wIGlzIGFsbCB0aGUgd2F5IGxlZnQgYW5kIDEuMCBpcyBhbGwgdGhlIHdheSByaWdodC5cbiAgICogQHJldHVybiB7SG93bGVyL051bWJlcn0gICAgIFNlbGYgb3IgY3VycmVudCBzdGVyZW8gcGFubmluZyB2YWx1ZS5cbiAgICovXG4gIEhvd2xlckdsb2JhbC5wcm90b3R5cGUuc3RlcmVvID0gZnVuY3Rpb24ocGFuKSB7XG4gICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgLy8gU3RvcCByaWdodCBoZXJlIGlmIG5vdCB1c2luZyBXZWIgQXVkaW8uXG4gICAgaWYgKCFzZWxmLmN0eCB8fCAhc2VsZi5jdHgubGlzdGVuZXIpIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIExvb3AgdGhyb3VnaCBhbGwgSG93bHMgYW5kIHVwZGF0ZSB0aGVpciBzdGVyZW8gcGFubmluZy5cbiAgICBmb3IgKHZhciBpPXNlbGYuX2hvd2xzLmxlbmd0aC0xOyBpPj0wOyBpLS0pIHtcbiAgICAgIHNlbGYuX2hvd2xzW2ldLnN0ZXJlbyhwYW4pO1xuICAgIH1cblxuICAgIHJldHVybiBzZWxmO1xuICB9O1xuXG4gIC8qKlxuICAgKiBHZXQvc2V0IHRoZSBwb3NpdGlvbiBvZiB0aGUgbGlzdGVuZXIgaW4gM0QgY2FydGVzaWFuIHNwYWNlLiBTb3VuZHMgdXNpbmdcbiAgICogM0QgcG9zaXRpb24gd2lsbCBiZSByZWxhdGl2ZSB0byB0aGUgbGlzdGVuZXIncyBwb3NpdGlvbi5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB4IFRoZSB4LXBvc2l0aW9uIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB5IFRoZSB5LXBvc2l0aW9uIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB6IFRoZSB6LXBvc2l0aW9uIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHJldHVybiB7SG93bGVyL0FycmF5fSAgIFNlbGYgb3IgY3VycmVudCBsaXN0ZW5lciBwb3NpdGlvbi5cbiAgICovXG4gIEhvd2xlckdsb2JhbC5wcm90b3R5cGUucG9zID0gZnVuY3Rpb24oeCwgeSwgeikge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5jdHggfHwgIXNlbGYuY3R4Lmxpc3RlbmVyKSB7XG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBTZXQgdGhlIGRlZmF1bHRzIGZvciBvcHRpb25hbCAneScgJiAneicuXG4gICAgeSA9ICh0eXBlb2YgeSAhPT0gJ251bWJlcicpID8gc2VsZi5fcG9zWzFdIDogeTtcbiAgICB6ID0gKHR5cGVvZiB6ICE9PSAnbnVtYmVyJykgPyBzZWxmLl9wb3NbMl0gOiB6O1xuXG4gICAgaWYgKHR5cGVvZiB4ID09PSAnbnVtYmVyJykge1xuICAgICAgc2VsZi5fcG9zID0gW3gsIHksIHpdO1xuXG4gICAgICBpZiAodHlwZW9mIHNlbGYuY3R4Lmxpc3RlbmVyLnBvc2l0aW9uWCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIucG9zaXRpb25YLnNldFRhcmdldEF0VGltZShzZWxmLl9wb3NbMF0sIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLnBvc2l0aW9uWS5zZXRUYXJnZXRBdFRpbWUoc2VsZi5fcG9zWzFdLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci5wb3NpdGlvblouc2V0VGFyZ2V0QXRUaW1lKHNlbGYuX3Bvc1syXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLnNldFBvc2l0aW9uKHNlbGYuX3Bvc1swXSwgc2VsZi5fcG9zWzFdLCBzZWxmLl9wb3NbMl0pO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICByZXR1cm4gc2VsZi5fcG9zO1xuICAgIH1cblxuICAgIHJldHVybiBzZWxmO1xuICB9O1xuXG4gIC8qKlxuICAgKiBHZXQvc2V0IHRoZSBkaXJlY3Rpb24gdGhlIGxpc3RlbmVyIGlzIHBvaW50aW5nIGluIHRoZSAzRCBjYXJ0ZXNpYW4gc3BhY2UuXG4gICAqIEEgZnJvbnQgYW5kIHVwIHZlY3RvciBtdXN0IGJlIHByb3ZpZGVkLiBUaGUgZnJvbnQgaXMgdGhlIGRpcmVjdGlvbiB0aGVcbiAgICogZmFjZSBvZiB0aGUgbGlzdGVuZXIgaXMgcG9pbnRpbmcsIGFuZCB1cCBpcyB0aGUgZGlyZWN0aW9uIHRoZSB0b3Agb2YgdGhlXG4gICAqIGxpc3RlbmVyIGlzIHBvaW50aW5nLiBUaHVzLCB0aGVzZSB2YWx1ZXMgYXJlIGV4cGVjdGVkIHRvIGJlIGF0IHJpZ2h0IGFuZ2xlc1xuICAgKiBmcm9tIGVhY2ggb3RoZXIuXG4gICAqIEBwYXJhbSAge051bWJlcn0geCAgIFRoZSB4LW9yaWVudGF0aW9uIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB5ICAgVGhlIHktb3JpZW50YXRpb24gb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHogICBUaGUgei1vcmllbnRhdGlvbiBvZiB0aGUgbGlzdGVuZXIuXG4gICAqIEBwYXJhbSAge051bWJlcn0geFVwIFRoZSB4LW9yaWVudGF0aW9uIG9mIHRoZSB0b3Agb2YgdGhlIGxpc3RlbmVyLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHlVcCBUaGUgeS1vcmllbnRhdGlvbiBvZiB0aGUgdG9wIG9mIHRoZSBsaXN0ZW5lci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB6VXAgVGhlIHotb3JpZW50YXRpb24gb2YgdGhlIHRvcCBvZiB0aGUgbGlzdGVuZXIuXG4gICAqIEByZXR1cm4ge0hvd2xlci9BcnJheX0gICAgIFJldHVybnMgc2VsZiBvciB0aGUgY3VycmVudCBvcmllbnRhdGlvbiB2ZWN0b3JzLlxuICAgKi9cbiAgSG93bGVyR2xvYmFsLnByb3RvdHlwZS5vcmllbnRhdGlvbiA9IGZ1bmN0aW9uKHgsIHksIHosIHhVcCwgeVVwLCB6VXApIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAvLyBTdG9wIHJpZ2h0IGhlcmUgaWYgbm90IHVzaW5nIFdlYiBBdWRpby5cbiAgICBpZiAoIXNlbGYuY3R4IHx8ICFzZWxmLmN0eC5saXN0ZW5lcikge1xuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gU2V0IHRoZSBkZWZhdWx0cyBmb3Igb3B0aW9uYWwgJ3knICYgJ3onLlxuICAgIHZhciBvciA9IHNlbGYuX29yaWVudGF0aW9uO1xuICAgIHkgPSAodHlwZW9mIHkgIT09ICdudW1iZXInKSA/IG9yWzFdIDogeTtcbiAgICB6ID0gKHR5cGVvZiB6ICE9PSAnbnVtYmVyJykgPyBvclsyXSA6IHo7XG4gICAgeFVwID0gKHR5cGVvZiB4VXAgIT09ICdudW1iZXInKSA/IG9yWzNdIDogeFVwO1xuICAgIHlVcCA9ICh0eXBlb2YgeVVwICE9PSAnbnVtYmVyJykgPyBvcls0XSA6IHlVcDtcbiAgICB6VXAgPSAodHlwZW9mIHpVcCAhPT0gJ251bWJlcicpID8gb3JbNV0gOiB6VXA7XG5cbiAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICBzZWxmLl9vcmllbnRhdGlvbiA9IFt4LCB5LCB6LCB4VXAsIHlVcCwgelVwXTtcblxuICAgICAgaWYgKHR5cGVvZiBzZWxmLmN0eC5saXN0ZW5lci5mb3J3YXJkWCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIuZm9yd2FyZFguc2V0VGFyZ2V0QXRUaW1lKHgsIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLmZvcndhcmRZLnNldFRhcmdldEF0VGltZSh5LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci5mb3J3YXJkWi5zZXRUYXJnZXRBdFRpbWUoeiwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgICAgc2VsZi5jdHgubGlzdGVuZXIudXBYLnNldFRhcmdldEF0VGltZSh4VXAsIEhvd2xlci5jdHguY3VycmVudFRpbWUsIDAuMSk7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLnVwWS5zZXRUYXJnZXRBdFRpbWUoeVVwLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgICAgICBzZWxmLmN0eC5saXN0ZW5lci51cFouc2V0VGFyZ2V0QXRUaW1lKHpVcCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSwgMC4xKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNlbGYuY3R4Lmxpc3RlbmVyLnNldE9yaWVudGF0aW9uKHgsIHksIHosIHhVcCwgeVVwLCB6VXApO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICByZXR1cm4gb3I7XG4gICAgfVxuXG4gICAgcmV0dXJuIHNlbGY7XG4gIH07XG5cbiAgLyoqIEdyb3VwIE1ldGhvZHMgKiovXG4gIC8qKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKiovXG5cbiAgLyoqXG4gICAqIEFkZCBuZXcgcHJvcGVydGllcyB0byB0aGUgY29yZSBpbml0LlxuICAgKiBAcGFyYW0gIHtGdW5jdGlvbn0gX3N1cGVyIENvcmUgaW5pdCBtZXRob2QuXG4gICAqIEByZXR1cm4ge0hvd2x9XG4gICAqL1xuICBIb3dsLnByb3RvdHlwZS5pbml0ID0gKGZ1bmN0aW9uKF9zdXBlcikge1xuICAgIHJldHVybiBmdW5jdGlvbihvKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAgIC8vIFNldHVwIHVzZXItZGVmaW5lZCBkZWZhdWx0IHByb3BlcnRpZXMuXG4gICAgICBzZWxmLl9vcmllbnRhdGlvbiA9IG8ub3JpZW50YXRpb24gfHwgWzEsIDAsIDBdO1xuICAgICAgc2VsZi5fc3RlcmVvID0gby5zdGVyZW8gfHwgbnVsbDtcbiAgICAgIHNlbGYuX3BvcyA9IG8ucG9zIHx8IG51bGw7XG4gICAgICBzZWxmLl9wYW5uZXJBdHRyID0ge1xuICAgICAgICBjb25lSW5uZXJBbmdsZTogdHlwZW9mIG8uY29uZUlubmVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5jb25lSW5uZXJBbmdsZSA6IDM2MCxcbiAgICAgICAgY29uZU91dGVyQW5nbGU6IHR5cGVvZiBvLmNvbmVPdXRlckFuZ2xlICE9PSAndW5kZWZpbmVkJyA/IG8uY29uZU91dGVyQW5nbGUgOiAzNjAsXG4gICAgICAgIGNvbmVPdXRlckdhaW46IHR5cGVvZiBvLmNvbmVPdXRlckdhaW4gIT09ICd1bmRlZmluZWQnID8gby5jb25lT3V0ZXJHYWluIDogMCxcbiAgICAgICAgZGlzdGFuY2VNb2RlbDogdHlwZW9mIG8uZGlzdGFuY2VNb2RlbCAhPT0gJ3VuZGVmaW5lZCcgPyBvLmRpc3RhbmNlTW9kZWwgOiAnaW52ZXJzZScsXG4gICAgICAgIG1heERpc3RhbmNlOiB0eXBlb2Ygby5tYXhEaXN0YW5jZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLm1heERpc3RhbmNlIDogMTAwMDAsXG4gICAgICAgIHBhbm5pbmdNb2RlbDogdHlwZW9mIG8ucGFubmluZ01vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmluZ01vZGVsIDogJ0hSVEYnLFxuICAgICAgICByZWZEaXN0YW5jZTogdHlwZW9mIG8ucmVmRGlzdGFuY2UgIT09ICd1bmRlZmluZWQnID8gby5yZWZEaXN0YW5jZSA6IDEsXG4gICAgICAgIHJvbGxvZmZGYWN0b3I6IHR5cGVvZiBvLnJvbGxvZmZGYWN0b3IgIT09ICd1bmRlZmluZWQnID8gby5yb2xsb2ZmRmFjdG9yIDogMVxuICAgICAgfTtcblxuICAgICAgLy8gU2V0dXAgZXZlbnQgbGlzdGVuZXJzLlxuICAgICAgc2VsZi5fb25zdGVyZW8gPSBvLm9uc3RlcmVvID8gW3tmbjogby5vbnN0ZXJlb31dIDogW107XG4gICAgICBzZWxmLl9vbnBvcyA9IG8ub25wb3MgPyBbe2ZuOiBvLm9ucG9zfV0gOiBbXTtcbiAgICAgIHNlbGYuX29ub3JpZW50YXRpb24gPSBvLm9ub3JpZW50YXRpb24gPyBbe2ZuOiBvLm9ub3JpZW50YXRpb259XSA6IFtdO1xuXG4gICAgICAvLyBDb21wbGV0ZSBpbml0aWxpemF0aW9uIHdpdGggaG93bGVyLmpzIGNvcmUncyBpbml0IGZ1bmN0aW9uLlxuICAgICAgcmV0dXJuIF9zdXBlci5jYWxsKHRoaXMsIG8pO1xuICAgIH07XG4gIH0pKEhvd2wucHJvdG90eXBlLmluaXQpO1xuXG4gIC8qKlxuICAgKiBHZXQvc2V0IHRoZSBzdGVyZW8gcGFubmluZyBvZiB0aGUgYXVkaW8gc291cmNlIGZvciB0aGlzIHNvdW5kIG9yIGFsbCBpbiB0aGUgZ3JvdXAuXG4gICAqIEBwYXJhbSAge051bWJlcn0gcGFuICBBIHZhbHVlIG9mIC0xLjAgaXMgYWxsIHRoZSB3YXkgbGVmdCBhbmQgMS4wIGlzIGFsbCB0aGUgd2F5IHJpZ2h0LlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IGlkIChvcHRpb25hbCkgVGhlIHNvdW5kIElELiBJZiBub25lIGlzIHBhc3NlZCwgYWxsIGluIGdyb3VwIHdpbGwgYmUgdXBkYXRlZC5cbiAgICogQHJldHVybiB7SG93bC9OdW1iZXJ9ICAgIFJldHVybnMgc2VsZiBvciB0aGUgY3VycmVudCBzdGVyZW8gcGFubmluZyB2YWx1ZS5cbiAgICovXG4gIEhvd2wucHJvdG90eXBlLnN0ZXJlbyA9IGZ1bmN0aW9uKHBhbiwgaWQpIHtcbiAgICB2YXIgc2VsZiA9IHRoaXM7XG5cbiAgICAvLyBTdG9wIHJpZ2h0IGhlcmUgaWYgbm90IHVzaW5nIFdlYiBBdWRpby5cbiAgICBpZiAoIXNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBJZiB0aGUgc291bmQgaGFzbid0IGxvYWRlZCwgYWRkIGl0IHRvIHRoZSBsb2FkIHF1ZXVlIHRvIGNoYW5nZSBzdGVyZW8gcGFuIHdoZW4gY2FwYWJsZS5cbiAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnKSB7XG4gICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgZXZlbnQ6ICdzdGVyZW8nLFxuICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYuc3RlcmVvKHBhbiwgaWQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgZm9yIFBhbm5lclN0ZXJlb05vZGUgc3VwcG9ydCBhbmQgZmFsbGJhY2sgdG8gUGFubmVyTm9kZSBpZiBpdCBkb2Vzbid0IGV4aXN0LlxuICAgIHZhciBwYW5uZXJUeXBlID0gKHR5cGVvZiBIb3dsZXIuY3R4LmNyZWF0ZVN0ZXJlb1Bhbm5lciA9PT0gJ3VuZGVmaW5lZCcpID8gJ3NwYXRpYWwnIDogJ3N0ZXJlbyc7XG5cbiAgICAvLyBTZXR1cCB0aGUgZ3JvdXAncyBzdGVyZW8gcGFubmluZyBpZiBubyBJRCBpcyBwYXNzZWQuXG4gICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgIC8vIFJldHVybiB0aGUgZ3JvdXAncyBzdGVyZW8gcGFubmluZyBpZiBubyBwYXJhbWV0ZXJzIGFyZSBwYXNzZWQuXG4gICAgICBpZiAodHlwZW9mIHBhbiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgc2VsZi5fc3RlcmVvID0gcGFuO1xuICAgICAgICBzZWxmLl9wb3MgPSBbcGFuLCAwLCAwXTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHJldHVybiBzZWxmLl9zdGVyZW87XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hhbmdlIHRoZSBzdHJlbyBwYW5uaW5nIG9mIG9uZSBvciBhbGwgc291bmRzIGluIGdyb3VwLlxuICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgZm9yICh2YXIgaT0wOyBpPGlkcy5sZW5ndGg7IGkrKykge1xuICAgICAgLy8gR2V0IHRoZSBzb3VuZC5cbiAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBwYW4gPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgc291bmQuX3N0ZXJlbyA9IHBhbjtcbiAgICAgICAgICBzb3VuZC5fcG9zID0gW3BhbiwgMCwgMF07XG5cbiAgICAgICAgICBpZiAoc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgIC8vIElmIHdlIGFyZSBmYWxsaW5nIGJhY2ssIG1ha2Ugc3VyZSB0aGUgcGFubmluZ01vZGVsIGlzIGVxdWFscG93ZXIuXG4gICAgICAgICAgICBzb3VuZC5fcGFubmVyQXR0ci5wYW5uaW5nTW9kZWwgPSAnZXF1YWxwb3dlcic7XG5cbiAgICAgICAgICAgIC8vIENoZWNrIGlmIHRoZXJlIGlzIGEgcGFubmVyIHNldHVwIGFuZCBjcmVhdGUgYSBuZXcgb25lIGlmIG5vdC5cbiAgICAgICAgICAgIGlmICghc291bmQuX3Bhbm5lciB8fCAhc291bmQuX3Bhbm5lci5wYW4pIHtcbiAgICAgICAgICAgICAgc2V0dXBQYW5uZXIoc291bmQsIHBhbm5lclR5cGUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAocGFubmVyVHlwZSA9PT0gJ3NwYXRpYWwnKSB7XG4gICAgICAgICAgICAgIGlmICh0eXBlb2Ygc291bmQuX3Bhbm5lci5wb3NpdGlvblggIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5wb3NpdGlvblguc2V0VmFsdWVBdFRpbWUocGFuLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWS5zZXRWYWx1ZUF0VGltZSgwLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWi5zZXRWYWx1ZUF0VGltZSgwLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLnNldFBvc2l0aW9uKHBhbiwgMCwgMCk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucGFuLnNldFZhbHVlQXRUaW1lKHBhbiwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgc2VsZi5fZW1pdCgnc3RlcmVvJywgc291bmQuX2lkKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZXR1cm4gc291bmQuX3N0ZXJlbztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBzZWxmO1xuICB9O1xuXG4gIC8qKlxuICAgKiBHZXQvc2V0IHRoZSAzRCBzcGF0aWFsIHBvc2l0aW9uIG9mIHRoZSBhdWRpbyBzb3VyY2UgZm9yIHRoaXMgc291bmQgb3IgZ3JvdXAgcmVsYXRpdmUgdG8gdGhlIGdsb2JhbCBsaXN0ZW5lci5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB4ICBUaGUgeC1wb3NpdGlvbiBvZiB0aGUgYXVkaW8gc291cmNlLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHkgIFRoZSB5LXBvc2l0aW9uIG9mIHRoZSBhdWRpbyBzb3VyY2UuXG4gICAqIEBwYXJhbSAge051bWJlcn0geiAgVGhlIHotcG9zaXRpb24gb2YgdGhlIGF1ZGlvIHNvdXJjZS5cbiAgICogQHBhcmFtICB7TnVtYmVyfSBpZCAob3B0aW9uYWwpIFRoZSBzb3VuZCBJRC4gSWYgbm9uZSBpcyBwYXNzZWQsIGFsbCBpbiBncm91cCB3aWxsIGJlIHVwZGF0ZWQuXG4gICAqIEByZXR1cm4ge0hvd2wvQXJyYXl9ICAgIFJldHVybnMgc2VsZiBvciB0aGUgY3VycmVudCAzRCBzcGF0aWFsIHBvc2l0aW9uOiBbeCwgeSwgel0uXG4gICAqL1xuICBIb3dsLnByb3RvdHlwZS5wb3MgPSBmdW5jdGlvbih4LCB5LCB6LCBpZCkge1xuICAgIHZhciBzZWxmID0gdGhpcztcblxuICAgIC8vIFN0b3AgcmlnaHQgaGVyZSBpZiBub3QgdXNpbmcgV2ViIEF1ZGlvLlxuICAgIGlmICghc2VsZi5fd2ViQXVkaW8pIHtcbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIElmIHRoZSBzb3VuZCBoYXNuJ3QgbG9hZGVkLCBhZGQgaXQgdG8gdGhlIGxvYWQgcXVldWUgdG8gY2hhbmdlIHBvc2l0aW9uIHdoZW4gY2FwYWJsZS5cbiAgICBpZiAoc2VsZi5fc3RhdGUgIT09ICdsb2FkZWQnKSB7XG4gICAgICBzZWxmLl9xdWV1ZS5wdXNoKHtcbiAgICAgICAgZXZlbnQ6ICdwb3MnLFxuICAgICAgICBhY3Rpb246IGZ1bmN0aW9uKCkge1xuICAgICAgICAgIHNlbGYucG9zKHgsIHksIHosIGlkKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIFNldCB0aGUgZGVmYXVsdHMgZm9yIG9wdGlvbmFsICd5JyAmICd6Jy5cbiAgICB5ID0gKHR5cGVvZiB5ICE9PSAnbnVtYmVyJykgPyAwIDogeTtcbiAgICB6ID0gKHR5cGVvZiB6ICE9PSAnbnVtYmVyJykgPyAtMC41IDogejtcblxuICAgIC8vIFNldHVwIHRoZSBncm91cCdzIHNwYXRpYWwgcG9zaXRpb24gaWYgbm8gSUQgaXMgcGFzc2VkLlxuICAgIGlmICh0eXBlb2YgaWQgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAvLyBSZXR1cm4gdGhlIGdyb3VwJ3Mgc3BhdGlhbCBwb3NpdGlvbiBpZiBubyBwYXJhbWV0ZXJzIGFyZSBwYXNzZWQuXG4gICAgICBpZiAodHlwZW9mIHggPT09ICdudW1iZXInKSB7XG4gICAgICAgIHNlbGYuX3BvcyA9IFt4LCB5LCB6XTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHJldHVybiBzZWxmLl9wb3M7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hhbmdlIHRoZSBzcGF0aWFsIHBvc2l0aW9uIG9mIG9uZSBvciBhbGwgc291bmRzIGluIGdyb3VwLlxuICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgZm9yICh2YXIgaT0wOyBpPGlkcy5sZW5ndGg7IGkrKykge1xuICAgICAgLy8gR2V0IHRoZSBzb3VuZC5cbiAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgaWYgKHR5cGVvZiB4ID09PSAnbnVtYmVyJykge1xuICAgICAgICAgIHNvdW5kLl9wb3MgPSBbeCwgeSwgel07XG5cbiAgICAgICAgICBpZiAoc291bmQuX25vZGUpIHtcbiAgICAgICAgICAgIC8vIENoZWNrIGlmIHRoZXJlIGlzIGEgcGFubmVyIHNldHVwIGFuZCBjcmVhdGUgYSBuZXcgb25lIGlmIG5vdC5cbiAgICAgICAgICAgIGlmICghc291bmQuX3Bhbm5lciB8fCBzb3VuZC5fcGFubmVyLnBhbikge1xuICAgICAgICAgICAgICBzZXR1cFBhbm5lcihzb3VuZCwgJ3NwYXRpYWwnKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5wb3NpdGlvblguc2V0VmFsdWVBdFRpbWUoeCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25ZLnNldFZhbHVlQXRUaW1lKHksIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWi5zZXRWYWx1ZUF0VGltZSh6LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIuc2V0UG9zaXRpb24oeCwgeSwgeik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgc2VsZi5fZW1pdCgncG9zJywgc291bmQuX2lkKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICByZXR1cm4gc291bmQuX3BvcztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBzZWxmO1xuICB9O1xuXG4gIC8qKlxuICAgKiBHZXQvc2V0IHRoZSBkaXJlY3Rpb24gdGhlIGF1ZGlvIHNvdXJjZSBpcyBwb2ludGluZyBpbiB0aGUgM0QgY2FydGVzaWFuIGNvb3JkaW5hdGVcbiAgICogc3BhY2UuIERlcGVuZGluZyBvbiBob3cgZGlyZWN0aW9uIHRoZSBzb3VuZCBpcywgYmFzZWQgb24gdGhlIGBjb25lYCBhdHRyaWJ1dGVzLFxuICAgKiBhIHNvdW5kIHBvaW50aW5nIGF3YXkgZnJvbSB0aGUgbGlzdGVuZXIgY2FuIGJlIHF1aWV0IG9yIHNpbGVudC5cbiAgICogQHBhcmFtICB7TnVtYmVyfSB4ICBUaGUgeC1vcmllbnRhdGlvbiBvZiB0aGUgc291cmNlLlxuICAgKiBAcGFyYW0gIHtOdW1iZXJ9IHkgIFRoZSB5LW9yaWVudGF0aW9uIG9mIHRoZSBzb3VyY2UuXG4gICAqIEBwYXJhbSAge051bWJlcn0geiAgVGhlIHotb3JpZW50YXRpb24gb2YgdGhlIHNvdXJjZS5cbiAgICogQHBhcmFtICB7TnVtYmVyfSBpZCAob3B0aW9uYWwpIFRoZSBzb3VuZCBJRC4gSWYgbm9uZSBpcyBwYXNzZWQsIGFsbCBpbiBncm91cCB3aWxsIGJlIHVwZGF0ZWQuXG4gICAqIEByZXR1cm4ge0hvd2wvQXJyYXl9ICAgIFJldHVybnMgc2VsZiBvciB0aGUgY3VycmVudCAzRCBzcGF0aWFsIG9yaWVudGF0aW9uOiBbeCwgeSwgel0uXG4gICAqL1xuICBIb3dsLnByb3RvdHlwZS5vcmllbnRhdGlvbiA9IGZ1bmN0aW9uKHgsIHksIHosIGlkKSB7XG4gICAgdmFyIHNlbGYgPSB0aGlzO1xuXG4gICAgLy8gU3RvcCByaWdodCBoZXJlIGlmIG5vdCB1c2luZyBXZWIgQXVkaW8uXG4gICAgaWYgKCFzZWxmLl93ZWJBdWRpbykge1xuICAgICAgcmV0dXJuIHNlbGY7XG4gICAgfVxuXG4gICAgLy8gSWYgdGhlIHNvdW5kIGhhc24ndCBsb2FkZWQsIGFkZCBpdCB0byB0aGUgbG9hZCBxdWV1ZSB0byBjaGFuZ2Ugb3JpZW50YXRpb24gd2hlbiBjYXBhYmxlLlxuICAgIGlmIChzZWxmLl9zdGF0ZSAhPT0gJ2xvYWRlZCcpIHtcbiAgICAgIHNlbGYuX3F1ZXVlLnB1c2goe1xuICAgICAgICBldmVudDogJ29yaWVudGF0aW9uJyxcbiAgICAgICAgYWN0aW9uOiBmdW5jdGlvbigpIHtcbiAgICAgICAgICBzZWxmLm9yaWVudGF0aW9uKHgsIHksIHosIGlkKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIHJldHVybiBzZWxmO1xuICAgIH1cblxuICAgIC8vIFNldCB0aGUgZGVmYXVsdHMgZm9yIG9wdGlvbmFsICd5JyAmICd6Jy5cbiAgICB5ID0gKHR5cGVvZiB5ICE9PSAnbnVtYmVyJykgPyBzZWxmLl9vcmllbnRhdGlvblsxXSA6IHk7XG4gICAgeiA9ICh0eXBlb2YgeiAhPT0gJ251bWJlcicpID8gc2VsZi5fb3JpZW50YXRpb25bMl0gOiB6O1xuXG4gICAgLy8gU2V0dXAgdGhlIGdyb3VwJ3Mgc3BhdGlhbCBvcmllbnRhdGlvbiBpZiBubyBJRCBpcyBwYXNzZWQuXG4gICAgaWYgKHR5cGVvZiBpZCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgIC8vIFJldHVybiB0aGUgZ3JvdXAncyBzcGF0aWFsIG9yaWVudGF0aW9uIGlmIG5vIHBhcmFtZXRlcnMgYXJlIHBhc3NlZC5cbiAgICAgIGlmICh0eXBlb2YgeCA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgc2VsZi5fb3JpZW50YXRpb24gPSBbeCwgeSwgel07XG4gICAgICB9IGVsc2Uge1xuICAgICAgICByZXR1cm4gc2VsZi5fb3JpZW50YXRpb247XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hhbmdlIHRoZSBzcGF0aWFsIG9yaWVudGF0aW9uIG9mIG9uZSBvciBhbGwgc291bmRzIGluIGdyb3VwLlxuICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgZm9yICh2YXIgaT0wOyBpPGlkcy5sZW5ndGg7IGkrKykge1xuICAgICAgLy8gR2V0IHRoZSBzb3VuZC5cbiAgICAgIHZhciBzb3VuZCA9IHNlbGYuX3NvdW5kQnlJZChpZHNbaV0pO1xuXG4gICAgICBpZiAoc291bmQpIHtcbiAgICAgICAgaWYgKHR5cGVvZiB4ID09PSAnbnVtYmVyJykge1xuICAgICAgICAgIHNvdW5kLl9vcmllbnRhdGlvbiA9IFt4LCB5LCB6XTtcblxuICAgICAgICAgIGlmIChzb3VuZC5fbm9kZSkge1xuICAgICAgICAgICAgLy8gQ2hlY2sgaWYgdGhlcmUgaXMgYSBwYW5uZXIgc2V0dXAgYW5kIGNyZWF0ZSBhIG5ldyBvbmUgaWYgbm90LlxuICAgICAgICAgICAgaWYgKCFzb3VuZC5fcGFubmVyKSB7XG4gICAgICAgICAgICAgIC8vIE1ha2Ugc3VyZSB3ZSBoYXZlIGEgcG9zaXRpb24gdG8gc2V0dXAgdGhlIG5vZGUgd2l0aC5cbiAgICAgICAgICAgICAgaWYgKCFzb3VuZC5fcG9zKSB7XG4gICAgICAgICAgICAgICAgc291bmQuX3BvcyA9IHNlbGYuX3BvcyB8fCBbMCwgMCwgLTAuNV07XG4gICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICBzZXR1cFBhbm5lcihzb3VuZCwgJ3NwYXRpYWwnKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHR5cGVvZiBzb3VuZC5fcGFubmVyLm9yaWVudGF0aW9uWCAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgc291bmQuX3Bhbm5lci5vcmllbnRhdGlvblguc2V0VmFsdWVBdFRpbWUoeCwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25ZLnNldFZhbHVlQXRUaW1lKHksIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICAgICAgICBzb3VuZC5fcGFubmVyLm9yaWVudGF0aW9uWi5zZXRWYWx1ZUF0VGltZSh6LCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIHNvdW5kLl9wYW5uZXIuc2V0T3JpZW50YXRpb24oeCwgeSwgeik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgc2VsZi5fZW1pdCgnb3JpZW50YXRpb24nLCBzb3VuZC5faWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHJldHVybiBzb3VuZC5fb3JpZW50YXRpb247XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gc2VsZjtcbiAgfTtcblxuICAvKipcbiAgICogR2V0L3NldCB0aGUgcGFubmVyIG5vZGUncyBhdHRyaWJ1dGVzIGZvciBhIHNvdW5kIG9yIGdyb3VwIG9mIHNvdW5kcy5cbiAgICogVGhpcyBtZXRob2QgY2FuIG9wdGlvbmFsbCB0YWtlIDAsIDEgb3IgMiBhcmd1bWVudHMuXG4gICAqICAgcGFubmVyQXR0cigpIC0+IFJldHVybnMgdGhlIGdyb3VwJ3MgdmFsdWVzLlxuICAgKiAgIHBhbm5lckF0dHIoaWQpIC0+IFJldHVybnMgdGhlIHNvdW5kIGlkJ3MgdmFsdWVzLlxuICAgKiAgIHBhbm5lckF0dHIobykgLT4gU2V0J3MgdGhlIHZhbHVlcyBvZiBhbGwgc291bmRzIGluIHRoaXMgSG93bCBncm91cC5cbiAgICogICBwYW5uZXJBdHRyKG8sIGlkKSAtPiBTZXQncyB0aGUgdmFsdWVzIG9mIHBhc3NlZCBzb3VuZCBpZC5cbiAgICpcbiAgICogICBBdHRyaWJ1dGVzOlxuICAgKiAgICAgY29uZUlubmVyQW5nbGUgLSAoMzYwIGJ5IGRlZmF1bHQpIEEgcGFyYW1ldGVyIGZvciBkaXJlY3Rpb25hbCBhdWRpbyBzb3VyY2VzLCB0aGlzIGlzIGFuIGFuZ2xlLCBpbiBkZWdyZWVzLFxuICAgKiAgICAgICAgICAgICAgICAgICAgICBpbnNpZGUgb2Ygd2hpY2ggdGhlcmUgd2lsbCBiZSBubyB2b2x1bWUgcmVkdWN0aW9uLlxuICAgKiAgICAgY29uZU91dGVyQW5nbGUgLSAoMzYwIGJ5IGRlZmF1bHQpIEEgcGFyYW1ldGVyIGZvciBkaXJlY3Rpb25hbCBhdWRpbyBzb3VyY2VzLCB0aGlzIGlzIGFuIGFuZ2xlLCBpbiBkZWdyZWVzLFxuICAgKiAgICAgICAgICAgICAgICAgICAgICBvdXRzaWRlIG9mIHdoaWNoIHRoZSB2b2x1bWUgd2lsbCBiZSByZWR1Y2VkIHRvIGEgY29uc3RhbnQgdmFsdWUgb2YgYGNvbmVPdXRlckdhaW5gLlxuICAgKiAgICAgY29uZU91dGVyR2FpbiAtICgwIGJ5IGRlZmF1bHQpIEEgcGFyYW1ldGVyIGZvciBkaXJlY3Rpb25hbCBhdWRpbyBzb3VyY2VzLCB0aGlzIGlzIHRoZSBnYWluIG91dHNpZGUgb2YgdGhlXG4gICAqICAgICAgICAgICAgICAgICAgICAgYGNvbmVPdXRlckFuZ2xlYC4gSXQgaXMgYSBsaW5lYXIgdmFsdWUgaW4gdGhlIHJhbmdlIGBbMCwgMV1gLlxuICAgKiAgICAgZGlzdGFuY2VNb2RlbCAtICgnaW52ZXJzZScgYnkgZGVmYXVsdCkgRGV0ZXJtaW5lcyBhbGdvcml0aG0gdXNlZCB0byByZWR1Y2Ugdm9sdW1lIGFzIGF1ZGlvIG1vdmVzIGF3YXkgZnJvbVxuICAgKiAgICAgICAgICAgICAgICAgICAgIGxpc3RlbmVyLiBDYW4gYmUgYGxpbmVhcmAsIGBpbnZlcnNlYCBvciBgZXhwb25lbnRpYWwuXG4gICAqICAgICBtYXhEaXN0YW5jZSAtICgxMDAwMCBieSBkZWZhdWx0KSBUaGUgbWF4aW11bSBkaXN0YW5jZSBiZXR3ZWVuIHNvdXJjZSBhbmQgbGlzdGVuZXIsIGFmdGVyIHdoaWNoIHRoZSB2b2x1bWVcbiAgICogICAgICAgICAgICAgICAgICAgd2lsbCBub3QgYmUgcmVkdWNlZCBhbnkgZnVydGhlci5cbiAgICogICAgIHJlZkRpc3RhbmNlIC0gKDEgYnkgZGVmYXVsdCkgQSByZWZlcmVuY2UgZGlzdGFuY2UgZm9yIHJlZHVjaW5nIHZvbHVtZSBhcyBzb3VyY2UgbW92ZXMgZnVydGhlciBmcm9tIHRoZSBsaXN0ZW5lci5cbiAgICogICAgICAgICAgICAgICAgICAgVGhpcyBpcyBzaW1wbHkgYSB2YXJpYWJsZSBvZiB0aGUgZGlzdGFuY2UgbW9kZWwgYW5kIGhhcyBhIGRpZmZlcmVudCBlZmZlY3QgZGVwZW5kaW5nIG9uIHdoaWNoIG1vZGVsXG4gICAqICAgICAgICAgICAgICAgICAgIGlzIHVzZWQgYW5kIHRoZSBzY2FsZSBvZiB5b3VyIGNvb3JkaW5hdGVzLiBHZW5lcmFsbHksIHZvbHVtZSB3aWxsIGJlIGVxdWFsIHRvIDEgYXQgdGhpcyBkaXN0YW5jZS5cbiAgICogICAgIHJvbGxvZmZGYWN0b3IgLSAoMSBieSBkZWZhdWx0KSBIb3cgcXVpY2tseSB0aGUgdm9sdW1lIHJlZHVjZXMgYXMgc291cmNlIG1vdmVzIGZyb20gbGlzdGVuZXIuIFRoaXMgaXMgc2ltcGx5IGFcbiAgICogICAgICAgICAgICAgICAgICAgICB2YXJpYWJsZSBvZiB0aGUgZGlzdGFuY2UgbW9kZWwgYW5kIGNhbiBiZSBpbiB0aGUgcmFuZ2Ugb2YgYFswLCAxXWAgd2l0aCBgbGluZWFyYCBhbmQgYFswLCBcdTIyMUVdYFxuICAgKiAgICAgICAgICAgICAgICAgICAgIHdpdGggYGludmVyc2VgIGFuZCBgZXhwb25lbnRpYWxgLlxuICAgKiAgICAgcGFubmluZ01vZGVsIC0gKCdIUlRGJyBieSBkZWZhdWx0KSBEZXRlcm1pbmVzIHdoaWNoIHNwYXRpYWxpemF0aW9uIGFsZ29yaXRobSBpcyB1c2VkIHRvIHBvc2l0aW9uIGF1ZGlvLlxuICAgKiAgICAgICAgICAgICAgICAgICAgIENhbiBiZSBgSFJURmAgb3IgYGVxdWFscG93ZXJgLlxuICAgKlxuICAgKiBAcmV0dXJuIHtIb3dsL09iamVjdH0gUmV0dXJucyBzZWxmIG9yIGN1cnJlbnQgcGFubmVyIGF0dHJpYnV0ZXMuXG4gICAqL1xuICBIb3dsLnByb3RvdHlwZS5wYW5uZXJBdHRyID0gZnVuY3Rpb24oKSB7XG4gICAgdmFyIHNlbGYgPSB0aGlzO1xuICAgIHZhciBhcmdzID0gYXJndW1lbnRzO1xuICAgIHZhciBvLCBpZCwgc291bmQ7XG5cbiAgICAvLyBTdG9wIHJpZ2h0IGhlcmUgaWYgbm90IHVzaW5nIFdlYiBBdWRpby5cbiAgICBpZiAoIXNlbGYuX3dlYkF1ZGlvKSB7XG4gICAgICByZXR1cm4gc2VsZjtcbiAgICB9XG5cbiAgICAvLyBEZXRlcm1pbmUgdGhlIHZhbHVlcyBiYXNlZCBvbiBhcmd1bWVudHMuXG4gICAgaWYgKGFyZ3MubGVuZ3RoID09PSAwKSB7XG4gICAgICAvLyBSZXR1cm4gdGhlIGdyb3VwJ3MgcGFubmVyIGF0dHJpYnV0ZSB2YWx1ZXMuXG4gICAgICByZXR1cm4gc2VsZi5fcGFubmVyQXR0cjtcbiAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAxKSB7XG4gICAgICBpZiAodHlwZW9mIGFyZ3NbMF0gPT09ICdvYmplY3QnKSB7XG4gICAgICAgIG8gPSBhcmdzWzBdO1xuXG4gICAgICAgIC8vIFNldCB0aGUgZ3JvdSdzIHBhbm5lciBhdHRyaWJ1dGUgdmFsdWVzLlxuICAgICAgICBpZiAodHlwZW9mIGlkID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgIGlmICghby5wYW5uZXJBdHRyKSB7XG4gICAgICAgICAgICBvLnBhbm5lckF0dHIgPSB7XG4gICAgICAgICAgICAgIGNvbmVJbm5lckFuZ2xlOiBvLmNvbmVJbm5lckFuZ2xlLFxuICAgICAgICAgICAgICBjb25lT3V0ZXJBbmdsZTogby5jb25lT3V0ZXJBbmdsZSxcbiAgICAgICAgICAgICAgY29uZU91dGVyR2Fpbjogby5jb25lT3V0ZXJHYWluLFxuICAgICAgICAgICAgICBkaXN0YW5jZU1vZGVsOiBvLmRpc3RhbmNlTW9kZWwsXG4gICAgICAgICAgICAgIG1heERpc3RhbmNlOiBvLm1heERpc3RhbmNlLFxuICAgICAgICAgICAgICByZWZEaXN0YW5jZTogby5yZWZEaXN0YW5jZSxcbiAgICAgICAgICAgICAgcm9sbG9mZkZhY3Rvcjogby5yb2xsb2ZmRmFjdG9yLFxuICAgICAgICAgICAgICBwYW5uaW5nTW9kZWw6IG8ucGFubmluZ01vZGVsXG4gICAgICAgICAgICB9O1xuICAgICAgICAgIH1cblxuICAgICAgICAgIHNlbGYuX3Bhbm5lckF0dHIgPSB7XG4gICAgICAgICAgICBjb25lSW5uZXJBbmdsZTogdHlwZW9mIG8ucGFubmVyQXR0ci5jb25lSW5uZXJBbmdsZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLnBhbm5lckF0dHIuY29uZUlubmVyQW5nbGUgOiBzZWxmLl9jb25lSW5uZXJBbmdsZSxcbiAgICAgICAgICAgIGNvbmVPdXRlckFuZ2xlOiB0eXBlb2Ygby5wYW5uZXJBdHRyLmNvbmVPdXRlckFuZ2xlICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5jb25lT3V0ZXJBbmdsZSA6IHNlbGYuX2NvbmVPdXRlckFuZ2xlLFxuICAgICAgICAgICAgY29uZU91dGVyR2FpbjogdHlwZW9mIG8ucGFubmVyQXR0ci5jb25lT3V0ZXJHYWluICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5jb25lT3V0ZXJHYWluIDogc2VsZi5fY29uZU91dGVyR2FpbixcbiAgICAgICAgICAgIGRpc3RhbmNlTW9kZWw6IHR5cGVvZiBvLnBhbm5lckF0dHIuZGlzdGFuY2VNb2RlbCAhPT0gJ3VuZGVmaW5lZCcgPyBvLnBhbm5lckF0dHIuZGlzdGFuY2VNb2RlbCA6IHNlbGYuX2Rpc3RhbmNlTW9kZWwsXG4gICAgICAgICAgICBtYXhEaXN0YW5jZTogdHlwZW9mIG8ucGFubmVyQXR0ci5tYXhEaXN0YW5jZSAhPT0gJ3VuZGVmaW5lZCcgPyBvLnBhbm5lckF0dHIubWF4RGlzdGFuY2UgOiBzZWxmLl9tYXhEaXN0YW5jZSxcbiAgICAgICAgICAgIHJlZkRpc3RhbmNlOiB0eXBlb2Ygby5wYW5uZXJBdHRyLnJlZkRpc3RhbmNlICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5yZWZEaXN0YW5jZSA6IHNlbGYuX3JlZkRpc3RhbmNlLFxuICAgICAgICAgICAgcm9sbG9mZkZhY3RvcjogdHlwZW9mIG8ucGFubmVyQXR0ci5yb2xsb2ZmRmFjdG9yICE9PSAndW5kZWZpbmVkJyA/IG8ucGFubmVyQXR0ci5yb2xsb2ZmRmFjdG9yIDogc2VsZi5fcm9sbG9mZkZhY3RvcixcbiAgICAgICAgICAgIHBhbm5pbmdNb2RlbDogdHlwZW9mIG8ucGFubmVyQXR0ci5wYW5uaW5nTW9kZWwgIT09ICd1bmRlZmluZWQnID8gby5wYW5uZXJBdHRyLnBhbm5pbmdNb2RlbCA6IHNlbGYuX3Bhbm5pbmdNb2RlbFxuICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFJldHVybiB0aGlzIHNvdW5kJ3MgcGFubmVyIGF0dHJpYnV0ZSB2YWx1ZXMuXG4gICAgICAgIHNvdW5kID0gc2VsZi5fc291bmRCeUlkKHBhcnNlSW50KGFyZ3NbMF0sIDEwKSk7XG4gICAgICAgIHJldHVybiBzb3VuZCA/IHNvdW5kLl9wYW5uZXJBdHRyIDogc2VsZi5fcGFubmVyQXR0cjtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGFyZ3MubGVuZ3RoID09PSAyKSB7XG4gICAgICBvID0gYXJnc1swXTtcbiAgICAgIGlkID0gcGFyc2VJbnQoYXJnc1sxXSwgMTApO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSB0aGUgdmFsdWVzIG9mIHRoZSBzcGVjaWZpZWQgc291bmRzLlxuICAgIHZhciBpZHMgPSBzZWxmLl9nZXRTb3VuZElkcyhpZCk7XG4gICAgZm9yICh2YXIgaT0wOyBpPGlkcy5sZW5ndGg7IGkrKykge1xuICAgICAgc291bmQgPSBzZWxmLl9zb3VuZEJ5SWQoaWRzW2ldKTtcblxuICAgICAgaWYgKHNvdW5kKSB7XG4gICAgICAgIC8vIE1lcmdlIHRoZSBuZXcgdmFsdWVzIGludG8gdGhlIHNvdW5kLlxuICAgICAgICB2YXIgcGEgPSBzb3VuZC5fcGFubmVyQXR0cjtcbiAgICAgICAgcGEgPSB7XG4gICAgICAgICAgY29uZUlubmVyQW5nbGU6IHR5cGVvZiBvLmNvbmVJbm5lckFuZ2xlICE9PSAndW5kZWZpbmVkJyA/IG8uY29uZUlubmVyQW5nbGUgOiBwYS5jb25lSW5uZXJBbmdsZSxcbiAgICAgICAgICBjb25lT3V0ZXJBbmdsZTogdHlwZW9mIG8uY29uZU91dGVyQW5nbGUgIT09ICd1bmRlZmluZWQnID8gby5jb25lT3V0ZXJBbmdsZSA6IHBhLmNvbmVPdXRlckFuZ2xlLFxuICAgICAgICAgIGNvbmVPdXRlckdhaW46IHR5cGVvZiBvLmNvbmVPdXRlckdhaW4gIT09ICd1bmRlZmluZWQnID8gby5jb25lT3V0ZXJHYWluIDogcGEuY29uZU91dGVyR2FpbixcbiAgICAgICAgICBkaXN0YW5jZU1vZGVsOiB0eXBlb2Ygby5kaXN0YW5jZU1vZGVsICE9PSAndW5kZWZpbmVkJyA/IG8uZGlzdGFuY2VNb2RlbCA6IHBhLmRpc3RhbmNlTW9kZWwsXG4gICAgICAgICAgbWF4RGlzdGFuY2U6IHR5cGVvZiBvLm1heERpc3RhbmNlICE9PSAndW5kZWZpbmVkJyA/IG8ubWF4RGlzdGFuY2UgOiBwYS5tYXhEaXN0YW5jZSxcbiAgICAgICAgICByZWZEaXN0YW5jZTogdHlwZW9mIG8ucmVmRGlzdGFuY2UgIT09ICd1bmRlZmluZWQnID8gby5yZWZEaXN0YW5jZSA6IHBhLnJlZkRpc3RhbmNlLFxuICAgICAgICAgIHJvbGxvZmZGYWN0b3I6IHR5cGVvZiBvLnJvbGxvZmZGYWN0b3IgIT09ICd1bmRlZmluZWQnID8gby5yb2xsb2ZmRmFjdG9yIDogcGEucm9sbG9mZkZhY3RvcixcbiAgICAgICAgICBwYW5uaW5nTW9kZWw6IHR5cGVvZiBvLnBhbm5pbmdNb2RlbCAhPT0gJ3VuZGVmaW5lZCcgPyBvLnBhbm5pbmdNb2RlbCA6IHBhLnBhbm5pbmdNb2RlbFxuICAgICAgICB9O1xuXG4gICAgICAgIC8vIENyZWF0ZSBhIG5ldyBwYW5uZXIgbm9kZSBpZiBvbmUgZG9lc24ndCBhbHJlYWR5IGV4aXN0LlxuICAgICAgICB2YXIgcGFubmVyID0gc291bmQuX3Bhbm5lcjtcbiAgICAgICAgaWYgKCFwYW5uZXIpIHtcbiAgICAgICAgICAvLyBNYWtlIHN1cmUgd2UgaGF2ZSBhIHBvc2l0aW9uIHRvIHNldHVwIHRoZSBub2RlIHdpdGguXG4gICAgICAgICAgaWYgKCFzb3VuZC5fcG9zKSB7XG4gICAgICAgICAgICBzb3VuZC5fcG9zID0gc2VsZi5fcG9zIHx8IFswLCAwLCAtMC41XTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBDcmVhdGUgYSBuZXcgcGFubmVyIG5vZGUuXG4gICAgICAgICAgc2V0dXBQYW5uZXIoc291bmQsICdzcGF0aWFsJyk7XG4gICAgICAgICAgcGFubmVyID0gc291bmQuX3Bhbm5lclxuICAgICAgICB9XG5cbiAgICAgICAgLy8gVXBkYXRlIHRoZSBwYW5uZXIgdmFsdWVzIG9yIGNyZWF0ZSBhIG5ldyBwYW5uZXIgaWYgbm9uZSBleGlzdHMuXG4gICAgICAgIHBhbm5lci5jb25lSW5uZXJBbmdsZSA9IHBhLmNvbmVJbm5lckFuZ2xlO1xuICAgICAgICBwYW5uZXIuY29uZU91dGVyQW5nbGUgPSBwYS5jb25lT3V0ZXJBbmdsZTtcbiAgICAgICAgcGFubmVyLmNvbmVPdXRlckdhaW4gPSBwYS5jb25lT3V0ZXJHYWluO1xuICAgICAgICBwYW5uZXIuZGlzdGFuY2VNb2RlbCA9IHBhLmRpc3RhbmNlTW9kZWw7XG4gICAgICAgIHBhbm5lci5tYXhEaXN0YW5jZSA9IHBhLm1heERpc3RhbmNlO1xuICAgICAgICBwYW5uZXIucmVmRGlzdGFuY2UgPSBwYS5yZWZEaXN0YW5jZTtcbiAgICAgICAgcGFubmVyLnJvbGxvZmZGYWN0b3IgPSBwYS5yb2xsb2ZmRmFjdG9yO1xuICAgICAgICBwYW5uZXIucGFubmluZ01vZGVsID0gcGEucGFubmluZ01vZGVsO1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBzZWxmO1xuICB9O1xuXG4gIC8qKiBTaW5nbGUgU291bmQgTWV0aG9kcyAqKi9cbiAgLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cblxuICAvKipcbiAgICogQWRkIG5ldyBwcm9wZXJ0aWVzIHRvIHRoZSBjb3JlIFNvdW5kIGluaXQuXG4gICAqIEBwYXJhbSAge0Z1bmN0aW9ufSBfc3VwZXIgQ29yZSBTb3VuZCBpbml0IG1ldGhvZC5cbiAgICogQHJldHVybiB7U291bmR9XG4gICAqL1xuICBTb3VuZC5wcm90b3R5cGUuaW5pdCA9IChmdW5jdGlvbihfc3VwZXIpIHtcbiAgICByZXR1cm4gZnVuY3Rpb24oKSB7XG4gICAgICB2YXIgc2VsZiA9IHRoaXM7XG4gICAgICB2YXIgcGFyZW50ID0gc2VsZi5fcGFyZW50O1xuXG4gICAgICAvLyBTZXR1cCB1c2VyLWRlZmluZWQgZGVmYXVsdCBwcm9wZXJ0aWVzLlxuICAgICAgc2VsZi5fb3JpZW50YXRpb24gPSBwYXJlbnQuX29yaWVudGF0aW9uO1xuICAgICAgc2VsZi5fc3RlcmVvID0gcGFyZW50Ll9zdGVyZW87XG4gICAgICBzZWxmLl9wb3MgPSBwYXJlbnQuX3BvcztcbiAgICAgIHNlbGYuX3Bhbm5lckF0dHIgPSBwYXJlbnQuX3Bhbm5lckF0dHI7XG5cbiAgICAgIC8vIENvbXBsZXRlIGluaXRpbGl6YXRpb24gd2l0aCBob3dsZXIuanMgY29yZSBTb3VuZCdzIGluaXQgZnVuY3Rpb24uXG4gICAgICBfc3VwZXIuY2FsbCh0aGlzKTtcblxuICAgICAgLy8gSWYgYSBzdGVyZW8gb3IgcG9zaXRpb24gd2FzIHNwZWNpZmllZCwgc2V0IGl0IHVwLlxuICAgICAgaWYgKHNlbGYuX3N0ZXJlbykge1xuICAgICAgICBwYXJlbnQuc3RlcmVvKHNlbGYuX3N0ZXJlbyk7XG4gICAgICB9IGVsc2UgaWYgKHNlbGYuX3Bvcykge1xuICAgICAgICBwYXJlbnQucG9zKHNlbGYuX3Bvc1swXSwgc2VsZi5fcG9zWzFdLCBzZWxmLl9wb3NbMl0sIHNlbGYuX2lkKTtcbiAgICAgIH1cbiAgICB9O1xuICB9KShTb3VuZC5wcm90b3R5cGUuaW5pdCk7XG5cbiAgLyoqXG4gICAqIE92ZXJyaWRlIHRoZSBTb3VuZC5yZXNldCBtZXRob2QgdG8gY2xlYW4gdXAgcHJvcGVydGllcyBmcm9tIHRoZSBzcGF0aWFsIHBsdWdpbi5cbiAgICogQHBhcmFtICB7RnVuY3Rpb259IF9zdXBlciBTb3VuZCByZXNldCBtZXRob2QuXG4gICAqIEByZXR1cm4ge1NvdW5kfVxuICAgKi9cbiAgU291bmQucHJvdG90eXBlLnJlc2V0ID0gKGZ1bmN0aW9uKF9zdXBlcikge1xuICAgIHJldHVybiBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBzZWxmID0gdGhpcztcbiAgICAgIHZhciBwYXJlbnQgPSBzZWxmLl9wYXJlbnQ7XG5cbiAgICAgIC8vIFJlc2V0IGFsbCBzcGF0aWFsIHBsdWdpbiBwcm9wZXJ0aWVzIG9uIHRoaXMgc291bmQuXG4gICAgICBzZWxmLl9vcmllbnRhdGlvbiA9IHBhcmVudC5fb3JpZW50YXRpb247XG4gICAgICBzZWxmLl9zdGVyZW8gPSBwYXJlbnQuX3N0ZXJlbztcbiAgICAgIHNlbGYuX3BvcyA9IHBhcmVudC5fcG9zO1xuICAgICAgc2VsZi5fcGFubmVyQXR0ciA9IHBhcmVudC5fcGFubmVyQXR0cjtcblxuICAgICAgLy8gSWYgYSBzdGVyZW8gb3IgcG9zaXRpb24gd2FzIHNwZWNpZmllZCwgc2V0IGl0IHVwLlxuICAgICAgaWYgKHNlbGYuX3N0ZXJlbykge1xuICAgICAgICBwYXJlbnQuc3RlcmVvKHNlbGYuX3N0ZXJlbyk7XG4gICAgICB9IGVsc2UgaWYgKHNlbGYuX3Bvcykge1xuICAgICAgICBwYXJlbnQucG9zKHNlbGYuX3Bvc1swXSwgc2VsZi5fcG9zWzFdLCBzZWxmLl9wb3NbMl0sIHNlbGYuX2lkKTtcbiAgICAgIH0gZWxzZSBpZiAoc2VsZi5fcGFubmVyKSB7XG4gICAgICAgIC8vIERpc2Nvbm5lY3QgdGhlIHBhbm5lci5cbiAgICAgICAgc2VsZi5fcGFubmVyLmRpc2Nvbm5lY3QoMCk7XG4gICAgICAgIHNlbGYuX3Bhbm5lciA9IHVuZGVmaW5lZDtcbiAgICAgICAgcGFyZW50Ll9yZWZyZXNoQnVmZmVyKHNlbGYpO1xuICAgICAgfVxuXG4gICAgICAvLyBDb21wbGV0ZSByZXNldHRpbmcgb2YgdGhlIHNvdW5kLlxuICAgICAgcmV0dXJuIF9zdXBlci5jYWxsKHRoaXMpO1xuICAgIH07XG4gIH0pKFNvdW5kLnByb3RvdHlwZS5yZXNldCk7XG5cbiAgLyoqIEhlbHBlciBNZXRob2RzICoqL1xuICAvKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqL1xuXG4gIC8qKlxuICAgKiBDcmVhdGUgYSBuZXcgcGFubmVyIG5vZGUgYW5kIHNhdmUgaXQgb24gdGhlIHNvdW5kLlxuICAgKiBAcGFyYW0gIHtTb3VuZH0gc291bmQgU3BlY2lmaWMgc291bmQgdG8gc2V0dXAgcGFubmluZyBvbi5cbiAgICogQHBhcmFtIHtTdHJpbmd9IHR5cGUgVHlwZSBvZiBwYW5uZXIgdG8gY3JlYXRlOiAnc3RlcmVvJyBvciAnc3BhdGlhbCcuXG4gICAqL1xuICB2YXIgc2V0dXBQYW5uZXIgPSBmdW5jdGlvbihzb3VuZCwgdHlwZSkge1xuICAgIHR5cGUgPSB0eXBlIHx8ICdzcGF0aWFsJztcblxuICAgIC8vIENyZWF0ZSB0aGUgbmV3IHBhbm5lciBub2RlLlxuICAgIGlmICh0eXBlID09PSAnc3BhdGlhbCcpIHtcbiAgICAgIHNvdW5kLl9wYW5uZXIgPSBIb3dsZXIuY3R4LmNyZWF0ZVBhbm5lcigpO1xuICAgICAgc291bmQuX3Bhbm5lci5jb25lSW5uZXJBbmdsZSA9IHNvdW5kLl9wYW5uZXJBdHRyLmNvbmVJbm5lckFuZ2xlO1xuICAgICAgc291bmQuX3Bhbm5lci5jb25lT3V0ZXJBbmdsZSA9IHNvdW5kLl9wYW5uZXJBdHRyLmNvbmVPdXRlckFuZ2xlO1xuICAgICAgc291bmQuX3Bhbm5lci5jb25lT3V0ZXJHYWluID0gc291bmQuX3Bhbm5lckF0dHIuY29uZU91dGVyR2FpbjtcbiAgICAgIHNvdW5kLl9wYW5uZXIuZGlzdGFuY2VNb2RlbCA9IHNvdW5kLl9wYW5uZXJBdHRyLmRpc3RhbmNlTW9kZWw7XG4gICAgICBzb3VuZC5fcGFubmVyLm1heERpc3RhbmNlID0gc291bmQuX3Bhbm5lckF0dHIubWF4RGlzdGFuY2U7XG4gICAgICBzb3VuZC5fcGFubmVyLnJlZkRpc3RhbmNlID0gc291bmQuX3Bhbm5lckF0dHIucmVmRGlzdGFuY2U7XG4gICAgICBzb3VuZC5fcGFubmVyLnJvbGxvZmZGYWN0b3IgPSBzb3VuZC5fcGFubmVyQXR0ci5yb2xsb2ZmRmFjdG9yO1xuICAgICAgc291bmQuX3Bhbm5lci5wYW5uaW5nTW9kZWwgPSBzb3VuZC5fcGFubmVyQXR0ci5wYW5uaW5nTW9kZWw7XG5cbiAgICAgIGlmICh0eXBlb2Ygc291bmQuX3Bhbm5lci5wb3NpdGlvblggIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHNvdW5kLl9wYW5uZXIucG9zaXRpb25YLnNldFZhbHVlQXRUaW1lKHNvdW5kLl9wb3NbMF0sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICBzb3VuZC5fcGFubmVyLnBvc2l0aW9uWS5zZXRWYWx1ZUF0VGltZShzb3VuZC5fcG9zWzFdLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgICAgc291bmQuX3Bhbm5lci5wb3NpdGlvblouc2V0VmFsdWVBdFRpbWUoc291bmQuX3Bvc1syXSwgSG93bGVyLmN0eC5jdXJyZW50VGltZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZC5fcGFubmVyLnNldFBvc2l0aW9uKHNvdW5kLl9wb3NbMF0sIHNvdW5kLl9wb3NbMV0sIHNvdW5kLl9wb3NbMl0pO1xuICAgICAgfVxuXG4gICAgICBpZiAodHlwZW9mIHNvdW5kLl9wYW5uZXIub3JpZW50YXRpb25YICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzb3VuZC5fcGFubmVyLm9yaWVudGF0aW9uWC5zZXRWYWx1ZUF0VGltZShzb3VuZC5fb3JpZW50YXRpb25bMF0sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICBzb3VuZC5fcGFubmVyLm9yaWVudGF0aW9uWS5zZXRWYWx1ZUF0VGltZShzb3VuZC5fb3JpZW50YXRpb25bMV0sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgICBzb3VuZC5fcGFubmVyLm9yaWVudGF0aW9uWi5zZXRWYWx1ZUF0VGltZShzb3VuZC5fb3JpZW50YXRpb25bMl0sIEhvd2xlci5jdHguY3VycmVudFRpbWUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc291bmQuX3Bhbm5lci5zZXRPcmllbnRhdGlvbihzb3VuZC5fb3JpZW50YXRpb25bMF0sIHNvdW5kLl9vcmllbnRhdGlvblsxXSwgc291bmQuX29yaWVudGF0aW9uWzJdKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgc291bmQuX3Bhbm5lciA9IEhvd2xlci5jdHguY3JlYXRlU3RlcmVvUGFubmVyKCk7XG4gICAgICBzb3VuZC5fcGFubmVyLnBhbi5zZXRWYWx1ZUF0VGltZShzb3VuZC5fc3RlcmVvLCBIb3dsZXIuY3R4LmN1cnJlbnRUaW1lKTtcbiAgICB9XG5cbiAgICBzb3VuZC5fcGFubmVyLmNvbm5lY3Qoc291bmQuX25vZGUpO1xuXG4gICAgLy8gVXBkYXRlIHRoZSBjb25uZWN0aW9ucy5cbiAgICBpZiAoIXNvdW5kLl9wYXVzZWQpIHtcbiAgICAgIHNvdW5kLl9wYXJlbnQucGF1c2Uoc291bmQuX2lkLCB0cnVlKS5wbGF5KHNvdW5kLl9pZCwgdHJ1ZSk7XG4gICAgfVxuICB9O1xufSkoKTtcbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgRW5lbXlUeXBlLFxuICBHYW1lU2NyZWVuLFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgU1BFTExfT1JERVIsXG4gIFNQRUxMUyxcbiAgU3BlbGxJZCxcbiAgV0FORF9NQVJLRVJfTU9ERVMsXG4gIFdhbmRNYXJrZXJNb2RlLFxufSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IGxvYWRIaWdoU2NvcmUsIHNhdmVIaWdoU2NvcmUgfSBmcm9tICcuL3BsYXRmb3JtJztcbmltcG9ydCB7XG4gIE1lZGlhQ2hlY2tSZXN1bHQsXG4gIGlzRmVhdHVyZUJsb2NrZWRCeVBvbGljeSxcbiAgcXVlcnlQZXJtaXNzaW9uU3RhdGUsXG59IGZyb20gJy4vc3lzdGVtcy9tZWRpYVBlcm1pc3Npb25zJztcbmltcG9ydCB7IEF1ZGlvTWFuYWdlciB9IGZyb20gJy4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgeyBFbmVteVZpc3VhbCwgUHJvamVjdGlsZVZpc3VhbCwgU2NlbmUzRCB9IGZyb20gJy4vc3lzdGVtcy9zY2VuZTNkJztcbmltcG9ydCB7IFdlYmNhbVdhbmRUcmFja2VyIH0gZnJvbSAnLi9zeXN0ZW1zL3dlYmNhbVRyYWNrZXInO1xuaW1wb3J0IHsgVm9pY2VTcGVsbENhc3RlciB9IGZyb20gJy4vc3lzdGVtcy92b2ljZUNhc3Rlcic7XG5cbmludGVyZmFjZSBFbmVteUVudGl0eSB7XG4gIGlkOiBudW1iZXI7XG4gIHR5cGU6IEVuZW15VHlwZTtcbiAgcG9zOiBUSFJFRS5WZWN0b3IzO1xuICB2ZWxaOiBudW1iZXI7XG4gIGJhc2VYOiBudW1iZXI7XG4gIGhwOiBudW1iZXI7XG4gIG1heEhwOiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIHdlYXZlU3BlZWQ6IG51bWJlcjtcbiAgZnJvemVuVGltZXI6IG51bWJlcjtcbiAgc3RhZ2dlclRpbWVyOiBudW1iZXI7XG4gIGF0dGFja0Nvb2xkb3duOiBudW1iZXI7XG4gIGF0dGFja0ludGVydmFsOiBudW1iZXI7XG4gIHRlbGVncmFwaFRpbWVyOiBudW1iZXI7XG4gIHRlbGVncmFwaER1cmF0aW9uOiBudW1iZXI7XG4gIHByb2plY3RpbGVTcGVlZDogbnVtYmVyO1xuICBwcm9qZWN0aWxlRGFtYWdlOiBudW1iZXI7XG4gIG1lbGVlRGFtYWdlOiBudW1iZXI7XG4gIG1lbGVlQ29vbGRvd246IG51bWJlcjtcbiAgdmlzOiBFbmVteVZpc3VhbDtcbn1cblxuaW50ZXJmYWNlIFByb2plY3RpbGVFbnRpdHkge1xuICBpZDogbnVtYmVyO1xuICBmcm9tUGxheWVyOiBib29sZWFuO1xuICBraW5kOiBTcGVsbElkIHwgJ2VuZW15X2dvbGVtJyB8ICdlbmVteV93aXNwJztcbiAgcG9zOiBUSFJFRS5WZWN0b3IzO1xuICB2ZWw6IFRIUkVFLlZlY3RvcjM7XG4gIGRhbWFnZTogbnVtYmVyO1xuICByYWRpdXM6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICB2aXM6IFByb2plY3RpbGVWaXN1YWw7XG4gIGhpdEVuZW15SWRzPzogU2V0PG51bWJlcj47XG59XG5cbmludGVyZmFjZSBXYXZlRGVmIHtcbiAgdGl0bGVKYTogc3RyaW5nO1xuICBzcGF3bnM6IEFycmF5PHsgdHlwZTogRW5lbXlUeXBlOyB4OiBudW1iZXI7IHo6IG51bWJlcjsgZGVsYXk6IG51bWJlciB9Pjtcbn1cblxuaW50ZXJmYWNlIFdhdmVEaWZmaWN1bHR5IHtcbiAgc3BlZWRNdWw6IG51bWJlcjtcbiAgaHBNdWw6IG51bWJlcjtcbiAgY29vbGRvd25NdWw6IG51bWJlcjtcbiAgdGVsZWdyYXBoTXVsOiBudW1iZXI7XG4gIHByb2pTcGVlZE11bDogbnVtYmVyO1xuICBkYW1hZ2VNdWw6IG51bWJlcjtcbiAgd2VhdmVTcGVlZDogbnVtYmVyO1xufVxuXG5jb25zdCBXQVZFX0RJRkZJQ1VMVFk6IFdhdmVEaWZmaWN1bHR5W10gPSBbXG4gIC8vIFdhdmUgMTogR2VudGxlIG9uYm9hcmRpbmcgXHUyMDE0IHNsb3cgZ29sZW0sIGxvbmcgd2luZHVwLCBwbGVudHkgb2YgdGltZSB0byBhaW0gJiBjYXN0XG4gIHsgc3BlZWRNdWw6IDAuNjAsIGhwTXVsOiAwLjc4LCBjb29sZG93bk11bDogMS40NSwgdGVsZWdyYXBoTXVsOiAxLjQyLCBwcm9qU3BlZWRNdWw6IDAuNjgsIGRhbWFnZU11bDogMC43MCwgd2VhdmVTcGVlZDogMS4wNSB9LFxuICAvLyBXYXZlIDI6IEludHJvZHVjZSBBcmNhbmUgV2lzcCB3aXRoIGdlbmVyb3VzIHNwYWNpbmdcbiAgeyBzcGVlZE11bDogMC43MiwgaHBNdWw6IDAuODUsIGNvb2xkb3duTXVsOiAxLjMyLCB0ZWxlZ3JhcGhNdWw6IDEuMzAsIHByb2pTcGVlZE11bDogMC43NiwgZGFtYWdlTXVsOiAwLjc4LCB3ZWF2ZVNwZWVkOiAxLjIwIH0sXG4gIC8vIFdhdmUgMzogTW9kZXJhdGUgcmFtcC11cFxuICB7IHNwZWVkTXVsOiAwLjg0LCBocE11bDogMC45NCwgY29vbGRvd25NdWw6IDEuMTgsIHRlbGVncmFwaE11bDogMS4xNSwgcHJvalNwZWVkTXVsOiAwLjg2LCBkYW1hZ2VNdWw6IDAuODgsIHdlYXZlU3BlZWQ6IDEuMzggfSxcbiAgLy8gV2F2ZSA0OiBUZW5zZSBhcmNhbmUgZHVlbFxuICB7IHNwZWVkTXVsOiAwLjk0LCBocE11bDogMS4wMCwgY29vbGRvd25NdWw6IDEuMDYsIHRlbGVncmFwaE11bDogMS4wNSwgcHJvalNwZWVkTXVsOiAwLjk1LCBkYW1hZ2VNdWw6IDAuOTUsIHdlYXZlU3BlZWQ6IDEuNTIgfSxcbiAgLy8gV2F2ZSA1OiBDbGltYWN0aWMgZmluYWxlXG4gIHsgc3BlZWRNdWw6IDEuMDIsIGhwTXVsOiAxLjA1LCBjb29sZG93bk11bDogMC45OCwgdGVsZWdyYXBoTXVsOiAxLjAwLCBwcm9qU3BlZWRNdWw6IDEuMDAsIGRhbWFnZU11bDogMS4wMCwgd2VhdmVTcGVlZDogMS42NSB9LFxuXTtcblxuY29uc3QgV0FWRVM6IFdhdmVEZWZbXSA9IFtcbiAge1xuICAgIHRpdGxlSmE6ICdcdTdCMkMxXHU2Q0UyXHUzMEZCXHU4OEM1XHU3NTMyXHU3N0YzXHUzMEI0XHUzMEZDXHUzMEVDXHUzMEUwJyxcbiAgICBzcGF3bnM6IFtcbiAgICAgIHsgdHlwZTogJ2dvbGVtJywgeDogMCwgejogLTIxLCBkZWxheTogMC42IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHRpdGxlSmE6ICdcdTdCMkMyXHU2Q0UyXHUzMEZCXHU3OUQ4XHU4ODUzXHUzMDZFXHU0RUExXHU5NzBBXHU4OTcyXHU2NzY1JyxcbiAgICBzcGF3bnM6IFtcbiAgICAgIHsgdHlwZTogJ3dpc3AnLCB4OiAtMi42LCB6OiAtMjAsIGRlbGF5OiAwLjggfSxcbiAgICAgIHsgdHlwZTogJ2dvbGVtJywgeDogMi4wLCB6OiAtMjMsIGRlbGF5OiA0LjggfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgdGl0bGVKYTogJ1x1N0IyQzNcdTZDRTJcdTMwRkJcdTUzQ0NcdTk4MkRcdTMwNkVcdTc3RjNcdTVERThcdTRFQkEnLFxuICAgIHNwYXduczogW1xuICAgICAgeyB0eXBlOiAnZ29sZW0nLCB4OiAtMi44LCB6OiAtMjEsIGRlbGF5OiAwLjYgfSxcbiAgICAgIHsgdHlwZTogJ3dpc3AnLCB4OiAwLjQsIHo6IC0yMCwgZGVsYXk6IDQuMiB9LFxuICAgICAgeyB0eXBlOiAnZ29sZW0nLCB4OiAyLjgsIHo6IC0yMywgZGVsYXk6IDguMCB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICB0aXRsZUphOiAnXHU3QjJDNFx1NkNFMlx1MzBGQlx1OUI1NFx1NUMwRVx1MzA2RVx1NTMwNVx1NTZGMlx1N0RCMicsXG4gICAgc3Bhd25zOiBbXG4gICAgICB7IHR5cGU6ICd3aXNwJywgeDogLTMuNCwgejogLTE5LCBkZWxheTogMC42IH0sXG4gICAgICB7IHR5cGU6ICdnb2xlbScsIHg6IDAsIHo6IC0yMywgZGVsYXk6IDMuMiB9LFxuICAgICAgeyB0eXBlOiAnd2lzcCcsIHg6IDMuNCwgejogLTIwLCBkZWxheTogNi40IH0sXG4gICAgICB7IHR5cGU6ICdnb2xlbScsIHg6IC0yLjgsIHo6IC0yNSwgZGVsYXk6IDkuNiB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICB0aXRsZUphOiAnXHU2NzAwXHU3RDQyXHU2Q0UyXHUzMEZCXHU1M0U0XHU0RUUzXHU1Qjg4XHU4Qjc3XHU4MDA1XHU4RUNEXHU1NkUzJyxcbiAgICBzcGF3bnM6IFtcbiAgICAgIHsgdHlwZTogJ2dvbGVtJywgeDogLTMuMiwgejogLTIyLCBkZWxheTogMC42IH0sXG4gICAgICB7IHR5cGU6ICd3aXNwJywgeDogMCwgejogLTE5LCBkZWxheTogMi44IH0sXG4gICAgICB7IHR5cGU6ICdnb2xlbScsIHg6IDMuMiwgejogLTIyLCBkZWxheTogNS40IH0sXG4gICAgICB7IHR5cGU6ICd3aXNwJywgeDogLTMuNiwgejogLTIwLCBkZWxheTogOC4wIH0sXG4gICAgICB7IHR5cGU6ICdnb2xlbScsIHg6IDAsIHo6IC0yNSwgZGVsYXk6IDEwLjYgfSxcbiAgICBdLFxuICB9LFxuXTtcblxuZXhwb3J0IGNsYXNzIER1ZWxHYW1lIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHVibGljIHJlYWRvbmx5IHNjZW5lM2Q6IFNjZW5lM0Q7XG4gIHB1YmxpYyByZWFkb25seSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwdWJsaWMgcmVhZG9ubHkgd2ViY2FtOiBXZWJjYW1XYW5kVHJhY2tlcjtcbiAgcHVibGljIHJlYWRvbmx5IHZvaWNlOiBWb2ljZVNwZWxsQ2FzdGVyO1xuXG4gIHByaXZhdGUgdGltZXIgPSBuZXcgVEhSRUUuVGltZXIoKTtcbiAgcHJpdmF0ZSByYWZJZCA9IDA7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG5cbiAgcHJpdmF0ZSBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIGhwID0gMTAwO1xuICBwcml2YXRlIHJlYWRvbmx5IG1heEhwID0gMTAwO1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSBoaWdoU2NvcmUgPSAwO1xuICBwcml2YXRlIGNvbWJvID0gMDtcbiAgcHJpdmF0ZSB3YXZlSW5kZXggPSAwO1xuICBwcml2YXRlIHdhdmVCYW5uZXJUaW1lciA9IDA7XG4gIHByaXZhdGUgbmV4dFdhdmVUaW1lciA9IDA7XG5cbiAgcHJpdmF0ZSBzZWxlY3RlZFNwZWxsOiBTcGVsbElkID0gJ2lnbmlzJztcbiAgcHJpdmF0ZSBwcmltZWRTcGVsbDogU3BlbGxJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHByaW1lZFNwZWxsVGltZXIgPSAwO1xuICBwcml2YXRlIHJlYWRvbmx5IHByaW1lV2luZG93U2VjID0gMy4wO1xuICBwcml2YXRlIHJlY2VudFN3aW5nVGltZXIgPSAwO1xuICBwcml2YXRlIHJlYWRvbmx5IHN3aW5nV2luZG93U2VjID0gMS41O1xuICBwcml2YXRlIGxhc3RTd2luZ1dhcm5UaW1lID0gMDtcbiAgcHJpdmF0ZSBjb29sZG93bnM6IFJlY29yZDxTcGVsbElkLCBudW1iZXI+ID0ge1xuICAgIGlnbmlzOiAwLFxuICAgIGdsYWNpZXM6IDAsXG4gICAgdmVudHVzOiAwLFxuICAgIGFlZ2lzOiAwLFxuICB9O1xuICBwcml2YXRlIHNoaWVsZFRpbWVyID0gMDtcblxuICBwcml2YXRlIGFpbVggPSAwO1xuICBwcml2YXRlIGFpbVkgPSAwLjA1O1xuICBwcml2YXRlIHRhcmdldExvY2tlZCA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RNYXJrZXJEZXRlY3RlZCA9IGZhbHNlO1xuICBwcml2YXRlIGFyT3ZlcmxheUVuYWJsZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBrZXlzSGVsZCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIGdhbWVwYWRDYXN0TGF0Y2ggPSBmYWxzZTtcblxuICBwcml2YXRlIG5leHRFbnRpdHlJZCA9IDE7XG4gIHByaXZhdGUgZW5lbWllczogRW5lbXlFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIHByb2plY3RpbGVzOiBQcm9qZWN0aWxlRW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBwZW5kaW5nU3Bhd25zOiBBcnJheTx7IHR5cGU6IEVuZW15VHlwZTsgeDogbnVtYmVyOyB6OiBudW1iZXI7IHRpbWVMZWZ0OiBudW1iZXIgfT4gPSBbXTtcblxuICBwcml2YXRlIGxhc3RDYW1lcmFEaWFnbm9zdGljOiBNZWRpYUNoZWNrUmVzdWx0IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdFZvaWNlRGlhZ25vc3RpYzogTWVkaWFDaGVja1Jlc3VsdCB8IG51bGwgPSBudWxsO1xuXG4gIC8vIFByZXZpZXcgZ29sZW0gb24gdGl0bGUgc2NyZWVuXG4gIHByaXZhdGUgdGl0bGVQcmV2aWV3R29sZW06IEVuZW15VmlzdWFsIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCwgdmlkZW9FbDogSFRNTFZpZGVvRWxlbWVudCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zY2VuZTNkID0gbmV3IFNjZW5lM0QoY2FudmFzKTtcbiAgICB0aGlzLmF1ZGlvID0gbmV3IEF1ZGlvTWFuYWdlcigpO1xuICAgIHRoaXMud2ViY2FtID0gbmV3IFdlYmNhbVdhbmRUcmFja2VyKHZpZGVvRWwsICgpID0+IHtcbiAgICAgIHRoaXMuYXJPdmVybGF5RW5hYmxlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5zY2VuZTNkLnNldEFSV2ViY2FtTW9kZShmYWxzZSk7XG4gICAgICB0aGlzLmxhc3RDYW1lcmFEaWFnbm9zdGljID0ge1xuICAgICAgICBvazogZmFsc2UsXG4gICAgICAgIHJlYXNvbjogJ2RldmljZV9pbl91c2UnLFxuICAgICAgICBtZXNzYWdlSmE6ICdcdTMwQUJcdTMwRTFcdTMwRTlcdTYzQTVcdTdEOUFcdTMwNENcdTUyMDdcdTY1QURcdTMwNTVcdTMwOENcdTMwN0VcdTMwNTdcdTMwNUZcdTMwMDJcdTMwMENcdTUxOERcdTYzQTVcdTdEOUFcdTMwMERcdTMwNjdcdTUxOERcdTk1OEJcdTMwNjdcdTMwNERcdTMwN0VcdTMwNTknLFxuICAgICAgfTtcbiAgICAgIHRoaXMuZW1pdE1lZGlhRGlhZ25vc3RpY3MoKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgfSk7XG4gICAgdGhpcy52b2ljZSA9IG5ldyBWb2ljZVNwZWxsQ2FzdGVyKHtcbiAgICAgIG9uU3BlbGxIZWFyZDogKHNwZWxsLCB0cmFuc2NyaXB0LCBfaXNGaW5hbCkgPT4ge1xuICAgICAgICB0aGlzLnNlbGVjdFNwZWxsKHNwZWxsKTtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3ZvaWNlVGV4dCcsIGBcdThBNjBcdTU1MzFcdThBOERcdThCNThcdUZGMUFcdTMwMEMke3RyYW5zY3JpcHR9XHUzMDBEIFx1MjE5MiAke1NQRUxMU1tzcGVsbF0ubmFtZUphfWApO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh0aGlzLndlYmNhbS5pc0FjdGl2ZSgpKSB7XG4gICAgICAgICAgLy8gRHVhbCBhY3RpdmF0aW9uOiByZXF1aXJlcyBCT1RIIHZvaWNlIGluY2FudGF0aW9uIEFORCBkb3dud2FyZCB3YW5kIHN3aW5nXG4gICAgICAgICAgaWYgKHRoaXMucmVjZW50U3dpbmdUaW1lciA+IDApIHtcbiAgICAgICAgICAgIHRoaXMucmVjZW50U3dpbmdUaW1lciA9IDA7XG4gICAgICAgICAgICB0aGlzLnByaW1lZFNwZWxsID0gbnVsbDtcbiAgICAgICAgICAgIHRoaXMucHJpbWVkU3BlbGxUaW1lciA9IDA7XG4gICAgICAgICAgICB0aGlzLmVtaXQoJ3ZvaWNlVGV4dCcsIGBcdThBNjBcdTU1MzFcdTc2N0FcdTUyRDVcdUZGMUFcdTMwMEMke3RyYW5zY3JpcHR9XHUzMDBEIFx1MjE5MiAke1NQRUxMU1tzcGVsbF0ubmFtZUphfVx1RkYwMWApO1xuICAgICAgICAgICAgdGhpcy5jYXN0U3BlbGwoc3BlbGwpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnByaW1lZFNwZWxsID0gc3BlbGw7XG4gICAgICAgICAgICB0aGlzLnByaW1lZFNwZWxsVGltZXIgPSB0aGlzLnByaW1lV2luZG93U2VjO1xuICAgICAgICAgICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgICAgICAgIHRoaXMuZW1pdCgndm9pY2VUZXh0JywgYFx1MjcyOCBcdThBNjBcdTU1MzFcdTMwQzFcdTMwRTNcdTMwRkNcdTMwQjhcdUZGMUFcdTMwMEMke1NQRUxMU1tzcGVsbF0ubmFtZUphfVx1MzAwRFx1MjAxNCBcdTY3NTZcdTMwOTJcdTRFMEFcdTMwNEJcdTMwODlcdTRFMEJcdTMwNzhcdTYzMkZcdTMwNjNcdTMwNjZcdTc2N0FcdTUyRDVcdUZGMDFgKTtcbiAgICAgICAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIEZhbGxiYWNrIHdoZW4gY2FtZXJhIHRyYWNraW5nIGlzIHVuYXZhaWxhYmxlOiBjYXN0IGltbWVkaWF0ZWx5IG9uIHZvaWNlIHJlY29nbml0aW9uXG4gICAgICAgICAgdGhpcy5lbWl0KCd2b2ljZVRleHQnLCBgXHU4QTYwXHU1NTMxXHU4QThEXHU4QjU4XHVGRjFBXHUzMDBDJHt0cmFuc2NyaXB0fVx1MzAwRCBcdTIxOTIgJHtTUEVMTFNbc3BlbGxdLm5hbWVKYX1gKTtcbiAgICAgICAgICB0aGlzLmNhc3RTcGVsbChzcGVsbCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBvblRyYW5zY3JpcHQ6ICh0ZXh0KSA9PiB7XG4gICAgICAgIHRoaXMuZW1pdCgndm9pY2VUZXh0JywgYFx1OTdGM1x1NThGMFx1RkYxQVx1MzAwQyR7dGV4dH1cdTMwMERgKTtcbiAgICAgIH0sXG4gICAgICBvblN0YXR1c0NoYW5nZTogKGFjdGl2ZSwgbWVzc2FnZSwgcmVhc29uKSA9PiB7XG4gICAgICAgIGlmIChhY3RpdmUgfHwgIXJlYXNvbiB8fCByZWFzb24gPT09ICdvaycpIHtcbiAgICAgICAgICB0aGlzLmxhc3RWb2ljZURpYWdub3N0aWMgPSBudWxsO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMubGFzdFZvaWNlRGlhZ25vc3RpYyA9IHtcbiAgICAgICAgICAgIG9rOiBmYWxzZSxcbiAgICAgICAgICAgIHJlYXNvbixcbiAgICAgICAgICAgIG1lc3NhZ2VKYTogbWVzc2FnZSxcbiAgICAgICAgICB9O1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZW1pdCgndm9pY2VTdGF0dXMnLCBhY3RpdmUsIG1lc3NhZ2UpO1xuICAgICAgICB0aGlzLmVtaXRNZWRpYURpYWdub3N0aWNzKCk7XG4gICAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5oaWdoU2NvcmUgPSBhd2FpdCBsb2FkSGlnaFNjb3JlKCk7XG4gICAgYXdhaXQgdGhpcy5zY2VuZTNkLmxvYWRBc3NldHMoKTtcblxuICAgIC8vIFBsYWNlIGEgZHJhbWF0aWMgQXJtb3JlZCBTdG9uZSBHb2xlbSBpbiB0aGUgZGlzdGFuY2Ugb24gdGhlIHRpdGxlIHNjcmVlblxuICAgIHRoaXMudGl0bGVQcmV2aWV3R29sZW0gPSB0aGlzLnNjZW5lM2QuY3JlYXRlRW5lbXlWaXN1YWwoJ2dvbGVtJyk7XG4gICAgdGhpcy50aXRsZVByZXZpZXdHb2xlbS5yb290LnBvc2l0aW9uLnNldCgwLCAwLCAtMTEuNSk7XG4gICAgdGhpcy50aXRsZVByZXZpZXdHb2xlbS5ocEJhckJnLnZpc2libGUgPSBmYWxzZTtcbiAgICB0aGlzLnRpdGxlUHJldmlld0dvbGVtLmhwQmFyRmlsbC52aXNpYmxlID0gZmFsc2U7XG5cbiAgICB0aGlzLnJlZ2lzdGVyV2luZG93SGFuZGxlKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcblxuICAgIC8vIElmIGNhbWVyYSBwZXJtaXNzaW9uIHdhcyBwcmV2aW91c2x5IGdyYW50ZWQsIHN0YXJ0IGJhY2tncm91bmQgd2FuZCB0cmFja2luZyBhdXRvbWF0aWNhbGx5XG4gICAgdm9pZCB0aGlzLnRyeUF1dG9TdGFydEJhY2tncm91bmRUcmFja2luZygpO1xuXG4gICAgdGhpcy50aW1lci5yZXNldCgpO1xuICAgIGNvbnN0IGxvb3AgPSAobm93OiBudW1iZXIpID0+IHtcbiAgICAgIHRoaXMucmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUobG9vcCk7XG4gICAgICB0aGlzLnRpbWVyLnVwZGF0ZShub3cpO1xuICAgICAgY29uc3QgZHQgPSBNYXRoLm1pbih0aGlzLnRpbWVyLmdldERlbHRhKCksIDAuMDUpO1xuICAgICAgaWYgKCF0aGlzLnBhdXNlZCkge1xuICAgICAgICB0aGlzLnN0ZXAoZHQpO1xuICAgICAgfVxuICAgICAgdGhpcy5zY2VuZTNkLnJlbmRlcigpO1xuICAgIH07XG4gICAgdGhpcy5yYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZShsb29wKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTdGF0ZVNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBpbmNvbWluZyA9IHRoaXMucHJvamVjdGlsZXMuZmlsdGVyKChwKSA9PiAhcC5mcm9tUGxheWVyKS5sZW5ndGg7XG4gICAgY29uc3QgdHJhY2tpbmdBY3RpdmUgPSB0aGlzLndlYmNhbS5pc0FjdGl2ZSgpO1xuICAgIGNvbnN0IG92ZXJsYXlBY3RpdmUgPSB0aGlzLmFyT3ZlcmxheUVuYWJsZWQgJiYgdHJhY2tpbmdBY3RpdmU7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGhpZ2hTY29yZTogdGhpcy5oaWdoU2NvcmUsXG4gICAgICBsaXZlczogdGhpcy5ocCA+IDAgPyAxIDogMCxcbiAgICAgIGhwOiB0aGlzLmhwLFxuICAgICAgbWF4SHA6IHRoaXMubWF4SHAsXG4gICAgICB3YXZlOiB0aGlzLndhdmVJbmRleCArIDEsXG4gICAgICBtYXhXYXZlczogV0FWRVMubGVuZ3RoLFxuICAgICAgY29tYm86IHRoaXMuY29tYm8sXG4gICAgICBzZWxlY3RlZFNwZWxsOiB0aGlzLnNlbGVjdGVkU3BlbGwsXG4gICAgICBwcmltZWRTcGVsbDogdGhpcy5wcmltZWRTcGVsbCxcbiAgICAgIHByaW1lZFRpbWVyOiBOdW1iZXIodGhpcy5wcmltZWRTcGVsbFRpbWVyLnRvRml4ZWQoMikpLFxuICAgICAgc2hpZWxkQWN0aXZlOiB0aGlzLnNoaWVsZFRpbWVyID4gMCxcbiAgICAgIGNhbWVyYUFjdGl2ZTogb3ZlcmxheUFjdGl2ZSxcbiAgICAgIHRyYWNraW5nQWN0aXZlLFxuICAgICAgdm9pY2VBY3RpdmU6IHRoaXMudm9pY2UuaXNBY3RpdmUoKSxcbiAgICAgIG1hcmtlck1vZGU6IHRoaXMud2ViY2FtLmdldE1hcmtlck1vZGUoKSxcbiAgICAgIG1hcmtlckRldGVjdGVkOiB0aGlzLndlYmNhbS5pc01hcmtlckRldGVjdGVkKCksXG4gICAgICBjYW1lcmFTdGF0dXM6IHRyYWNraW5nQWN0aXZlXG4gICAgICAgID8gKG92ZXJsYXlBY3RpdmUgPyAnYWN0aXZlJyA6ICdiYWNrZ3JvdW5kJylcbiAgICAgICAgOiAodGhpcy5sYXN0Q2FtZXJhRGlhZ25vc3RpYz8ucmVhc29uID8/ICdvZmYnKSxcbiAgICAgIHZvaWNlU3RhdHVzOiB0aGlzLnZvaWNlLmlzQWN0aXZlKClcbiAgICAgICAgPyAnYWN0aXZlJ1xuICAgICAgICA6ICh0aGlzLmxhc3RWb2ljZURpYWdub3N0aWM/LnJlYXNvbiA/PyAnb2ZmJyksXG4gICAgICBlbmVteUNvdW50OiB0aGlzLmVuZW1pZXMubGVuZ3RoICsgdGhpcy5wZW5kaW5nU3Bhd25zLmxlbmd0aCxcbiAgICAgIGluY29taW5nUHJvamVjdGlsZXM6IGluY29taW5nLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIGFpbVg6IHRoaXMuYWltWCxcbiAgICAgICAgYWltWTogdGhpcy5haW1ZLFxuICAgICAgICBocDogdGhpcy5ocCxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNYXJrZXJNb2RlKG1vZGU6IFdhbmRNYXJrZXJNb2RlKTogdm9pZCB7XG4gICAgdGhpcy53ZWJjYW0uc2V0TWFya2VyTW9kZShtb2RlKTtcbiAgICB0aGlzLmxhc3RNYXJrZXJEZXRlY3RlZCA9IGZhbHNlO1xuICAgIGNvbnN0IGNmZyA9IFdBTkRfTUFSS0VSX01PREVTW21vZGVdO1xuICAgIHRoaXMuZW1pdCgnY2FsbG91dCcsIGBcdThGRkRcdThERTFcdTMwRTJcdTMwRkNcdTMwQzlcdUZGMUEke2NmZy5sYWJlbEphfWAsIGNmZy5zd2F0Y2hDc3MpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGVtaXRNZWRpYURpYWdub3N0aWNzKCk6IHZvaWQge1xuICAgIHRoaXMuZW1pdCgnbWVkaWFEaWFnbm9zdGljcycsIHtcbiAgICAgIGNhbWVyYTogdGhpcy5sYXN0Q2FtZXJhRGlhZ25vc3RpYyxcbiAgICAgIHZvaWNlOiB0aGlzLmxhc3RWb2ljZURpYWdub3N0aWMsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlZ2lzdGVyV2luZG93SGFuZGxlKCk6IHZvaWQge1xuICAgIGNvbnN0IHNlbGYgPSB0aGlzO1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgZ2V0IHN0YXRlKCkge1xuICAgICAgICByZXR1cm4gc2VsZi5nZXRTdGF0ZVNuYXBzaG90KCk7XG4gICAgICB9LFxuICAgICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICBzZWxmLnN0ZXAoZHQpO1xuICAgICAgICB9XG4gICAgICAgIHNlbGYuc2NlbmUzZC5yZW5kZXIoKTtcbiAgICAgIH0sXG4gICAgICBwYXVzZSgpIHtcbiAgICAgICAgc2VsZi5wYXVzZWQgPSB0cnVlO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZSgpIHtcbiAgICAgICAgc2VsZi5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0sXG4gICAgICBjYXN0U3BlbGwoc3BlbGw6IFNwZWxsSWQpIHtcbiAgICAgICAgc2VsZi5zZWxlY3RTcGVsbChzcGVsbCk7XG4gICAgICAgIHNlbGYuY2FzdFNwZWxsKHNwZWxsKTtcbiAgICAgIH0sXG4gICAgICBzZWxlY3RTcGVsbChzcGVsbDogU3BlbGxJZCkge1xuICAgICAgICBzZWxmLnNlbGVjdFNwZWxsKHNwZWxsKTtcbiAgICAgIH0sXG4gICAgICBzZXRNYXJrZXJNb2RlKG1vZGU6IFdhbmRNYXJrZXJNb2RlKSB7XG4gICAgICAgIHNlbGYuc2V0TWFya2VyTW9kZShtb2RlKTtcbiAgICAgIH0sXG4gICAgICBzZXRBaW0obmRjWDogbnVtYmVyLCBuZGNZOiBudW1iZXIpIHtcbiAgICAgICAgc2VsZi5zZXRBaW1OREMobmRjWCwgbmRjWSk7XG4gICAgICB9LFxuICAgICAgc2ltdWxhdGVXYW5kU3dpbmcoKSB7XG4gICAgICAgIHJldHVybiBzZWxmLmhhbmRsZVdhbmRTd2luZygpO1xuICAgICAgfSxcbiAgICAgIHNpbXVsYXRlVm9pY2VUcmFuc2NyaXB0KHRleHQ6IHN0cmluZykge1xuICAgICAgICByZXR1cm4gc2VsZi52b2ljZS5wcm9jZXNzVHJhbnNjcmlwdCh0ZXh0LCB0cnVlKTtcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgdHJ5QXV0b1N0YXJ0QmFja2dyb3VuZFRyYWNraW5nKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLndlYmNhbS5pc0FjdGl2ZSgpKSByZXR1cm47XG4gICAgaWYgKCF3aW5kb3cuaXNTZWN1cmVDb250ZXh0IHx8IGlzRmVhdHVyZUJsb2NrZWRCeVBvbGljeSgnY2FtZXJhJykpIHJldHVybjtcbiAgICBjb25zdCBwZXJtU3RhdGUgPSBhd2FpdCBxdWVyeVBlcm1pc3Npb25TdGF0ZSgnY2FtZXJhJyk7XG4gICAgaWYgKHBlcm1TdGF0ZSAhPT0gJ2dyYW50ZWQnKSByZXR1cm47XG5cbiAgICBjb25zdCByZXMgPSBhd2FpdCB0aGlzLndlYmNhbS5zdGFydChmYWxzZSk7XG4gICAgaWYgKHJlcy5vaykge1xuICAgICAgdGhpcy5sYXN0Q2FtZXJhRGlhZ25vc3RpYyA9IG51bGw7XG4gICAgICB0aGlzLndlYmNhbS5zZXRWaWRlb092ZXJsYXlWaXNpYmxlKHRoaXMuYXJPdmVybGF5RW5hYmxlZCk7XG4gICAgICB0aGlzLnNjZW5lM2Quc2V0QVJXZWJjYW1Nb2RlKFxuICAgICAgICB0aGlzLmFyT3ZlcmxheUVuYWJsZWQsXG4gICAgICAgIHRoaXMuYXJPdmVybGF5RW5hYmxlZCA/IHRoaXMud2ViY2FtLmdldFZpZGVvRWxlbWVudCgpIDogdW5kZWZpbmVkXG4gICAgICApO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgdG9nZ2xlQ2FtZXJhKCk6IFByb21pc2U8Ym9vbGVhbj4ge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKHRoaXMuYXJPdmVybGF5RW5hYmxlZCAmJiB0aGlzLndlYmNhbS5pc0FjdGl2ZSgpKSB7XG4gICAgICAvLyBUdXJuIE9GRiBvbmx5IHRoZSB3ZWJjYW0gdmlkZW8gb3ZlcmxheTsga2VlcCB3ZWJjYW0gc3RyZWFtICYgd2FuZCB0cmFja2luZyBhY3RpdmUgaW4gYmFja2dyb3VuZFxuICAgICAgdGhpcy5hck92ZXJsYXlFbmFibGVkID0gZmFsc2U7XG4gICAgICB0aGlzLmxhc3RDYW1lcmFEaWFnbm9zdGljID0gbnVsbDtcbiAgICAgIHRoaXMud2ViY2FtLnNldFZpZGVvT3ZlcmxheVZpc2libGUoZmFsc2UpO1xuICAgICAgdGhpcy5zY2VuZTNkLnNldEFSV2ViY2FtTW9kZShmYWxzZSk7XG4gICAgICB0aGlzLmVtaXQoJ2NhbGxvdXQnLCAnXHU5QjU0XHU1QzBFXHU2NkY4XHU1RUFCXHUzMEUyXHUzMEZDXHUzMEM5XHVGRjA4XHU2NzU2XHU4RkZEXHU4REUxXHU3RDk5XHU3RDlBXHVGRjA5JywgJyNlNmMyNzgnKTtcbiAgICAgIHRoaXMuZW1pdE1lZGlhRGlhZ25vc3RpY3MoKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMud2ViY2FtLmlzQWN0aXZlKCkpIHtcbiAgICAgIHRoaXMuYXJPdmVybGF5RW5hYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLmxhc3RDYW1lcmFEaWFnbm9zdGljID0gbnVsbDtcbiAgICAgIHRoaXMud2ViY2FtLnNldFZpZGVvT3ZlcmxheVZpc2libGUodHJ1ZSk7XG4gICAgICB0aGlzLnNjZW5lM2Quc2V0QVJXZWJjYW1Nb2RlKHRydWUsIHRoaXMud2ViY2FtLmdldFZpZGVvRWxlbWVudCgpKTtcbiAgICAgIHRoaXMuZW1pdCgnY2FsbG91dCcsICdBUlx1MzBBQlx1MzBFMVx1MzBFOVx1NjYyMFx1NTBDRiBcdTMwQUFcdTMwRjNcdUZGMDEnLCAnIzQyZTg5ZCcpO1xuICAgICAgdGhpcy5lbWl0TWVkaWFEaWFnbm9zdGljcygpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGNvbnN0IHJlcyA9IGF3YWl0IHRoaXMud2ViY2FtLnN0YXJ0KHRydWUpO1xuICAgIGlmIChyZXMub2spIHtcbiAgICAgIHRoaXMuYXJPdmVybGF5RW5hYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLmxhc3RDYW1lcmFEaWFnbm9zdGljID0gbnVsbDtcbiAgICAgIHRoaXMuc2NlbmUzZC5zZXRBUldlYmNhbU1vZGUodHJ1ZSwgdGhpcy53ZWJjYW0uZ2V0VmlkZW9FbGVtZW50KCkpO1xuICAgICAgdGhpcy5lbWl0KCdjYWxsb3V0JywgcmVzLm1lc3NhZ2VKYSwgJyM0MmU4OWQnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hck92ZXJsYXlFbmFibGVkID0gZmFsc2U7XG4gICAgICB0aGlzLmxhc3RDYW1lcmFEaWFnbm9zdGljID0gcmVzO1xuICAgICAgdGhpcy5lbWl0KCdjYWxsb3V0JywgdGhpcy5zaG9ydE1lZGlhQ2FsbG91dChyZXMpLCAnI2U2YzI3OCcpO1xuICAgIH1cbiAgICB0aGlzLmVtaXRNZWRpYURpYWdub3N0aWNzKCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gcmVzLm9rO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG9ydE1lZGlhQ2FsbG91dChyZXM6IE1lZGlhQ2hlY2tSZXN1bHQpOiBzdHJpbmcge1xuICAgIHN3aXRjaCAocmVzLnJlYXNvbikge1xuICAgICAgY2FzZSAnaWZyYW1lX3BvbGljeV9ibG9ja2VkJzpcbiAgICAgICAgcmV0dXJuICdcdTMwQUJcdTMwRTFcdTMwRTlcdTUyMzZcdTk2NTBcdTRFMkRcdUZGMDhcdTU3Q0JcdTMwODFcdThGQkNcdTMwN0ZcdThBMkRcdTVCOUFcdUZGMDknO1xuICAgICAgY2FzZSAncGVybWlzc2lvbl9kZW5pZWQnOlxuICAgICAgICByZXR1cm4gJ1x1MzBBQlx1MzBFMVx1MzBFOVx1NkEyOVx1OTY1MFx1MzA0Q1x1NUZDNVx1ODk4MVx1MzA2N1x1MzA1OSc7XG4gICAgICBjYXNlICdnZXN0dXJlX3JlcXVpcmVkJzpcbiAgICAgICAgcmV0dXJuICdcdTUxOERcdTYzQTVcdTdEOUFcdTMwRENcdTMwQkZcdTMwRjNcdTMwNjdcdTk1OEJcdTU5Q0InO1xuICAgICAgY2FzZSAnZGV2aWNlX2luX3VzZSc6XG4gICAgICAgIHJldHVybiAnXHUzMEFCXHUzMEUxXHUzMEU5XHUzMDRDXHU0RUQ2XHUzMDY3XHU0RjdGXHU3NTI4XHU0RTJEJztcbiAgICAgIGNhc2UgJ25vdF9mb3VuZCc6XG4gICAgICAgIHJldHVybiAnXHUzMEFCXHUzMEUxXHUzMEU5XHU2NzJBXHU2OTFDXHU1MUZBJztcbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiAnXHUzMEFCXHUzMEUxXHUzMEU5XHUzMDZCXHU2M0E1XHU3RDlBXHUzMDY3XHUzMDREXHUzMDdFXHUzMDVCXHUzMDkzJztcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlVm9pY2UoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAodGhpcy52b2ljZS5pc0FjdGl2ZSgpKSB7XG4gICAgICB0aGlzLnZvaWNlLnN0b3AoKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMudm9pY2Uuc3RhcnQoKTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyByZWNvbm5lY3RNZWRpYShzaG93QVJPdmVybGF5ID0gdHJ1ZSk6IFByb21pc2U8eyBjYW1lcmFPazogYm9vbGVhbjsgdm9pY2VPazogYm9vbGVhbiB9PiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmxhc3RDYW1lcmFEaWFnbm9zdGljID0gbnVsbDtcbiAgICB0aGlzLmxhc3RWb2ljZURpYWdub3N0aWMgPSBudWxsO1xuXG4gICAgLy8gVHJpZ2dlciBib3RoIHN5bmNocm9ub3VzbHkgd2l0aGluIHRoZSBhY3RpdmUgdXNlciBnZXN0dXJlXG4gICAgY29uc3Qgdm9pY2VTdGFydGVkID0gdGhpcy52b2ljZS5pc0FjdGl2ZSgpID8gdHJ1ZSA6IHRoaXMudm9pY2Uuc3RhcnQoKTtcbiAgICBjb25zdCBzaG91bGRTaG93T3ZlcmxheSA9IHNob3dBUk92ZXJsYXk7XG4gICAgY29uc3QgY2FtUHJvbWlzZSA9IHRoaXMud2ViY2FtLmlzQWN0aXZlKClcbiAgICAgID8gUHJvbWlzZS5yZXNvbHZlPE1lZGlhQ2hlY2tSZXN1bHQ+KHsgb2s6IHRydWUsIHJlYXNvbjogJ29rJywgbWVzc2FnZUphOiAnQVJcdTMwQUJcdTMwRTFcdTMwRTlcdThGRkRcdThERTEgXHU5NThCXHU1OUNCXHVGRjAxJyB9KVxuICAgICAgOiB0aGlzLndlYmNhbS5zdGFydChzaG91bGRTaG93T3ZlcmxheSk7XG5cbiAgICBjb25zdCBjYW1SZXMgPSBhd2FpdCBjYW1Qcm9taXNlO1xuICAgIGlmIChjYW1SZXMub2spIHtcbiAgICAgIHRoaXMubGFzdENhbWVyYURpYWdub3N0aWMgPSBudWxsO1xuICAgICAgdGhpcy5hck92ZXJsYXlFbmFibGVkID0gc2hvdWxkU2hvd092ZXJsYXk7XG4gICAgICB0aGlzLndlYmNhbS5zZXRWaWRlb092ZXJsYXlWaXNpYmxlKHNob3VsZFNob3dPdmVybGF5KTtcbiAgICAgIHRoaXMuc2NlbmUzZC5zZXRBUldlYmNhbU1vZGUoXG4gICAgICAgIHNob3VsZFNob3dPdmVybGF5LFxuICAgICAgICBzaG91bGRTaG93T3ZlcmxheSA/IHRoaXMud2ViY2FtLmdldFZpZGVvRWxlbWVudCgpIDogdW5kZWZpbmVkXG4gICAgICApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmFyT3ZlcmxheUVuYWJsZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMubGFzdENhbWVyYURpYWdub3N0aWMgPSBjYW1SZXM7XG4gICAgfVxuXG4gICAgaWYgKGNhbVJlcy5vayAmJiAodGhpcy52b2ljZS5pc0FjdGl2ZSgpIHx8IHZvaWNlU3RhcnRlZCkpIHtcbiAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgJ2NhbGxvdXQnLFxuICAgICAgICBzaG91bGRTaG93T3ZlcmxheSA/ICdBUlx1MzBBQlx1MzBFMVx1MzBFOVx1MzBGQlx1OTdGM1x1NThGMFx1OEE4RFx1OEI1OCBcdTYzQTVcdTdEOUFcdTVCOENcdTRFODZcdUZGMDEnIDogJ1x1Njc1Nlx1OEZGRFx1OERFMVx1MzBGQlx1OTdGM1x1NThGMFx1OEE4RFx1OEI1OCBcdTYzQTVcdTdEOUFcdTVCOENcdTRFODZcdUZGMDEnLFxuICAgICAgICAnIzQyZTg5ZCdcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmIChjYW1SZXMub2spIHtcbiAgICAgIHRoaXMuZW1pdChcbiAgICAgICAgJ2NhbGxvdXQnLFxuICAgICAgICBzaG91bGRTaG93T3ZlcmxheSA/ICdBUlx1MzBBQlx1MzBFMVx1MzBFOVx1OEZGRFx1OERFMSBcdTk1OEJcdTU5Q0JcdUZGMDEnIDogJ1x1Njc1Nlx1MzBDOFx1MzBFOVx1MzBDM1x1MzBBRFx1MzBGM1x1MzBCMFx1OTU4Qlx1NTlDQlx1RkYwMScsXG4gICAgICAgICcjNDJlODlkJ1xuICAgICAgKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCdjYWxsb3V0JywgdGhpcy5zaG9ydE1lZGlhQ2FsbG91dChjYW1SZXMpLCAnI2U2YzI3OCcpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdE1lZGlhRGlhZ25vc3RpY3MoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB7IGNhbWVyYU9rOiBjYW1SZXMub2ssIHZvaWNlT2s6IHRoaXMudm9pY2UuaXNBY3RpdmUoKSB8fCB2b2ljZVN0YXJ0ZWQgfTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBzdGFydEdhbWUoZW5hYmxlQVJBbmRWb2ljZSA9IGZhbHNlKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG5cbiAgICBpZiAodGhpcy50aXRsZVByZXZpZXdHb2xlbSkge1xuICAgICAgdGhpcy5zY2VuZTNkLnJlbW92ZUVuZW15VmlzdWFsKHRoaXMudGl0bGVQcmV2aWV3R29sZW0pO1xuICAgICAgdGhpcy50aXRsZVByZXZpZXdHb2xlbSA9IG51bGw7XG4gICAgfVxuXG4gICAgdGhpcy5jbGVhckNvbWJhdEVudGl0aWVzKCk7XG5cbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmhwID0gdGhpcy5tYXhIcDtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLmNvbWJvID0gMDtcbiAgICB0aGlzLndhdmVJbmRleCA9IDA7XG4gICAgdGhpcy5uZXh0V2F2ZVRpbWVyID0gMDtcbiAgICB0aGlzLnNoaWVsZFRpbWVyID0gMDtcbiAgICB0aGlzLnByaW1lZFNwZWxsID0gbnVsbDtcbiAgICB0aGlzLnByaW1lZFNwZWxsVGltZXIgPSAwO1xuICAgIHRoaXMucmVjZW50U3dpbmdUaW1lciA9IDA7XG4gICAgdGhpcy5sYXN0U3dpbmdXYXJuVGltZSA9IDA7XG4gICAgdGhpcy5zY2VuZTNkLnNldFNoaWVsZEFjdGl2ZShmYWxzZSk7XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIFNQRUxMX09SREVSKSB7XG4gICAgICB0aGlzLmNvb2xkb3duc1tpZF0gPSAwO1xuICAgIH1cbiAgICB0aGlzLnNlbGVjdFNwZWxsKCdpZ25pcycpO1xuICAgIHRoaXMuc3RhcnRXYXZlKDApO1xuXG4gICAgaWYgKGVuYWJsZUFSQW5kVm9pY2UpIHtcbiAgICAgIHZvaWQgdGhpcy5yZWNvbm5lY3RNZWRpYSh0cnVlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5sYXN0Q2FtZXJhRGlhZ25vc3RpYyA9IG51bGw7XG4gICAgICB0aGlzLmxhc3RWb2ljZURpYWdub3N0aWMgPSBudWxsO1xuICAgICAgdGhpcy5lbWl0TWVkaWFEaWFnbm9zdGljcygpO1xuICAgICAgdm9pZCB0aGlzLnRyeUF1dG9TdGFydEJhY2tncm91bmRUcmFja2luZygpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0U3BlbGwoc3BlbGw6IFNwZWxsSWQpOiB2b2lkIHtcbiAgICB0aGlzLnNlbGVjdGVkU3BlbGwgPSBzcGVsbDtcbiAgICB0aGlzLnNjZW5lM2Quc2V0V2FuZFNwZWxsQ29sb3Ioc3BlbGwpO1xuICAgIHRoaXMuZW1pdCgnc3BlbGxTZWxlY3RlZCcsIHNwZWxsKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHNldEFpbU5EQyhuZGNYOiBudW1iZXIsIG5kY1k6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuYWltWCA9IE1hdGgubWF4KC0wLjk0LCBNYXRoLm1pbigwLjk0LCBuZGNYKSk7XG4gICAgdGhpcy5haW1ZID0gTWF0aC5tYXgoLTAuODIsIE1hdGgubWluKDAuODIsIG5kY1kpKTtcbiAgICB0aGlzLnNjZW5lM2Quc2V0QWltKHRoaXMuYWltWCwgdGhpcy5haW1ZKTtcbiAgICB0aGlzLmVtaXQoJ2FpbScsIHRoaXMuYWltWCwgdGhpcy5haW1ZLCB0aGlzLnRhcmdldExvY2tlZCk7XG4gIH1cblxuICBwdWJsaWMgaXNXYW5kTWFya2VyTG9ja2VkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLndlYmNhbS5pc01hcmtlckRldGVjdGVkKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0S2V5SGVsZChjb2RlOiBzdHJpbmcsIGRvd246IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAoZG93bikgdGhpcy5rZXlzSGVsZC5hZGQoY29kZSk7XG4gICAgZWxzZSB0aGlzLmtleXNIZWxkLmRlbGV0ZShjb2RlKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBIYW5kbGVzIGEgcGh5c2ljYWwgZG93bndhcmQgd2FuZCBzd2luZyBkZXRlY3RlZCBieSB0aGUgd2ViY2FtIHRyYWNrZXIuXG4gICAqIE5ldmVyIGF1dG8tZmlyZXMgSWduaXMgKG9yIGFueSBzcGVsbCkgb24gd2FuZCBzd2luZyBhbG9uZTogcmVxdWlyZXMgYSBwcmltZWRcbiAgICogdm9pY2UgaW5jYW50YXRpb24sIG9yIGJ1ZmZlcnMgdGhlIHN3aW5nIGJyaWVmbHkgZm9yIHNpbXVsdGFuZW91cyBzcGVlY2ggbGF0ZW5jeS5cbiAgICovXG4gIHB1YmxpYyBoYW5kbGVXYW5kU3dpbmcoKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcblxuICAgIGlmICh0aGlzLnByaW1lZFNwZWxsICYmIHRoaXMucHJpbWVkU3BlbGxUaW1lciA+IDApIHtcbiAgICAgIGNvbnN0IHNwZWxsID0gdGhpcy5wcmltZWRTcGVsbDtcbiAgICAgIHRoaXMucHJpbWVkU3BlbGwgPSBudWxsO1xuICAgICAgdGhpcy5wcmltZWRTcGVsbFRpbWVyID0gMDtcbiAgICAgIHRoaXMucmVjZW50U3dpbmdUaW1lciA9IDA7XG4gICAgICBjb25zdCBmaXJlZCA9IHRoaXMuY2FzdFNwZWxsKHNwZWxsKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gZmlyZWQ7XG4gICAgfVxuXG4gICAgLy8gTm8gdm9pY2UgaW5jYW50YXRpb24gcHJpbWVkOiBhbmltYXRlIHN3aW5nICYgYnVmZmVyIGJyaWVmbHkgZm9yIHNwZWVjaCBsYXRlbmN5XG4gICAgdGhpcy5yZWNlbnRTd2luZ1RpbWVyID0gdGhpcy5zd2luZ1dpbmRvd1NlYztcbiAgICB0aGlzLnNjZW5lM2QudHJpZ2dlcldhbmRTd2luZygpO1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdzd2luZycpO1xuXG4gICAgaWYgKHRoaXMuZWxhcHNlZCAtIHRoaXMubGFzdFN3aW5nV2FyblRpbWUgPiAxLjQpIHtcbiAgICAgIHRoaXMubGFzdFN3aW5nV2FyblRpbWUgPSB0aGlzLmVsYXBzZWQ7XG4gICAgICBpZiAodGhpcy52b2ljZS5pc0FjdGl2ZSgpKSB7XG4gICAgICAgIHRoaXMuZW1pdCgndm9pY2VUZXh0JywgJ1x1NEUwQlx1NjMyRlx1MzA4QVx1NjkxQ1x1NTFGQSBcdTIwMTQgXHU1NDZBXHU2NTg3XHUzMDkyXHU1NTMxXHUzMDQ4XHUzMDZBXHUzMDRDXHUzMDg5XHU0RTBBXHUzMDRCXHUzMDg5XHU0RTBCXHUzMDc4XHU2MzJGXHUzMDhCXHUzMDY4XHU3NjdBXHU1MkQ1XHVGRjAxJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmVtaXQoJ3ZvaWNlVGV4dCcsICdcdTk3RjNcdTU4RjBcdThBNjBcdTU1MzFcdTMwNENcdTMwQUFcdTMwRDVcdTMwNjdcdTMwNTkgXHUyMDE0IFx1MzBERVx1MzBBNFx1MzBBRlx1MzA5Mlx1MzBBQVx1MzBGM1x1MzA2Qlx1MzA1N1x1MzA2Nlx1NTQ2QVx1NjU4N1x1MzA5Mlx1NTUzMVx1MzA0OFx1MzA4OFx1MzA0Nlx1RkYwOFx1MzBBRlx1MzBFQVx1MzBDM1x1MzBBRiAvIDFcdTMwMUM0XHUzMEFEXHUzMEZDXHUzMDgyXHU1M0VGXHVGRjA5Jyk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBjYXN0U3BlbGwoc3BlbGw6IFNwZWxsSWQgPSB0aGlzLnNlbGVjdGVkU3BlbGwpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmNvb2xkb3duc1tzcGVsbF0gPiAwKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnByaW1lZFNwZWxsID0gbnVsbDtcbiAgICB0aGlzLnByaW1lZFNwZWxsVGltZXIgPSAwO1xuICAgIHRoaXMucmVjZW50U3dpbmdUaW1lciA9IDA7XG5cbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGNvbnN0IGNmZyA9IFNQRUxMU1tzcGVsbF07XG4gICAgdGhpcy5jb29sZG93bnNbc3BlbGxdID0gY2ZnLmNvb2xkb3duO1xuICAgIHRoaXMuc2NlbmUzZC50cmlnZ2VyV2FuZFN3aW5nKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdzd2luZycpO1xuICAgIHRoaXMuYXVkaW8ucGxheShzcGVsbCk7XG5cbiAgICBpZiAoc3BlbGwgPT09ICdhZWdpcycpIHtcbiAgICAgIHRoaXMuc2hpZWxkVGltZXIgPSAyLjQ7XG4gICAgICB0aGlzLnNjZW5lM2Quc2V0U2hpZWxkQWN0aXZlKHRydWUpO1xuICAgICAgdGhpcy5lbWl0KCdjYWxsb3V0JywgJ1x1MzBCN1x1MzBGQ1x1MzBFQlx1MzBDOVx1NUM1NVx1OTU4Qlx1RkYwMScsIGNmZy5jc3NDb2xvcik7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgLy8gQ29tcHV0ZSBzcGVsbCBvcmlnaW4gZnJvbSB3YW5kIHRpcCBhbmQgYWltIGRpcmVjdGlvbiB3aXRoIGdlbnRsZSBBUiBhaW0tYXNzaXN0XG4gICAgY29uc3Qgc3RhcnRQb3MgPSB0aGlzLnNjZW5lM2QuZ2V0V2FuZFRpcFdvcmxkUG9zaXRpb24oKTtcbiAgICBjb25zdCByYXlEaXIgPSB0aGlzLnNjZW5lM2QuZ2V0QWltUmF5RGlyZWN0aW9uKHRoaXMuYWltWCwgdGhpcy5haW1ZKTtcbiAgICBjb25zdCB0YXJnZXRQb2ludCA9IHRoaXMuY2FtZXJhVGFyZ2V0V2l0aEFzc2lzdChyYXlEaXIpO1xuICAgIGNvbnN0IGRpciA9IHRhcmdldFBvaW50LnN1YihzdGFydFBvcykubm9ybWFsaXplKCk7XG5cbiAgICBjb25zdCBzcGVlZCA9IHNwZWxsID09PSAnaWduaXMnID8gMjggOiBzcGVsbCA9PT0gJ2dsYWNpZXMnID8gMjYgOiAyNDtcbiAgICAvLyBGaXJlIChpZ25pcykgaXMgcHJpbWFyeSBkYW1hZ2UgKDM1KTsgSWNlIChnbGFjaWVzKSBmcmVlemVzICgxMik7IFRodW5kZXIgKHZlbnR1cykga25vY2tzIGJhY2sgd2l0aCBsb3dlciBkYW1hZ2UgKDEwKVxuICAgIGNvbnN0IGRhbWFnZSA9IHNwZWxsID09PSAnaWduaXMnID8gMzUgOiBzcGVsbCA9PT0gJ2dsYWNpZXMnID8gMTIgOiAxMDtcbiAgICBjb25zdCByYWRpdXMgPSBzcGVsbCA9PT0gJ3ZlbnR1cycgPyAxLjU1IDogMC45NTtcblxuICAgIGNvbnN0IHZpcyA9IHRoaXMuc2NlbmUzZC5jcmVhdGVQcm9qZWN0aWxlVmlzdWFsKHNwZWxsKTtcbiAgICB2aXMubWVzaC5wb3NpdGlvbi5jb3B5KHN0YXJ0UG9zKTtcbiAgICB2aXMubWVzaC5sb29rQXQoc3RhcnRQb3MuY2xvbmUoKS5hZGQoZGlyKSk7XG5cbiAgICB0aGlzLnByb2plY3RpbGVzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dEVudGl0eUlkKyssXG4gICAgICBmcm9tUGxheWVyOiB0cnVlLFxuICAgICAga2luZDogc3BlbGwsXG4gICAgICBwb3M6IHN0YXJ0UG9zLmNsb25lKCksXG4gICAgICB2ZWw6IGRpci5tdWx0aXBseVNjYWxhcihzcGVlZCksXG4gICAgICBkYW1hZ2UsXG4gICAgICByYWRpdXMsXG4gICAgICBsaWZlOiAyLjIsXG4gICAgICB2aXMsXG4gICAgICBoaXRFbmVteUlkczogc3BlbGwgPT09ICd2ZW50dXMnID8gbmV3IFNldDxudW1iZXI+KCkgOiB1bmRlZmluZWQsXG4gICAgfSk7XG5cbiAgICB0aGlzLmVtaXQoJ2NhbGxvdXQnLCBgJHtjZmcubmFtZUphfVx1RkYwMWAsIGNmZy5jc3NDb2xvcik7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgZmluZEVuZW15VW5kZXJSYXkocmF5RGlyOiBUSFJFRS5WZWN0b3IzKTogRW5lbXlFbnRpdHkgfCBudWxsIHtcbiAgICBjb25zdCBjYW1Qb3MgPSB0aGlzLnNjZW5lM2QuY2FtZXJhLnBvc2l0aW9uO1xuICAgIGxldCBiZXN0RW5lbXk6IEVuZW15RW50aXR5IHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3RQZXJwRGlzdCA9IDEuNjU7IC8vIGdlbmVyb3VzIGFpbS1hc3Npc3QgY29uZSBmb3Igd2ViY2FtICYgdG91Y2hcblxuICAgIGZvciAoY29uc3QgZW5lbXkgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICBjb25zdCBjZW50ZXIgPSBlbmVteS5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgZW5lbXkudHlwZSA9PT0gJ2dvbGVtJyA/IDEuNSA6IDEuMzUsIDApKTtcbiAgICAgIGNvbnN0IHRvRW5lbXkgPSBjZW50ZXIuY2xvbmUoKS5zdWIoY2FtUG9zKTtcbiAgICAgIGNvbnN0IHByb2ogPSB0b0VuZW15LmRvdChyYXlEaXIpO1xuICAgICAgaWYgKHByb2ogPD0gMS4wKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGNsb3Nlc3RPblJheSA9IGNhbVBvcy5jbG9uZSgpLmFkZFNjYWxlZFZlY3RvcihyYXlEaXIsIHByb2opO1xuICAgICAgY29uc3QgcGVycCA9IGNsb3Nlc3RPblJheS5kaXN0YW5jZVRvKGNlbnRlcik7XG4gICAgICBpZiAocGVycCA8IGJlc3RQZXJwRGlzdCkge1xuICAgICAgICBiZXN0UGVycERpc3QgPSBwZXJwO1xuICAgICAgICBiZXN0RW5lbXkgPSBlbmVteTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3RFbmVteTtcbiAgfVxuXG4gIHByaXZhdGUgY2FtZXJhVGFyZ2V0V2l0aEFzc2lzdChyYXlEaXI6IFRIUkVFLlZlY3RvcjMpOiBUSFJFRS5WZWN0b3IzIHtcbiAgICBjb25zdCBiZXN0RW5lbXkgPSB0aGlzLmZpbmRFbmVteVVuZGVyUmF5KHJheURpcik7XG4gICAgaWYgKGJlc3RFbmVteSkge1xuICAgICAgcmV0dXJuIGJlc3RFbmVteS5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgYmVzdEVuZW15LnR5cGUgPT09ICdnb2xlbScgPyAxLjU1IDogMS4zNSwgMCkpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcy5zY2VuZTNkLmNhbWVyYS5wb3NpdGlvbi5jbG9uZSgpLmFkZFNjYWxlZFZlY3RvcihyYXlEaXIsIDIyKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRXYXZlKGluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLndhdmVJbmRleCA9IGluZGV4O1xuICAgIGNvbnN0IGRlZiA9IFdBVkVTW2luZGV4XTtcbiAgICB0aGlzLnBlbmRpbmdTcGF3bnMgPSBkZWYuc3Bhd25zLm1hcCgocykgPT4gKHtcbiAgICAgIHR5cGU6IHMudHlwZSxcbiAgICAgIHg6IHMueCxcbiAgICAgIHo6IHMueixcbiAgICAgIHRpbWVMZWZ0OiBzLmRlbGF5LFxuICAgIH0pKTtcbiAgICB0aGlzLndhdmVCYW5uZXJUaW1lciA9IDIuNjtcbiAgICB0aGlzLmVtaXQoJ3dhdmVCYW5uZXInLCBkZWYudGl0bGVKYSk7XG4gICAgdGhpcy5lbWl0KCdjYWxsb3V0JywgZGVmLnRpdGxlSmEsICcjZTZjMjc4Jyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25FbmVteSh0eXBlOiBFbmVteVR5cGUsIHg6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdmlzID0gdGhpcy5zY2VuZTNkLmNyZWF0ZUVuZW15VmlzdWFsKHR5cGUpO1xuICAgIGNvbnN0IHBvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKHgsIDAsIHopO1xuICAgIHZpcy5yb290LnBvc2l0aW9uLmNvcHkocG9zKTtcblxuICAgIGNvbnN0IGRpZmYgPSBXQVZFX0RJRkZJQ1VMVFlbTWF0aC5taW4odGhpcy53YXZlSW5kZXgsIFdBVkVfRElGRklDVUxUWS5sZW5ndGggLSAxKV07XG4gICAgY29uc3QgaXNHb2xlbSA9IHR5cGUgPT09ICdnb2xlbSc7XG4gICAgY29uc3QgbWF4SHAgPSBNYXRoLnJvdW5kKChpc0dvbGVtID8gMTM1IDogNjIpICogZGlmZi5ocE11bCk7XG4gICAgY29uc3QgYmFzZVNwZWVkID0gaXNHb2xlbSA/IDEuMTIgOiAxLjk1O1xuICAgIGNvbnN0IGJhc2VBdHRhY2tJbnRlcnZhbCA9IGlzR29sZW0gPyAzLjggOiAzLjA7XG4gICAgY29uc3QgYmFzZVRlbGVncmFwaCA9IGlzR29sZW0gPyAxLjQ1IDogMS4xODtcbiAgICBjb25zdCBiYXNlUHJvalNwZWVkID0gaXNHb2xlbSA/IDkuMiA6IDExLjQ7XG5cbiAgICBjb25zdCBlbmVteTogRW5lbXlFbnRpdHkgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0RW50aXR5SWQrKyxcbiAgICAgIHR5cGUsXG4gICAgICBwb3MsXG4gICAgICB2ZWxaOiAwLFxuICAgICAgYmFzZVg6IHgsXG4gICAgICBocDogbWF4SHAsXG4gICAgICBtYXhIcCxcbiAgICAgIHNwZWVkOiBiYXNlU3BlZWQgKiBkaWZmLnNwZWVkTXVsLFxuICAgICAgd2VhdmVTcGVlZDogZGlmZi53ZWF2ZVNwZWVkLFxuICAgICAgZnJvemVuVGltZXI6IDAsXG4gICAgICBzdGFnZ2VyVGltZXI6IDAsXG4gICAgICBhdHRhY2tDb29sZG93bjogKGlzR29sZW0gPyAzLjEgKyBNYXRoLnJhbmRvbSgpICogMS4xIDogMi42ICsgTWF0aC5yYW5kb20oKSAqIDEuMSkgKiBkaWZmLmNvb2xkb3duTXVsLFxuICAgICAgYXR0YWNrSW50ZXJ2YWw6IGJhc2VBdHRhY2tJbnRlcnZhbCAqIGRpZmYuY29vbGRvd25NdWwsXG4gICAgICB0ZWxlZ3JhcGhUaW1lcjogMCxcbiAgICAgIHRlbGVncmFwaER1cmF0aW9uOiBiYXNlVGVsZWdyYXBoICogZGlmZi50ZWxlZ3JhcGhNdWwsXG4gICAgICBwcm9qZWN0aWxlU3BlZWQ6IGJhc2VQcm9qU3BlZWQgKiBkaWZmLnByb2pTcGVlZE11bCxcbiAgICAgIHByb2plY3RpbGVEYW1hZ2U6IE1hdGgucm91bmQoKGlzR29sZW0gPyAyMCA6IDE0KSAqIGRpZmYuZGFtYWdlTXVsKSxcbiAgICAgIG1lbGVlRGFtYWdlOiBNYXRoLnJvdW5kKDE4ICogZGlmZi5kYW1hZ2VNdWwpLFxuICAgICAgbWVsZWVDb29sZG93bjogMCxcbiAgICAgIHZpcyxcbiAgICB9O1xuXG4gICAgdGhpcy5lbmVtaWVzLnB1c2goZW5lbXkpO1xuICAgIHRoaXMuc2NlbmUzZC5zcGF3bkJ1cnN0KHBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjQsIDApKSwgaXNHb2xlbSA/IDB4ZmY3NzMzIDogMHhiNDUyZmYsIDE0LCAzLjYpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG5cbiAgICAvLyBLZXlib2FyZCBhaW0gbnVkZ2luZyAmIGhhcmR3YXJlIGdhbWVwYWQgcG9sbGluZ1xuICAgIHRoaXMudXBkYXRlQWltQ29udHJvbHMoZHQpO1xuXG4gICAgLy8gV2ViY2FtIHdhbmQgdGlwIG1hcmtlciB0cmFja2luZyAoZHJpdmVzIHJldGljbGUgc21vb3RobHkgZXZlcnkgZnJhbWUpXG4gICAgY29uc3QgdHJhY2sgPSB0aGlzLndlYmNhbS51cGRhdGUoZHQpO1xuICAgIGlmICh0cmFjaykge1xuICAgICAgaWYgKHRyYWNrLmRldGVjdGVkICE9PSB0aGlzLmxhc3RNYXJrZXJEZXRlY3RlZCkge1xuICAgICAgICB0aGlzLmxhc3RNYXJrZXJEZXRlY3RlZCA9IHRyYWNrLmRldGVjdGVkO1xuICAgICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgdHJhY2suZGV0ZWN0ZWQpIHtcbiAgICAgICAgdGhpcy5zZXRBaW1OREModHJhY2submRjWCwgdHJhY2submRjWSk7XG4gICAgICAgIGlmICh0cmFjay5zd3VuZykge1xuICAgICAgICAgIHRoaXMuaGFuZGxlV2FuZFN3aW5nKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScgJiYgdGhpcy50aXRsZVByZXZpZXdHb2xlbSkge1xuICAgICAgdGhpcy50aXRsZVByZXZpZXdHb2xlbS5yb290LnJvdGF0aW9uLnkgPSBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAwLjU1KSAqIDAuMzU7XG4gICAgICB0aGlzLnNjZW5lM2QudXBkYXRlRW5lbXlWaXN1YWwodGhpcy50aXRsZVByZXZpZXdHb2xlbSwgMSwgZmFsc2UsIDAsIHRoaXMuZWxhcHNlZCwgZHQpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnN0ZXBDb21iYXQoZHQpO1xuXG4gICAgICAvLyBVcGRhdGUgcmV0aWNsZSB0YXJnZXQtbG9jayBpbmRpY2F0b3IgYWdhaW5zdCBsaXZlIGVuZW15IHBvc2l0aW9uc1xuICAgICAgY29uc3QgcmF5RGlyID0gdGhpcy5zY2VuZTNkLmdldEFpbVJheURpcmVjdGlvbih0aGlzLmFpbVgsIHRoaXMuYWltWSk7XG4gICAgICBjb25zdCBsb2NrZWQgPSB0aGlzLmZpbmRFbmVteVVuZGVyUmF5KHJheURpcikgIT09IG51bGw7XG4gICAgICBpZiAobG9ja2VkICE9PSB0aGlzLnRhcmdldExvY2tlZCkge1xuICAgICAgICB0aGlzLnRhcmdldExvY2tlZCA9IGxvY2tlZDtcbiAgICAgICAgdGhpcy5lbWl0KCdhaW0nLCB0aGlzLmFpbVgsIHRoaXMuYWltWSwgdGhpcy50YXJnZXRMb2NrZWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc2NlbmUzZC51cGRhdGUoZHQsIHRoaXMuZWxhcHNlZCwgdGhpcy5zZWxlY3RlZFNwZWxsKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQWltQ29udHJvbHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBsZXQgZHggPSAwO1xuICAgIGxldCBkeSA9IDA7XG4gICAgaWYgKHRoaXMua2V5c0hlbGQuaGFzKCdBcnJvd0xlZnQnKSB8fCB0aGlzLmtleXNIZWxkLmhhcygnS2V5QScpKSBkeCAtPSAxO1xuICAgIGlmICh0aGlzLmtleXNIZWxkLmhhcygnQXJyb3dSaWdodCcpIHx8IHRoaXMua2V5c0hlbGQuaGFzKCdLZXlEJykpIGR4ICs9IDE7XG4gICAgaWYgKHRoaXMua2V5c0hlbGQuaGFzKCdBcnJvd1VwJykgfHwgdGhpcy5rZXlzSGVsZC5oYXMoJ0tleVcnKSkgZHkgKz0gMTtcbiAgICBpZiAodGhpcy5rZXlzSGVsZC5oYXMoJ0Fycm93RG93bicpIHx8IHRoaXMua2V5c0hlbGQuaGFzKCdLZXlTJykpIGR5IC09IDE7XG5cbiAgICAvLyBIYXJkd2FyZSBHYW1lcGFkIHN1cHBvcnRcbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzID8gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCkgOiBbXTtcbiAgICBjb25zdCBwYWQgPSBwYWRzPy5bMF07XG4gICAgaWYgKHBhZCkge1xuICAgICAgY29uc3QgbHggPSBNYXRoLmFicyhwYWQuYXhlc1swXSA/PyAwKSA+IDAuMTggPyBwYWQuYXhlc1swXSA6IDA7XG4gICAgICBjb25zdCBseSA9IE1hdGguYWJzKHBhZC5heGVzWzFdID8/IDApID4gMC4xOCA/IC0ocGFkLmF4ZXNbMV0pIDogMDtcbiAgICAgIGR4ICs9IGx4O1xuICAgICAgZHkgKz0gbHk7XG4gICAgICBjb25zdCBmaXJlUHJlc3NlZCA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMF0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbN10/LnByZXNzZWQpO1xuICAgICAgaWYgKGZpcmVQcmVzc2VkICYmICF0aGlzLmdhbWVwYWRDYXN0TGF0Y2gpIHtcbiAgICAgICAgdGhpcy5jYXN0U3BlbGwodGhpcy5zZWxlY3RlZFNwZWxsKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZ2FtZXBhZENhc3RMYXRjaCA9IGZpcmVQcmVzc2VkO1xuICAgICAgaWYgKHBhZC5idXR0b25zWzJdPy5wcmVzc2VkKSB0aGlzLnNlbGVjdFNwZWxsKCdpZ25pcycpO1xuICAgICAgaWYgKHBhZC5idXR0b25zWzNdPy5wcmVzc2VkKSB0aGlzLnNlbGVjdFNwZWxsKCdnbGFjaWVzJyk7XG4gICAgICBpZiAocGFkLmJ1dHRvbnNbMV0/LnByZXNzZWQpIHRoaXMuc2VsZWN0U3BlbGwoJ3ZlbnR1cycpO1xuICAgICAgaWYgKHBhZC5idXR0b25zWzRdPy5wcmVzc2VkIHx8IHBhZC5idXR0b25zWzVdPy5wcmVzc2VkKSB7XG4gICAgICAgIHRoaXMuc2VsZWN0U3BlbGwoJ2FlZ2lzJyk7XG4gICAgICAgIHRoaXMuY2FzdFNwZWxsKCdhZWdpcycpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChkeCAhPT0gMCB8fCBkeSAhPT0gMCkge1xuICAgICAgdGhpcy5zZXRBaW1OREModGhpcy5haW1YICsgZHggKiBkdCAqIDEuNDUsIHRoaXMuYWltWSArIGR5ICogZHQgKiAxLjI1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0ZXBDb21iYXQoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIENvb2xkb3duc1xuICAgIGZvciAoY29uc3QgaWQgb2YgU1BFTExfT1JERVIpIHtcbiAgICAgIGlmICh0aGlzLmNvb2xkb3duc1tpZF0gPiAwKSB7XG4gICAgICAgIHRoaXMuY29vbGRvd25zW2lkXSA9IE1hdGgubWF4KDAsIHRoaXMuY29vbGRvd25zW2lkXSAtIGR0KTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5lbWl0KCdjb29sZG93bnMnLCB0aGlzLmNvb2xkb3ducyk7XG5cbiAgICAvLyBEdWFsLWFjdGl2YXRpb24gdm9pY2UgcHJpbWUgJiByZWNlbnQgd2FuZCBzd2luZyB3aW5kb3dzXG4gICAgaWYgKHRoaXMucHJpbWVkU3BlbGxUaW1lciA+IDApIHtcbiAgICAgIHRoaXMucHJpbWVkU3BlbGxUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMucHJpbWVkU3BlbGxUaW1lciAtIGR0KTtcbiAgICAgIGlmICh0aGlzLnByaW1lZFNwZWxsVGltZXIgPD0gMCAmJiB0aGlzLnByaW1lZFNwZWxsICE9PSBudWxsKSB7XG4gICAgICAgIHRoaXMucHJpbWVkU3BlbGwgPSBudWxsO1xuICAgICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5yZWNlbnRTd2luZ1RpbWVyID4gMCkge1xuICAgICAgdGhpcy5yZWNlbnRTd2luZ1RpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5yZWNlbnRTd2luZ1RpbWVyIC0gZHQpO1xuICAgIH1cblxuICAgIC8vIFNoaWVsZCB0aW1lclxuICAgIGlmICh0aGlzLnNoaWVsZFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5zaGllbGRUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuc2hpZWxkVGltZXIgLSBkdCk7XG4gICAgICBpZiAodGhpcy5zaGllbGRUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc2NlbmUzZC5zZXRTaGllbGRBY3RpdmUoZmFsc2UpO1xuICAgICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLndhdmVCYW5uZXJUaW1lciA+IDApIHtcbiAgICAgIHRoaXMud2F2ZUJhbm5lclRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy53YXZlQmFubmVyVGltZXIgLSBkdCk7XG4gICAgfVxuXG4gICAgLy8gUGVuZGluZyB3YXZlIHNwYXduc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnBlbmRpbmdTcGF3bnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5wZW5kaW5nU3Bhd25zW2ldO1xuICAgICAgc3AudGltZUxlZnQgLT0gZHQ7XG4gICAgICBpZiAoc3AudGltZUxlZnQgPD0gMCkge1xuICAgICAgICB0aGlzLnNwYXduRW5lbXkoc3AudHlwZSwgc3AueCwgc3Aueik7XG4gICAgICAgIHRoaXMucGVuZGluZ1NwYXducy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIGVuZW1pZXNcbiAgICBmb3IgKGNvbnN0IGVuZW15IG9mIHRoaXMuZW5lbWllcykge1xuICAgICAgaWYgKGVuZW15LmZyb3plblRpbWVyID4gMCkge1xuICAgICAgICBlbmVteS5mcm96ZW5UaW1lciA9IE1hdGgubWF4KDAsIGVuZW15LmZyb3plblRpbWVyIC0gZHQpO1xuICAgICAgfVxuICAgICAgaWYgKGVuZW15LnN0YWdnZXJUaW1lciA+IDApIHtcbiAgICAgICAgZW5lbXkuc3RhZ2dlclRpbWVyID0gTWF0aC5tYXgoMCwgZW5lbXkuc3RhZ2dlclRpbWVyIC0gZHQpO1xuICAgICAgfVxuICAgICAgaWYgKGVuZW15Lm1lbGVlQ29vbGRvd24gPiAwKSB7XG4gICAgICAgIGVuZW15Lm1lbGVlQ29vbGRvd24gPSBNYXRoLm1heCgwLCBlbmVteS5tZWxlZUNvb2xkb3duIC0gZHQpO1xuICAgICAgfVxuXG4gICAgICAvLyBLbm9ja2JhY2sgdmVsb2NpdHkgZGFtcGluZyAoVmVudHVzIHB1c2hlcyBlbmVteSBkZWVwZXIgaW50byAtWilcbiAgICAgIGlmIChNYXRoLmFicyhlbmVteS52ZWxaKSA+IDAuMDUpIHtcbiAgICAgICAgZW5lbXkucG9zLnogKz0gZW5lbXkudmVsWiAqIGR0O1xuICAgICAgICBlbmVteS52ZWxaICo9IE1hdGgucG93KDAuMDgsIGR0KTtcbiAgICAgICAgZW5lbXkucG9zLnogPSBNYXRoLm1heCgtMjgsIE1hdGgubWluKC0yLjIsIGVuZW15LnBvcy56KSk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGlzRnJvemVuID0gZW5lbXkuZnJvemVuVGltZXIgPiAwO1xuICAgICAgY29uc3QgaXNTdGFnZ2VyZWQgPSBlbmVteS5zdGFnZ2VyVGltZXIgPiAwO1xuXG4gICAgICBpZiAoIWlzRnJvemVuICYmICFpc1N0YWdnZXJlZCkge1xuICAgICAgICAvLyBBZHZhbmNlIHRvd2FyZCBwbGF5ZXIgKGNhbWVyYSBhdCB6PTApXG4gICAgICAgIGlmIChlbmVteS5wb3MueiA8IC0yLjYpIHtcbiAgICAgICAgICBlbmVteS5wb3MueiArPSBlbmVteS5zcGVlZCAqIGR0O1xuICAgICAgICB9IGVsc2UgaWYgKGVuZW15Lm1lbGVlQ29vbGRvd24gPD0gMCkge1xuICAgICAgICAgIC8vIE1lbGVlIHNsYW0gaWYgZW5lbXkgZ2V0cyByaWdodCBpbiBwbGF5ZXIncyBmYWNlIVxuICAgICAgICAgIGVuZW15Lm1lbGVlQ29vbGRvd24gPSAyLjQ7XG4gICAgICAgICAgZW5lbXkudmVsWiA9IC00Ljg7IC8vIFJlY29pbCBzbGlnaHRseVxuICAgICAgICAgIHRoaXMuZGFtYWdlUGxheWVyKGVuZW15Lm1lbGVlRGFtYWdlLCAnXHU2NTc1XHUzMDZFXHU4RkQxXHU2M0E1XHU1RjM3XHU2MjUzXHVGRjAxXHUzMEI1XHUzMEYzXHUzMEMwXHUzMEZDXHUzMDY3XHU1NDM5XHUzMDREXHU5OERCXHUzMDcwXHUzMDVCXHVGRjAxJyk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBMYXRlcmFsIHdlYXZpbmcgZm9yIEFyY2FuZSBXaXNwIChnZW50bGVyIGluIGVhcmx5IHdhdmVzKVxuICAgICAgICBpZiAoZW5lbXkudHlwZSA9PT0gJ3dpc3AnKSB7XG4gICAgICAgICAgZW5lbXkucG9zLnggPSBlbmVteS5iYXNlWCArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIGVuZW15LndlYXZlU3BlZWQgKyBlbmVteS5pZCkgKiAxLjY1O1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUmFuZ2VkIGF0dGFjayB0ZWxlZ3JhcGggJiBsYXVuY2hcbiAgICAgICAgaWYgKGVuZW15LnRlbGVncmFwaFRpbWVyID4gMCkge1xuICAgICAgICAgIGVuZW15LnRlbGVncmFwaFRpbWVyIC09IGR0O1xuICAgICAgICAgIGlmIChlbmVteS50ZWxlZ3JhcGhUaW1lciA8PSAwKSB7XG4gICAgICAgICAgICB0aGlzLmZpcmVFbmVteVByb2plY3RpbGUoZW5lbXkpO1xuICAgICAgICAgICAgZW5lbXkuYXR0YWNrQ29vbGRvd24gPSBlbmVteS5hdHRhY2tJbnRlcnZhbDtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZW5lbXkuYXR0YWNrQ29vbGRvd24gLT0gZHQ7XG4gICAgICAgICAgaWYgKGVuZW15LmF0dGFja0Nvb2xkb3duIDw9IDAgJiYgZW5lbXkucG9zLnogPCAtNC4yKSB7XG4gICAgICAgICAgICBlbmVteS50ZWxlZ3JhcGhUaW1lciA9IGVuZW15LnRlbGVncmFwaER1cmF0aW9uO1xuICAgICAgICAgICAgdGhpcy5hdWRpby5wbGF5KCd0ZWxlZ3JhcGgnKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEZyb3plbiBvciBzdGFnZ2VyZWQgY2FuY2VscyBhY3RpdmUgY2hhcmdlXG4gICAgICAgIGVuZW15LnRlbGVncmFwaFRpbWVyID0gMDtcbiAgICAgIH1cblxuICAgICAgZW5lbXkudmlzLnJvb3QucG9zaXRpb24uY29weShlbmVteS5wb3MpO1xuICAgICAgY29uc3QgdGVsUHJvZyA9XG4gICAgICAgIGVuZW15LnRlbGVncmFwaFRpbWVyID4gMFxuICAgICAgICAgID8gMSAtIGVuZW15LnRlbGVncmFwaFRpbWVyIC8gZW5lbXkudGVsZWdyYXBoRHVyYXRpb25cbiAgICAgICAgICA6IDA7XG5cbiAgICAgIHRoaXMuc2NlbmUzZC51cGRhdGVFbmVteVZpc3VhbChcbiAgICAgICAgZW5lbXkudmlzLFxuICAgICAgICBlbmVteS5ocCAvIGVuZW15Lm1heEhwLFxuICAgICAgICBpc0Zyb3plbixcbiAgICAgICAgdGVsUHJvZyxcbiAgICAgICAgdGhpcy5lbGFwc2VkLFxuICAgICAgICBkdFxuICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgcHJvamVjdGlsZXNcbiAgICBsZXQgaGFzSW5jb21pbmcgPSBmYWxzZTtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5wcm9qZWN0aWxlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMucHJvamVjdGlsZXNbaV07XG4gICAgICBwLmxpZmUgLT0gZHQ7XG4gICAgICBwLnBvcy5hZGRTY2FsZWRWZWN0b3IocC52ZWwsIGR0KTtcbiAgICAgIHAudmlzLm1lc2gucG9zaXRpb24uY29weShwLnBvcyk7XG4gICAgICBwLnZpcy5tZXNoLnJvdGF0aW9uLnogKz0gZHQgKiA3O1xuXG4gICAgICBpZiAoIXAuZnJvbVBsYXllcikge1xuICAgICAgICBoYXNJbmNvbWluZyA9IHRydWU7XG4gICAgICAgIC8vIENoZWNrIGFycml2YWwgYXQgcGxheWVyIC8gU2hpZWxkIGJhcnJpZXJcbiAgICAgICAgaWYgKHAucG9zLnogPj0gLTEuNDUpIHtcbiAgICAgICAgICBpZiAodGhpcy5zaGllbGRUaW1lciA+IDApIHtcbiAgICAgICAgICAgIC8vIEJsb2NrZWQgYnkgU2hpZWxkIVxuICAgICAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdibG9jaycpO1xuICAgICAgICAgICAgdGhpcy5zY2VuZTNkLnB1bHNlU2hpZWxkQmxvY2soKTtcbiAgICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMTUwO1xuICAgICAgICAgICAgdGhpcy5jb21ibyArPSAxO1xuICAgICAgICAgICAgdGhpcy5lbWl0KCdzY3JlZW5GeCcsICdibG9jaycpO1xuICAgICAgICAgICAgdGhpcy5lbWl0KCdjYWxsb3V0JywgJ1x1NUI4Q1x1NzRBN1x1OTYzMlx1NUZBMVx1RkYwMSArMTUwJywgJyNmN2QxNTQnKTtcbiAgICAgICAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuZGFtYWdlUGxheWVyKHAuZGFtYWdlLCAnXHU5QjU0XHU1RjNFXHUzMDkyXHU1M0Q3XHUzMDUxXHUzMDVGXHVGRjAxXHUzMDBDXHUzMEI3XHUzMEZDXHUzMEVCXHUzMEM5XHUzMDBEXHUzMDY3XHU5NjMyXHUzMDU0XHUzMDQ2XHVGRjAxJyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMuc2NlbmUzZC5yZW1vdmVQcm9qZWN0aWxlVmlzdWFsKHAudmlzKTtcbiAgICAgICAgICB0aGlzLnByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gUGxheWVyIHNwZWxsIGNvbGxpc2lvbiB3aXRoIGVuZW1pZXNcbiAgICAgICAgbGV0IGhpdFNvbWV0aGluZyA9IGZhbHNlO1xuICAgICAgICBmb3IgKGxldCBqID0gdGhpcy5lbmVtaWVzLmxlbmd0aCAtIDE7IGogPj0gMDsgai0tKSB7XG4gICAgICAgICAgY29uc3QgZSA9IHRoaXMuZW5lbWllc1tqXTtcbiAgICAgICAgICBpZiAocC5oaXRFbmVteUlkcz8uaGFzKGUuaWQpKSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBjZW50ZXIgPSBlLnBvcy5jbG9uZSgpLmFkZChuZXcgVEhSRUUuVmVjdG9yMygwLCBlLnR5cGUgPT09ICdnb2xlbScgPyAxLjQ1IDogMS4zNSwgMCkpO1xuICAgICAgICAgIGNvbnN0IGhpdFJhZGl1cyA9IChlLnR5cGUgPT09ICdnb2xlbScgPyAxLjM1IDogMC45NSkgKyBwLnJhZGl1cztcbiAgICAgICAgICBpZiAocC5wb3MuZGlzdGFuY2VUbyhjZW50ZXIpIDw9IGhpdFJhZGl1cykge1xuICAgICAgICAgICAgcC5oaXRFbmVteUlkcz8uYWRkKGUuaWQpO1xuICAgICAgICAgICAgdGhpcy5hcHBseVNwZWxsSGl0KGUsIHApO1xuICAgICAgICAgICAgaGl0U29tZXRoaW5nID0gdHJ1ZTtcbiAgICAgICAgICAgIC8vIFRodW5kZXIgKHZlbnR1cykgcGllcmNlcyAvIGtub2NrcyBiYWNrIG11bHRpcGxlIGNsdXN0ZXJlZCBlbmVtaWVzIG9uY2UgZWFjaDsgb3RoZXJzIHN0b3Agb24gZmlyc3QgaGl0XG4gICAgICAgICAgICBpZiAocC5raW5kICE9PSAndmVudHVzJykgYnJlYWs7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmIChoaXRTb21ldGhpbmcgJiYgcC5raW5kICE9PSAndmVudHVzJykge1xuICAgICAgICAgIHRoaXMuc2NlbmUzZC5yZW1vdmVQcm9qZWN0aWxlVmlzdWFsKHAudmlzKTtcbiAgICAgICAgICB0aGlzLnByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAocC5saWZlIDw9IDAgfHwgcC5wb3MueiA8IC0zNiB8fCBwLnBvcy56ID4gMikge1xuICAgICAgICB0aGlzLnNjZW5lM2QucmVtb3ZlUHJvamVjdGlsZVZpc3VhbChwLnZpcyk7XG4gICAgICAgIHRoaXMucHJvamVjdGlsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnaW5jb21pbmdBbGVydCcsIGhhc0luY29taW5nKTtcblxuICAgIC8vIENoZWNrIHdhdmUgY29tcGxldGlvbiAoZ2VuZXJvdXMgYnJlYXRoZXIgYmV0d2VlbiB3YXZlcylcbiAgICBpZiAodGhpcy5lbmVtaWVzLmxlbmd0aCA9PT0gMCAmJiB0aGlzLnBlbmRpbmdTcGF3bnMubGVuZ3RoID09PSAwKSB7XG4gICAgICBpZiAodGhpcy5uZXh0V2F2ZVRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5uZXh0V2F2ZVRpbWVyID0gMi42O1xuICAgICAgICBpZiAodGhpcy53YXZlSW5kZXggKyAxID49IFdBVkVTLmxlbmd0aCkge1xuICAgICAgICAgIHRoaXMuZmluaXNoR2FtZSh0cnVlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmVtaXQoJ2NhbGxvdXQnLCBgXHU3QjJDJHt0aGlzLndhdmVJbmRleCArIDF9XHU2Q0UyIFx1NjQ4M1x1NzgzNFx1RkYwMWAsICcjNDJlODlkJyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMubmV4dFdhdmVUaW1lciAtPSBkdDtcbiAgICAgICAgaWYgKHRoaXMubmV4dFdhdmVUaW1lciA8PSAwICYmIHRoaXMud2F2ZUluZGV4ICsgMSA8IFdBVkVTLmxlbmd0aCkge1xuICAgICAgICAgIHRoaXMuc3RhcnRXYXZlKHRoaXMud2F2ZUluZGV4ICsgMSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpcmVFbmVteVByb2plY3RpbGUoZW5lbXk6IEVuZW15RW50aXR5KTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnQgPSBlbmVteS5wb3MuY2xvbmUoKS5hZGQobmV3IFRIUkVFLlZlY3RvcjMoMCwgZW5lbXkudHlwZSA9PT0gJ2dvbGVtJyA/IDEuODUgOiAxLjUsIDAuNzUpKTtcbiAgICBjb25zdCB0YXJnZXQgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAxLjQ1LCAwKTtcbiAgICBjb25zdCBkaXIgPSB0YXJnZXQuc3ViKHN0YXJ0KS5ub3JtYWxpemUoKTtcbiAgICBjb25zdCBzcGVlZCA9IGVuZW15LnByb2plY3RpbGVTcGVlZDtcbiAgICBjb25zdCBraW5kID0gZW5lbXkudHlwZSA9PT0gJ2dvbGVtJyA/ICdlbmVteV9nb2xlbScgOiAnZW5lbXlfd2lzcCc7XG4gICAgY29uc3QgdmlzID0gdGhpcy5zY2VuZTNkLmNyZWF0ZVByb2plY3RpbGVWaXN1YWwoa2luZCk7XG4gICAgdmlzLm1lc2gucG9zaXRpb24uY29weShzdGFydCk7XG5cbiAgICB0aGlzLnByb2plY3RpbGVzLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dEVudGl0eUlkKyssXG4gICAgICBmcm9tUGxheWVyOiBmYWxzZSxcbiAgICAgIGtpbmQsXG4gICAgICBwb3M6IHN0YXJ0LFxuICAgICAgdmVsOiBkaXIubXVsdGlwbHlTY2FsYXIoc3BlZWQpLFxuICAgICAgZGFtYWdlOiBlbmVteS5wcm9qZWN0aWxlRGFtYWdlLFxuICAgICAgcmFkaXVzOiAwLjQ1LFxuICAgICAgbGlmZTogNS41LFxuICAgICAgdmlzLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseVNwZWxsSGl0KGVuZW15OiBFbmVteUVudGl0eSwgcHJvajogUHJvamVjdGlsZUVudGl0eSk6IHZvaWQge1xuICAgIGNvbnN0IHNwZWxsID0gcHJvai5raW5kIGFzIFNwZWxsSWQ7XG4gICAgY29uc3QgaGl0UG9zID0gcHJvai5wb3MuY2xvbmUoKTtcbiAgICBlbmVteS52aXMuaGl0Rmxhc2hUaW1lciA9IDAuMTQ7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdoaXQnKTtcblxuICAgIGxldCBkbWcgPSBwcm9qLmRhbWFnZTtcbiAgICBpZiAoc3BlbGwgPT09ICdpZ25pcycgJiYgZW5lbXkuZnJvemVuVGltZXIgPiAwKSB7XG4gICAgICAvLyBTaGF0dGVyIGNvbWJvIVxuICAgICAgZG1nID0gNTU7XG4gICAgICBlbmVteS5mcm96ZW5UaW1lciA9IDA7XG4gICAgICB0aGlzLmVtaXQoJ2NhbGxvdXQnLCAnXHU2QzM3XHU3MDhFXHU3Qzg5XHU3ODE1XHUzMEIzXHUzMEYzXHUzMERDXHVGRjAxICsyMDAnLCAnI2ZmOGM0MicpO1xuICAgICAgdGhpcy5zY29yZSArPSAyMDA7XG4gICAgfVxuXG4gICAgaWYgKHNwZWxsID09PSAnZ2xhY2llcycpIHtcbiAgICAgIGVuZW15LmZyb3plblRpbWVyID0gNC42O1xuICAgICAgZW5lbXkudGVsZWdyYXBoVGltZXIgPSAwO1xuICAgICAgdGhpcy5lbWl0KCdjYWxsb3V0JywgJ1x1MzBBMlx1MzBBNFx1MzBCOVx1MzBGQlx1ODg0Q1x1NTJENVx1NTA1Q1x1NkI2Mlx1RkYwMScsICcjNDZkOGZmJyk7XG4gICAgfSBlbHNlIGlmIChzcGVsbCA9PT0gJ3ZlbnR1cycpIHtcbiAgICAgIC8vIEJsYXN0IGRlZXAgaW50byAzRCBzcGFjZSFcbiAgICAgIGVuZW15LnZlbFogPSBlbmVteS50eXBlID09PSAnZ29sZW0nID8gLTE1LjUgOiAtMjIuMDtcbiAgICAgIGVuZW15LnN0YWdnZXJUaW1lciA9IDAuODU7XG4gICAgICBlbmVteS50ZWxlZ3JhcGhUaW1lciA9IDA7XG4gICAgICB0aGlzLmVtaXQoJ2NhbGxvdXQnLCAnXHUzMEI1XHUzMEYzXHUzMEMwXHUzMEZDXHUzMEZCXHU1RjhDXHU2NUI5XHU2NDgzXHU5MDAwXHVGRjAxJywgJyNiOTc1ZmYnKTtcbiAgICB9XG5cbiAgICBlbmVteS5ocCAtPSBkbWc7XG4gICAgdGhpcy5jb21ibyArPSAxO1xuICAgIHRoaXMuc2NvcmUgKz0gNDAgKyB0aGlzLmNvbWJvICogMTA7XG4gICAgdGhpcy5zY2VuZTNkLnNwYXduQnVyc3QoaGl0UG9zLCBTUEVMTFNbc3BlbGxdLmNvbG9ySGV4LCAxOCwgNS4yKTtcblxuICAgIGlmIChlbmVteS5ocCA8PSAwKSB7XG4gICAgICBjb25zdCBpZHggPSB0aGlzLmVuZW1pZXMuaW5kZXhPZihlbmVteSk7XG4gICAgICBpZiAoaWR4ICE9PSAtMSkge1xuICAgICAgICB0aGlzLmVuZW1pZXMuc3BsaWNlKGlkeCwgMSk7XG4gICAgICB9XG4gICAgICB0aGlzLnNjZW5lM2Quc3Bhd25CdXJzdChcbiAgICAgICAgZW5lbXkucG9zLmNsb25lKCkuYWRkKG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuNCwgMCkpLFxuICAgICAgICBlbmVteS50eXBlID09PSAnZ29sZW0nID8gMHhmZjk0NDIgOiAweGM2NmJmZixcbiAgICAgICAgMzAsXG4gICAgICAgIDYuOFxuICAgICAgKTtcbiAgICAgIHRoaXMuc2NlbmUzZC5yZW1vdmVFbmVteVZpc3VhbChlbmVteS52aXMpO1xuICAgICAgdGhpcy5zY29yZSArPSBlbmVteS50eXBlID09PSAnZ29sZW0nID8gMzUwIDogMjAwO1xuICAgICAgdGhpcy5zY2VuZTNkLmFkZENhbWVyYVNoYWtlKDAuMTIpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGRhbWFnZVBsYXllcihhbW91bnQ6IG51bWJlciwgbXNnOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmhwID0gTWF0aC5tYXgoMCwgdGhpcy5ocCAtIGFtb3VudCk7XG4gICAgdGhpcy5jb21ibyA9IDA7XG4gICAgdGhpcy5hdWRpby5wbGF5KCdkYW1hZ2UnKTtcbiAgICB0aGlzLnNjZW5lM2QuYWRkQ2FtZXJhU2hha2UoMC4yNCk7XG4gICAgdGhpcy5lbWl0KCdzY3JlZW5GeCcsICdkYW1hZ2UnKTtcbiAgICB0aGlzLmVtaXQoJ2NhbGxvdXQnLCBtc2csICcjZmY0ZDZkJyk7XG5cbiAgICBpZiAodGhpcy5ocCA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoZmFsc2UpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZmluaXNoR2FtZSh2aWN0b3J5OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSB2aWN0b3J5ID8gJ3ZpY3RvcnknIDogJ2dhbWVvdmVyJztcbiAgICBpZiAodGhpcy5zY29yZSA+IHRoaXMuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IHRoaXMuc2NvcmU7XG4gICAgICBzYXZlSGlnaFNjb3JlKHRoaXMuaGlnaFNjb3JlKTtcbiAgICB9XG4gICAgdGhpcy5zY2VuZTNkLnNldFNoaWVsZEFjdGl2ZShmYWxzZSk7XG4gICAgdGhpcy5lbWl0KCdpbmNvbWluZ0FsZXJ0JywgZmFsc2UpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGNsZWFyQ29tYmF0RW50aXRpZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBlIG9mIHRoaXMuZW5lbWllcykge1xuICAgICAgdGhpcy5zY2VuZTNkLnJlbW92ZUVuZW15VmlzdWFsKGUudmlzKTtcbiAgICB9XG4gICAgdGhpcy5lbmVtaWVzID0gW107XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucHJvamVjdGlsZXMpIHtcbiAgICAgIHRoaXMuc2NlbmUzZC5yZW1vdmVQcm9qZWN0aWxlVmlzdWFsKHAudmlzKTtcbiAgICB9XG4gICAgdGhpcy5wcm9qZWN0aWxlcyA9IFtdO1xuICAgIHRoaXMucGVuZGluZ1NwYXducyA9IFtdO1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0U3RhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZScsIHRoaXMuZ2V0U3RhdGVTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIGNhbmNlbEFuaW1hdGlvbkZyYW1lKHRoaXMucmFmSWQpO1xuICAgIHRoaXMud2ViY2FtLnN0b3AoKTtcbiAgICB0aGlzLnZvaWNlLnN0b3AoKTtcbiAgICB0aGlzLnNjZW5lM2QuZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiZXhwb3J0IHR5cGUgU3BlbGxJZCA9ICdpZ25pcycgfCAnZ2xhY2llcycgfCAndmVudHVzJyB8ICdhZWdpcyc7XG5leHBvcnQgdHlwZSBFbmVteVR5cGUgPSAnZ29sZW0nIHwgJ3dpc3AnO1xuZXhwb3J0IHR5cGUgR2FtZVNjcmVlbiA9ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInIHwgJ3ZpY3RvcnknO1xuZXhwb3J0IHR5cGUgV2FuZE1hcmtlck1vZGUgPSAncmVkJyB8ICdncmVlbicgfCAnYmx1ZScgfCAnYnJpZ2h0JztcblxuZXhwb3J0IGludGVyZmFjZSBXYW5kTWFya2VyQ29uZmlnIHtcbiAgaWQ6IFdhbmRNYXJrZXJNb2RlO1xuICBsYWJlbEphOiBzdHJpbmc7XG4gIHNob3J0SmE6IHN0cmluZztcbiAgc3dhdGNoQ3NzOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBXQU5EX01BUktFUl9NT0RFUzogUmVjb3JkPFdhbmRNYXJrZXJNb2RlLCBXYW5kTWFya2VyQ29uZmlnPiA9IHtcbiAgcmVkOiB7XG4gICAgaWQ6ICdyZWQnLFxuICAgIGxhYmVsSmE6ICdcdThENjRcdTMwREVcdTMwRkNcdTMwQUJcdTMwRkMnLFxuICAgIHNob3J0SmE6ICdcdThENjQnLFxuICAgIHN3YXRjaENzczogJyNmZjQyNTInLFxuICB9LFxuICBncmVlbjoge1xuICAgIGlkOiAnZ3JlZW4nLFxuICAgIGxhYmVsSmE6ICdcdTdERDFcdTMwREVcdTMwRkNcdTMwQUJcdTMwRkMnLFxuICAgIHNob3J0SmE6ICdcdTdERDEnLFxuICAgIHN3YXRjaENzczogJyMzOGU4ODInLFxuICB9LFxuICBibHVlOiB7XG4gICAgaWQ6ICdibHVlJyxcbiAgICBsYWJlbEphOiAnXHU5NzUyXHUzMERFXHUzMEZDXHUzMEFCXHUzMEZDJyxcbiAgICBzaG9ydEphOiAnXHU5NzUyJyxcbiAgICBzd2F0Y2hDc3M6ICcjMzhjOGZmJyxcbiAgfSxcbiAgYnJpZ2h0OiB7XG4gICAgaWQ6ICdicmlnaHQnLFxuICAgIGxhYmVsSmE6ICdcdTUxNDlcdTZFOTBcdTMwRkJcdTUyRDVcdTMwNEQnLFxuICAgIHNob3J0SmE6ICdcdTUxNDknLFxuICAgIHN3YXRjaENzczogJyNmZmYyYjAnLFxuICB9LFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBTcGVsbENvbmZpZyB7XG4gIGlkOiBTcGVsbElkO1xuICBuYW1lSmE6IHN0cmluZztcbiAgcm9sZUphOiBzdHJpbmc7XG4gIGNvbG9ySGV4OiBudW1iZXI7XG4gIGNzc0NvbG9yOiBzdHJpbmc7XG4gIGNvb2xkb3duOiBudW1iZXI7XG4gIGtleXdvcmRzOiBzdHJpbmdbXTtcbn1cblxuZXhwb3J0IGNvbnN0IFNQRUxMUzogUmVjb3JkPFNwZWxsSWQsIFNwZWxsQ29uZmlnPiA9IHtcbiAgaWduaXM6IHtcbiAgICBpZDogJ2lnbmlzJyxcbiAgICBuYW1lSmE6ICdcdTMwRDVcdTMwQTFcdTMwQTRcdTMwQTInLFxuICAgIHJvbGVKYTogJ1x1NzA4RVx1NjQ4MycsXG4gICAgY29sb3JIZXg6IDB4ZmY2YjJiLFxuICAgIGNzc0NvbG9yOiAnI2ZmNmIyYicsXG4gICAgY29vbGRvd246IDAuNDgsXG4gICAga2V5d29yZHM6IFtcbiAgICAgICdcdTMwRDVcdTMwQTFcdTMwQTRcdTMwQTInLFxuICAgICAgJ1x1MzBENVx1MzBBMVx1MzBBNFx1MzBBMlx1MzBGQycsXG4gICAgICAnXHUzMEQ1XHUzMEExXHUzMEE0XHUzMEU0XHUzMEZDJyxcbiAgICAgICdcdTMwRDVcdTMwQTFcdTMwQTRcdTMwRTQnLFxuICAgICAgJ1x1MzA3NVx1MzA0MVx1MzA0NFx1MzA0MicsXG4gICAgICAnXHUzMDc1XHUzMDQxXHUzMDQ0XHUzMDQyXHUzMEZDJyxcbiAgICAgICdcdTMwNzVcdTMwNDFcdTMwNDRcdTMwODQnLFxuICAgICAgJ1x1MzA3NVx1MzA0MVx1MzA0NFx1MzA4NFx1MzBGQycsXG4gICAgICAnXHUzMEQ1XHUzMEExXHUzMEEzXHUzMEEyJyxcbiAgICAgICdcdTMwNzVcdTMwNDFcdTMwNDNcdTMwNDInLFxuICAgICAgJ1x1MzBENVx1MzBBMVx1MzBBNCcsXG4gICAgICAnXHUzMDc1XHUzMDQxXHUzMDQ0JyxcbiAgICAgICdcdTMwQ0ZcdTMwQTRcdTMwRTRcdTMwRkMnLFxuICAgICAgJ1x1MzA2Rlx1MzA0NFx1MzA4NFx1MzBGQycsXG4gICAgICAnXHUzMEQxXHUzMEE0XHUzMEEyJyxcbiAgICAgICdcdTMwNzFcdTMwNDRcdTMwNDInLFxuICAgICAgJ1x1MzBEMFx1MzBBNFx1MzBBMicsXG4gICAgICAnXHUzMDcwXHUzMDQ0XHUzMDQyJyxcbiAgICAgICdcdTcwNkInLFxuICAgICAgJ1x1NzA4RScsXG4gICAgICAnXHUzMDdCXHUzMDZFXHUzMDRBJyxcbiAgICAgICdcdTcwNkJcdTcwOEUnLFxuICAgICAgJ1x1MzA0Qlx1MzA0OFx1MzA5MycsXG4gICAgICAnXHU3MUMzXHUzMDQ4XHUzMDhEJyxcbiAgICAgICdcdTMwODJcdTMwNDhcdTMwOEQnLFxuICAgICAgJ2ZpcmUnLFxuICAgICAgJ1x1MzBBNFx1MzBCMFx1MzBDQlx1MzBCOScsXG4gICAgICAnXHUzMDQ0XHUzMDUwXHUzMDZCXHUzMDU5JyxcbiAgICAgICdpZ25pcycsXG4gICAgXSxcbiAgfSxcbiAgZ2xhY2llczoge1xuICAgIGlkOiAnZ2xhY2llcycsXG4gICAgbmFtZUphOiAnXHUzMEEyXHUzMEE0XHUzMEI5JyxcbiAgICByb2xlSmE6ICdcdTZDMzdcdTdENTAnLFxuICAgIGNvbG9ySGV4OiAweDQ2ZDhmZixcbiAgICBjc3NDb2xvcjogJyM0NmQ4ZmYnLFxuICAgIGNvb2xkb3duOiAxLjYsXG4gICAga2V5d29yZHM6IFtcbiAgICAgICdcdTMwQTJcdTMwQTRcdTMwQjknLFxuICAgICAgJ1x1MzA0Mlx1MzA0NFx1MzA1OScsXG4gICAgICAnXHUzMEEyXHUzMEE0XHUzMEJBJyxcbiAgICAgICdcdTMwNDJcdTMwNDRcdTMwNUEnLFxuICAgICAgJ1x1MzBBMlx1MzBBNFx1MzBCNycsXG4gICAgICAnXHUzMDQyXHUzMDQ0XHUzMDU3JyxcbiAgICAgICdcdTMwQTJcdTMwQTRcdTMwQjdcdTMwQUZcdTMwRUInLFxuICAgICAgJ1x1MzBBMlx1MzBBNFx1MzBCOVx1MzBBRlx1MzBFQVx1MzBGQ1x1MzBFMCcsXG4gICAgICAnXHUzMDQyXHUzMDQ0XHUzMDY0JyxcbiAgICAgICdcdTMwQTJcdTMwQTRcdTMwQzQnLFxuICAgICAgJ1x1MzBBMlx1MzBFQVx1MzBCOScsXG4gICAgICAnXHUzMDQyXHUzMDhBXHUzMDU5JyxcbiAgICAgICdcdTU0MDhcdTU2RjMnLFxuICAgICAgJ1x1NkMzNycsXG4gICAgICAnXHUzMDUzXHUzMDRBXHUzMDhBJyxcbiAgICAgICdcdTUxQ0RcdTMwOEMnLFxuICAgICAgJ1x1MzA1M1x1MzA0QVx1MzA4QycsXG4gICAgICAnXHUzMEQ1XHUzMEVBXHUzMEZDXHUzMEJBJyxcbiAgICAgICdcdTMwNzVcdTMwOEFcdTMwRkNcdTMwNUEnLFxuICAgICAgJ1x1NkI2Mlx1MzA4MScsXG4gICAgICAnXHU2QjYyXHUzMDdFXHUzMDhDJyxcbiAgICAgICdcdTMwNjhcdTMwN0VcdTMwOEMnLFxuICAgICAgJ2ljZScsXG4gICAgICAnZnJlZXplJyxcbiAgICAgICdcdTMwQjBcdTMwRTlcdTMwQURcdTMwQThcdTMwQjknLFxuICAgICAgJ1x1MzA1MFx1MzA4OVx1MzA0RFx1MzA0OFx1MzA1OScsXG4gICAgICAnZ2xhY2llcycsXG4gICAgXSxcbiAgfSxcbiAgdmVudHVzOiB7XG4gICAgaWQ6ICd2ZW50dXMnLFxuICAgIG5hbWVKYTogJ1x1MzBCNVx1MzBGM1x1MzBDMFx1MzBGQycsXG4gICAgcm9sZUphOiAnXHU5NkY3XHU2NDgzJyxcbiAgICBjb2xvckhleDogMHhiOTc1ZmYsXG4gICAgY3NzQ29sb3I6ICcjYjk3NWZmJyxcbiAgICBjb29sZG93bjogMS4zNSxcbiAgICBrZXl3b3JkczogW1xuICAgICAgJ1x1MzBCNVx1MzBGM1x1MzBDMFx1MzBGQycsXG4gICAgICAnXHUzMDU1XHUzMDkzXHUzMDYwXHUzMEZDJyxcbiAgICAgICdcdTMwQjVcdTMwRjNcdTMwQzAnLFxuICAgICAgJ1x1MzA1NVx1MzA5M1x1MzA2MCcsXG4gICAgICAnXHUzMEI1XHUzMEYzXHUzMEMwXHUzMEExJyxcbiAgICAgICdcdTMwQjVcdTMwRjNcdTMwQzBcdTMwRkNcdTMwQjknLFxuICAgICAgJ1x1MzA1NVx1MzA5M1x1MzA2MFx1MzBGQ1x1MzA1OScsXG4gICAgICAnXHUzMEI1XHUzMEYzXHUzMEM3XHUzMEZDJyxcbiAgICAgICdcdTMwNTVcdTMwOTNcdTMwNjdcdTMwRkMnLFxuICAgICAgJ1x1MzBCNVx1MzBGM1x1MzBDNycsXG4gICAgICAnXHUzMDU1XHUzMDkzXHUzMDY3JyxcbiAgICAgICdcdTRFMDlcdTZCQjUnLFxuICAgICAgJ1x1MzA1NVx1MzA5M1x1MzA2MFx1MzA5MycsXG4gICAgICAnXHU2NTYzXHU1RjNFJyxcbiAgICAgICdcdTMwNTVcdTMwOTNcdTMwNjBcdTMwOTMnLFxuICAgICAgJ1x1MzBCNVx1MzBGM1x1MzBDMFx1MzBFQicsXG4gICAgICAnXHUzMDU1XHUzMDkzXHUzMDYwXHUzMDhCJyxcbiAgICAgICdcdTMwQjZcdTMwRjNcdTMwQzAnLFxuICAgICAgJ1x1MzA1Nlx1MzA5M1x1MzA2MCcsXG4gICAgICAnXHU5NkY3JyxcbiAgICAgICdcdTMwNEJcdTMwN0ZcdTMwNkFcdTMwOEEnLFxuICAgICAgJ1x1MzA0NFx1MzA0Qlx1MzA1QVx1MzA2MScsXG4gICAgICAnXHU5NkZCXHU2NDgzJyxcbiAgICAgICdcdTMwNjdcdTMwOTNcdTMwNTJcdTMwNEQnLFxuICAgICAgJ1x1MzBFOVx1MzBBNFx1MzBDOFx1MzBDQlx1MzBGM1x1MzBCMCcsXG4gICAgICAnXHUzMDg5XHUzMDQ0XHUzMDY4XHUzMDZCXHUzMDkzXHUzMDUwJyxcbiAgICAgICdcdTMwRENcdTMwRUJcdTMwQzgnLFxuICAgICAgJ1x1MzA3Q1x1MzA4Qlx1MzA2OCcsXG4gICAgICAnXHU1NDM5XHUzMDREXHU5OERCJyxcbiAgICAgICdcdTU0MzlcdTMwNjNcdTk4REInLFxuICAgICAgJ3RodW5kZXInLFxuICAgICAgJ2xpZ2h0bmluZycsXG4gICAgICAnYm9sdCcsXG4gICAgICAnXHUzMEY0XHUzMEE3XHUzMEYzXHUzMEM4XHUzMEE1XHUzMEI5JyxcbiAgICAgICdcdTMwRDlcdTMwRjNcdTMwQzhcdTMwQTVcdTMwQjknLFxuICAgICAgJ3ZlbnR1cycsXG4gICAgXSxcbiAgfSxcbiAgYWVnaXM6IHtcbiAgICBpZDogJ2FlZ2lzJyxcbiAgICBuYW1lSmE6ICdcdTMwQjdcdTMwRkNcdTMwRUJcdTMwQzknLFxuICAgIHJvbGVKYTogJ1x1OTYzMlx1NUZBMScsXG4gICAgY29sb3JIZXg6IDB4ZjdkMTU0LFxuICAgIGNzc0NvbG9yOiAnI2Y3ZDE1NCcsXG4gICAgY29vbGRvd246IDIuNixcbiAgICBrZXl3b3JkczogW1xuICAgICAgJ1x1MzBCN1x1MzBGQ1x1MzBFQlx1MzBDOScsXG4gICAgICAnXHUzMDU3XHUzMEZDXHUzMDhCXHUzMDY5JyxcbiAgICAgICdcdTMwQjdcdTMwRUJcdTMwQzgnLFxuICAgICAgJ1x1MzA1N1x1MzA4Qlx1MzA2OCcsXG4gICAgICAnXHUzMEI3XHUzMEVCXHUzMEM5JyxcbiAgICAgICdcdTMwNTdcdTMwOEJcdTMwNjknLFxuICAgICAgJ1x1MzBCN1x1MzBGQ1x1MzBFQicsXG4gICAgICAnXHUzMDU3XHUzMEZDXHUzMDhCJyxcbiAgICAgICdcdTMwQjdcdTMwRkNcdTMwQzknLFxuICAgICAgJ1x1MzA1N1x1MzBGQ1x1MzA2OScsXG4gICAgICAnXHUzMEI3XHUzMEU1XHUzMEZDXHUzMEVCXHUzMEM5JyxcbiAgICAgICdcdTMwNTdcdTMwODVcdTMwRkNcdTMwOEJcdTMwNjknLFxuICAgICAgJ1x1MzBENVx1MzBBM1x1MzBGQ1x1MzBFQlx1MzBDOScsXG4gICAgICAnXHUzMDc1XHUzMDQzXHUzMEZDXHUzMDhCXHUzMDY5JyxcbiAgICAgICdcdTc2RkUnLFxuICAgICAgJ1x1OTYzMlx1NUZBMScsXG4gICAgICAnXHUzMDdDXHUzMDQ2XHUzMDRFXHUzMDg3JyxcbiAgICAgICdcdTVCODhcdTMwOEMnLFxuICAgICAgJ1x1MzA3RVx1MzA4Mlx1MzA4QycsXG4gICAgICAnXHUzMEQwXHUzMEVBXHUzMEEyJyxcbiAgICAgICdcdTMwNzBcdTMwOEFcdTMwNDInLFxuICAgICAgJ1x1MzBBQ1x1MzBGQ1x1MzBDOScsXG4gICAgICAnXHUzMDRDXHUzMEZDXHUzMDY5JyxcbiAgICAgICdzaGllbGQnLFxuICAgICAgJ2d1YXJkJyxcbiAgICAgICdiYXJyaWVyJyxcbiAgICAgICdcdTMwQTJcdTMwQThcdTMwQUVcdTMwQjknLFxuICAgICAgJ1x1MzA0Mlx1MzA0OFx1MzA0RVx1MzA1OScsXG4gICAgICAnYWVnaXMnLFxuICAgIF0sXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgU1BFTExfT1JERVI6IFNwZWxsSWRbXSA9IFsnaWduaXMnLCAnZ2xhY2llcycsICd2ZW50dXMnLCAnYWVnaXMnXTtcblxuZXhwb3J0IGludGVyZmFjZSBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gIHNjcmVlbjogR2FtZVNjcmVlbjtcbiAgc2NvcmU6IG51bWJlcjtcbiAgaGlnaFNjb3JlOiBudW1iZXI7XG4gIGxpdmVzOiBudW1iZXI7XG4gIGhwOiBudW1iZXI7XG4gIG1heEhwOiBudW1iZXI7XG4gIHdhdmU6IG51bWJlcjtcbiAgbWF4V2F2ZXM6IG51bWJlcjtcbiAgY29tYm86IG51bWJlcjtcbiAgc2VsZWN0ZWRTcGVsbDogU3BlbGxJZDtcbiAgcHJpbWVkU3BlbGw6IFNwZWxsSWQgfCBudWxsO1xuICBwcmltZWRUaW1lcjogbnVtYmVyO1xuICBzaGllbGRBY3RpdmU6IGJvb2xlYW47XG4gIGNhbWVyYUFjdGl2ZTogYm9vbGVhbjtcbiAgdHJhY2tpbmdBY3RpdmU6IGJvb2xlYW47XG4gIHZvaWNlQWN0aXZlOiBib29sZWFuO1xuICBtYXJrZXJNb2RlOiBXYW5kTWFya2VyTW9kZTtcbiAgbWFya2VyRGV0ZWN0ZWQ6IGJvb2xlYW47XG4gIGNhbWVyYVN0YXR1cz86IHN0cmluZztcbiAgdm9pY2VTdGF0dXM/OiBzdHJpbmc7XG4gIGVuZW15Q291bnQ6IG51bWJlcjtcbiAgaW5jb21pbmdQcm9qZWN0aWxlczogbnVtYmVyO1xuICBwbGF5ZXI6IHtcbiAgICBhaW1YOiBudW1iZXI7XG4gICAgYWltWTogbnVtYmVyO1xuICAgIGhwOiBudW1iZXI7XG4gIH07XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZUhhbmRsZSB7XG4gIHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdDtcbiAgc2ltKHNlY29uZHM6IG51bWJlcik6IHZvaWQ7XG4gIHBhdXNlKCk6IHZvaWQ7XG4gIHJlc3VtZSgpOiB2b2lkO1xuICBjYXN0U3BlbGwoc3BlbGw6IFNwZWxsSWQpOiB2b2lkO1xuICBzZWxlY3RTcGVsbChzcGVsbDogU3BlbGxJZCk6IHZvaWQ7XG4gIHNldE1hcmtlck1vZGUobW9kZTogV2FuZE1hcmtlck1vZGUpOiB2b2lkO1xuICBzZXRBaW0obmRjWDogbnVtYmVyLCBuZGNZOiBudW1iZXIpOiB2b2lkO1xuICBzaW11bGF0ZVdhbmRTd2luZz86ICgpID0+IGJvb2xlYW47XG4gIHNpbXVsYXRlVm9pY2VUcmFuc2NyaXB0PzogKHRleHQ6IHN0cmluZykgPT4gU3BlbGxJZCB8IG51bGw7XG59XG5cbmRlY2xhcmUgZ2xvYmFsIHtcbiAgaW50ZXJmYWNlIFdpbmRvdyB7XG4gICAgZ2FtZT86IEdhbWVIYW5kbGU7XG4gICAgcGlsbG93Zm9ydD86IHtcbiAgICAgIHN0b3JhZ2U/OiB7XG4gICAgICAgIGdldEl0ZW0/KGtleTogc3RyaW5nKTogUHJvbWlzZTxzdHJpbmcgfCBudWxsPiB8IHN0cmluZyB8IG51bGw7XG4gICAgICAgIHNldEl0ZW0/KGtleTogc3RyaW5nLCB2YWx1ZTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB8IHZvaWQ7XG4gICAgICB9O1xuICAgICAgZ2FtZXBhZD86IHVua25vd247XG4gICAgICBtdWx0aXBsYXllcj86IHVua25vd247XG4gICAgfTtcbiAgfVxufVxuIiwgImNvbnN0IG1lbVN0b3JlID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZz4oKTtcbmNvbnN0IEhJR0hfU0NPUkVfS0VZID0gJ215c3RpY193YW5kX2R1ZWxfYXJfaGlnaHNjb3JlJztcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRIaWdoU2NvcmUoKTogUHJvbWlzZTxudW1iZXI+IHtcbiAgdHJ5IHtcbiAgICBjb25zdCBwZiA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICAgIGlmIChwZj8uZ2V0SXRlbSkge1xuICAgICAgY29uc3QgdmFsID0gYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgUHJvbWlzZS5yZXNvbHZlKHBmLmdldEl0ZW0oSElHSF9TQ09SRV9LRVkpKSxcbiAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQoKCkgPT4gcmVzb2x2ZShudWxsKSwgMzAwKSksXG4gICAgICBdKTtcbiAgICAgIGlmICh2YWwpIHtcbiAgICAgICAgY29uc3QgcGFyc2VkID0gcGFyc2VJbnQodmFsLCAxMCk7XG4gICAgICAgIHJldHVybiBOdW1iZXIuaXNGaW5pdGUocGFyc2VkKSA/IHBhcnNlZCA6IDA7XG4gICAgICB9XG4gICAgICByZXR1cm4gMDtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbC9tZW1vcnkgZmFsbGJhY2tcbiAgfVxuXG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gd2luZG93LmxvY2FsU3RvcmFnZS5nZXRJdGVtKEhJR0hfU0NPUkVfS0VZKTtcbiAgICBpZiAocmF3KSB7XG4gICAgICBjb25zdCBwYXJzZWQgPSBwYXJzZUludChyYXcsIDEwKTtcbiAgICAgIHJldHVybiBOdW1iZXIuaXNGaW5pdGUocGFyc2VkKSA/IHBhcnNlZCA6IDA7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICBjb25zdCBtZW0gPSBtZW1TdG9yZS5nZXQoSElHSF9TQ09SRV9LRVkpO1xuICAgIHJldHVybiBtZW0gPyBwYXJzZUludChtZW0sIDEwKSB8fCAwIDogMDtcbiAgfVxuICByZXR1cm4gMDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhdmVIaWdoU2NvcmUoc2NvcmU6IG51bWJlcik6IHZvaWQge1xuICBjb25zdCBzdHIgPSBTdHJpbmcoTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihzY29yZSkpKTtcbiAgbWVtU3RvcmUuc2V0KEhJR0hfU0NPUkVfS0VZLCBzdHIpO1xuICB0cnkge1xuICAgIGNvbnN0IHBmID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gICAgaWYgKHBmPy5zZXRJdGVtKSB7XG4gICAgICB2b2lkIHBmLnNldEl0ZW0oSElHSF9TQ09SRV9LRVksIHN0cik7XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgc3RvcmFnZSBlcnJvcnNcbiAgfVxuICB0cnkge1xuICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShISUdIX1NDT1JFX0tFWSwgc3RyKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gU2FuZGJveGVkIGlmcmFtZSBmYWxsYmFjayBhbHJlYWR5IHN0b3JlZCBpbiBtZW1TdG9yZVxuICB9XG59XG4iLCAiZXhwb3J0IHR5cGUgTWVkaWFGYWlsUmVhc29uID1cbiAgfCAnb2snXG4gIHwgJ3Vuc3VwcG9ydGVkJ1xuICB8ICdpbnNlY3VyZV9jb250ZXh0J1xuICB8ICdpZnJhbWVfcG9saWN5X2Jsb2NrZWQnXG4gIHwgJ3Blcm1pc3Npb25fZGVuaWVkJ1xuICB8ICdzZXJ2aWNlX2Jsb2NrZWQnXG4gIHwgJ25vdF9mb3VuZCdcbiAgfCAnZGV2aWNlX2luX3VzZSdcbiAgfCAnZ2VzdHVyZV9yZXF1aXJlZCdcbiAgfCAnbmV0d29ya19lcnJvcidcbiAgfCAndW5rbm93bic7XG5cbmV4cG9ydCBpbnRlcmZhY2UgTWVkaWFDaGVja1Jlc3VsdCB7XG4gIG9rOiBib29sZWFuO1xuICByZWFzb246IE1lZGlhRmFpbFJlYXNvbjtcbiAgbWVzc2FnZUphOiBzdHJpbmc7XG59XG5cbmludGVyZmFjZSBQb2xpY3lMaWtlIHtcbiAgYWxsb3dzRmVhdHVyZT8oZmVhdHVyZTogc3RyaW5nKTogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIFVzZXJBY3RpdmF0aW9uTGlrZSB7XG4gIGlzQWN0aXZlPzogYm9vbGVhbjtcbiAgaGFzQmVlbkFjdGl2ZT86IGJvb2xlYW47XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0VtYmVkZGVkSWZyYW1lKCk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIHJldHVybiB3aW5kb3cuc2VsZiAhPT0gd2luZG93LnRvcDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzRmVhdHVyZUJsb2NrZWRCeVBvbGljeShmZWF0dXJlOiAnY2FtZXJhJyB8ICdtaWNyb3Bob25lJyk6IGJvb2xlYW4ge1xuICBjb25zdCBkb2MgPSBkb2N1bWVudCBhcyB1bmtub3duIGFzIHtcbiAgICBwZXJtaXNzaW9uc1BvbGljeT86IFBvbGljeUxpa2U7XG4gICAgZmVhdHVyZVBvbGljeT86IFBvbGljeUxpa2U7XG4gIH07XG4gIHRyeSB7XG4gICAgaWYgKGRvYy5wZXJtaXNzaW9uc1BvbGljeT8uYWxsb3dzRmVhdHVyZSkge1xuICAgICAgcmV0dXJuIGRvYy5wZXJtaXNzaW9uc1BvbGljeS5hbGxvd3NGZWF0dXJlKGZlYXR1cmUpID09PSBmYWxzZTtcbiAgICB9XG4gICAgaWYgKGRvYy5mZWF0dXJlUG9saWN5Py5hbGxvd3NGZWF0dXJlKSB7XG4gICAgICByZXR1cm4gZG9jLmZlYXR1cmVQb2xpY3kuYWxsb3dzRmVhdHVyZShmZWF0dXJlKSA9PT0gZmFsc2U7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgcG9saWN5IGludHJvc3BlY3Rpb24gZmFpbHVyZXNcbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBoYXNBY3RpdmVVc2VyR2VzdHVyZSgpOiBib29sZWFuIHtcbiAgY29uc3QgbmF2ID0gbmF2aWdhdG9yIGFzIHVua25vd24gYXMgeyB1c2VyQWN0aXZhdGlvbj86IFVzZXJBY3RpdmF0aW9uTGlrZSB9O1xuICBpZiAobmF2LnVzZXJBY3RpdmF0aW9uICYmIHR5cGVvZiBuYXYudXNlckFjdGl2YXRpb24uaXNBY3RpdmUgPT09ICdib29sZWFuJykge1xuICAgIHJldHVybiBuYXYudXNlckFjdGl2YXRpb24uaXNBY3RpdmU7XG4gIH1cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBxdWVyeVBlcm1pc3Npb25TdGF0ZShcbiAgbmFtZTogJ2NhbWVyYScgfCAnbWljcm9waG9uZSdcbik6IFByb21pc2U8J2dyYW50ZWQnIHwgJ2RlbmllZCcgfCAncHJvbXB0JyB8ICd1bmtub3duJz4ge1xuICB0cnkge1xuICAgIGlmICghbmF2aWdhdG9yLnBlcm1pc3Npb25zPy5xdWVyeSkgcmV0dXJuICd1bmtub3duJztcbiAgICBjb25zdCBzdGF0dXMgPSBhd2FpdCBuYXZpZ2F0b3IucGVybWlzc2lvbnMucXVlcnkoeyBuYW1lOiBuYW1lIGFzIFBlcm1pc3Npb25OYW1lIH0pO1xuICAgIGlmIChzdGF0dXMuc3RhdGUgPT09ICdncmFudGVkJyB8fCBzdGF0dXMuc3RhdGUgPT09ICdkZW5pZWQnIHx8IHN0YXR1cy5zdGF0ZSA9PT0gJ3Byb21wdCcpIHtcbiAgICAgIHJldHVybiBzdGF0dXMuc3RhdGU7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBTb21lIGJyb3dzZXJzIHRocm93IFR5cGVFcnJvciBmb3IgY2FtZXJhL21pY3JvcGhvbmUgaW4gcGVybWlzc2lvbnMucXVlcnlcbiAgfVxuICByZXR1cm4gJ3Vua25vd24nO1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbGlzdE1lZGlhSW5wdXREZXZpY2VzKFxuICBraW5kOiAndmlkZW9pbnB1dCcgfCAnYXVkaW9pbnB1dCdcbik6IFByb21pc2U8eyB0b3RhbDogbnVtYmVyOyBkZXZpY2VJZHM6IHN0cmluZ1tdIH0+IHtcbiAgdHJ5IHtcbiAgICBpZiAoIW5hdmlnYXRvci5tZWRpYURldmljZXM/LmVudW1lcmF0ZURldmljZXMpIHtcbiAgICAgIHJldHVybiB7IHRvdGFsOiAtMSwgZGV2aWNlSWRzOiBbXSB9O1xuICAgIH1cbiAgICBjb25zdCBkZXZpY2VzID0gYXdhaXQgbmF2aWdhdG9yLm1lZGlhRGV2aWNlcy5lbnVtZXJhdGVEZXZpY2VzKCk7XG4gICAgY29uc3QgbWF0Y2hlZCA9IGRldmljZXMuZmlsdGVyKChkKSA9PiBkLmtpbmQgPT09IGtpbmQpO1xuICAgIGNvbnN0IGRldmljZUlkcyA9IG1hdGNoZWQubWFwKChkKSA9PiBkLmRldmljZUlkKS5maWx0ZXIoKGlkKSA9PiBCb29sZWFuKGlkKSk7XG4gICAgcmV0dXJuIHsgdG90YWw6IG1hdGNoZWQubGVuZ3RoLCBkZXZpY2VJZHMgfTtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIHsgdG90YWw6IC0xLCBkZXZpY2VJZHM6IFtdIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBIb3dsLCBIb3dsZXIgfSBmcm9tICdob3dsZXInO1xuXG5leHBvcnQgdHlwZSBTZnhOYW1lID1cbiAgfCAnc3dpbmcnXG4gIHwgJ2lnbmlzJ1xuICB8ICdnbGFjaWVzJ1xuICB8ICd2ZW50dXMnXG4gIHwgJ2FlZ2lzJ1xuICB8ICdibG9jaydcbiAgfCAnaGl0J1xuICB8ICdkYW1hZ2UnXG4gIHwgJ3RlbGVncmFwaCdcbiAgfCAnY2xpY2snO1xuXG5leHBvcnQgY2xhc3MgQXVkaW9NYW5hZ2VyIHtcbiAgcHJpdmF0ZSBiZ206IEhvd2wgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzZnggPSBuZXcgTWFwPFNmeE5hbWUsIEhvd2w+KCk7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBtdXRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYmdtID0gbmV3IEhvd2woe1xuICAgICAgc3JjOiBbJ2Fzc2V0cy9hdWRpby9iZ21fc2FuY3R1bS5tcDMnXSxcbiAgICAgIGxvb3A6IHRydWUsXG4gICAgICB2b2x1bWU6IDAuMzQsXG4gICAgICBwcmVsb2FkOiB0cnVlLFxuICAgIH0pO1xuXG4gICAgY29uc3QgbmFtZXM6IFNmeE5hbWVbXSA9IFtcbiAgICAgICdzd2luZycsXG4gICAgICAnaWduaXMnLFxuICAgICAgJ2dsYWNpZXMnLFxuICAgICAgJ3ZlbnR1cycsXG4gICAgICAnYWVnaXMnLFxuICAgICAgJ2Jsb2NrJyxcbiAgICAgICdoaXQnLFxuICAgICAgJ2RhbWFnZScsXG4gICAgICAndGVsZWdyYXBoJyxcbiAgICAgICdjbGljaycsXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IG5hbWUgb2YgbmFtZXMpIHtcbiAgICAgIHRoaXMuc2Z4LnNldChcbiAgICAgICAgbmFtZSxcbiAgICAgICAgbmV3IEhvd2woe1xuICAgICAgICAgIHNyYzogW2Bhc3NldHMvYXVkaW8vc2Z4XyR7bmFtZX0ud2F2YF0sXG4gICAgICAgICAgdm9sdW1lOiBuYW1lID09PSAnc3dpbmcnID8gMC41NSA6IDAuNzIsXG4gICAgICAgICAgcHJlbG9hZDogdHJ1ZSxcbiAgICAgICAgfSlcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9jaygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBpZiAoSG93bGVyLmN0eCAmJiBIb3dsZXIuY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICB2b2lkIEhvd2xlci5jdHgucmVzdW1lKCk7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5iZ20gJiYgIXRoaXMuYmdtLnBsYXlpbmcoKSAmJiAhdGhpcy5tdXRlZCkge1xuICAgICAgICB0aGlzLmJnbS5wbGF5KCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBIZWFkbGVzcy9hdWRpby11bmF2YWlsYWJsZSBlbnZpcm9ubWVudHNcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheShuYW1lOiBTZnhOYW1lKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnVubG9ja2VkIHx8IHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICBjb25zdCBzb3VuZCA9IHRoaXMuc2Z4LmdldChuYW1lKTtcbiAgICBpZiAoIXNvdW5kKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIHNvdW5kLnJhdGUoMC45NSArIE1hdGgucmFuZG9tKCkgKiAwLjEpO1xuICAgICAgc291bmQucGxheSgpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIHBsYXliYWNrIGVycm9yc1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubXV0ZWQgPSAhdGhpcy5tdXRlZDtcbiAgICBIb3dsZXIubXV0ZSh0aGlzLm11dGVkKTtcbiAgICBpZiAoIXRoaXMubXV0ZWQgJiYgdGhpcy51bmxvY2tlZCAmJiB0aGlzLmJnbSAmJiAhdGhpcy5iZ20ucGxheWluZygpKSB7XG4gICAgICB0aGlzLmJnbS5wbGF5KCk7XG4gICAgfVxuICAgIHJldHVybiB0aGlzLm11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5pbXBvcnQgeyBHTFRGTG9hZGVyIH0gZnJvbSAndGhyZWUvYWRkb25zL2xvYWRlcnMvR0xURkxvYWRlci5qcyc7XG5pbXBvcnQgeyBFZmZlY3RDb21wb3NlciB9IGZyb20gJ3RocmVlL2FkZG9ucy9wb3N0cHJvY2Vzc2luZy9FZmZlY3RDb21wb3Nlci5qcyc7XG5pbXBvcnQgeyBSZW5kZXJQYXNzIH0gZnJvbSAndGhyZWUvYWRkb25zL3Bvc3Rwcm9jZXNzaW5nL1JlbmRlclBhc3MuanMnO1xuaW1wb3J0IHsgVW5yZWFsQmxvb21QYXNzIH0gZnJvbSAndGhyZWUvYWRkb25zL3Bvc3Rwcm9jZXNzaW5nL1VucmVhbEJsb29tUGFzcy5qcyc7XG5pbXBvcnQgeyBPdXRwdXRQYXNzIH0gZnJvbSAndGhyZWUvYWRkb25zL3Bvc3Rwcm9jZXNzaW5nL091dHB1dFBhc3MuanMnO1xuaW1wb3J0IHsgRW5lbXlUeXBlLCBTUEVMTFMsIFNwZWxsSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRW5lbXlWaXN1YWwge1xuICByb290OiBUSFJFRS5Hcm91cDtcbiAgbW9kZWw6IFRIUkVFLk9iamVjdDNEO1xuICBocEJhckJnOiBUSFJFRS5NZXNoO1xuICBocEJhckZpbGw6IFRIUkVFLk1lc2g7XG4gIGljZUNhZ2U6IFRIUkVFLk1lc2g7XG4gIHRlbGVncmFwaE9yYjogVEhSRUUuTWVzaDtcbiAgaGl0Rmxhc2hUaW1lcjogbnVtYmVyO1xuICBiYXNlWTogbnVtYmVyO1xuICB0eXBlOiBFbmVteVR5cGU7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUHJvamVjdGlsZVZpc3VhbCB7XG4gIG1lc2g6IFRIUkVFLkdyb3VwO1xuICBsaWdodDogVEhSRUUuUG9pbnRMaWdodDtcbiAgdHJhaWxUaW1lcjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQnVyc3RQYXJ0aWNsZSB7XG4gIG1lc2g6IFRIUkVFLk1lc2g7XG4gIHZlbDogVEhSRUUuVmVjdG9yMztcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG4gIHN0YXJ0U2NhbGU6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFNjZW5lM0Qge1xuICBwdWJsaWMgcmVhZG9ubHkgc2NlbmU6IFRIUkVFLlNjZW5lO1xuICBwdWJsaWMgcmVhZG9ubHkgY2FtZXJhOiBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYTtcbiAgcHVibGljIHJlYWRvbmx5IHJlbmRlcmVyOiBUSFJFRS5XZWJHTFJlbmRlcmVyO1xuICBwcml2YXRlIGNvbXBvc2VyOiBFZmZlY3RDb21wb3NlcjtcbiAgcHJpdmF0ZSBibG9vbVBhc3M6IFVucmVhbEJsb29tUGFzcztcblxuICBwcml2YXRlIGFyY2hpdmVHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIGFyRmxvb3JSaW5nOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIGJyYXppZXJMaWdodHM6IFRIUkVFLlBvaW50TGlnaHRbXSA9IFtdO1xuICBwcml2YXRlIGR1c3RQb2ludHM6IFRIUkVFLlBvaW50cztcblxuICAvLyBXZWJjYW0gQVIgYmFja2dyb3VuZFxuICBwcml2YXRlIHZpZGVvVGV4dHVyZTogVEhSRUUuVmlkZW9UZXh0dXJlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYXJNb2RlID0gZmFsc2U7XG5cbiAgLy8gTG9hZGVkIHRlbXBsYXRlc1xuICBwcml2YXRlIHdhbmRUZW1wbGF0ZTogVEhSRUUuT2JqZWN0M0QgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBnb2xlbVRlbXBsYXRlOiBUSFJFRS5PYmplY3QzRCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHdpc3BUZW1wbGF0ZTogVEhSRUUuT2JqZWN0M0QgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwaWxsYXJUZW1wbGF0ZTogVEhSRUUuT2JqZWN0M0QgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzdG9uZVdhbGxUZXg6IFRIUkVFLlRleHR1cmUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzdG9uZVdhbGxOb3JtOiBUSFJFRS5UZXh0dXJlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc3RvbmVXYWxsUm91Z2g6IFRIUkVFLlRleHR1cmUgfCBudWxsID0gbnVsbDtcblxuICAvLyBGaXJzdC1wZXJzb24gV2FuZCBWaWV3bW9kZWxcbiAgcHJpdmF0ZSB3YW5kUGl2b3QgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSB3YW5kQ3J5c3RhbE1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB3YW5kVGlwTGlnaHQ6IFRIUkVFLlBvaW50TGlnaHQ7XG4gIHByaXZhdGUgd2FuZFN3aW5nQW5pbSA9IDA7XG4gIHByaXZhdGUgd2FuZEFpbVggPSAwO1xuICBwcml2YXRlIHdhbmRBaW1ZID0gMDtcbiAgcHJpdmF0ZSB3YW5kRGlzcGxheUFpbVggPSAwO1xuICBwcml2YXRlIHdhbmREaXNwbGF5QWltWSA9IDA7XG4gIHByaXZhdGUgd2FuZFRyYWlsVGltZXIgPSAwO1xuICBwcml2YXRlIGFpbVJheWNhc3RlciA9IG5ldyBUSFJFRS5SYXljYXN0ZXIoKTtcbiAgcHJpdmF0ZSBhaW1OZGNWZWMgPSBuZXcgVEhSRUUuVmVjdG9yMigpO1xuXG4gIC8vIEFlZ2lzIFNoaWVsZCBEb21lXG4gIHByaXZhdGUgc2hpZWxkR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSBzaGllbGRNZXNoOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIHNoaWVsZFJpbmc6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgc2hpZWxkT3BhY2l0eSA9IDA7XG4gIHByaXZhdGUgc2hpZWxkUHVsc2UgPSAwO1xuXG4gIC8vIENhbWVyYSBzaGFrZVxuICBwcml2YXRlIHNoYWtlSW50ZW5zaXR5ID0gMDtcblxuICAvLyBQb29sZWQgYnVyc3QgcGFydGljbGVzXG4gIHByaXZhdGUgcGFydGljbGVzOiBCdXJzdFBhcnRpY2xlW10gPSBbXTtcbiAgcHJpdmF0ZSBwYXJ0aWNsZUdlbyA9IG5ldyBUSFJFRS5PY3RhaGVkcm9uR2VvbWV0cnkoMC4xMSwgMCk7XG5cbiAgcHJpdmF0ZSBjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50O1xuICBwcml2YXRlIG9uUmVzaXplQm91bmQ6ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCkge1xuICAgIHRoaXMuY2FudmFzID0gY2FudmFzO1xuICAgIHRoaXMuc2NlbmUgPSBuZXcgVEhSRUUuU2NlbmUoKTtcbiAgICB0aGlzLnNjZW5lLmJhY2tncm91bmQgPSBuZXcgVEhSRUUuQ29sb3IoMHgxMjBkMWMpO1xuICAgIHRoaXMuc2NlbmUuZm9nID0gbmV3IFRIUkVFLkZvZ0V4cDIoMHgxNDBlMjAsIDAuMDI2KTtcblxuICAgIGNvbnN0IHcgPSBjYW52YXMuY2xpZW50V2lkdGggfHwgd2luZG93LmlubmVyV2lkdGg7XG4gICAgY29uc3QgaCA9IGNhbnZhcy5jbGllbnRIZWlnaHQgfHwgd2luZG93LmlubmVySGVpZ2h0O1xuXG4gICAgdGhpcy5jYW1lcmEgPSBuZXcgVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEoNTgsIHcgLyBNYXRoLm1heChoLCAxKSwgMC4wOCwgOTApO1xuICAgIHRoaXMuY2FtZXJhLnBvc2l0aW9uLnNldCgwLCAxLjY1LCAwKTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmNhbWVyYSk7XG5cbiAgICB0aGlzLnJlbmRlcmVyID0gbmV3IFRIUkVFLldlYkdMUmVuZGVyZXIoe1xuICAgICAgY2FudmFzLFxuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgYWxwaGE6IGZhbHNlLFxuICAgICAgcG93ZXJQcmVmZXJlbmNlOiAnaGlnaC1wZXJmb3JtYW5jZScsXG4gICAgfSk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRQaXhlbFJhdGlvKE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvLCAyKSk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHcsIGgsIGZhbHNlKTtcbiAgICB0aGlzLnJlbmRlcmVyLm91dHB1dENvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB0aGlzLnJlbmRlcmVyLnRvbmVNYXBwaW5nID0gVEhSRUUuQUNFU0ZpbG1pY1RvbmVNYXBwaW5nO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmdFeHBvc3VyZSA9IDEuMTU7XG4gICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAuZW5hYmxlZCA9IHRydWU7XG4gICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAudHlwZSA9IFRIUkVFLlBDRlNoYWRvd01hcDtcblxuICAgIC8vIFBvc3QtcHJvY2Vzc2luZyBwaXBlbGluZSAoY29uc2lzdGVudCBhY3Jvc3MgZGVza3RvcCAmIHNvZnR3YXJlIFdlYkdMKVxuICAgIHRoaXMuY29tcG9zZXIgPSBuZXcgRWZmZWN0Q29tcG9zZXIodGhpcy5yZW5kZXJlcik7XG4gICAgdGhpcy5jb21wb3Nlci5hZGRQYXNzKG5ldyBSZW5kZXJQYXNzKHRoaXMuc2NlbmUsIHRoaXMuY2FtZXJhKSk7XG4gICAgdGhpcy5ibG9vbVBhc3MgPSBuZXcgVW5yZWFsQmxvb21QYXNzKG5ldyBUSFJFRS5WZWN0b3IyKHcsIGgpLCAwLjUyLCAwLjQ1LCAwLjcyKTtcbiAgICB0aGlzLmNvbXBvc2VyLmFkZFBhc3ModGhpcy5ibG9vbVBhc3MpO1xuICAgIHRoaXMuY29tcG9zZXIuYWRkUGFzcyhuZXcgT3V0cHV0UGFzcygpKTtcblxuICAgIC8vIExpZ2h0aW5nIFx1MjAxNCB3YXJtIGNhbmRsZWxpdCBhcmNoaXZlIHdpdGggY2xlYXIgc2lsaG91ZXR0ZSByZWFkYWJpbGl0eVxuICAgIGNvbnN0IGhlbWkgPSBuZXcgVEhSRUUuSGVtaXNwaGVyZUxpZ2h0KDB4ZDhjOGZmLCAweDRhMzQyNiwgMS4zNSk7XG4gICAgdGhpcy5zY2VuZS5hZGQoaGVtaSk7XG5cbiAgICBjb25zdCBkaXIgPSBuZXcgVEhSRUUuRGlyZWN0aW9uYWxMaWdodCgweGZmZTBiMiwgMi40KTtcbiAgICBkaXIucG9zaXRpb24uc2V0KDUsIDExLCA2KTtcbiAgICBkaXIuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgZGlyLnNoYWRvdy5tYXBTaXplLnNldCgxMDI0LCAxMDI0KTtcbiAgICBkaXIuc2hhZG93LmNhbWVyYS5uZWFyID0gMTtcbiAgICBkaXIuc2hhZG93LmNhbWVyYS5mYXIgPSAzNjtcbiAgICBkaXIuc2hhZG93LmNhbWVyYS5sZWZ0ID0gLTEyO1xuICAgIGRpci5zaGFkb3cuY2FtZXJhLnJpZ2h0ID0gMTI7XG4gICAgZGlyLnNoYWRvdy5jYW1lcmEudG9wID0gMTI7XG4gICAgZGlyLnNoYWRvdy5jYW1lcmEuYm90dG9tID0gLTEyO1xuICAgIHRoaXMuc2NlbmUuYWRkKGRpcik7XG5cbiAgICAvLyBTdWJ0bGUgY29vbCByaW0gbGlnaHQgZnJvbSBkZWVwIGVuZCBvZiBoYWxsXG4gICAgY29uc3QgcmltID0gbmV3IFRIUkVFLkRpcmVjdGlvbmFsTGlnaHQoMHg3YWEyZmYsIDEuMSk7XG4gICAgcmltLnBvc2l0aW9uLnNldCgtNCwgNiwgLTI0KTtcbiAgICB0aGlzLnNjZW5lLmFkZChyaW0pO1xuXG4gICAgLy8gU3VidGxlIEFSIGZsb29yIHJ1bmUgcmluZyAodmlzaWJsZSBpbiBib3RoIEFSICYgQXJjaGl2ZSBtb2RlcyBmb3IgM0QgZGVwdGgpXG4gICAgY29uc3QgcmluZ0dlbyA9IG5ldyBUSFJFRS5SaW5nR2VvbWV0cnkoMi42LCAyLjk1LCA0OCk7XG4gICAgY29uc3QgcmluZ01hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhlNmMyNzgsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuMzUsXG4gICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgIH0pO1xuICAgIHRoaXMuYXJGbG9vclJpbmcgPSBuZXcgVEhSRUUuTWVzaChyaW5nR2VvLCByaW5nTWF0KTtcbiAgICB0aGlzLmFyRmxvb3JSaW5nLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgdGhpcy5hckZsb29yUmluZy5wb3NpdGlvbi5zZXQoMCwgMC4wMywgLTEwKTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmFyRmxvb3JSaW5nKTtcblxuICAgIC8vIEFtYmllbnQgbWFnaWNhbCBkdXN0IG1vdGVzXG4gICAgdGhpcy5kdXN0UG9pbnRzID0gdGhpcy5jcmVhdGVEdXN0TW90ZXMoKTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLmR1c3RQb2ludHMpO1xuXG4gICAgLy8gV2FuZCBWaWV3bW9kZWwgY29udGFpbmVyIGF0dGFjaGVkIHRvIGNhbWVyYVxuICAgIHRoaXMud2FuZFBpdm90LnBvc2l0aW9uLnNldCgwLjM2LCAtMC4zMCwgLTAuNTIpO1xuICAgIHRoaXMuY2FtZXJhLmFkZCh0aGlzLndhbmRQaXZvdCk7XG5cbiAgICB0aGlzLndhbmRUaXBMaWdodCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KFNQRUxMUy5pZ25pcy5jb2xvckhleCwgMi41LCA0LjUsIDIpO1xuICAgIHRoaXMud2FuZFRpcExpZ2h0LnBvc2l0aW9uLnNldCgwLCAwLjAyLCAtMC41Mik7XG4gICAgdGhpcy53YW5kUGl2b3QuYWRkKHRoaXMud2FuZFRpcExpZ2h0KTtcblxuICAgIC8vIEFlZ2lzIFNoaWVsZCBEb21lIGF0dGFjaGVkIHRvIGNhbWVyYVxuICAgIGNvbnN0IHNoaWVsZEdlbyA9IG5ldyBUSFJFRS5JY29zYWhlZHJvbkdlb21ldHJ5KDAuOTIsIDIpO1xuICAgIGNvbnN0IHNoaWVsZE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhmN2QxNTQsXG4gICAgICBlbWlzc2l2ZTogMHhlOGI1MzAsXG4gICAgICBlbWlzc2l2ZUludGVuc2l0eTogMS44LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLFxuICAgICAgd2lyZWZyYW1lOiB0cnVlLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgfSk7XG4gICAgdGhpcy5zaGllbGRNZXNoID0gbmV3IFRIUkVFLk1lc2goc2hpZWxkR2VvLCBzaGllbGRNYXQpO1xuICAgIHRoaXMuc2hpZWxkTWVzaC5zY2FsZS5zZXQoMS4yNSwgMC45NSwgMC40NSk7XG4gICAgdGhpcy5zaGllbGRHcm91cC5hZGQodGhpcy5zaGllbGRNZXNoKTtcblxuICAgIGNvbnN0IHNSaW5nR2VvID0gbmV3IFRIUkVFLlRvcnVzR2VvbWV0cnkoMC44MiwgMC4wMTYsIDEyLCA0OCk7XG4gICAgY29uc3Qgc1JpbmdNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4ZmZmMGIwLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLFxuICAgIH0pO1xuICAgIHRoaXMuc2hpZWxkUmluZyA9IG5ldyBUSFJFRS5NZXNoKHNSaW5nR2VvLCBzUmluZ01hdCk7XG4gICAgdGhpcy5zaGllbGRHcm91cC5hZGQodGhpcy5zaGllbGRSaW5nKTtcblxuICAgIHRoaXMuc2hpZWxkR3JvdXAucG9zaXRpb24uc2V0KDAsIC0wLjAyLCAtMS42OCk7XG4gICAgdGhpcy5zaGllbGRHcm91cC52aXNpYmxlID0gZmFsc2U7XG4gICAgdGhpcy5jYW1lcmEuYWRkKHRoaXMuc2hpZWxkR3JvdXApO1xuXG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5hcmNoaXZlR3JvdXApO1xuXG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKCkgPT4gdGhpcy5oYW5kbGVSZXNpemUoKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcblxuICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBsb2FkQXNzZXRzKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHRleExvYWRlciA9IG5ldyBUSFJFRS5UZXh0dXJlTG9hZGVyKCk7XG4gICAgY29uc3QgZ2x0ZkxvYWRlciA9IG5ldyBHTFRGTG9hZGVyKCk7XG5cbiAgICBjb25zdCBsb2FkVGV4ID0gKHVybDogc3RyaW5nLCBpc1NSR0I6IGJvb2xlYW4sIHJlcGVhdFggPSAxLCByZXBlYXRZID0gMSkgPT5cbiAgICAgIHRleExvYWRlci5sb2FkQXN5bmModXJsKS50aGVuKCh0ZXgpID0+IHtcbiAgICAgICAgdGV4LndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgICAgIHRleC53cmFwVCA9IFRIUkVFLlJlcGVhdFdyYXBwaW5nO1xuICAgICAgICB0ZXgucmVwZWF0LnNldChyZXBlYXRYLCByZXBlYXRZKTtcbiAgICAgICAgaWYgKGlzU1JHQikgdGV4LmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICAgICAgcmV0dXJuIHRleDtcbiAgICAgIH0pO1xuXG4gICAgY29uc3QgW1xuICAgICAgZmxvb3JDb2wsXG4gICAgICBmbG9vck5vcm0sXG4gICAgICBmbG9vclJvdWdoLFxuICAgICAgd2FsbENvbCxcbiAgICAgIHdhbGxOb3JtLFxuICAgICAgd2FsbFJvdWdoLFxuICAgICAgd2FuZEdsdGYsXG4gICAgICBnb2xlbUdsdGYsXG4gICAgICB3aXNwR2x0ZixcbiAgICAgIHBpbGxhckdsdGYsXG4gICAgXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICAgIGxvYWRUZXgoJ2Fzc2V0cy90ZXh0dXJlcy9zdG9uZV9mbG9vci5wbmcnLCB0cnVlLCA3LCAxNCksXG4gICAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvc3RvbmVfZmxvb3Jfbm9ybWFsLnBuZycsIGZhbHNlLCA3LCAxNCksXG4gICAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvc3RvbmVfZmxvb3Jfcm91Z2huZXNzLnBuZycsIGZhbHNlLCA3LCAxNCksXG4gICAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvc3RvbmVfd2FsbC5wbmcnLCB0cnVlLCAzLCAyKSxcbiAgICAgIGxvYWRUZXgoJ2Fzc2V0cy90ZXh0dXJlcy9zdG9uZV93YWxsX25vcm1hbC5wbmcnLCBmYWxzZSwgMywgMiksXG4gICAgICBsb2FkVGV4KCdhc3NldHMvdGV4dHVyZXMvc3RvbmVfd2FsbF9yb3VnaG5lc3MucG5nJywgZmFsc2UsIDMsIDIpLFxuICAgICAgZ2x0ZkxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvd2FuZC5nbGInKSxcbiAgICAgIGdsdGZMb2FkZXIubG9hZEFzeW5jKCdhc3NldHMvbW9kZWxzL3N0b25lX2dvbGVtLmdsYicpLFxuICAgICAgZ2x0ZkxvYWRlci5sb2FkQXN5bmMoJ2Fzc2V0cy9tb2RlbHMvc2hhZG93X3dpc3AuZ2xiJyksXG4gICAgICBnbHRmTG9hZGVyLmxvYWRBc3luYygnYXNzZXRzL21vZGVscy9hcmNoaXZlX3BpbGxhci5nbGInKSxcbiAgICBdKTtcblxuICAgIHRoaXMuc3RvbmVXYWxsVGV4ID0gd2FsbENvbDtcbiAgICB0aGlzLnN0b25lV2FsbE5vcm0gPSB3YWxsTm9ybTtcbiAgICB0aGlzLnN0b25lV2FsbFJvdWdoID0gd2FsbFJvdWdoO1xuXG4gICAgdGhpcy53YW5kVGVtcGxhdGUgPSB3YW5kR2x0Zi5zY2VuZTtcbiAgICB0aGlzLmdvbGVtVGVtcGxhdGUgPSBnb2xlbUdsdGYuc2NlbmU7XG4gICAgdGhpcy53aXNwVGVtcGxhdGUgPSB3aXNwR2x0Zi5zY2VuZTtcbiAgICB0aGlzLnBpbGxhclRlbXBsYXRlID0gcGlsbGFyR2x0Zi5zY2VuZTtcblxuICAgIC8vIEFwcGx5IFBCUiBzdG9uZSB0ZXh0dXJlcyB0byBnb2xlbSAmIHBpbGxhciBzdG9uZSBtZXNoZXNcbiAgICB0aGlzLmFwcGx5U3RvbmVUZXh0dXJlKHRoaXMuZ29sZW1UZW1wbGF0ZSwgJ0dvbGVtU3RvbmUnKTtcbiAgICB0aGlzLmFwcGx5U3RvbmVUZXh0dXJlKHRoaXMucGlsbGFyVGVtcGxhdGUsICdQaWxsYXJTdG9uZScpO1xuXG4gICAgdGhpcy5idWlsZEFyY2hpdmVFbnZpcm9ubWVudChmbG9vckNvbCwgZmxvb3JOb3JtLCBmbG9vclJvdWdoLCB3YWxsQ29sLCB3YWxsTm9ybSwgd2FsbFJvdWdoKTtcbiAgICB0aGlzLmF0dGFjaFdhbmRWaWV3bW9kZWwoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlTdG9uZVRleHR1cmUocm9vdDogVEhSRUUuT2JqZWN0M0QsIG1hdE5hbWU6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zdG9uZVdhbGxUZXgpIHJldHVybjtcbiAgICByb290LnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgIGlmIChvYmogaW5zdGFuY2VvZiBUSFJFRS5NZXNoICYmIG9iai5tYXRlcmlhbCBpbnN0YW5jZW9mIFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKSB7XG4gICAgICAgIGlmIChvYmoubWF0ZXJpYWwubmFtZS5pbmNsdWRlcyhtYXROYW1lKSkge1xuICAgICAgICAgIG9iai5tYXRlcmlhbC5tYXAgPSB0aGlzLnN0b25lV2FsbFRleDtcbiAgICAgICAgICBvYmoubWF0ZXJpYWwubm9ybWFsTWFwID0gdGhpcy5zdG9uZVdhbGxOb3JtO1xuICAgICAgICAgIG9iai5tYXRlcmlhbC5yb3VnaG5lc3NNYXAgPSB0aGlzLnN0b25lV2FsbFJvdWdoO1xuICAgICAgICAgIG9iai5tYXRlcmlhbC5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgb2JqLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgICBvYmoucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkQXJjaGl2ZUVudmlyb25tZW50KFxuICAgIGZsb29yQ29sOiBUSFJFRS5UZXh0dXJlLFxuICAgIGZsb29yTm9ybTogVEhSRUUuVGV4dHVyZSxcbiAgICBmbG9vclJvdWdoOiBUSFJFRS5UZXh0dXJlLFxuICAgIHdhbGxDb2w6IFRIUkVFLlRleHR1cmUsXG4gICAgd2FsbE5vcm06IFRIUkVFLlRleHR1cmUsXG4gICAgd2FsbFJvdWdoOiBUSFJFRS5UZXh0dXJlXG4gICk6IHZvaWQge1xuICAgIC8vIFN0b25lIGZsb29yXG4gICAgY29uc3QgZmxvb3JHZW8gPSBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgyNCwgNDgpO1xuICAgIGNvbnN0IGZsb29yTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIG1hcDogZmxvb3JDb2wsXG4gICAgICBub3JtYWxNYXA6IGZsb29yTm9ybSxcbiAgICAgIHJvdWdobmVzc01hcDogZmxvb3JSb3VnaCxcbiAgICAgIHJvdWdobmVzczogMC44NSxcbiAgICAgIG1ldGFsbmVzczogMC4wOCxcbiAgICB9KTtcbiAgICBjb25zdCBmbG9vciA9IG5ldyBUSFJFRS5NZXNoKGZsb29yR2VvLCBmbG9vck1hdCk7XG4gICAgZmxvb3Iucm90YXRpb24ueCA9IC1NYXRoLlBJIC8gMjtcbiAgICBmbG9vci5wb3NpdGlvbi5zZXQoMCwgMCwgLTE4KTtcbiAgICBmbG9vci5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLmFyY2hpdmVHcm91cC5hZGQoZmxvb3IpO1xuXG4gICAgLy8gU2lkZSAmIGJhY2sgYXJjaGl2ZSBtYXNvbnJ5IHdhbGxzXG4gICAgY29uc3Qgd2FsbE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBtYXA6IHdhbGxDb2wsXG4gICAgICBub3JtYWxNYXA6IHdhbGxOb3JtLFxuICAgICAgcm91Z2huZXNzTWFwOiB3YWxsUm91Z2gsXG4gICAgICByb3VnaG5lc3M6IDAuODgsXG4gICAgICBtZXRhbG5lc3M6IDAuMDYsXG4gICAgfSk7XG5cbiAgICBjb25zdCBiYWNrV2FsbCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDI0LCAxMSksIHdhbGxNYXQpO1xuICAgIGJhY2tXYWxsLnBvc2l0aW9uLnNldCgwLCA1LjIsIC0zMik7XG4gICAgdGhpcy5hcmNoaXZlR3JvdXAuYWRkKGJhY2tXYWxsKTtcblxuICAgIGZvciAoY29uc3Qgc3ggb2YgWy05LjUsIDkuNV0pIHtcbiAgICAgIGNvbnN0IHNpZGVXYWxsID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoNDIsIDExKSwgd2FsbE1hdCk7XG4gICAgICBzaWRlV2FsbC5wb3NpdGlvbi5zZXQoc3gsIDUuMiwgLTE2KTtcbiAgICAgIHNpZGVXYWxsLnJvdGF0aW9uLnkgPSBzeCA8IDAgPyBNYXRoLlBJIC8gMiA6IC1NYXRoLlBJIC8gMjtcbiAgICAgIHRoaXMuYXJjaGl2ZUdyb3VwLmFkZChzaWRlV2FsbCk7XG4gICAgfVxuXG4gICAgLy8gRW5jbG9zZWQgZGFyayBzdG9uZSBhcmNoaXZlIGNlaWxpbmdcbiAgICBjb25zdCBjZWlsaW5nTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDFhMTQyMixcbiAgICAgIHJvdWdobmVzczogMC45NSxcbiAgICAgIG1ldGFsbmVzczogMC4wNSxcbiAgICB9KTtcbiAgICBjb25zdCBjZWlsaW5nID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMjQsIDQ4KSwgY2VpbGluZ01hdCk7XG4gICAgY2VpbGluZy5yb3RhdGlvbi54ID0gTWF0aC5QSSAvIDI7XG4gICAgY2VpbGluZy5wb3NpdGlvbi5zZXQoMCwgOS44LCAtMTgpO1xuICAgIHRoaXMuYXJjaGl2ZUdyb3VwLmFkZChjZWlsaW5nKTtcblxuICAgIC8vIEdsb3dpbmcgYXJjYW5lIHNlYWwgb24gdGhlIGJhY2sgc2FuY3R1bSB3YWxsXG4gICAgY29uc3QgYmFja1NlYWwgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5SaW5nR2VvbWV0cnkoMi40LCAyLjc1LCA0OCksXG4gICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHhlNmMyNzgsIHRyYW5zcGFyZW50OiB0cnVlLCBvcGFjaXR5OiAwLjU1IH0pXG4gICAgKTtcbiAgICBiYWNrU2VhbC5wb3NpdGlvbi5zZXQoMCwgNC4yLCAtMzEuOCk7XG4gICAgdGhpcy5hcmNoaXZlR3JvdXAuYWRkKGJhY2tTZWFsKTtcblxuICAgIC8vIExpbmUgdGhlIGNvcnJpZG9yIHdpdGggY2FydmVkIGFyY2hpdmUgcGlsbGFycyBhbmQgZmxpY2tlcmluZyB3YXJtIGJyYXppZXIgbGlnaHRzXG4gICAgaWYgKHRoaXMucGlsbGFyVGVtcGxhdGUpIHtcbiAgICAgIGNvbnN0IHpQb3NpdGlvbnMgPSBbLTYsIC0xMywgLTIwLCAtMjddO1xuICAgICAgZm9yIChjb25zdCB6IG9mIHpQb3NpdGlvbnMpIHtcbiAgICAgICAgZm9yIChjb25zdCBzaWRlIG9mIFstMSwgMV0pIHtcbiAgICAgICAgICBjb25zdCBwID0gdGhpcy5waWxsYXJUZW1wbGF0ZS5jbG9uZSh0cnVlKTtcbiAgICAgICAgICBwLnBvc2l0aW9uLnNldChzaWRlICogNi44LCAwLCB6KTtcbiAgICAgICAgICBwLnJvdGF0aW9uLnkgPSBzaWRlIDwgMCA/IE1hdGguUEkgLyAyIDogLU1hdGguUEkgLyAyO1xuICAgICAgICAgIHRoaXMuYXJjaGl2ZUdyb3VwLmFkZChwKTtcblxuICAgICAgICAgIGlmICh6ID09PSAtNiB8fCB6ID09PSAtMTMgfHwgeiA9PT0gLTIwKSB7XG4gICAgICAgICAgICBjb25zdCBwdCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KDB4ZmY5YzQyLCA5LjUsIDE0LCAyKTtcbiAgICAgICAgICAgIHB0LnBvc2l0aW9uLnNldChzaWRlICogNS45LCAyLjc1LCB6KTtcbiAgICAgICAgICAgIHRoaXMuYXJjaGl2ZUdyb3VwLmFkZChwdCk7XG4gICAgICAgICAgICB0aGlzLmJyYXppZXJMaWdodHMucHVzaChwdCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhdHRhY2hXYW5kVmlld21vZGVsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy53YW5kVGVtcGxhdGUpIHJldHVybjtcbiAgICBjb25zdCB3YW5kID0gdGhpcy53YW5kVGVtcGxhdGUuY2xvbmUodHJ1ZSk7XG4gICAgd2FuZC5zY2FsZS5zZXRTY2FsYXIoMS4zNSk7XG4gICAgLy8gQmxlbmRlciAtWiBzaGFmdCBleHBvcnRzIGFzIGdsVEYgLVk7IHJvdGF0ZSArOTAgZGVnIFggc28gY3J5c3RhbCB0aXAgcG9pbnRzIGZvcndhcmQgKC1aKVxuICAgIHdhbmQucm90YXRpb24uc2V0KE1hdGguUEkgLyAyLCAwLjEyLCAwKTtcbiAgICB3YW5kLnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgIGlmIChvYmogaW5zdGFuY2VvZiBUSFJFRS5NZXNoICYmIG9iai5tYXRlcmlhbCBpbnN0YW5jZW9mIFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKSB7XG4gICAgICAgIGlmIChvYmoubWF0ZXJpYWwubmFtZS5pbmNsdWRlcygnV2FuZENyeXN0YWwnKSB8fCBvYmoubWF0ZXJpYWwubmFtZS5pbmNsdWRlcygnV2FuZFJ1bmUnKSkge1xuICAgICAgICAgIG9iai5tYXRlcmlhbCA9IG9iai5tYXRlcmlhbC5jbG9uZSgpO1xuICAgICAgICAgIGlmIChvYmoubWF0ZXJpYWwubmFtZS5pbmNsdWRlcygnV2FuZENyeXN0YWwnKSkge1xuICAgICAgICAgICAgdGhpcy53YW5kQ3J5c3RhbE1hdCA9IG9iai5tYXRlcmlhbDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLndhbmRQaXZvdC5hZGQod2FuZCk7XG4gICAgdGhpcy5zZXRXYW5kU3BlbGxDb2xvcignaWduaXMnKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRHVzdE1vdGVzKCk6IFRIUkVFLlBvaW50cyB7XG4gICAgY29uc3QgY291bnQgPSAxNDA7XG4gICAgY29uc3QgcG9zaXRpb25zID0gbmV3IEZsb2F0MzJBcnJheShjb3VudCAqIDMpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgcG9zaXRpb25zW2kgKiAzXSA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDE0O1xuICAgICAgcG9zaXRpb25zW2kgKiAzICsgMV0gPSAwLjQgKyBNYXRoLnJhbmRvbSgpICogNS4yO1xuICAgICAgcG9zaXRpb25zW2kgKiAzICsgMl0gPSAtMiAtIE1hdGgucmFuZG9tKCkgKiAyNjtcbiAgICB9XG4gICAgY29uc3QgZ2VvID0gbmV3IFRIUkVFLkJ1ZmZlckdlb21ldHJ5KCk7XG4gICAgZ2VvLnNldEF0dHJpYnV0ZSgncG9zaXRpb24nLCBuZXcgVEhSRUUuQnVmZmVyQXR0cmlidXRlKHBvc2l0aW9ucywgMykpO1xuICAgIGNvbnN0IG1hdCA9IG5ldyBUSFJFRS5Qb2ludHNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhmN2Q4OGIsXG4gICAgICBzaXplOiAwLjA4LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjY1LFxuICAgICAgYmxlbmRpbmc6IFRIUkVFLkFkZGl0aXZlQmxlbmRpbmcsXG4gICAgICBkZXB0aFdyaXRlOiBmYWxzZSxcbiAgICB9KTtcbiAgICByZXR1cm4gbmV3IFRIUkVFLlBvaW50cyhnZW8sIG1hdCk7XG4gIH1cblxuICBwdWJsaWMgc2V0QVJXZWJjYW1Nb2RlKGFjdGl2ZTogYm9vbGVhbiwgdmlkZW9FbD86IEhUTUxWaWRlb0VsZW1lbnQpOiB2b2lkIHtcbiAgICB0aGlzLmFyTW9kZSA9IGFjdGl2ZTtcbiAgICB0aGlzLmFyY2hpdmVHcm91cC52aXNpYmxlID0gIWFjdGl2ZTtcblxuICAgIGlmIChhY3RpdmUgJiYgdmlkZW9FbCkge1xuICAgICAgaWYgKCF0aGlzLnZpZGVvVGV4dHVyZSkge1xuICAgICAgICB0aGlzLnZpZGVvVGV4dHVyZSA9IG5ldyBUSFJFRS5WaWRlb1RleHR1cmUodmlkZW9FbCk7XG4gICAgICAgIHRoaXMudmlkZW9UZXh0dXJlLmNvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICAgICAgLy8gTWlycm9yIGhvcml6b250YWxseSB0byBtYXRjaCBwbGF5ZXIncyBuYXR1cmFsIHJlZmxlY3Rpb25cbiAgICAgICAgdGhpcy52aWRlb1RleHR1cmUud3JhcFMgPSBUSFJFRS5SZXBlYXRXcmFwcGluZztcbiAgICAgICAgdGhpcy52aWRlb1RleHR1cmUucmVwZWF0LnggPSAtMTtcbiAgICAgICAgdGhpcy52aWRlb1RleHR1cmUub2Zmc2V0LnggPSAxO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy52aWRlb1RleHR1cmUubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgICAgfVxuICAgICAgdGhpcy5zY2VuZS5iYWNrZ3JvdW5kID0gdGhpcy52aWRlb1RleHR1cmU7XG4gICAgICB0aGlzLnNjZW5lLmZvZyA9IG51bGw7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2NlbmUuYmFja2dyb3VuZCA9IG5ldyBUSFJFRS5Db2xvcigweDEyMGQxYyk7XG4gICAgICB0aGlzLnNjZW5lLmZvZyA9IG5ldyBUSFJFRS5Gb2dFeHAyKDB4MTQwZTIwLCAwLjAyNik7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldFdhbmRTcGVsbENvbG9yKHNwZWxsOiBTcGVsbElkKTogdm9pZCB7XG4gICAgY29uc3QgY29sb3IgPSBTUEVMTFNbc3BlbGxdLmNvbG9ySGV4O1xuICAgIHRoaXMud2FuZFRpcExpZ2h0LmNvbG9yLnNldEhleChjb2xvcik7XG4gICAgaWYgKHRoaXMud2FuZENyeXN0YWxNYXQpIHtcbiAgICAgIHRoaXMud2FuZENyeXN0YWxNYXQuY29sb3Iuc2V0SGV4KGNvbG9yKTtcbiAgICAgIHRoaXMud2FuZENyeXN0YWxNYXQuZW1pc3NpdmUuc2V0SGV4KGNvbG9yKTtcbiAgICAgIHRoaXMud2FuZENyeXN0YWxNYXQuZW1pc3NpdmVJbnRlbnNpdHkgPSAzLjI7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldEFpbShuZGNYOiBudW1iZXIsIG5kY1k6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMud2FuZEFpbVggPSBuZGNYO1xuICAgIHRoaXMud2FuZEFpbVkgPSBuZGNZO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJXYW5kU3dpbmcoKTogdm9pZCB7XG4gICAgdGhpcy53YW5kU3dpbmdBbmltID0gMS4wO1xuICB9XG5cbiAgcHVibGljIGdldFdhbmRUaXBXb3JsZFBvc2l0aW9uKCk6IFRIUkVFLlZlY3RvcjMge1xuICAgIHRoaXMuY2FtZXJhLnVwZGF0ZU1hdHJpeFdvcmxkKHRydWUpO1xuICAgIHRoaXMud2FuZFBpdm90LnVwZGF0ZU1hdHJpeFdvcmxkKHRydWUpO1xuICAgIGNvbnN0IGxvY2FsVGlwID0gbmV3IFRIUkVFLlZlY3RvcjMoMCwgMC4wMSwgLTAuNjIpO1xuICAgIHJldHVybiB0aGlzLndhbmRQaXZvdC5sb2NhbFRvV29ybGQobG9jYWxUaXApO1xuICB9XG5cbiAgcHVibGljIGdldEFpbVJheURpcmVjdGlvbihuZGNYOiBudW1iZXIsIG5kY1k6IG51bWJlcik6IFRIUkVFLlZlY3RvcjMge1xuICAgIHRoaXMuYWltTmRjVmVjLnNldChuZGNYLCBuZGNZKTtcbiAgICB0aGlzLmFpbVJheWNhc3Rlci5zZXRGcm9tQ2FtZXJhKHRoaXMuYWltTmRjVmVjLCB0aGlzLmNhbWVyYSk7XG4gICAgcmV0dXJuIHRoaXMuYWltUmF5Y2FzdGVyLnJheS5kaXJlY3Rpb24uY2xvbmUoKS5ub3JtYWxpemUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTaGllbGRBY3RpdmUoYWN0aXZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKGFjdGl2ZSkge1xuICAgICAgdGhpcy5zaGllbGRHcm91cC52aXNpYmxlID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2hpZWxkT3BhY2l0eSA9IDEuMDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zaGllbGRPcGFjaXR5ID0gMC4wO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwdWxzZVNoaWVsZEJsb2NrKCk6IHZvaWQge1xuICAgIHRoaXMuc2hpZWxkUHVsc2UgPSAxLjA7XG4gICAgdGhpcy5hZGRDYW1lcmFTaGFrZSgwLjE0KTtcbiAgICBjb25zdCBmcm9udCA9IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDEuNTUsIC0xLjUpO1xuICAgIHRoaXMuc3Bhd25CdXJzdChmcm9udCwgMHhmN2QxNTQsIDI0LCA1LjUpO1xuICB9XG5cbiAgcHVibGljIGFkZENhbWVyYVNoYWtlKGFtb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zaGFrZUludGVuc2l0eSA9IE1hdGgubWluKDAuMzUsIHRoaXMuc2hha2VJbnRlbnNpdHkgKyBhbW91bnQpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZUVuZW15VmlzdWFsKHR5cGU6IEVuZW15VHlwZSk6IEVuZW15VmlzdWFsIHtcbiAgICBjb25zdCByb290ID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgY29uc3QgdGVtcGxhdGUgPSB0eXBlID09PSAnZ29sZW0nID8gdGhpcy5nb2xlbVRlbXBsYXRlIDogdGhpcy53aXNwVGVtcGxhdGU7XG4gICAgbGV0IG1vZGVsOiBUSFJFRS5PYmplY3QzRDtcblxuICAgIGlmICh0ZW1wbGF0ZSkge1xuICAgICAgbW9kZWwgPSB0ZW1wbGF0ZS5jbG9uZSh0cnVlKTtcbiAgICAgIG1vZGVsLnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgICAgaWYgKG9iaiBpbnN0YW5jZW9mIFRIUkVFLk1lc2ggJiYgb2JqLm1hdGVyaWFsIGluc3RhbmNlb2YgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwpIHtcbiAgICAgICAgICBvYmoubWF0ZXJpYWwgPSBvYmoubWF0ZXJpYWwuY2xvbmUoKTtcbiAgICAgICAgICBvYmouY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICAgICAgb2JqLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgbW9kZWwgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLkJveEdlb21ldHJ5KDEuMiwgMi4yLCAxLjApLFxuICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogMHg2NjY2NzcgfSlcbiAgICAgICk7XG4gICAgfVxuXG4gICAgLy8gTm9ybWFsaXplIGdyb3VuZCAmIGZhY2luZyAoK1ogdG93YXJkIHBsYXllciBhdCB6PTApXG4gICAgY29uc3QgYm94ID0gbmV3IFRIUkVFLkJveDMoKS5zZXRGcm9tT2JqZWN0KG1vZGVsKTtcbiAgICBjb25zdCBzaXplID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgICBib3guZ2V0U2l6ZShzaXplKTtcbiAgICBjb25zdCB0YXJnZXRIID0gdHlwZSA9PT0gJ2dvbGVtJyA/IDIuNzUgOiAxLjk1O1xuICAgIGNvbnN0IHNjYWxlID0gdGFyZ2V0SCAvIE1hdGgubWF4KHNpemUueSwgMC4xKTtcbiAgICBtb2RlbC5zY2FsZS5zZXRTY2FsYXIoc2NhbGUpO1xuXG4gICAgY29uc3QgYm94MiA9IG5ldyBUSFJFRS5Cb3gzKCkuc2V0RnJvbU9iamVjdChtb2RlbCk7XG4gICAgY29uc3QgYmFzZVkgPSB0eXBlID09PSAnd2lzcCcgPyAwLjU1IC0gYm94Mi5taW4ueSA6IC1ib3gyLm1pbi55O1xuICAgIG1vZGVsLnBvc2l0aW9uLnkgPSBiYXNlWTtcbiAgICByb290LmFkZChtb2RlbCk7XG5cbiAgICAvLyBGbG9hdGluZyBEaWVnZXRpYyBIUCBCYXJcbiAgICBjb25zdCBiYXJZID0gdGFyZ2V0SCArICh0eXBlID09PSAnd2lzcCcgPyAwLjg1IDogMC40Mik7XG4gICAgY29uc3QgaHBCYXJCZyA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkoMS41LCAwLjE2KSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweDEwMGMxOCwgdHJhbnNwYXJlbnQ6IHRydWUsIG9wYWNpdHk6IDAuODUgfSlcbiAgICApO1xuICAgIGhwQmFyQmcucG9zaXRpb24uc2V0KDAsIGJhclksIDApO1xuICAgIHJvb3QuYWRkKGhwQmFyQmcpO1xuXG4gICAgY29uc3QgaHBCYXJGaWxsID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgxLjQ0LCAwLjEwKSxcbiAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiB0eXBlID09PSAnZ29sZW0nID8gMHhmZjZiM2QgOiAweGI4NmJmZiB9KVxuICAgICk7XG4gICAgaHBCYXJGaWxsLnBvc2l0aW9uLnNldCgwLCBiYXJZLCAwLjAxKTtcbiAgICByb290LmFkZChocEJhckZpbGwpO1xuXG4gICAgLy8gSWNlIENyeXN0YWwgQ2FnZSAoc2hvd24gd2hlbiBmcm96ZW4gYnkgR2xhY2llcylcbiAgICBjb25zdCBpY2VHZW8gPSBuZXcgVEhSRUUuT2N0YWhlZHJvbkdlb21ldHJ5KHR5cGUgPT09ICdnb2xlbScgPyAxLjU1IDogMS4wNSwgMSk7XG4gICAgY29uc3QgaWNlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDdhZThmZixcbiAgICAgIGVtaXNzaXZlOiAweDIyOTljYyxcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjksXG4gICAgICByb3VnaG5lc3M6IDAuMTIsXG4gICAgICBtZXRhbG5lc3M6IDAuMTUsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuNTgsXG4gICAgfSk7XG4gICAgY29uc3QgaWNlQ2FnZSA9IG5ldyBUSFJFRS5NZXNoKGljZUdlbywgaWNlTWF0KTtcbiAgICBpY2VDYWdlLnNjYWxlLnNldCgwLjk1LCAxLjM1LCAwLjk1KTtcbiAgICBpY2VDYWdlLnBvc2l0aW9uLnNldCgwLCB0YXJnZXRIICogMC41MiwgMCk7XG4gICAgaWNlQ2FnZS52aXNpYmxlID0gZmFsc2U7XG4gICAgcm9vdC5hZGQoaWNlQ2FnZSk7XG5cbiAgICAvLyBUZWxlZ3JhcGggQXR0YWNrIENoYXJnZSBPcmJcbiAgICBjb25zdCB0ZWxPcmIgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgIG5ldyBUSFJFRS5TcGhlcmVHZW9tZXRyeSgwLjI4LCAxNiwgMTIpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IHR5cGUgPT09ICdnb2xlbScgPyAweGZmNTIyNiA6IDB4YzY1MmZmLFxuICAgICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgICAgb3BhY2l0eTogMC45MixcbiAgICAgIH0pXG4gICAgKTtcbiAgICB0ZWxPcmIucG9zaXRpb24uc2V0KDAsIHRhcmdldEggKiAwLjY1LCAwLjcyKTtcbiAgICB0ZWxPcmIudmlzaWJsZSA9IGZhbHNlO1xuICAgIHJvb3QuYWRkKHRlbE9yYik7XG5cbiAgICB0aGlzLnNjZW5lLmFkZChyb290KTtcbiAgICByZXR1cm4ge1xuICAgICAgcm9vdCxcbiAgICAgIG1vZGVsLFxuICAgICAgaHBCYXJCZyxcbiAgICAgIGhwQmFyRmlsbCxcbiAgICAgIGljZUNhZ2UsXG4gICAgICB0ZWxlZ3JhcGhPcmI6IHRlbE9yYixcbiAgICAgIGhpdEZsYXNoVGltZXI6IDAsXG4gICAgICBiYXNlWSxcbiAgICAgIHR5cGUsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyByZW1vdmVFbmVteVZpc3VhbCh2aXM6IEVuZW15VmlzdWFsKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZS5yZW1vdmUodmlzLnJvb3QpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZUVuZW15VmlzdWFsKFxuICAgIHZpczogRW5lbXlWaXN1YWwsXG4gICAgaHBSYXRpbzogbnVtYmVyLFxuICAgIGZyb3plbjogYm9vbGVhbixcbiAgICB0ZWxlZ3JhcGhQcm9ncmVzczogbnVtYmVyLFxuICAgIHRpbWU6IG51bWJlcixcbiAgICBkdDogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIC8vIFVwZGF0ZSBIUCBiYXIgd2lkdGggJiBhbGlnbm1lbnRcbiAgICBjb25zdCBjbGFtcGVkID0gTWF0aC5tYXgoMC4wMDEsIE1hdGgubWluKDEsIGhwUmF0aW8pKTtcbiAgICB2aXMuaHBCYXJGaWxsLnNjYWxlLnggPSBjbGFtcGVkO1xuICAgIHZpcy5ocEJhckZpbGwucG9zaXRpb24ueCA9IC0wLjcyICogKDEgLSBjbGFtcGVkKTtcbiAgICB2aXMuaHBCYXJCZy5sb29rQXQodGhpcy5jYW1lcmEucG9zaXRpb24pO1xuICAgIHZpcy5ocEJhckZpbGwubG9va0F0KHRoaXMuY2FtZXJhLnBvc2l0aW9uKTtcblxuICAgIC8vIEljZSBjYWdlXG4gICAgdmlzLmljZUNhZ2UudmlzaWJsZSA9IGZyb3plbjtcbiAgICBpZiAoZnJvemVuKSB7XG4gICAgICB2aXMuaWNlQ2FnZS5yb3RhdGlvbi55ICs9IGR0ICogMC41O1xuICAgIH0gZWxzZSBpZiAodmlzLnR5cGUgPT09ICd3aXNwJykge1xuICAgICAgdmlzLm1vZGVsLnBvc2l0aW9uLnkgPSB2aXMuYmFzZVkgKyBNYXRoLnNpbih0aW1lICogMy40ICsgdmlzLnJvb3QucG9zaXRpb24ueCkgKiAwLjIyO1xuICAgICAgdmlzLm1vZGVsLnJvdGF0aW9uLnkgPSBNYXRoLnNpbih0aW1lICogMS44KSAqIDAuMjU7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEhlYXZ5IHN0b25lIGdvbGVtIGx1bWJlcmluZyB3YWxrIGJvYlxuICAgICAgdmlzLm1vZGVsLnBvc2l0aW9uLnkgPSB2aXMuYmFzZVkgKyBNYXRoLmFicyhNYXRoLnNpbih0aW1lICogMy4yKSkgKiAwLjA4O1xuICAgICAgdmlzLm1vZGVsLnJvdGF0aW9uLnogPSBNYXRoLnNpbih0aW1lICogMy4yKSAqIDAuMDQ7XG4gICAgfVxuXG4gICAgLy8gVGVsZWdyYXBoIG9yYiBzY2FsZXMgdXAgYXMgZW5lbXkgcHJlcGFyZXMgdG8gc2hvb3RcbiAgICBpZiAodGVsZWdyYXBoUHJvZ3Jlc3MgPiAwKSB7XG4gICAgICB2aXMudGVsZWdyYXBoT3JiLnZpc2libGUgPSB0cnVlO1xuICAgICAgY29uc3QgcyA9IDAuNCArIHRlbGVncmFwaFByb2dyZXNzICogMS4zNSArIE1hdGguc2luKHRpbWUgKiAyNCkgKiAwLjE7XG4gICAgICB2aXMudGVsZWdyYXBoT3JiLnNjYWxlLnNldFNjYWxhcihzKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdmlzLnRlbGVncmFwaE9yYi52aXNpYmxlID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gSGl0IGZsYXNoIHRpbnRcbiAgICBpZiAodmlzLmhpdEZsYXNoVGltZXIgPiAwKSB7XG4gICAgICB2aXMuaGl0Rmxhc2hUaW1lciA9IE1hdGgubWF4KDAsIHZpcy5oaXRGbGFzaFRpbWVyIC0gZHQpO1xuICAgICAgY29uc3QgZmxhc2ggPSB2aXMuaGl0Rmxhc2hUaW1lciAvIDAuMTQ7XG4gICAgICB2aXMubW9kZWwudHJhdmVyc2UoKG9iaikgPT4ge1xuICAgICAgICBpZiAob2JqIGluc3RhbmNlb2YgVEhSRUUuTWVzaCAmJiBvYmoubWF0ZXJpYWwgaW5zdGFuY2VvZiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCkge1xuICAgICAgICAgIGlmICghb2JqLm1hdGVyaWFsLm5hbWUuaW5jbHVkZXMoJ0NvcmUnKSAmJiAhb2JqLm1hdGVyaWFsLm5hbWUuaW5jbHVkZXMoJ0dsb3cnKSkge1xuICAgICAgICAgICAgb2JqLm1hdGVyaWFsLmVtaXNzaXZlLnNldFJHQihmbGFzaCAqIDAuOSwgZmxhc2ggKiAwLjUsIGZsYXNoICogMC4yKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGVQcm9qZWN0aWxlVmlzdWFsKGtpbmQ6IFNwZWxsSWQgfCAnZW5lbXlfZ29sZW0nIHwgJ2VuZW15X3dpc3AnKTogUHJvamVjdGlsZVZpc3VhbCB7XG4gICAgY29uc3QgZ3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICBsZXQgY29sb3IgPSAweGZmNmIyYjtcbiAgICBsZXQgcmFkaXVzID0gMC4yMjtcblxuICAgIGlmIChraW5kID09PSAnaWduaXMnKSB7XG4gICAgICBjb2xvciA9IFNQRUxMUy5pZ25pcy5jb2xvckhleDtcbiAgICAgIHJhZGl1cyA9IDAuMjQ7XG4gICAgfSBlbHNlIGlmIChraW5kID09PSAnZ2xhY2llcycpIHtcbiAgICAgIGNvbG9yID0gU1BFTExTLmdsYWNpZXMuY29sb3JIZXg7XG4gICAgICByYWRpdXMgPSAwLjIyO1xuICAgIH0gZWxzZSBpZiAoa2luZCA9PT0gJ3ZlbnR1cycpIHtcbiAgICAgIGNvbG9yID0gU1BFTExTLnZlbnR1cy5jb2xvckhleDtcbiAgICAgIHJhZGl1cyA9IDAuMzQ7XG4gICAgfSBlbHNlIGlmIChraW5kID09PSAnZW5lbXlfZ29sZW0nKSB7XG4gICAgICBjb2xvciA9IDB4ZmYzYjJmO1xuICAgICAgcmFkaXVzID0gMC4zMjtcbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdlbmVteV93aXNwJykge1xuICAgICAgY29sb3IgPSAweGM5NGJmZjtcbiAgICAgIHJhZGl1cyA9IDAuMjU7XG4gICAgfVxuXG4gICAgaWYgKGtpbmQgPT09ICd2ZW50dXMnKSB7XG4gICAgICAvLyBTd2lybGluZyB3aW5kIHJpbmdzXG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI7IGkrKykge1xuICAgICAgICBjb25zdCByaW5nID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgICAgbmV3IFRIUkVFLlRvcnVzR2VvbWV0cnkoMC40NSArIGkgKiAwLjI0LCAwLjA0NSwgMTAsIDI0KSxcbiAgICAgICAgICBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoeyBjb2xvciwgdHJhbnNwYXJlbnQ6IHRydWUsIG9wYWNpdHk6IDAuODggfSlcbiAgICAgICAgKTtcbiAgICAgICAgcmluZy5wb3NpdGlvbi56ID0gaSAqIDAuMjI7XG4gICAgICAgIGdyb3VwLmFkZChyaW5nKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdnbGFjaWVzJykge1xuICAgICAgLy8gRmFjZXRlZCBpY2Ugc3BlYXJcbiAgICAgIGNvbnN0IHNwZWFyID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgIG5ldyBUSFJFRS5Db25lR2VvbWV0cnkoMC4xNiwgMC45NSwgNiksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgICAgY29sb3I6IDB4YmZmNWZmLFxuICAgICAgICAgIGVtaXNzaXZlOiBjb2xvcixcbiAgICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMi44LFxuICAgICAgICAgIHJvdWdobmVzczogMC4xLFxuICAgICAgICB9KVxuICAgICAgKTtcbiAgICAgIHNwZWFyLnJvdGF0aW9uLnggPSAtTWF0aC5QSSAvIDI7XG4gICAgICBncm91cC5hZGQoc3BlYXIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBjb3JlID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICAgIG5ldyBUSFJFRS5JY29zYWhlZHJvbkdlb21ldHJ5KHJhZGl1cywgMSksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yOiAweGZmZmZmZiB9KVxuICAgICAgKTtcbiAgICAgIGNvbnN0IGF1cmEgPSBuZXcgVEhSRUUuTWVzaChcbiAgICAgICAgbmV3IFRIUkVFLlNwaGVyZUdlb21ldHJ5KHJhZGl1cyAqIDEuNTUsIDE0LCAxMCksXG4gICAgICAgIG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7IGNvbG9yLCB0cmFuc3BhcmVudDogdHJ1ZSwgb3BhY2l0eTogMC41NSB9KVxuICAgICAgKTtcbiAgICAgIGdyb3VwLmFkZChjb3JlLCBhdXJhKTtcbiAgICB9XG5cbiAgICBjb25zdCBsaWdodCA9IG5ldyBUSFJFRS5Qb2ludExpZ2h0KGNvbG9yLCA0LjAsIDYuNSwgMik7XG4gICAgZ3JvdXAuYWRkKGxpZ2h0KTtcblxuICAgIHRoaXMuc2NlbmUuYWRkKGdyb3VwKTtcbiAgICByZXR1cm4geyBtZXNoOiBncm91cCwgbGlnaHQsIHRyYWlsVGltZXI6IDAgfTtcbiAgfVxuXG4gIHB1YmxpYyByZW1vdmVQcm9qZWN0aWxlVmlzdWFsKHZpczogUHJvamVjdGlsZVZpc3VhbCk6IHZvaWQge1xuICAgIHRoaXMuc2NlbmUucmVtb3ZlKHZpcy5tZXNoKTtcbiAgfVxuXG4gIHB1YmxpYyBzcGF3bkJ1cnN0KFxuICAgIHBvczogVEhSRUUuVmVjdG9yMyxcbiAgICBjb2xvckhleDogbnVtYmVyLFxuICAgIGNvdW50ID0gMTYsXG4gICAgc3BlZWQgPSA0LjIsXG4gICAgc2NhbGVNdWwgPSAxLjBcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgbWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgY29sb3I6IGNvbG9ySGV4LCB0cmFuc3BhcmVudDogdHJ1ZSwgb3BhY2l0eTogMC45NSB9KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IG1lc2ggPSBuZXcgVEhSRUUuTWVzaCh0aGlzLnBhcnRpY2xlR2VvLCBtYXQuY2xvbmUoKSk7XG4gICAgICBtZXNoLnBvc2l0aW9uLmNvcHkocG9zKTtcbiAgICAgIGNvbnN0IHNjYWxlID0gKDAuNDUgKyBNYXRoLnJhbmRvbSgpICogMC45NSkgKiBzY2FsZU11bDtcbiAgICAgIG1lc2guc2NhbGUuc2V0U2NhbGFyKHNjYWxlKTtcbiAgICAgIHRoaXMuc2NlbmUuYWRkKG1lc2gpO1xuXG4gICAgICBjb25zdCBkaXIgPSBuZXcgVEhSRUUuVmVjdG9yMyhcbiAgICAgICAgTWF0aC5yYW5kb20oKSAtIDAuNSxcbiAgICAgICAgTWF0aC5yYW5kb20oKSAtIDAuMzUsXG4gICAgICAgIE1hdGgucmFuZG9tKCkgLSAwLjVcbiAgICAgICkubm9ybWFsaXplKCk7XG4gICAgICBjb25zdCBzcGQgPSBzcGVlZCAqICgwLjQ1ICsgTWF0aC5yYW5kb20oKSAqIDAuODUpO1xuICAgICAgdGhpcy5wYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIG1lc2gsXG4gICAgICAgIHZlbDogZGlyLm11bHRpcGx5U2NhbGFyKHNwZCksXG4gICAgICAgIGxpZmU6IDAuMzIgKyBNYXRoLnJhbmRvbSgpICogMC4zNSxcbiAgICAgICAgbWF4TGlmZTogMC42NSxcbiAgICAgICAgc3RhcnRTY2FsZTogc2NhbGUsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKGR0OiBudW1iZXIsIGVsYXBzZWQ6IG51bWJlciwgc2VsZWN0ZWRTcGVsbDogU3BlbGxJZCk6IHZvaWQge1xuICAgIC8vIEZsaWNrZXIgYXJjaGl2ZSBicmF6aWVyIGxpZ2h0c1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5icmF6aWVyTGlnaHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB0aGlzLmJyYXppZXJMaWdodHNbaV0uaW50ZW5zaXR5ID0gOC41ICsgTWF0aC5zaW4oZWxhcHNlZCAqIDcuMiArIGkgKiAyLjEpICogMS42O1xuICAgIH1cblxuICAgIC8vIFJvdGF0ZSBhcmNhbmUgZmxvb3IgcmluZyBnZW50bHlcbiAgICB0aGlzLmFyRmxvb3JSaW5nLnJvdGF0aW9uLnogPSBlbGFwc2VkICogMC4yMjtcblxuICAgIC8vIEdlbnRsZSBmbG9hdGluZyBkdXN0IG1vdGVzXG4gICAgdGhpcy5kdXN0UG9pbnRzLnJvdGF0aW9uLnkgPSBlbGFwc2VkICogMC4wMjU7XG5cbiAgICAvLyBGaXJzdC1wZXJzb24gd2FuZCBhaW0gKyBzd2luZyBhbmltYXRpb246IHNtb290aGx5IHRpbHQgYW5kIHBvaW50IHRvd2FyZCAzRCByZXRpY2xlIHJheVxuICAgIGlmICh0aGlzLndhbmRTd2luZ0FuaW0gPiAwKSB7XG4gICAgICB0aGlzLndhbmRTd2luZ0FuaW0gPSBNYXRoLm1heCgwLCB0aGlzLndhbmRTd2luZ0FuaW0gLSBkdCAqIDMuOCk7XG4gICAgfVxuICAgIGNvbnN0IGFpbUFscGhhID0gMSAtIE1hdGguZXhwKC0xOCAqIGR0KTtcbiAgICB0aGlzLndhbmREaXNwbGF5QWltWCArPSAodGhpcy53YW5kQWltWCAtIHRoaXMud2FuZERpc3BsYXlBaW1YKSAqIGFpbUFscGhhO1xuICAgIHRoaXMud2FuZERpc3BsYXlBaW1ZICs9ICh0aGlzLndhbmRBaW1ZIC0gdGhpcy53YW5kRGlzcGxheUFpbVkpICogYWltQWxwaGE7XG5cbiAgICBjb25zdCBzd2luZ0FyYyA9IE1hdGguc2luKHRoaXMud2FuZFN3aW5nQW5pbSAqIE1hdGguUEkpO1xuICAgIGNvbnN0IGlkbGVCb2IgPSBNYXRoLnNpbihlbGFwc2VkICogMi40KSAqIDAuMDEyO1xuXG4gICAgY29uc3QgcHggPSAwLjM0ICsgdGhpcy53YW5kRGlzcGxheUFpbVggKiAwLjE4IC0gc3dpbmdBcmMgKiAwLjA4O1xuICAgIGNvbnN0IHB5ID0gLTAuMjggKyB0aGlzLndhbmREaXNwbGF5QWltWSAqIDAuMTQgKyBpZGxlQm9iICsgc3dpbmdBcmMgKiAwLjA3O1xuICAgIGNvbnN0IHB6ID0gLTAuNTAgLSBzd2luZ0FyYyAqIDAuMTQ7XG4gICAgdGhpcy53YW5kUGl2b3QucG9zaXRpb24uc2V0KHB4LCBweSwgcHopO1xuXG4gICAgLy8gQ29tcHV0ZSBjYW1lcmEtc3BhY2UgdGFyZ2V0IGFsb25nIHRoZSByZXRpY2xlIHJheSBhdCAxMm0gc28gd2FuZCB0aXAgcG9pbnRzIGF0IHRoZSByZXRpY2xlXG4gICAgY29uc3QgaGFsZkZvdlRhbiA9IE1hdGgudGFuKFRIUkVFLk1hdGhVdGlscy5kZWdUb1JhZCh0aGlzLmNhbWVyYS5mb3YgKiAwLjUpKTtcbiAgICBjb25zdCBhaW1EaXN0ID0gMTIuMDtcbiAgICBjb25zdCB0YXJnZXRMb2NhbFggPSB0aGlzLndhbmREaXNwbGF5QWltWCAqIGFpbURpc3QgKiBoYWxmRm92VGFuICogdGhpcy5jYW1lcmEuYXNwZWN0O1xuICAgIGNvbnN0IHRhcmdldExvY2FsWSA9IHRoaXMud2FuZERpc3BsYXlBaW1ZICogYWltRGlzdCAqIGhhbGZGb3ZUYW47XG4gICAgY29uc3QgdGFyZ2V0TG9jYWxaID0gLWFpbURpc3Q7XG5cbiAgICBjb25zdCBkeCA9IHRhcmdldExvY2FsWCAtIHB4O1xuICAgIGNvbnN0IGR5ID0gdGFyZ2V0TG9jYWxZIC0gcHk7XG4gICAgY29uc3QgZm9yd2FyZERpc3QgPSBNYXRoLm1heCgwLjUsIC0odGFyZ2V0TG9jYWxaIC0gcHopKTtcblxuICAgIGNvbnN0IHlhdyA9IFRIUkVFLk1hdGhVdGlscy5jbGFtcChNYXRoLmF0YW4yKC1keCwgZm9yd2FyZERpc3QpLCAtMC44MiwgMC44Mik7XG4gICAgY29uc3QgcGl0Y2ggPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAoTWF0aC5hdGFuMihkeSwgTWF0aC5oeXBvdChkeCwgZm9yd2FyZERpc3QpKSwgLTAuNjIsIDAuNjgpO1xuXG4gICAgdGhpcy53YW5kUGl2b3Qucm90YXRpb24ub3JkZXIgPSAnWVhaJztcbiAgICB0aGlzLndhbmRQaXZvdC5yb3RhdGlvbi5zZXQoXG4gICAgICBwaXRjaCAtIHN3aW5nQXJjICogMC40OCxcbiAgICAgIHlhdyArIHN3aW5nQXJjICogMC4yMCxcbiAgICAgIC10aGlzLndhbmREaXNwbGF5QWltWCAqIDAuMTIgKyBzd2luZ0FyYyAqIDAuMzBcbiAgICApO1xuXG4gICAgLy8gRW1pdCBzdWJ0bGUgc3BhcmtsZXMgZnJvbSB3YW5kIHRpcCB3aGVuIHN3aW5naW5nXG4gICAgdGhpcy53YW5kVHJhaWxUaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy53YW5kU3dpbmdBbmltID4gMC4xNSAmJiB0aGlzLndhbmRUcmFpbFRpbWVyID4gMC4wMjgpIHtcbiAgICAgIHRoaXMud2FuZFRyYWlsVGltZXIgPSAwO1xuICAgICAgY29uc3QgdGlwUG9zID0gdGhpcy5nZXRXYW5kVGlwV29ybGRQb3NpdGlvbigpO1xuICAgICAgdGhpcy5zcGF3bkJ1cnN0KHRpcFBvcywgU1BFTExTW3NlbGVjdGVkU3BlbGxdLmNvbG9ySGV4LCAzLCAwLjc1LCAwLjE2KTtcbiAgICB9XG5cbiAgICAvLyBBZWdpcyBzaGllbGQgZG9tZSBmYWRlICYgc3BpblxuICAgIGNvbnN0IHNNYXQgPSB0aGlzLnNoaWVsZE1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gICAgY29uc3Qgck1hdCA9IHRoaXMuc2hpZWxkUmluZy5tYXRlcmlhbCBhcyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbDtcbiAgICBjb25zdCB0YXJnZXRPcCA9IHRoaXMuc2hpZWxkT3BhY2l0eTtcbiAgICBjb25zdCBjdXJPcCA9IHNNYXQub3BhY2l0eTtcbiAgICBjb25zdCBuZXh0T3AgPSBjdXJPcCArICh0YXJnZXRPcCAqIDAuMzggLSBjdXJPcCkgKiBNYXRoLm1pbigxLCBkdCAqIDEwKTtcbiAgICBzTWF0Lm9wYWNpdHkgPSBuZXh0T3A7XG4gICAgck1hdC5vcGFjaXR5ID0gTWF0aC5taW4oMC45LCBuZXh0T3AgKiAyLjEpO1xuXG4gICAgaWYgKHRoaXMuc2hpZWxkUHVsc2UgPiAwKSB7XG4gICAgICB0aGlzLnNoaWVsZFB1bHNlID0gTWF0aC5tYXgoMCwgdGhpcy5zaGllbGRQdWxzZSAtIGR0ICogNCk7XG4gICAgICBzTWF0LmVtaXNzaXZlSW50ZW5zaXR5ID0gMS44ICsgdGhpcy5zaGllbGRQdWxzZSAqIDQuNTtcbiAgICB9IGVsc2Uge1xuICAgICAgc01hdC5lbWlzc2l2ZUludGVuc2l0eSA9IDEuODtcbiAgICB9XG5cbiAgICB0aGlzLnNoaWVsZE1lc2gucm90YXRpb24ueiArPSBkdCAqIDAuNjtcbiAgICB0aGlzLnNoaWVsZFJpbmcucm90YXRpb24ueiAtPSBkdCAqIDEuMTtcbiAgICB0aGlzLnNoaWVsZEdyb3VwLnZpc2libGUgPSBuZXh0T3AgPiAwLjAxNTtcblxuICAgIC8vIENhbWVyYSBzaGFrZVxuICAgIGlmICh0aGlzLnNoYWtlSW50ZW5zaXR5ID4gMCkge1xuICAgICAgdGhpcy5zaGFrZUludGVuc2l0eSA9IE1hdGgubWF4KDAsIHRoaXMuc2hha2VJbnRlbnNpdHkgLSBkdCAqIDEuNCk7XG4gICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbi5zZXQoXG4gICAgICAgIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIHRoaXMuc2hha2VJbnRlbnNpdHksXG4gICAgICAgIDEuNjUgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiB0aGlzLnNoYWtlSW50ZW5zaXR5LFxuICAgICAgICAwXG4gICAgICApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbi5zZXQoMCwgMS42NSwgMCk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIGJ1cnN0IHBhcnRpY2xlc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnBhcnRpY2xlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMucGFydGljbGVzW2ldO1xuICAgICAgcC5saWZlIC09IGR0O1xuICAgICAgaWYgKHAubGlmZSA8PSAwKSB7XG4gICAgICAgIHRoaXMuc2NlbmUucmVtb3ZlKHAubWVzaCk7XG4gICAgICAgIChwLm1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWF0ZXJpYWwpLmRpc3Bvc2UoKTtcbiAgICAgICAgdGhpcy5wYXJ0aWNsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHAubWVzaC5wb3NpdGlvbi5hZGRTY2FsZWRWZWN0b3IocC52ZWwsIGR0KTtcbiAgICAgIHAudmVsLm11bHRpcGx5U2NhbGFyKDAuOTUpO1xuICAgICAgY29uc3QgcmF0aW8gPSBwLmxpZmUgLyBwLm1heExpZmU7XG4gICAgICBwLm1lc2guc2NhbGUuc2V0U2NhbGFyKHAuc3RhcnRTY2FsZSAqIHJhdGlvKTtcbiAgICAgIChwLm1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwpLm9wYWNpdHkgPSByYXRpbztcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKCk6IHZvaWQge1xuICAgIHRoaXMuY29tcG9zZXIucmVuZGVyKCk7XG4gIH1cblxuICBwdWJsaWMgaGFuZGxlUmVzaXplKCk6IHZvaWQge1xuICAgIGNvbnN0IHBhcmVudCA9IHRoaXMuY2FudmFzLnBhcmVudEVsZW1lbnQ7XG4gICAgY29uc3QgdyA9IHBhcmVudCA/IHBhcmVudC5jbGllbnRXaWR0aCA6IHdpbmRvdy5pbm5lcldpZHRoO1xuICAgIGNvbnN0IGggPSBwYXJlbnQgPyBwYXJlbnQuY2xpZW50SGVpZ2h0IDogd2luZG93LmlubmVySGVpZ2h0O1xuICAgIGlmICh3IDw9IDAgfHwgaCA8PSAwKSByZXR1cm47XG5cbiAgICB0aGlzLmNhbWVyYS5hc3BlY3QgPSB3IC8gaDtcbiAgICB0aGlzLmNhbWVyYS51cGRhdGVQcm9qZWN0aW9uTWF0cml4KCk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHcsIGgsIGZhbHNlKTtcbiAgICB0aGlzLmNvbXBvc2VyLnNldFNpemUodywgaCk7XG4gICAgdGhpcy5ibG9vbVBhc3Muc2V0U2l6ZSh3LCBoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgIHRoaXMucmVuZGVyZXIuZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgTWVkaWFDaGVja1Jlc3VsdCxcbiAgaGFzQWN0aXZlVXNlckdlc3R1cmUsXG4gIGlzRW1iZWRkZWRJZnJhbWUsXG4gIGlzRmVhdHVyZUJsb2NrZWRCeVBvbGljeSxcbiAgbGlzdE1lZGlhSW5wdXREZXZpY2VzLFxuICBxdWVyeVBlcm1pc3Npb25TdGF0ZSxcbn0gZnJvbSAnLi9tZWRpYVBlcm1pc3Npb25zJztcbmltcG9ydCB7IFdhbmRNYXJrZXJNb2RlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFdhbmRUcmFja0V2ZW50IHtcbiAgbmRjWDogbnVtYmVyOyAvLyAtMSAobGVmdCkgdG8gMSAocmlnaHQpLCBtaXJyb3JlZCBmb3Igc2VsZmllIHZpZXdcbiAgbmRjWTogbnVtYmVyOyAvLyAtMSAoYm90dG9tKSB0byAxICh0b3ApXG4gIHNwZWVkOiBudW1iZXI7XG4gIHN3dW5nOiBib29sZWFuO1xuICBkZXRlY3RlZDogYm9vbGVhbjtcbiAgY29uZmlkZW5jZTogbnVtYmVyOyAvLyAwLi4xXG59XG5cbmV4cG9ydCBjbGFzcyBXZWJjYW1XYW5kVHJhY2tlciB7XG4gIHByaXZhdGUgdmlkZW86IEhUTUxWaWRlb0VsZW1lbnQ7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcbiAgcHJpdmF0ZSBzdHJlYW06IE1lZGlhU3RyZWFtIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYWN0aXZlID0gZmFsc2U7XG4gIHByaXZhdGUgb25VbmV4cGVjdGVkU3RvcD86ICgpID0+IHZvaWQ7XG5cbiAgLy8gMTYweDkwIGdpdmVzIH4xNC40ayBwaXhlbHM6IGNyaXNwIG1hcmtlciBsb2NhbGl6YXRpb24gd2l0aCA8MC4zbXMgSlMgY29zdFxuICBwcml2YXRlIHJlYWRvbmx5IHdpZHRoID0gMTYwO1xuICBwcml2YXRlIHJlYWRvbmx5IGhlaWdodCA9IDkwO1xuICBwcml2YXRlIHJlYWRvbmx5IGdyaWRDb2xzID0gMTY7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ3JpZFJvd3MgPSA5O1xuICBwcml2YXRlIHJlYWRvbmx5IGNlbGxXID0gMTA7XG4gIHByaXZhdGUgcmVhZG9ubHkgY2VsbEggPSAxMDtcbiAgcHJpdmF0ZSBjZWxsV2VpZ2h0czogRmxvYXQzMkFycmF5O1xuICBwcml2YXRlIHBpeGVsU2NvcmVzOiBGbG9hdDMyQXJyYXk7XG4gIHByaXZhdGUgcHJldkx1bWE6IFVpbnQ4QXJyYXkgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIG1hcmtlck1vZGU6IFdhbmRNYXJrZXJNb2RlID0gJ3JlZCc7XG4gIHByaXZhdGUgbWFya2VyRGV0ZWN0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsb3N0VGltZXIgPSAwO1xuICBwcml2YXRlIGNvbmZpZGVuY2UgPSAwO1xuXG4gIC8vIFJhdyB0YXJnZXQgaW4gTkRDICgtMS4uMSksIHVwZGF0ZWQgYXQgfjMwSHogYnkgQ1ZcbiAgcHJpdmF0ZSB0YXJnZXRYID0gMDtcbiAgcHJpdmF0ZSB0YXJnZXRZID0gMC4wNTtcbiAgcHJpdmF0ZSBoYXNMYXN0Q2VsbCA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RDZWxsWCA9IDg7XG4gIHByaXZhdGUgbGFzdENlbGxZID0gNDtcblxuICAvLyBBZGFwdGl2ZSBzbW9vdGhlZCBvdXRwdXQgaW4gTkRDLCB1cGRhdGVkIGV2ZXJ5IGZyYW1lICg2MEh6KVxuICBwcml2YXRlIHNtb290aFggPSAwO1xuICBwcml2YXRlIHNtb290aFkgPSAwLjA1O1xuICBwcml2YXRlIHByZXZTbW9vdGhYID0gMDtcbiAgcHJpdmF0ZSBwcmV2U21vb3RoWSA9IDAuMDU7XG4gIHByaXZhdGUgdmVsU3BlZWQgPSAwO1xuXG4gIHByaXZhdGUgc3dpbmdDb29sZG93biA9IDA7XG4gIHByaXZhdGUgc2FtcGxlQWNjdW0gPSAwO1xuXG4gIGNvbnN0cnVjdG9yKHZpZGVvRWw6IEhUTUxWaWRlb0VsZW1lbnQsIG9uVW5leHBlY3RlZFN0b3A/OiAoKSA9PiB2b2lkKSB7XG4gICAgdGhpcy52aWRlbyA9IHZpZGVvRWw7XG4gICAgdGhpcy5vblVuZXhwZWN0ZWRTdG9wID0gb25VbmV4cGVjdGVkU3RvcDtcbiAgICB0aGlzLmNhbnZhcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICAgIHRoaXMuY2FudmFzLndpZHRoID0gdGhpcy53aWR0aDtcbiAgICB0aGlzLmNhbnZhcy5oZWlnaHQgPSB0aGlzLmhlaWdodDtcbiAgICBjb25zdCBjb250ZXh0ID0gdGhpcy5jYW52YXMuZ2V0Q29udGV4dCgnMmQnLCB7IHdpbGxSZWFkRnJlcXVlbnRseTogdHJ1ZSB9KTtcbiAgICBpZiAoIWNvbnRleHQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignQ291bGQgbm90IGNyZWF0ZSAyRCBjb250ZXh0IGZvciB3ZWJjYW0gdHJhY2tpbmcnKTtcbiAgICB9XG4gICAgdGhpcy5jdHggPSBjb250ZXh0O1xuICAgIHRoaXMuY2VsbFdlaWdodHMgPSBuZXcgRmxvYXQzMkFycmF5KHRoaXMuZ3JpZENvbHMgKiB0aGlzLmdyaWRSb3dzKTtcbiAgICB0aGlzLnBpeGVsU2NvcmVzID0gbmV3IEZsb2F0MzJBcnJheSh0aGlzLndpZHRoICogdGhpcy5oZWlnaHQpO1xuICB9XG5cbiAgcHVibGljIGlzQWN0aXZlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmFjdGl2ZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRWaWRlb0VsZW1lbnQoKTogSFRNTFZpZGVvRWxlbWVudCB7XG4gICAgcmV0dXJuIHRoaXMudmlkZW87XG4gIH1cblxuICBwdWJsaWMgZ2V0TWFya2VyTW9kZSgpOiBXYW5kTWFya2VyTW9kZSB7XG4gICAgcmV0dXJuIHRoaXMubWFya2VyTW9kZTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNYXJrZXJNb2RlKG1vZGU6IFdhbmRNYXJrZXJNb2RlKTogdm9pZCB7XG4gICAgdGhpcy5tYXJrZXJNb2RlID0gbW9kZTtcbiAgICB0aGlzLmhhc0xhc3RDZWxsID0gZmFsc2U7XG4gICAgdGhpcy5tYXJrZXJEZXRlY3RlZCA9IGZhbHNlO1xuICAgIHRoaXMubG9zdFRpbWVyID0gMDtcbiAgICB0aGlzLmNvbmZpZGVuY2UgPSAwO1xuICAgIHRoaXMucHJldkx1bWEgPSBudWxsO1xuICB9XG5cbiAgcHVibGljIGlzTWFya2VyRGV0ZWN0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYWN0aXZlICYmIHRoaXMubWFya2VyRGV0ZWN0ZWQ7XG4gIH1cblxuICBwdWJsaWMgc2V0VmlkZW9PdmVybGF5VmlzaWJsZSh2aXNpYmxlOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy52aWRlby5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0aGlzLmFjdGl2ZSAmJiB2aXNpYmxlKTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBzdGFydChzaG93VmlkZW9PdmVybGF5ID0gdHJ1ZSk6IFByb21pc2U8TWVkaWFDaGVja1Jlc3VsdD4ge1xuICAgIGlmICh0aGlzLmFjdGl2ZSkge1xuICAgICAgdGhpcy5zZXRWaWRlb092ZXJsYXlWaXNpYmxlKHNob3dWaWRlb092ZXJsYXkpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgb2s6IHRydWUsXG4gICAgICAgIHJlYXNvbjogJ29rJyxcbiAgICAgICAgbWVzc2FnZUphOiBzaG93VmlkZW9PdmVybGF5ID8gJ0FSXHUzMEFCXHUzMEUxXHUzMEU5XHU4RkZEXHU4REUxIFx1OTU4Qlx1NTlDQlx1RkYwMScgOiAnXHU2NzU2XHUzMEM4XHUzMEU5XHUzMEMzXHUzMEFEXHUzMEYzXHUzMEIwXHU5NThCXHU1OUNCXHVGRjAxJyxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgaWYgKCF3aW5kb3cuaXNTZWN1cmVDb250ZXh0KSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvazogZmFsc2UsXG4gICAgICAgIHJlYXNvbjogJ2luc2VjdXJlX2NvbnRleHQnLFxuICAgICAgICBtZXNzYWdlSmE6ICdIVFRQU1x1NzRCMFx1NTg4M1x1MzA0Q1x1NUZDNVx1ODk4MVx1MzA2QVx1MzA1Rlx1MzA4MVx1MzBBQlx1MzBFMVx1MzBFOVx1MzA5Mlx1NEY3Rlx1NzUyOFx1MzA2N1x1MzA0RFx1MzA3RVx1MzA1Qlx1MzA5MycsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGlmICghbmF2aWdhdG9yLm1lZGlhRGV2aWNlcyB8fCAhbmF2aWdhdG9yLm1lZGlhRGV2aWNlcy5nZXRVc2VyTWVkaWEpIHtcbiAgICAgIGlmIChpc0VtYmVkZGVkSWZyYW1lKCkpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBvazogZmFsc2UsXG4gICAgICAgICAgcmVhc29uOiAnaWZyYW1lX3BvbGljeV9ibG9ja2VkJyxcbiAgICAgICAgICBtZXNzYWdlSmE6ICdcdTU3Q0JcdTMwODFcdThGQkNcdTMwN0ZcdTc0QjBcdTU4ODNcdUZGMDhpZnJhbWVcdUZGMDlcdTMwNkVcdTUyMzZcdTk2NTBcdTMwNkJcdTMwODhcdTMwOEFcdTMwQUJcdTMwRTFcdTMwRTlBUElcdTMwNENcdTUyMjlcdTc1MjhcdTMwNjdcdTMwNERcdTMwN0VcdTMwNUJcdTMwOTMnLFxuICAgICAgICB9O1xuICAgICAgfVxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgb2s6IGZhbHNlLFxuICAgICAgICByZWFzb246ICd1bnN1cHBvcnRlZCcsXG4gICAgICAgIG1lc3NhZ2VKYTogJ1x1MzA1M1x1MzA2RVx1MzBENlx1MzBFOVx1MzBBNlx1MzBCNlx1MzA2Rlx1MzBBQlx1MzBFMVx1MzBFOUFQSVx1MzA2Qlx1NjcyQVx1NUJGRVx1NUZEQ1x1MzA2N1x1MzA1OVx1RkYwOFx1MzBERVx1MzBBNlx1MzBCOVx1MzBGQlx1MzBCRlx1MzBDM1x1MzBDMVx1MzA2N1x1NjRDRFx1NEY1Q1x1NTNFRlx1ODBGRFx1RkYwOScsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGNvbnN0IGdlc3R1cmVBdFN0YXJ0ID0gaGFzQWN0aXZlVXNlckdlc3R1cmUoKTtcblxuICAgIC8vIEVuc3VyZSBtdXRlZCArIHBsYXlzSW5saW5lIGJlZm9yZSBhdHRhY2hpbmcgc3RyZWFtIHNvIGF1dG9wbGF5IHBvbGljeSBhbGxvd3MgcGxheWJhY2tcbiAgICB0aGlzLnZpZGVvLm11dGVkID0gdHJ1ZTtcbiAgICB0aGlzLnZpZGVvLnBsYXlzSW5saW5lID0gdHJ1ZTtcbiAgICB0aGlzLnZpZGVvLnNldEF0dHJpYnV0ZSgncGxheXNpbmxpbmUnLCAnJyk7XG4gICAgdGhpcy52aWRlby5zZXRBdHRyaWJ1dGUoJ211dGVkJywgJycpO1xuXG4gICAgbGV0IGFjcXVpcmVkU3RyZWFtOiBNZWRpYVN0cmVhbTtcbiAgICB0cnkge1xuICAgICAgLy8gQ2FsbCBnZXRVc2VyTWVkaWEgaW1tZWRpYXRlbHkgd2l0aG91dCBwcmlvciBhd2FpdHMgdG8gcHJlc2VydmUgdXNlciBhY3RpdmF0aW9uXG4gICAgICBhY3F1aXJlZFN0cmVhbSA9IGF3YWl0IHRoaXMuYWNxdWlyZVN0cmVhbVdpdGhGYWxsYmFja3MoKTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRoaXMuc3RvcCgpO1xuICAgICAgcmV0dXJuIHRoaXMuY2xhc3NpZnlDYW1lcmFFcnJvcihlcnIsIGdlc3R1cmVBdFN0YXJ0KTtcbiAgICB9XG5cbiAgICB0aGlzLnN0cmVhbSA9IGFjcXVpcmVkU3RyZWFtO1xuICAgIGNvbnN0IHByaW1hcnlUcmFjayA9IHRoaXMuc3RyZWFtLmdldFZpZGVvVHJhY2tzKClbMF07XG4gICAgaWYgKHByaW1hcnlUcmFjaykge1xuICAgICAgcHJpbWFyeVRyYWNrLmFkZEV2ZW50TGlzdGVuZXIoJ2VuZGVkJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5hY3RpdmUpIHtcbiAgICAgICAgICB0aGlzLnN0b3AoKTtcbiAgICAgICAgICB0aGlzLm9uVW5leHBlY3RlZFN0b3A/LigpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLnZpZGVvLnNyY09iamVjdCA9IHRoaXMuc3RyZWFtO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLnZpZGVvLnBsYXkoKTtcbiAgICB9IGNhdGNoIChwbGF5RXJyKSB7XG4gICAgICBjb25zdCBlcnJOYW1lID0gcGxheUVyciBpbnN0YW5jZW9mIEVycm9yID8gcGxheUVyci5uYW1lIDogJyc7XG4gICAgICB0aGlzLnN0b3AoKTtcbiAgICAgIGlmIChlcnJOYW1lID09PSAnTm90QWxsb3dlZEVycm9yJykge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIG9rOiBmYWxzZSxcbiAgICAgICAgICByZWFzb246ICdnZXN0dXJlX3JlcXVpcmVkJyxcbiAgICAgICAgICBtZXNzYWdlSmE6ICdcdTMwMENcdTMwQUJcdTMwRTFcdTMwRTlcdTMwRkJcdTMwREVcdTMwQTRcdTMwQUZcdTMwOTJcdTUxOERcdTYzQTVcdTdEOUFcdTMwMERcdTMwOTJcdTYyQkNcdTMwNTdcdTMwNjZcdTMwQUJcdTMwRTFcdTMwRTlcdTY2MjBcdTUwQ0ZcdTMwOTJcdTk1OEJcdTU5Q0JcdTMwNTdcdTMwNjZcdTMwNEZcdTMwNjBcdTMwNTVcdTMwNDQnLFxuICAgICAgICB9O1xuICAgICAgfVxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgb2s6IGZhbHNlLFxuICAgICAgICByZWFzb246ICd1bmtub3duJyxcbiAgICAgICAgbWVzc2FnZUphOiAnXHUzMEFCXHUzMEUxXHUzMEU5XHU2NjIwXHU1MENGXHUzMDZFXHU1MThEXHU3NTFGXHUzMDkyXHU5NThCXHU1OUNCXHUzMDY3XHUzMDREXHUzMDdFXHUzMDVCXHUzMDkzXHUzMDY3XHUzMDU3XHUzMDVGJyxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgdGhpcy5hY3RpdmUgPSB0cnVlO1xuICAgIHRoaXMucHJldkx1bWEgPSBudWxsO1xuICAgIHRoaXMuaGFzTGFzdENlbGwgPSBmYWxzZTtcbiAgICB0aGlzLm1hcmtlckRldGVjdGVkID0gZmFsc2U7XG4gICAgdGhpcy5sb3N0VGltZXIgPSAwO1xuICAgIHRoaXMuY29uZmlkZW5jZSA9IDA7XG4gICAgdGhpcy5zZXRWaWRlb092ZXJsYXlWaXNpYmxlKHNob3dWaWRlb092ZXJsYXkpO1xuICAgIHJldHVybiB7XG4gICAgICBvazogdHJ1ZSxcbiAgICAgIHJlYXNvbjogJ29rJyxcbiAgICAgIG1lc3NhZ2VKYTogc2hvd1ZpZGVvT3ZlcmxheSA/ICdBUlx1MzBBQlx1MzBFMVx1MzBFOVx1OEZGRFx1OERFMSBcdTk1OEJcdTU5Q0JcdUZGMDEnIDogJ1x1Njc1Nlx1MzBDOFx1MzBFOVx1MzBDM1x1MzBBRFx1MzBGM1x1MzBCMFx1OTU4Qlx1NTlDQlx1RkYwMScsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgYWNxdWlyZVN0cmVhbVdpdGhGYWxsYmFja3MoKTogUHJvbWlzZTxNZWRpYVN0cmVhbT4ge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgbmF2aWdhdG9yLm1lZGlhRGV2aWNlcy5nZXRVc2VyTWVkaWEoe1xuICAgICAgICB2aWRlbzoge1xuICAgICAgICAgIGZhY2luZ01vZGU6ICd1c2VyJyxcbiAgICAgICAgICB3aWR0aDogeyBpZGVhbDogMTI4MCB9LFxuICAgICAgICAgIGhlaWdodDogeyBpZGVhbDogNzIwIH0sXG4gICAgICAgIH0sXG4gICAgICAgIGF1ZGlvOiBmYWxzZSxcbiAgICAgIH0pO1xuICAgIH0gY2F0Y2ggKGZpcnN0RXJyKSB7XG4gICAgICBjb25zdCBuYW1lID0gZmlyc3RFcnIgaW5zdGFuY2VvZiBFcnJvciA/IGZpcnN0RXJyLm5hbWUgOiAnJztcbiAgICAgIGNvbnN0IHJldHJ5YWJsZSA9XG4gICAgICAgIG5hbWUgPT09ICdPdmVyY29uc3RyYWluZWRFcnJvcicgfHxcbiAgICAgICAgbmFtZSA9PT0gJ0NvbnN0cmFpbnROb3RTYXRpc2ZpZWRFcnJvcicgfHxcbiAgICAgICAgbmFtZSA9PT0gJ05vdEZvdW5kRXJyb3InIHx8XG4gICAgICAgIG5hbWUgPT09ICdEZXZpY2VzTm90Rm91bmRFcnJvcicgfHxcbiAgICAgICAgbmFtZSA9PT0gJ0Fib3J0RXJyb3InO1xuXG4gICAgICBpZiAoIXJldHJ5YWJsZSkge1xuICAgICAgICB0aHJvdyBmaXJzdEVycjtcbiAgICAgIH1cblxuICAgICAgLy8gUmV0cnkgd2l0aCByZWxheGVkIGNvbnN0cmFpbnRzIChoYW5kbGVzIGRlc2t0b3AgVVNCIC8gdmlydHVhbCBjYW1lcmFzIHdpdGhvdXQgZmFjaW5nTW9kZSlcbiAgICAgIHRyeSB7XG4gICAgICAgIHJldHVybiBhd2FpdCBuYXZpZ2F0b3IubWVkaWFEZXZpY2VzLmdldFVzZXJNZWRpYSh7XG4gICAgICAgICAgdmlkZW86IHRydWUsXG4gICAgICAgICAgYXVkaW86IGZhbHNlLFxuICAgICAgICB9KTtcbiAgICAgIH0gY2F0Y2ggKHNlY29uZEVycikge1xuICAgICAgICBjb25zdCBzZWNvbmROYW1lID0gc2Vjb25kRXJyIGluc3RhbmNlb2YgRXJyb3IgPyBzZWNvbmRFcnIubmFtZSA6ICcnO1xuICAgICAgICBpZiAoXG4gICAgICAgICAgc2Vjb25kTmFtZSA9PT0gJ05vdEZvdW5kRXJyb3InIHx8XG4gICAgICAgICAgc2Vjb25kTmFtZSA9PT0gJ0RldmljZXNOb3RGb3VuZEVycm9yJyB8fFxuICAgICAgICAgIHNlY29uZE5hbWUgPT09ICdPdmVyY29uc3RyYWluZWRFcnJvcicgfHxcbiAgICAgICAgICBzZWNvbmROYW1lID09PSAnQWJvcnRFcnJvcidcbiAgICAgICAgKSB7XG4gICAgICAgICAgY29uc3QgZGV2cyA9IGF3YWl0IGxpc3RNZWRpYUlucHV0RGV2aWNlcygndmlkZW9pbnB1dCcpO1xuICAgICAgICAgIGZvciAoY29uc3QgaWQgb2YgZGV2cy5kZXZpY2VJZHMpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgIHJldHVybiBhd2FpdCBuYXZpZ2F0b3IubWVkaWFEZXZpY2VzLmdldFVzZXJNZWRpYSh7XG4gICAgICAgICAgICAgICAgdmlkZW86IHsgZGV2aWNlSWQ6IHsgZXhhY3Q6IGlkIH0gfSxcbiAgICAgICAgICAgICAgICBhdWRpbzogZmFsc2UsXG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgIC8vIFRyeSBuZXh0IHZpZGVvaW5wdXQgZGV2aWNlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRocm93IHNlY29uZEVycjtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIGNsYXNzaWZ5Q2FtZXJhRXJyb3IoXG4gICAgZXJyOiB1bmtub3duLFxuICAgIGdlc3R1cmVBdFN0YXJ0OiBib29sZWFuXG4gICk6IFByb21pc2U8TWVkaWFDaGVja1Jlc3VsdD4ge1xuICAgIGNvbnN0IG5hbWUgPSBlcnIgaW5zdGFuY2VvZiBFcnJvciA/IGVyci5uYW1lIDogJyc7XG4gICAgY29uc3QgbXNnID0gZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubWVzc2FnZS50b0xvd2VyQ2FzZSgpIDogJyc7XG4gICAgY29uc3QgaW5JZnJhbWUgPSBpc0VtYmVkZGVkSWZyYW1lKCk7XG4gICAgY29uc3QgcG9saWN5QmxvY2tlZCA9IGlzRmVhdHVyZUJsb2NrZWRCeVBvbGljeSgnY2FtZXJhJyk7XG4gICAgY29uc3QgcGVybVN0YXRlID0gYXdhaXQgcXVlcnlQZXJtaXNzaW9uU3RhdGUoJ2NhbWVyYScpO1xuICAgIGNvbnN0IGRldmljZXMgPSBhd2FpdCBsaXN0TWVkaWFJbnB1dERldmljZXMoJ3ZpZGVvaW5wdXQnKTtcblxuICAgIGlmIChwb2xpY3lCbG9ja2VkIHx8IG1zZy5pbmNsdWRlcygncGVybWlzc2lvbnMgcG9saWN5JykgfHwgbXNnLmluY2x1ZGVzKCdmZWF0dXJlIHBvbGljeScpKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvazogZmFsc2UsXG4gICAgICAgIHJlYXNvbjogJ2lmcmFtZV9wb2xpY3lfYmxvY2tlZCcsXG4gICAgICAgIG1lc3NhZ2VKYTogJ1x1NTdDQlx1MzA4MVx1OEZCQ1x1MzA3Rlx1NzRCMFx1NTg4M1x1RkYwOGlmcmFtZVx1RkYwOVx1MzA2RVx1NkEyOVx1OTY1MFx1OEEyRFx1NUI5QVx1MzA2Qlx1MzA4OFx1MzA4QVx1MzBBQlx1MzBFMVx1MzBFOVx1MzA0Q1x1NTIzNlx1OTY1MFx1MzA1NVx1MzA4Q1x1MzA2Nlx1MzA0NFx1MzA3RVx1MzA1OScsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGlmIChcbiAgICAgIG5hbWUgPT09ICdOb3RBbGxvd2VkRXJyb3InIHx8XG4gICAgICBuYW1lID09PSAnUGVybWlzc2lvbkRlbmllZEVycm9yJyB8fFxuICAgICAgbmFtZSA9PT0gJ1NlY3VyaXR5RXJyb3InXG4gICAgKSB7XG4gICAgICBpZiAocGVybVN0YXRlID09PSAnZ3JhbnRlZCcgJiYgaW5JZnJhbWUpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBvazogZmFsc2UsXG4gICAgICAgICAgcmVhc29uOiAnaWZyYW1lX3BvbGljeV9ibG9ja2VkJyxcbiAgICAgICAgICBtZXNzYWdlSmE6ICdDaHJvbWVcdTZBMjlcdTk2NTBcdTMwNkZcdThBMzFcdTUzRUZcdTZFMDhcdTMwN0ZcdTMwNjdcdTMwNTlcdTMwNENcdTMwMDFcdTU3Q0JcdTMwODFcdThGQkNcdTMwN0ZcdTc0QjBcdTU4ODNcdUZGMDhpZnJhbWVcdUZGMDlcdTMwNjdcdTMwQUJcdTMwRTFcdTMwRTlcdTMwNENcdTUyMzZcdTk2NTBcdTMwNTVcdTMwOENcdTMwNjZcdTMwNDRcdTMwN0VcdTMwNTknLFxuICAgICAgICB9O1xuICAgICAgfVxuICAgICAgaWYgKHBlcm1TdGF0ZSA9PT0gJ2dyYW50ZWQnKSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgb2s6IGZhbHNlLFxuICAgICAgICAgIHJlYXNvbjogJ3Blcm1pc3Npb25fZGVuaWVkJyxcbiAgICAgICAgICBtZXNzYWdlSmE6ICdDaHJvbWVcdTMwNkZcdThBMzFcdTUzRUZcdTZFMDhcdTMwN0ZcdTMwNjdcdTMwNTlcdTMwNENcdTMwMDFPU1x1MzA2RVx1MzBEN1x1MzBFOVx1MzBBNFx1MzBEMFx1MzBCN1x1MzBGQ1x1OEEyRFx1NUI5QVx1N0I0OVx1MzA2N1x1MzBBQlx1MzBFMVx1MzBFOVx1MzA0Q1x1MzBENlx1MzBFRFx1MzBDM1x1MzBBRlx1MzA1NVx1MzA4Q1x1MzA2Nlx1MzA0NFx1MzA3RVx1MzA1OScsXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgICBpZiAoIWdlc3R1cmVBdFN0YXJ0ICYmIHBlcm1TdGF0ZSA9PT0gJ3Byb21wdCcpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBvazogZmFsc2UsXG4gICAgICAgICAgcmVhc29uOiAnZ2VzdHVyZV9yZXF1aXJlZCcsXG4gICAgICAgICAgbWVzc2FnZUphOiAnXHUzMDBDXHUzMEFCXHUzMEUxXHUzMEU5XHUzMEZCXHUzMERFXHUzMEE0XHUzMEFGXHUzMDkyXHU1MThEXHU2M0E1XHU3RDlBXHUzMDBEXHUzMERDXHUzMEJGXHUzMEYzXHUzMDkyXHU2MkJDXHUzMDU3XHUzMDY2XHUzMEFCXHUzMEUxXHUzMEU5XHUzMDkyXHU4QTMxXHU1M0VGXHUzMDU3XHUzMDY2XHUzMDRGXHUzMDYwXHUzMDU1XHUzMDQ0JyxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICAgIGlmIChpbklmcmFtZSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIG9rOiBmYWxzZSxcbiAgICAgICAgICByZWFzb246ICdpZnJhbWVfcG9saWN5X2Jsb2NrZWQnLFxuICAgICAgICAgIG1lc3NhZ2VKYTogJ1x1MzBBQlx1MzBFMVx1MzBFOVx1NkEyOVx1OTY1MFx1MzA2QVx1MzA1N1x1MzAwMVx1MzA3RVx1MzA1Rlx1MzA2Rlx1NTdDQlx1MzA4MVx1OEZCQ1x1MzA3Rlx1NzRCMFx1NTg4M1x1RkYwOGlmcmFtZVx1RkYwOVx1MzA2N1x1NTIzNlx1OTY1MFx1MzA1NVx1MzA4Q1x1MzA2Nlx1MzA0NFx1MzA3RVx1MzA1OScsXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvazogZmFsc2UsXG4gICAgICAgIHJlYXNvbjogJ3Blcm1pc3Npb25fZGVuaWVkJyxcbiAgICAgICAgbWVzc2FnZUphOiAnXHUzMEFCXHUzMEUxXHUzMEU5XHUzMDZFXHU2QTI5XHU5NjUwXHUzMDRDXHUzMDQyXHUzMDhBXHUzMDdFXHUzMDVCXHUzMDkzXHUzMDAyQ2hyb21lXHU4QTJEXHU1QjlBXHUzMDY3XHU4QTMxXHU1M0VGXHU1RjhDXHUzMDBDXHU1MThEXHU2M0E1XHU3RDlBXHUzMDBEXHUzMDkyXHU2MkJDXHUzMDU3XHUzMDY2XHUzMDRGXHUzMDYwXHUzMDU1XHUzMDQ0JyxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgaWYgKG5hbWUgPT09ICdOb3RSZWFkYWJsZUVycm9yJyB8fCBuYW1lID09PSAnVHJhY2tTdGFydEVycm9yJykge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgb2s6IGZhbHNlLFxuICAgICAgICByZWFzb246ICdkZXZpY2VfaW5fdXNlJyxcbiAgICAgICAgbWVzc2FnZUphOiAnXHUzMEFCXHUzMEUxXHUzMEU5XHUzMDRDXHU0RUQ2XHUzMDZFXHUzMEEyXHUzMEQ3XHUzMEVBXHUzMDg0XHUzMEJGXHUzMEQ2XHUzMDY3XHU0RjdGXHU3NTI4XHU0RTJEXHUzMDY3XHUzMDU5XHVGRjA4XHU5NTg5XHUzMDU4XHUzMDY2XHUzMDRCXHUzMDg5XHU1MThEXHU2M0E1XHU3RDlBXHUzMDU3XHUzMDY2XHUzMDRGXHUzMDYwXHUzMDU1XHUzMDQ0XHVGRjA5JyxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgaWYgKG5hbWUgPT09ICdOb3RGb3VuZEVycm9yJyB8fCBuYW1lID09PSAnRGV2aWNlc05vdEZvdW5kRXJyb3InKSB7XG4gICAgICBpZiAoZGV2aWNlcy50b3RhbCA+IDApIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICBvazogZmFsc2UsXG4gICAgICAgICAgcmVhc29uOiAnZGV2aWNlX2luX3VzZScsXG4gICAgICAgICAgbWVzc2FnZUphOiAnXHUzMEFCXHUzMEUxXHUzMEU5XHU2QTVGXHU1NjY4XHUzMDZGXHU4QThEXHU4QjU4XHUzMDU1XHUzMDhDXHUzMDY2XHUzMDQ0XHUzMDdFXHUzMDU5XHUzMDRDXHU2NjIwXHU1MENGXHUzMDkyXHU1M0Q2XHU1Rjk3XHUzMDY3XHUzMDREXHUzMDdFXHUzMDVCXHUzMDkzXHVGRjA4XHU0RUQ2XHUzMEEyXHUzMEQ3XHUzMEVBXHU0RjdGXHU3NTI4XHU0RTJEXHUzMDZBXHUzMDY5XHVGRjA5JyxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB7XG4gICAgICAgIG9rOiBmYWxzZSxcbiAgICAgICAgcmVhc29uOiAnbm90X2ZvdW5kJyxcbiAgICAgICAgbWVzc2FnZUphOiAnXHUzMEFCXHUzMEUxXHUzMEU5XHU2NzJBXHU2OTFDXHU1MUZBXHVGRjA4XHU2M0E1XHU3RDlBXHUzMDU1XHUzMDhDXHUzMDY2XHUzMDQ0XHUzMDhCXHUzMEFCXHUzMEUxXHUzMEU5XHUzMDRDXHU4OThCXHUzMDY0XHUzMDRCXHUzMDhBXHUzMDdFXHUzMDVCXHUzMDkzXHVGRjA5JyxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgaWYgKG5hbWUgPT09ICdPdmVyY29uc3RyYWluZWRFcnJvcicgfHwgbmFtZSA9PT0gJ0NvbnN0cmFpbnROb3RTYXRpc2ZpZWRFcnJvcicpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIG9rOiBmYWxzZSxcbiAgICAgICAgcmVhc29uOiAndW5rbm93bicsXG4gICAgICAgIG1lc3NhZ2VKYTogJ1x1MzBBQlx1MzBFMVx1MzBFOVx1MzA2RVx1ODlFM1x1NTBDRlx1NUVBNlx1OEEyRFx1NUI5QVx1MzA2Qlx1NUJGRVx1NUZEQ1x1MzA2N1x1MzA0RFx1MzA3RVx1MzA1Qlx1MzA5M1x1MzA2N1x1MzA1N1x1MzA1RicsXG4gICAgICB9O1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICBvazogZmFsc2UsXG4gICAgICByZWFzb246ICd1bmtub3duJyxcbiAgICAgIG1lc3NhZ2VKYTogJ1x1MzBBQlx1MzBFMVx1MzBFOVx1MzA5Mlx1OEQ3N1x1NTJENVx1MzA2N1x1MzA0RFx1MzA3RVx1MzA1Qlx1MzA5M1x1MzA2N1x1MzA1N1x1MzA1Rlx1RkYwOFx1NTE4RFx1NjNBNVx1N0Q5QVx1MzBEQ1x1MzBCRlx1MzBGM1x1MzA2N1x1NTE4RFx1OEE2Nlx1ODg0Q1x1NTNFRlx1ODBGRFx1RkYwOScsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzdG9wKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0cmVhbSkge1xuICAgICAgZm9yIChjb25zdCB0cmFjayBvZiB0aGlzLnN0cmVhbS5nZXRUcmFja3MoKSkge1xuICAgICAgICB0cmFjay5zdG9wKCk7XG4gICAgICB9XG4gICAgICB0aGlzLnN0cmVhbSA9IG51bGw7XG4gICAgfVxuICAgIHRoaXMudmlkZW8uc3JjT2JqZWN0ID0gbnVsbDtcbiAgICB0aGlzLnZpZGVvLmNsYXNzTGlzdC5yZW1vdmUoJ2FjdGl2ZScpO1xuICAgIHRoaXMuYWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5tYXJrZXJEZXRlY3RlZCA9IGZhbHNlO1xuICAgIHRoaXMuaGFzTGFzdENlbGwgPSBmYWxzZTtcbiAgICB0aGlzLmxvc3RUaW1lciA9IDA7XG4gICAgdGhpcy5jb25maWRlbmNlID0gMDtcbiAgICB0aGlzLnByZXZMdW1hID0gbnVsbDtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoZHQ6IG51bWJlcik6IFdhbmRUcmFja0V2ZW50IHwgbnVsbCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZSB8fCB0aGlzLnZpZGVvLnJlYWR5U3RhdGUgPCAyKSByZXR1cm4gbnVsbDtcblxuICAgIGlmICh0aGlzLnN3aW5nQ29vbGRvd24gPiAwKSB7XG4gICAgICB0aGlzLnN3aW5nQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLnN3aW5nQ29vbGRvd24gLSBkdCk7XG4gICAgfVxuXG4gICAgY29uc3Qgd2FzRGV0ZWN0ZWRCZWZvcmVTYW1wbGUgPSB0aGlzLm1hcmtlckRldGVjdGVkO1xuXG4gICAgLy8gUnVuIGNvbXB1dGVyLXZpc2lvbiBzYW1wbGluZyBhdCB+MzAgSHpcbiAgICB0aGlzLnNhbXBsZUFjY3VtICs9IGR0O1xuICAgIGxldCBzd3VuZyA9IGZhbHNlO1xuICAgIGlmICh0aGlzLnNhbXBsZUFjY3VtID49IDAuMDMzKSB7XG4gICAgICB0aGlzLnNhbXBsZUFjY3VtID0gMDtcbiAgICAgIHRoaXMuc2FtcGxlRnJhbWUoKTtcbiAgICB9XG5cbiAgICAvLyBTbmFwIHNtb290aGluZyB3aGVuIG1hcmtlciBpcyBmcmVzaGx5IGFjcXVpcmVkIHNvIGluaXRpYWwganVtcCBkb2VzIG5vdCB0cmlnZ2VyIGEgZmFsc2Ugc3dpbmdcbiAgICBpZiAoIXdhc0RldGVjdGVkQmVmb3JlU2FtcGxlICYmIHRoaXMubWFya2VyRGV0ZWN0ZWQpIHtcbiAgICAgIHRoaXMuc21vb3RoWCA9IHRoaXMudGFyZ2V0WDtcbiAgICAgIHRoaXMuc21vb3RoWSA9IHRoaXMudGFyZ2V0WTtcbiAgICAgIHRoaXMucHJldlNtb290aFggPSB0aGlzLnRhcmdldFg7XG4gICAgICB0aGlzLnByZXZTbW9vdGhZID0gdGhpcy50YXJnZXRZO1xuICAgICAgdGhpcy52ZWxTcGVlZCA9IDA7XG4gICAgfVxuXG4gICAgLy8gU21vb3RoIHRhcmdldCBldmVyeSBmcmFtZSAoNjBIeikgdXNpbmcgdmVsb2NpdHktYWRhcHRpdmUgbG93LXBhc3MgZmlsdGVyICgxLUV1cm8gc3R5bGUpXG4gICAgaWYgKHRoaXMubWFya2VyRGV0ZWN0ZWQpIHtcbiAgICAgIGNvbnN0IGVyclggPSB0aGlzLnRhcmdldFggLSB0aGlzLnNtb290aFg7XG4gICAgICBjb25zdCBlcnJZID0gdGhpcy50YXJnZXRZIC0gdGhpcy5zbW9vdGhZO1xuICAgICAgY29uc3QgZXJyRGlzdCA9IE1hdGguaHlwb3QoZXJyWCwgZXJyWSk7XG5cbiAgICAgIC8vIFRpbnkgZGVhZHpvbmUgdG8gZWxpbWluYXRlIHN1Yi1waXhlbCB3ZWJjYW0gc2Vuc29yIGppdHRlciB3aGVuIGhvbGRpbmcgd2FuZCBzdGVhZHlcbiAgICAgIGlmIChlcnJEaXN0ID4gMC4wMDQpIHtcbiAgICAgICAgY29uc3QgaW5zdFNwZWVkID0gZXJyRGlzdCAvIE1hdGgubWF4KGR0LCAwLjAxNik7XG4gICAgICAgIHRoaXMudmVsU3BlZWQgKz0gKGluc3RTcGVlZCAtIHRoaXMudmVsU3BlZWQpICogTWF0aC5taW4oMSwgZHQgKiAxNCk7XG5cbiAgICAgICAgLy8gQWRhcHRpdmUgY3V0b2ZmOiBjYWxtICYgc3RlYWR5IHdoZW4gYWltaW5nLCBmYXN0ICYgY3Jpc3Agd2hlbiBmbGlja2luZ1xuICAgICAgICBjb25zdCBjdXRvZmZIeiA9IDIuNiArIE1hdGgubWluKDE4LCB0aGlzLnZlbFNwZWVkICogNC41KTtcbiAgICAgICAgY29uc3QgYWxwaGEgPSAxIC0gTWF0aC5leHAoLTIgKiBNYXRoLlBJICogY3V0b2ZmSHogKiBkdCk7XG4gICAgICAgIHRoaXMuc21vb3RoWCArPSBlcnJYICogYWxwaGE7XG4gICAgICAgIHRoaXMuc21vb3RoWSArPSBlcnJZICogYWxwaGE7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnZlbFNwZWVkICo9IE1hdGgubWF4KDAsIDEgLSBkdCAqIDEyKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy52ZWxTcGVlZCAqPSBNYXRoLm1heCgwLCAxIC0gZHQgKiAxMCk7XG4gICAgfVxuXG4gICAgY29uc3QgZHggPSB0aGlzLnNtb290aFggLSB0aGlzLnByZXZTbW9vdGhYO1xuICAgIC8vIE5vdGU6IHNtb290aFkgaXMgTkRDICgrMSB0b3AsIC0xIGJvdHRvbSkuIFNjcmVlbi92aWRlbyBkeSAoeT0wIHRvcCwgaW5jcmVhc2luZyBkb3dud2FyZCkgaXMgLShzbW9vdGhZIC0gcHJldlNtb290aFkpLlxuICAgIGNvbnN0IHNjcmVlbkR5ID0gdGhpcy5wcmV2U21vb3RoWSAtIHRoaXMuc21vb3RoWTtcbiAgICBjb25zdCBpbnZEdCA9IDEgLyBNYXRoLm1heChkdCwgMC4wMTYpO1xuICAgIGNvbnN0IHZ4ID0gTWF0aC5hYnMoZHgpICogaW52RHQ7XG4gICAgY29uc3QgZG93bndhcmRWeSA9IHNjcmVlbkR5ICogaW52RHQ7XG4gICAgY29uc3Qgc3BlZWQgPSBNYXRoLmh5cG90KHZ4LCBNYXRoLmFicyhkb3dud2FyZFZ5KSk7XG4gICAgdGhpcy5wcmV2U21vb3RoWCA9IHRoaXMuc21vb3RoWDtcbiAgICB0aGlzLnByZXZTbW9vdGhZID0gdGhpcy5zbW9vdGhZO1xuXG4gICAgLy8gT25seSB0cmlnZ2VyIHdhbmQgc3dpbmcgb24gYSBmYXN0IGRvd253YXJkIGZsaWNrICh0b3AtdG8tYm90dG9tLCBwb3NpdGl2ZSBzY3JlZW5EeSAvIGRvd253YXJkVnkpLFxuICAgIC8vIGlnbm9yaW5nIHVwd2FyZCByZWNvdmVyeSBtb3ZlbWVudCAobmVnYXRpdmUgc2NyZWVuRHkpIGFuZCBob3Jpem9udGFsIGFpbWluZyBtb3ZlbWVudC5cbiAgICBjb25zdCB2ZXJ0aWNhbFN3aW5nVGhyZXNob2xkID0gdGhpcy5tYXJrZXJNb2RlID09PSAnYnJpZ2h0JyA/IDEuNjUgOiAyLjA7XG4gICAgY29uc3QgaXNEb3dud2FyZFN3aW5nID0gZG93bndhcmRWeSA+IHZlcnRpY2FsU3dpbmdUaHJlc2hvbGQgJiYgZG93bndhcmRWeSA+IHZ4ICogMS4zNTtcbiAgICBpZiAodGhpcy5tYXJrZXJEZXRlY3RlZCAmJiBpc0Rvd253YXJkU3dpbmcgJiYgdGhpcy5zd2luZ0Nvb2xkb3duIDw9IDApIHtcbiAgICAgIHN3dW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3dpbmdDb29sZG93biA9IDAuNDQ7XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIG5kY1g6IE1hdGgubWF4KC0wLjk0LCBNYXRoLm1pbigwLjk0LCB0aGlzLnNtb290aFgpKSxcbiAgICAgIG5kY1k6IE1hdGgubWF4KC0wLjgyLCBNYXRoLm1pbigwLjgyLCB0aGlzLnNtb290aFkpKSxcbiAgICAgIHNwZWVkLFxuICAgICAgc3d1bmcsXG4gICAgICBkZXRlY3RlZDogdGhpcy5tYXJrZXJEZXRlY3RlZCxcbiAgICAgIGNvbmZpZGVuY2U6IHRoaXMuY29uZmlkZW5jZSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzYW1wbGVGcmFtZSgpOiB2b2lkIHtcbiAgICB0aGlzLmN0eC5kcmF3SW1hZ2UodGhpcy52aWRlbywgMCwgMCwgdGhpcy53aWR0aCwgdGhpcy5oZWlnaHQpO1xuICAgIGNvbnN0IGZyYW1lID0gdGhpcy5jdHguZ2V0SW1hZ2VEYXRhKDAsIDAsIHRoaXMud2lkdGgsIHRoaXMuaGVpZ2h0KS5kYXRhO1xuXG4gICAgaWYgKHRoaXMubWFya2VyTW9kZSA9PT0gJ2JyaWdodCcpIHtcbiAgICAgIHRoaXMuZGV0ZWN0QnJpZ2h0T3JNb3Rpb24oZnJhbWUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRldGVjdENvbG9yTWFya2VyKGZyYW1lLCB0aGlzLm1hcmtlck1vZGUpO1xuICAgIH1cbiAgfVxuXG4gIC8qKlxuICAgKiBIU1YgKyBub3JtYWxpemVkIFJHQiBjb2xvciBtYXJrZXIgZGV0ZWN0aW9uIHdpdGggY29hcnNlLWdyaWQgY2x1c3RlciBsb2NraW5nXG4gICAqIGFuZCBsb2NhbCB3ZWlnaHRlZCBjZW50cm9pZCBjYWxjdWxhdGlvbi5cbiAgICovXG4gIHByaXZhdGUgZGV0ZWN0Q29sb3JNYXJrZXIoZnJhbWU6IFVpbnQ4Q2xhbXBlZEFycmF5LCBtb2RlOiAncmVkJyB8ICdncmVlbicgfCAnYmx1ZScpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5oZWlnaHQ7XG4gICAgY29uc3QgY29scyA9IHRoaXMuZ3JpZENvbHM7XG4gICAgY29uc3Qgcm93cyA9IHRoaXMuZ3JpZFJvd3M7XG4gICAgY29uc3QgY2VsbFcgPSB0aGlzLmNlbGxXO1xuICAgIGNvbnN0IGNlbGxIID0gdGhpcy5jZWxsSDtcblxuICAgIHRoaXMuY2VsbFdlaWdodHMuZmlsbCgwKTtcbiAgICB0aGlzLnBpeGVsU2NvcmVzLmZpbGwoMCk7XG5cbiAgICBsZXQgdG90YWxXZWlnaHQgPSAwO1xuXG4gICAgZm9yIChsZXQgeSA9IDA7IHkgPCBoOyB5KyspIHtcbiAgICAgIGNvbnN0IGN5ID0gKHkgLyBjZWxsSCkgfCAwO1xuICAgICAgY29uc3Qgcm93T2Zmc2V0ID0geSAqIHc7XG4gICAgICBjb25zdCBjZWxsUm93T2Zmc2V0ID0gY3kgKiBjb2xzO1xuXG4gICAgICBmb3IgKGxldCB4ID0gMDsgeCA8IHc7IHgrKykge1xuICAgICAgICBjb25zdCBwSWR4ID0gcm93T2Zmc2V0ICsgeDtcbiAgICAgICAgY29uc3QgaWR4ID0gcElkeCAqIDQ7XG4gICAgICAgIGNvbnN0IHIgPSBmcmFtZVtpZHhdO1xuICAgICAgICBjb25zdCBnID0gZnJhbWVbaWR4ICsgMV07XG4gICAgICAgIGNvbnN0IGIgPSBmcmFtZVtpZHggKyAyXTtcblxuICAgICAgICBjb25zdCBtYXggPSByID4gZyA/IChyID4gYiA/IHIgOiBiKSA6IChnID4gYiA/IGcgOiBiKTtcbiAgICAgICAgaWYgKG1heCA8IDY4KSBjb250aW51ZTsgLy8gVG9vIGRhcmtcbiAgICAgICAgY29uc3QgbWluID0gciA8IGcgPyAociA8IGIgPyByIDogYikgOiAoZyA8IGIgPyBnIDogYik7XG4gICAgICAgIGNvbnN0IGRlbHRhID0gbWF4IC0gbWluO1xuICAgICAgICBpZiAoZGVsdGEgPCAzMCkgY29udGludWU7IC8vIFRvbyB1bnNhdHVyYXRlZCAvIGdyYXkgLyB3aGl0ZVxuXG4gICAgICAgIGNvbnN0IHNhdCA9IGRlbHRhIC8gbWF4O1xuICAgICAgICBjb25zdCB2YWwgPSBtYXggLyAyNTU7XG4gICAgICAgIGxldCBzY29yZSA9IDA7XG5cbiAgICAgICAgaWYgKG1vZGUgPT09ICdyZWQnKSB7XG4gICAgICAgICAgLy8gU3RyaWN0IHJlZCBodWUgd2luZG93IHRvIHJlamVjdCB3YXJtIHNraW4gdG9uZXMgJiB3b29kZW4gZnVybml0dXJlXG4gICAgICAgICAgaWYgKHIgPT09IG1heCAmJiBzYXQgPj0gMC40NCAmJiB2YWwgPj0gMC4yOCkge1xuICAgICAgICAgICAgY29uc3QgbWFyZ2luID0gciAtIChnID4gYiA/IGcgOiBiKTtcbiAgICAgICAgICAgIGNvbnN0IHN1bSA9IHIgKyBnICsgYjtcbiAgICAgICAgICAgIGNvbnN0IG5vcm1SID0gciAvIHN1bTtcbiAgICAgICAgICAgIGlmIChtYXJnaW4gPj0gNDAgJiYgbm9ybVIgPj0gMC40Nikge1xuICAgICAgICAgICAgICAvLyBIdWUgaW4gZGVncmVlczogMCBpcyBwdXJlIHJlZCwgNjAgaXMgeWVsbG93LCAzMDAgaXMgbWFnZW50YVxuICAgICAgICAgICAgICBsZXQgaHVlID0gKChnIC0gYikgLyBkZWx0YSkgKiA2MDtcbiAgICAgICAgICAgICAgaWYgKGh1ZSA8IDApIGh1ZSArPSAzNjA7XG4gICAgICAgICAgICAgIGlmIChodWUgPD0gMTYgfHwgaHVlID49IDMzNikge1xuICAgICAgICAgICAgICAgIHNjb3JlID0gc2F0ICogc2F0ICogbWFyZ2luICogKDAuNCArIDAuNiAqIHZhbCk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAobW9kZSA9PT0gJ2dyZWVuJykge1xuICAgICAgICAgIGlmIChnID09PSBtYXggJiYgc2F0ID49IDAuMzYgJiYgdmFsID49IDAuMjQpIHtcbiAgICAgICAgICAgIGNvbnN0IG1hcmdpbiA9IGcgLSAociA+IGIgPyByIDogYik7XG4gICAgICAgICAgICBpZiAobWFyZ2luID49IDMwKSB7XG4gICAgICAgICAgICAgIGNvbnN0IGh1ZSA9ICgyICsgKGIgLSByKSAvIGRlbHRhKSAqIDYwO1xuICAgICAgICAgICAgICBpZiAoaHVlID49IDc1ICYmIGh1ZSA8PSAxNjUpIHtcbiAgICAgICAgICAgICAgICBzY29yZSA9IHNhdCAqIHNhdCAqIG1hcmdpbiAqICgwLjQgKyAwLjYgKiB2YWwpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIEJsdWUgLyBDeWFuIG1hcmtlclxuICAgICAgICAgIGlmICgoYiA9PT0gbWF4IHx8IChnID09PSBtYXggJiYgYiA+IHIgKyA0MCkpICYmIHNhdCA+PSAwLjM4ICYmIHZhbCA+PSAwLjI0KSB7XG4gICAgICAgICAgICBjb25zdCBtYXJnaW4gPSBiIC0gcjtcbiAgICAgICAgICAgIGlmIChtYXJnaW4gPj0gMzgpIHtcbiAgICAgICAgICAgICAgbGV0IGh1ZTogbnVtYmVyO1xuICAgICAgICAgICAgICBpZiAoYiA9PT0gbWF4KSB7XG4gICAgICAgICAgICAgICAgaHVlID0gKDQgKyAociAtIGcpIC8gZGVsdGEpICogNjA7XG4gICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgaHVlID0gKDIgKyAoYiAtIHIpIC8gZGVsdGEpICogNjA7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgaWYgKGh1ZSA+PSAxNzIgJiYgaHVlIDw9IDI1OCkge1xuICAgICAgICAgICAgICAgIHNjb3JlID0gc2F0ICogc2F0ICogbWFyZ2luICogKDAuNCArIDAuNiAqIHZhbCk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoc2NvcmUgPiAwKSB7XG4gICAgICAgICAgdGhpcy5waXhlbFNjb3Jlc1twSWR4XSA9IHNjb3JlO1xuICAgICAgICAgIGNvbnN0IGN4ID0gKHggLyBjZWxsVykgfCAwO1xuICAgICAgICAgIHRoaXMuY2VsbFdlaWdodHNbY2VsbFJvd09mZnNldCArIGN4XSArPSBzY29yZTtcbiAgICAgICAgICB0b3RhbFdlaWdodCArPSBzY29yZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE1pbmltdW0gdG90YWwgc2NvcmUgdG8gYWNjZXB0IGFzIGEgcmVhbCBtYXJrZXIgcmF0aGVyIHRoYW4gc2Vuc29yIG5vaXNlXG4gICAgY29uc3QgbWluVG90YWxXZWlnaHQgPSAyMjA7XG4gICAgaWYgKHRvdGFsV2VpZ2h0IDwgbWluVG90YWxXZWlnaHQpIHtcbiAgICAgIHRoaXMuaGFuZGxlTWFya2VyTG9zdCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEZpbmQgYmVzdCAzeDMgbmVpZ2hib3Job29kIGluIGNvYXJzZSBncmlkIChjbHVzdGVyIGxvY2tpbmcgKyB0ZW1wb3JhbCBjb250aW51aXR5IGJvbnVzKVxuICAgIGxldCBiZXN0Q3ggPSAwO1xuICAgIGxldCBiZXN0Q3kgPSAwO1xuICAgIGxldCBiZXN0Q2x1c3RlclNjb3JlID0gMDtcblxuICAgIGZvciAobGV0IGN5ID0gMDsgY3kgPCByb3dzOyBjeSsrKSB7XG4gICAgICBmb3IgKGxldCBjeCA9IDA7IGN4IDwgY29sczsgY3grKykge1xuICAgICAgICBsZXQgY2x1c3RlciA9IDA7XG4gICAgICAgIGZvciAobGV0IGR5ID0gLTE7IGR5IDw9IDE7IGR5KyspIHtcbiAgICAgICAgICBjb25zdCBueSA9IGN5ICsgZHk7XG4gICAgICAgICAgaWYgKG55IDwgMCB8fCBueSA+PSByb3dzKSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCByT2ZmID0gbnkgKiBjb2xzO1xuICAgICAgICAgIGZvciAobGV0IGR4ID0gLTE7IGR4IDw9IDE7IGR4KyspIHtcbiAgICAgICAgICAgIGNvbnN0IG54ID0gY3ggKyBkeDtcbiAgICAgICAgICAgIGlmIChueCA8IDAgfHwgbnggPj0gY29scykgY29udGludWU7XG4gICAgICAgICAgICBjb25zdCBjZW50ZXJCb29zdCA9IGR4ID09PSAwICYmIGR5ID09PSAwID8gMS4zNSA6IDAuNzU7XG4gICAgICAgICAgICBjbHVzdGVyICs9IHRoaXMuY2VsbFdlaWdodHNbck9mZiArIG54XSAqIGNlbnRlckJvb3N0O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoY2x1c3RlciA8PSAwKSBjb250aW51ZTtcblxuICAgICAgICAvLyBTbGlnaHQgY29udGludWl0eSBib251cyBuZWFyIHByZXZpb3VzIHRyYWNrZWQgY2VsbCBzbyBiYWNrZ3JvdW5kIGNsdXR0ZXIgY2FuJ3Qgc3RlYWwgbG9ja1xuICAgICAgICBpZiAodGhpcy5oYXNMYXN0Q2VsbCkge1xuICAgICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGN4IC0gdGhpcy5sYXN0Q2VsbFgsIGN5IC0gdGhpcy5sYXN0Q2VsbFkpO1xuICAgICAgICAgIGlmIChkaXN0IDw9IDMuMikge1xuICAgICAgICAgICAgY2x1c3RlciAqPSAxLjM1O1xuICAgICAgICAgIH0gZWxzZSBpZiAoZGlzdCA8PSA2LjApIHtcbiAgICAgICAgICAgIGNsdXN0ZXIgKj0gMS4xMjtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY2x1c3RlciA+IGJlc3RDbHVzdGVyU2NvcmUpIHtcbiAgICAgICAgICBiZXN0Q2x1c3RlclNjb3JlID0gY2x1c3RlcjtcbiAgICAgICAgICBiZXN0Q3ggPSBjeDtcbiAgICAgICAgICBiZXN0Q3kgPSBjeTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChiZXN0Q2x1c3RlclNjb3JlIDwgbWluVG90YWxXZWlnaHQpIHtcbiAgICAgIHRoaXMuaGFuZGxlTWFya2VyTG9zdCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFNlY29uZCBwYXNzOiBjb21wdXRlIHByZWNpc2Ugc3ViLXBpeGVsIHdlaWdodGVkIGNlbnRyb2lkIHdpdGhpbiBsb2NhbCB3aW5kb3cgYXJvdW5kIHBlYWtcbiAgICBjb25zdCB3aW5YMCA9IE1hdGgubWF4KDAsIGJlc3RDeCAqIGNlbGxXIC0gY2VsbFcpO1xuICAgIGNvbnN0IHdpblgxID0gTWF0aC5taW4odyAtIDEsIChiZXN0Q3ggKyAxKSAqIGNlbGxXICsgY2VsbFcpO1xuICAgIGNvbnN0IHdpblkwID0gTWF0aC5tYXgoMCwgYmVzdEN5ICogY2VsbEggLSBjZWxsSCk7XG4gICAgY29uc3Qgd2luWTEgPSBNYXRoLm1pbihoIC0gMSwgKGJlc3RDeSArIDEpICogY2VsbEggKyBjZWxsSCk7XG5cbiAgICBsZXQgc3VtVyA9IDA7XG4gICAgbGV0IHN1bVggPSAwO1xuICAgIGxldCBzdW1ZID0gMDtcbiAgICBsZXQgbWF0Y2hlZFBpeGVscyA9IDA7XG5cbiAgICBmb3IgKGxldCB5ID0gd2luWTA7IHkgPD0gd2luWTE7IHkrKykge1xuICAgICAgY29uc3Qgck9mZiA9IHkgKiB3O1xuICAgICAgZm9yIChsZXQgeCA9IHdpblgwOyB4IDw9IHdpblgxOyB4KyspIHtcbiAgICAgICAgY29uc3QgcyA9IHRoaXMucGl4ZWxTY29yZXNbck9mZiArIHhdO1xuICAgICAgICBpZiAocyA+IDApIHtcbiAgICAgICAgICBzdW1XICs9IHM7XG4gICAgICAgICAgc3VtWCArPSB4ICogcztcbiAgICAgICAgICBzdW1ZICs9IHkgKiBzO1xuICAgICAgICAgIG1hdGNoZWRQaXhlbHMrKztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChzdW1XIDwgbWluVG90YWxXZWlnaHQgfHwgbWF0Y2hlZFBpeGVscyA8IDMpIHtcbiAgICAgIHRoaXMuaGFuZGxlTWFya2VyTG9zdCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGNlbnRyb2lkWCA9IHN1bVggLyBzdW1XO1xuICAgIGNvbnN0IGNlbnRyb2lkWSA9IHN1bVkgLyBzdW1XO1xuXG4gICAgdGhpcy5sYXN0Q2VsbFggPSBjZW50cm9pZFggLyBjZWxsVztcbiAgICB0aGlzLmxhc3RDZWxsWSA9IGNlbnRyb2lkWSAvIGNlbGxIO1xuICAgIHRoaXMuaGFzTGFzdENlbGwgPSB0cnVlO1xuICAgIHRoaXMubWFya2VyRGV0ZWN0ZWQgPSB0cnVlO1xuICAgIHRoaXMubG9zdFRpbWVyID0gMDtcbiAgICB0aGlzLmNvbmZpZGVuY2UgPSBNYXRoLm1pbigxLCBzdW1XIC8gMjQwMCk7XG5cbiAgICAvLyBNaXJyb3IgWCBmb3Igc2VsZmllIHZpZXcgKCsxIHJpZ2h0LCAtMSBsZWZ0KSB3aXRoIGdlbnRsZSAxLjEyeCBlZGdlIGdhaW4gZm9yIGNvbWZvcnRhYmxlIHJlYWNoXG4gICAgY29uc3QgcmF3TmRjWCA9ICgxLjAgLSAoY2VudHJvaWRYIC8gdykgKiAyLjApICogMS4xMjtcbiAgICBjb25zdCByYXdOZGNZID0gKDEuMCAtIChjZW50cm9pZFkgLyBoKSAqIDIuMCkgKiAxLjEyO1xuXG4gICAgdGhpcy50YXJnZXRYID0gTWF0aC5tYXgoLTAuOTQsIE1hdGgubWluKDAuOTQsIHJhd05kY1gpKTtcbiAgICB0aGlzLnRhcmdldFkgPSBNYXRoLm1heCgtMC44MiwgTWF0aC5taW4oMC44MiwgcmF3TmRjWSkpO1xuICB9XG5cbiAgLyoqXG4gICAqIEZhbGxiYWNrIG1vZGU6IGRldGVjdHMgYSBicmlnaHQgbGlnaHQgdGlwIChlLmcuIExFRCB3YW5kIC8gZmxhc2hsaWdodClcbiAgICogb3IgZmFsbHMgYmFjayB0byBtb3ZpbmcgYnJpZ2h0L2hpZ2gtY29udHJhc3QgY2VudHJvaWQuXG4gICAqL1xuICBwcml2YXRlIGRldGVjdEJyaWdodE9yTW90aW9uKGZyYW1lOiBVaW50OENsYW1wZWRBcnJheSk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLmhlaWdodDtcbiAgICBjb25zdCBwaXhlbENvdW50ID0gdyAqIGg7XG4gICAgY29uc3QgbHVtYSA9IG5ldyBVaW50OEFycmF5KHBpeGVsQ291bnQpO1xuXG4gICAgbGV0IGJyaWdodFN0YXRpY1cgPSAwO1xuICAgIGxldCBicmlnaHRTdGF0aWNYID0gMDtcbiAgICBsZXQgYnJpZ2h0U3RhdGljWSA9IDA7XG5cbiAgICBsZXQgbW90aW9uVyA9IDA7XG4gICAgbGV0IG1vdGlvblggPSAwO1xuICAgIGxldCBtb3Rpb25ZID0gMDtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcGl4ZWxDb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBpZHggPSBpICogNDtcbiAgICAgIGNvbnN0IHlWYWwgPSAoZnJhbWVbaWR4XSAqIDc3ICsgZnJhbWVbaWR4ICsgMV0gKiAxNTAgKyBmcmFtZVtpZHggKyAyXSAqIDI5KSA+PiA4O1xuICAgICAgbHVtYVtpXSA9IHlWYWw7XG5cbiAgICAgIGNvbnN0IHggPSBpICUgdztcbiAgICAgIGNvbnN0IHkgPSAoaSAvIHcpIHwgMDtcblxuICAgICAgLy8gVmVyeSBicmlnaHQgcG9pbnQgbGlnaHQgKExFRCAvIGZsYXNobGlnaHQgdGlwKSB3b3JrcyBldmVuIHdoZW4gaGVsZCBzdGlsbFxuICAgICAgaWYgKHlWYWwgPj0gMjM4KSB7XG4gICAgICAgIGNvbnN0IGJ3ID0gKHlWYWwgLSAyMzApICogKHlWYWwgLSAyMzApO1xuICAgICAgICBicmlnaHRTdGF0aWNXICs9IGJ3O1xuICAgICAgICBicmlnaHRTdGF0aWNYICs9IHggKiBidztcbiAgICAgICAgYnJpZ2h0U3RhdGljWSArPSB5ICogYnc7XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnByZXZMdW1hKSB7XG4gICAgICAgIGNvbnN0IGRpZmYgPSBNYXRoLmFicyh5VmFsIC0gdGhpcy5wcmV2THVtYVtpXSk7XG4gICAgICAgIGlmIChkaWZmID4gMjYpIHtcbiAgICAgICAgICBjb25zdCBtdyA9IGRpZmYgLSAyMDtcbiAgICAgICAgICBtb3Rpb25XICs9IG13O1xuICAgICAgICAgIG1vdGlvblggKz0geCAqIG13O1xuICAgICAgICAgIG1vdGlvblkgKz0geSAqIG13O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5wcmV2THVtYSA9IGx1bWE7XG5cbiAgICBsZXQgY3ggPSAwO1xuICAgIGxldCBjeSA9IDA7XG4gICAgbGV0IGZvdW5kID0gZmFsc2U7XG5cbiAgICBpZiAoYnJpZ2h0U3RhdGljVyA+IDkwMCAmJiBicmlnaHRTdGF0aWNXIDwgNDUwMDAwKSB7XG4gICAgICBjeCA9IGJyaWdodFN0YXRpY1ggLyBicmlnaHRTdGF0aWNXO1xuICAgICAgY3kgPSBicmlnaHRTdGF0aWNZIC8gYnJpZ2h0U3RhdGljVztcbiAgICAgIGZvdW5kID0gdHJ1ZTtcbiAgICAgIHRoaXMuY29uZmlkZW5jZSA9IE1hdGgubWluKDEsIGJyaWdodFN0YXRpY1cgLyAxMjAwMCk7XG4gICAgfSBlbHNlIGlmIChtb3Rpb25XID4gNTIwKSB7XG4gICAgICBjeCA9IG1vdGlvblggLyBtb3Rpb25XO1xuICAgICAgY3kgPSBtb3Rpb25ZIC8gbW90aW9uVztcbiAgICAgIGZvdW5kID0gdHJ1ZTtcbiAgICAgIHRoaXMuY29uZmlkZW5jZSA9IE1hdGgubWluKDEsIG1vdGlvblcgLyA0MDAwKTtcbiAgICB9XG5cbiAgICBpZiAoIWZvdW5kKSB7XG4gICAgICB0aGlzLmhhbmRsZU1hcmtlckxvc3QoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLm1hcmtlckRldGVjdGVkID0gdHJ1ZTtcbiAgICB0aGlzLmxvc3RUaW1lciA9IDA7XG5cbiAgICBjb25zdCByYXdOZGNYID0gKDEuMCAtIChjeCAvIHcpICogMi4wKSAqIDEuMTI7XG4gICAgY29uc3QgcmF3TmRjWSA9ICgxLjAgLSAoY3kgLyBoKSAqIDIuMCkgKiAxLjEyO1xuICAgIHRoaXMudGFyZ2V0WCA9IE1hdGgubWF4KC0wLjk0LCBNYXRoLm1pbigwLjk0LCByYXdOZGNYKSk7XG4gICAgdGhpcy50YXJnZXRZID0gTWF0aC5tYXgoLTAuODIsIE1hdGgubWluKDAuODIsIHJhd05kY1kpKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlTWFya2VyTG9zdCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvc3RUaW1lciArPSAwLjAzMztcbiAgICBpZiAodGhpcy5sb3N0VGltZXIgPiAwLjIyKSB7XG4gICAgICB0aGlzLm1hcmtlckRldGVjdGVkID0gZmFsc2U7XG4gICAgICB0aGlzLmNvbmZpZGVuY2UgPSAwO1xuICAgIH1cbiAgICBpZiAodGhpcy5sb3N0VGltZXIgPiAwLjgpIHtcbiAgICAgIHRoaXMuaGFzTGFzdENlbGwgPSBmYWxzZTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBTUEVMTF9PUkRFUiwgU1BFTExTLCBTcGVsbElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgTWVkaWFGYWlsUmVhc29uLFxuICBoYXNBY3RpdmVVc2VyR2VzdHVyZSxcbiAgaXNFbWJlZGRlZElmcmFtZSxcbiAgaXNGZWF0dXJlQmxvY2tlZEJ5UG9saWN5LFxuICBsaXN0TWVkaWFJbnB1dERldmljZXMsXG4gIHF1ZXJ5UGVybWlzc2lvblN0YXRlLFxufSBmcm9tICcuL21lZGlhUGVybWlzc2lvbnMnO1xuXG5pbnRlcmZhY2UgU3BlZWNoUmVjb2duaXRpb25FdmVudExpa2Uge1xuICByZXN1bHRJbmRleDogbnVtYmVyO1xuICByZXN1bHRzOiB7XG4gICAgbGVuZ3RoOiBudW1iZXI7XG4gICAgW2luZGV4OiBudW1iZXJdOiB7XG4gICAgICBpc0ZpbmFsOiBib29sZWFuO1xuICAgICAgbGVuZ3RoPzogbnVtYmVyO1xuICAgICAgW2FsdEluZGV4OiBudW1iZXJdOiB7IHRyYW5zY3JpcHQ6IHN0cmluZyB9O1xuICAgIH07XG4gIH07XG59XG5cbmludGVyZmFjZSBTcGVlY2hSZWNvZ25pdGlvbkxpa2Uge1xuICBsYW5nOiBzdHJpbmc7XG4gIGNvbnRpbnVvdXM6IGJvb2xlYW47XG4gIGludGVyaW1SZXN1bHRzOiBib29sZWFuO1xuICBtYXhBbHRlcm5hdGl2ZXM6IG51bWJlcjtcbiAgb25zdGFydDogKCgpID0+IHZvaWQpIHwgbnVsbDtcbiAgb25yZXN1bHQ6ICgoZXY6IFNwZWVjaFJlY29nbml0aW9uRXZlbnRMaWtlKSA9PiB2b2lkKSB8IG51bGw7XG4gIG9uZXJyb3I6ICgoZXY6IHsgZXJyb3I6IHN0cmluZzsgbWVzc2FnZT86IHN0cmluZyB9KSA9PiB2b2lkKSB8IG51bGw7XG4gIG9uZW5kOiAoKCkgPT4gdm9pZCkgfCBudWxsO1xuICBzdGFydCgpOiB2b2lkO1xuICBzdG9wKCk6IHZvaWQ7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgVm9pY2VDYWxsYmFja3Mge1xuICBvblNwZWxsSGVhcmQ6IChzcGVsbDogU3BlbGxJZCwgdHJhbnNjcmlwdDogc3RyaW5nLCBpc0ZpbmFsOiBib29sZWFuKSA9PiB2b2lkO1xuICBvblRyYW5zY3JpcHQ6ICh0cmFuc2NyaXB0OiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uU3RhdHVzQ2hhbmdlOiAoYWN0aXZlOiBib29sZWFuLCBtZXNzYWdlOiBzdHJpbmcsIHJlYXNvbj86IE1lZGlhRmFpbFJlYXNvbikgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIFZvaWNlU3BlbGxDYXN0ZXIge1xuICBwcml2YXRlIHJlY29nbml0aW9uOiBTcGVlY2hSZWNvZ25pdGlvbkxpa2UgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBhY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzaG91bGRSdW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSBjYWxsYmFja3M6IFZvaWNlQ2FsbGJhY2tzO1xuICBwcml2YXRlIGxhc3RTcGVsbFRpbWUgPSBuZXcgTWFwPFNwZWxsSWQsIG51bWJlcj4oKTtcbiAgcHJpdmF0ZSBjb25zdW1lZFJlc3VsdExlbiA9IG5ldyBNYXA8bnVtYmVyLCBudW1iZXI+KCk7XG4gIHByaXZhdGUgcmVzdGFydFRpbWVyID0gMDtcbiAgcHJpdmF0ZSByZXRyaWVkQWZ0ZXJNaWNQcmltZSA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKGNhbGxiYWNrczogVm9pY2VDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgfVxuXG4gIHB1YmxpYyBpc1N1cHBvcnRlZCgpOiBib29sZWFuIHtcbiAgICBjb25zdCB3aW4gPSB3aW5kb3cgYXMgdW5rbm93biBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgICByZXR1cm4gQm9vbGVhbih3aW4uU3BlZWNoUmVjb2duaXRpb24gfHwgd2luLndlYmtpdFNwZWVjaFJlY29nbml0aW9uKTtcbiAgfVxuXG4gIHB1YmxpYyBpc0FjdGl2ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmU7XG4gIH1cblxuICBwdWJsaWMgc3RhcnQoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5yZXRyaWVkQWZ0ZXJNaWNQcmltZSA9IGZhbHNlO1xuICAgIHJldHVybiB0aGlzLnN0YXJ0SW50ZXJuYWwoaGFzQWN0aXZlVXNlckdlc3R1cmUoKSk7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0SW50ZXJuYWwoaGFkR2VzdHVyZTogYm9vbGVhbik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLmFjdGl2ZSkgcmV0dXJuIHRydWU7XG4gICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnJlc3RhcnRUaW1lcik7XG5cbiAgICBpZiAoIXdpbmRvdy5pc1NlY3VyZUNvbnRleHQpIHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhdHVzQ2hhbmdlKFxuICAgICAgICBmYWxzZSxcbiAgICAgICAgJ0hUVFBTXHU3NEIwXHU1ODgzXHUzMDRDXHU1RkM1XHU4OTgxXHUzMDZBXHUzMDVGXHUzMDgxXHU5N0YzXHU1OEYwXHU4QThEXHU4QjU4XHUzMDkyXHU0RjdGXHU3NTI4XHUzMDY3XHUzMDREXHUzMDdFXHUzMDVCXHUzMDkzJyxcbiAgICAgICAgJ2luc2VjdXJlX2NvbnRleHQnXG4gICAgICApO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGlmIChpc0ZlYXR1cmVCbG9ja2VkQnlQb2xpY3koJ21pY3JvcGhvbmUnKSkge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGF0dXNDaGFuZ2UoXG4gICAgICAgIGZhbHNlLFxuICAgICAgICAnXHU1N0NCXHUzMDgxXHU4RkJDXHUzMDdGXHU3NEIwXHU1ODgzXHVGRjA4aWZyYW1lXHVGRjA5XHUzMDZFXHU2QTI5XHU5NjUwXHU4QTJEXHU1QjlBXHUzMDZCXHUzMDg4XHUzMDhBXHUzMERFXHUzMEE0XHUzMEFGXHUzMDRDXHU1MjM2XHU5NjUwXHUzMDU1XHUzMDhDXHUzMDY2XHUzMDQ0XHUzMDdFXHUzMDU5JyxcbiAgICAgICAgJ2lmcmFtZV9wb2xpY3lfYmxvY2tlZCdcbiAgICAgICk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgY29uc3Qgd2luID0gd2luZG93IGFzIHVua25vd24gYXMgUmVjb3JkPHN0cmluZywgbmV3ICgpID0+IFNwZWVjaFJlY29nbml0aW9uTGlrZT47XG4gICAgY29uc3QgQ3RvciA9IHdpbi5TcGVlY2hSZWNvZ25pdGlvbiB8fCB3aW4ud2Via2l0U3BlZWNoUmVjb2duaXRpb247XG4gICAgaWYgKCFDdG9yKSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdcdTMwNTNcdTMwNkVcdTMwRDZcdTMwRTlcdTMwQTZcdTMwQjZcdTMwNkZcdTk3RjNcdTU4RjBcdThBOERcdThCNThBUElcdTMwNkJcdTY3MkFcdTVCRkVcdTVGRENcdTMwNjdcdTMwNTlcdUZGMDhcdTMwQURcdTMwRkMxXHUzMDFDNFx1MzA2N1x1OEE2MFx1NTUzMVx1NTNFRlx1ODBGRFx1RkYwOScsXG4gICAgICAgICd1bnN1cHBvcnRlZCdcbiAgICAgICk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlYyA9IG5ldyBDdG9yKCk7XG4gICAgICByZWMubGFuZyA9ICdqYS1KUCc7XG4gICAgICByZWMuY29udGludW91cyA9IHRydWU7XG4gICAgICByZWMuaW50ZXJpbVJlc3VsdHMgPSB0cnVlO1xuICAgICAgcmVjLm1heEFsdGVybmF0aXZlcyA9IDU7XG5cbiAgICAgIHJlYy5vbnN0YXJ0ID0gKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5yZWNvZ25pdGlvbiAhPT0gcmVjKSByZXR1cm47XG4gICAgICAgIHRoaXMuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5jb25zdW1lZFJlc3VsdExlbi5jbGVhcigpO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgICB0cnVlLFxuICAgICAgICAgICdcdTk3RjNcdTU4RjBcdThBNjBcdTU1MzFcdTMwQUFcdTMwRjNcdUZGMUFcdTMwMENcdTMwRDVcdTMwQTFcdTMwQTRcdTMwQTJcdTMwMERcdTMwMENcdTMwQTJcdTMwQTRcdTMwQjlcdTMwMERcdTMwMENcdTMwQjVcdTMwRjNcdTMwQzBcdTMwRkNcdTMwMERcdTMwMENcdTMwQjdcdTMwRkNcdTMwRUJcdTMwQzlcdTMwMEQnLFxuICAgICAgICAgICdvaydcbiAgICAgICAgKTtcbiAgICAgIH07XG5cbiAgICAgIHJlYy5vbnJlc3VsdCA9IChldmVudDogU3BlZWNoUmVjb2duaXRpb25FdmVudExpa2UpID0+IHtcbiAgICAgICAgZm9yIChsZXQgaSA9IGV2ZW50LnJlc3VsdEluZGV4OyBpIDwgZXZlbnQucmVzdWx0cy5sZW5ndGg7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHJlcyA9IGV2ZW50LnJlc3VsdHNbaV07XG4gICAgICAgICAgY29uc3QgcHJpbWFyeVRleHQgPSAocmVzWzBdPy50cmFuc2NyaXB0ID8/ICcnKS50cmltKCk7XG4gICAgICAgICAgaWYgKCFwcmltYXJ5VGV4dCkgY29udGludWU7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25UcmFuc2NyaXB0KHByaW1hcnlUZXh0KTtcblxuICAgICAgICAgIGNvbnN0IHByZXZMZW4gPSB0aGlzLmNvbnN1bWVkUmVzdWx0TGVuLmdldChpKSA/PyAwO1xuICAgICAgICAgIGNvbnN0IGFsdENvdW50ID0gdHlwZW9mIHJlcy5sZW5ndGggPT09ICdudW1iZXInICYmIHJlcy5sZW5ndGggPiAwID8gcmVzLmxlbmd0aCA6IDE7XG5cbiAgICAgICAgICBsZXQgbWF0Y2hlZDogU3BlbGxJZCB8IG51bGwgPSBudWxsO1xuICAgICAgICAgIGxldCBtYXRjaGVkVGV4dCA9IHByaW1hcnlUZXh0O1xuXG4gICAgICAgICAgZm9yIChsZXQgYSA9IDA7IGEgPCBhbHRDb3VudDsgYSsrKSB7XG4gICAgICAgICAgICBjb25zdCBhbHRGdWxsID0gKHJlc1thXT8udHJhbnNjcmlwdCA/PyAnJykudHJpbSgpO1xuICAgICAgICAgICAgaWYgKCFhbHRGdWxsKSBjb250aW51ZTtcbiAgICAgICAgICAgIC8vIEZvciBhbiBhbHJlYWR5LW1hdGNoZWQgdXR0ZXJhbmNlIHNsb3QsIG9ubHkgaW5zcGVjdCBuZXdseSBhcHBlbmRlZCB0YWlsIHRleHRcbiAgICAgICAgICAgIGNvbnN0IGNhbmRpZGF0ZSA9IHByZXZMZW4gPiAwID8gYWx0RnVsbC5zbGljZShwcmV2TGVuKS50cmltKCkgOiBhbHRGdWxsO1xuICAgICAgICAgICAgaWYgKCFjYW5kaWRhdGUpIGNvbnRpbnVlO1xuICAgICAgICAgICAgY29uc3QgZm91bmQgPSB0aGlzLm1hdGNoU3BlbGwoY2FuZGlkYXRlKTtcbiAgICAgICAgICAgIGlmIChmb3VuZCkge1xuICAgICAgICAgICAgICBtYXRjaGVkID0gZm91bmQ7XG4gICAgICAgICAgICAgIG1hdGNoZWRUZXh0ID0gY2FuZGlkYXRlO1xuICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAobWF0Y2hlZCkge1xuICAgICAgICAgICAgY29uc3Qgbm93ID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgICAgICAgICBjb25zdCBsYXN0ID0gdGhpcy5sYXN0U3BlbGxUaW1lLmdldChtYXRjaGVkKSA/PyAwO1xuICAgICAgICAgICAgLy8gRGVkdXBsaWNhdGUgaW50ZXJpbSBidXJzdHMgd2l0aGluIDU1MG1zXG4gICAgICAgICAgICBpZiAobm93IC0gbGFzdCA+IDU1MCkge1xuICAgICAgICAgICAgICB0aGlzLmxhc3RTcGVsbFRpbWUuc2V0KG1hdGNoZWQsIG5vdyk7XG4gICAgICAgICAgICAgIHRoaXMuY29uc3VtZWRSZXN1bHRMZW4uc2V0KGksIHByaW1hcnlUZXh0Lmxlbmd0aCk7XG4gICAgICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU3BlbGxIZWFyZChtYXRjaGVkLCBtYXRjaGVkVGV4dCwgcmVzLmlzRmluYWwpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfTtcblxuICAgICAgcmVjLm9uZXJyb3IgPSAoZXY6IHsgZXJyb3I6IHN0cmluZzsgbWVzc2FnZT86IHN0cmluZyB9KSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnJlY29nbml0aW9uICE9PSByZWMpIHJldHVybjtcbiAgICAgICAgY29uc3QgY29kZSA9IGV2LmVycm9yO1xuXG4gICAgICAgIC8vIE5vcm1hbCBzaWxlbmNlIG9yIGludGVudGlvbmFsIHN0b3BcbiAgICAgICAgaWYgKGNvZGUgPT09ICduby1zcGVlY2gnKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChjb2RlID09PSAnYWJvcnRlZCcgJiYgIXRoaXMuc2hvdWxkUnVuKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGNvZGUgPT09ICdub3QtYWxsb3dlZCcgfHwgY29kZSA9PT0gJ3NlcnZpY2Utbm90LWFsbG93ZWQnKSB7XG4gICAgICAgICAgdGhpcy5zaG91bGRSdW4gPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgIHRoaXMucmVjb2duaXRpb24gPSBudWxsO1xuICAgICAgICAgIHZvaWQgdGhpcy5kaWFnbm9zZU5vdEFsbG93ZWQoY29kZSwgaGFkR2VzdHVyZSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGNvZGUgPT09ICdhdWRpby1jYXB0dXJlJykge1xuICAgICAgICAgIHRoaXMuc2hvdWxkUnVuID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLnJlY29nbml0aW9uID0gbnVsbDtcbiAgICAgICAgICB2b2lkIHRoaXMuZGlhZ25vc2VBdWRpb0NhcHR1cmUoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoY29kZSA9PT0gJ25ldHdvcmsnKSB7XG4gICAgICAgICAgdGhpcy5zaG91bGRSdW4gPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgIHRoaXMucmVjb2duaXRpb24gPSBudWxsO1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhdHVzQ2hhbmdlKFxuICAgICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgICAnXHU5N0YzXHU1OEYwXHU4QThEXHU4QjU4XHUzMEI1XHUzMEZDXHUzMEQwXHUzMEZDXHUzMDZCXHU2M0E1XHU3RDlBXHUzMDY3XHUzMDREXHUzMDdFXHUzMDVCXHUzMDkzXHVGRjA4XHUzMEFEXHUzMEZDMVx1MzAxQzRcdTMwNjdcdThBNjBcdTU1MzFcdTUzRUZcdTgwRkRcdUZGMDknLFxuICAgICAgICAgICAgJ25ldHdvcmtfZXJyb3InXG4gICAgICAgICAgKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgIH07XG5cbiAgICAgIHJlYy5vbmVuZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMucmVjb2duaXRpb24gIT09IHJlYykgcmV0dXJuO1xuICAgICAgICBpZiAodGhpcy5zaG91bGRSdW4pIHtcbiAgICAgICAgICB0aGlzLnJlc3RhcnRUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgICAgIGlmICghdGhpcy5zaG91bGRSdW4gfHwgdGhpcy5yZWNvZ25pdGlvbiAhPT0gcmVjKSByZXR1cm47XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICByZWMuc3RhcnQoKTtcbiAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICB0aGlzLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgICB0aGlzLnNob3VsZFJ1biA9IGZhbHNlO1xuICAgICAgICAgICAgICB0aGlzLnJlY29nbml0aW9uID0gbnVsbDtcbiAgICAgICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGF0dXNDaGFuZ2UoZmFsc2UsICdcdTk3RjNcdTU4RjBcdThBOERcdThCNThcdTMwNENcdTUwNUNcdTZCNjJcdTMwNTdcdTMwN0VcdTMwNTdcdTMwNUZcdUZGMDhcdTUxOERcdTYzQTVcdTdEOUFcdTMwNjdcdTUxOERcdTk1OEJcdTUzRUZcdTgwRkRcdUZGMDknLCAndW5rbm93bicpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0sIDI1MCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgfTtcblxuICAgICAgdGhpcy5yZWNvZ25pdGlvbiA9IHJlYztcbiAgICAgIHRoaXMuc2hvdWxkUnVuID0gdHJ1ZTtcbiAgICAgIC8vIEludm9rZSByZWMuc3RhcnQoKSBzeW5jaHJvbm91c2x5IGluc2lkZSB1c2VyIGdlc3R1cmUgYmVmb3JlIGFueSBhd2FpdFxuICAgICAgcmVjLnN0YXJ0KCk7XG4gICAgICB0aGlzLmFjdGl2ZSA9IHRydWU7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgdHJ1ZSxcbiAgICAgICAgJ1x1OTdGM1x1NThGMFx1OEE2MFx1NTUzMVx1MzBBQVx1MzBGM1x1RkYxQVx1MzAwQ1x1MzBENVx1MzBBMVx1MzBBNFx1MzBBMlx1MzAwRFx1MzAwQ1x1MzBBMlx1MzBBNFx1MzBCOVx1MzAwRFx1MzAwQ1x1MzBCNVx1MzBGM1x1MzBDMFx1MzBGQ1x1MzAwRFx1MzAwQ1x1MzBCN1x1MzBGQ1x1MzBFQlx1MzBDOVx1MzAwRCcsXG4gICAgICAgICdvaydcbiAgICAgICk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRoaXMuYWN0aXZlID0gZmFsc2U7XG4gICAgICB0aGlzLnNob3VsZFJ1biA9IGZhbHNlO1xuICAgICAgdGhpcy5yZWNvZ25pdGlvbiA9IG51bGw7XG4gICAgICBjb25zdCBlcnJOYW1lID0gZXJyIGluc3RhbmNlb2YgRXJyb3IgPyBlcnIubmFtZSA6ICcnO1xuICAgICAgaWYgKGVyck5hbWUgPT09ICdOb3RBbGxvd2VkRXJyb3InIHx8IGVyck5hbWUgPT09ICdTZWN1cml0eUVycm9yJykge1xuICAgICAgICB2b2lkIHRoaXMuZGlhZ25vc2VOb3RBbGxvd2VkKCdub3QtYWxsb3dlZCcsIGhhZEdlc3R1cmUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGF0dXNDaGFuZ2UoZmFsc2UsICdcdTk3RjNcdTU4RjBcdThBOERcdThCNThcdTMwOTJcdTk1OEJcdTU5Q0JcdTMwNjdcdTMwNERcdTMwN0VcdTMwNUJcdTMwOTNcdTMwNjdcdTMwNTdcdTMwNUYnLCAndW5rbm93bicpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZGlhZ25vc2VBdWRpb0NhcHR1cmUoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3QgZGV2cyA9IGF3YWl0IGxpc3RNZWRpYUlucHV0RGV2aWNlcygnYXVkaW9pbnB1dCcpO1xuICAgIGlmIChkZXZzLnRvdGFsID09PSAwKSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdcdTMwREVcdTMwQTRcdTMwQUZcdTY3MkFcdTY5MUNcdTUxRkFcdUZGMDhcdTMwREVcdTMwQTRcdTMwQUZcdTMwNENcdTYzQTVcdTdEOUFcdTMwNTVcdTMwOENcdTMwNjZcdTMwNDRcdTMwN0VcdTMwNUJcdTMwOTNcdUZGMDknLFxuICAgICAgICAnbm90X2ZvdW5kJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5jYWxsYmFja3Mub25TdGF0dXNDaGFuZ2UoXG4gICAgICBmYWxzZSxcbiAgICAgICdcdTMwREVcdTMwQTRcdTMwQUZcdTk3RjNcdTU4RjBcdTMwOTJcdTUzRDZcdTVGOTdcdTMwNjdcdTMwNERcdTMwN0VcdTMwNUJcdTMwOTNcdUZGMDhcdTRFRDZcdTMwQTJcdTMwRDdcdTMwRUFcdTMwNjdcdTRGN0ZcdTc1MjhcdTRFMkRcdTMwNEJcdThBMkRcdTVCOUFcdTMwOTJcdTc4QkFcdThBOERcdTMwNTdcdTMwNjZcdTMwNEZcdTMwNjBcdTMwNTVcdTMwNDRcdUZGMDknLFxuICAgICAgJ2RldmljZV9pbl91c2UnXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgZGlhZ25vc2VOb3RBbGxvd2VkKGVycm9yQ29kZTogc3RyaW5nLCBoYWRHZXN0dXJlOiBib29sZWFuKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3QgaW5JZnJhbWUgPSBpc0VtYmVkZGVkSWZyYW1lKCk7XG4gICAgaWYgKGlzRmVhdHVyZUJsb2NrZWRCeVBvbGljeSgnbWljcm9waG9uZScpKSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdcdTU3Q0JcdTMwODFcdThGQkNcdTMwN0ZcdTc0QjBcdTU4ODNcdUZGMDhpZnJhbWVcdUZGMDlcdTMwNkVcdTZBMjlcdTk2NTBcdThBMkRcdTVCOUFcdTMwNkJcdTMwODhcdTMwOEFcdTMwREVcdTMwQTRcdTMwQUZcdTMwNENcdTUyMzZcdTk2NTBcdTMwNTVcdTMwOENcdTMwNjZcdTMwNDRcdTMwN0VcdTMwNTknLFxuICAgICAgICAnaWZyYW1lX3BvbGljeV9ibG9ja2VkJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBwZXJtU3RhdGUgPSBhd2FpdCBxdWVyeVBlcm1pc3Npb25TdGF0ZSgnbWljcm9waG9uZScpO1xuICAgIGNvbnN0IGRldnMgPSBhd2FpdCBsaXN0TWVkaWFJbnB1dERldmljZXMoJ2F1ZGlvaW5wdXQnKTtcblxuICAgIC8vIElmIGdldFVzZXJNZWRpYSh7IGF1ZGlvOiB0cnVlIH0pIGlzIGF2YWlsYWJsZSBhbmQgbm90IGV4cGxpY2l0bHkgZGVuaWVkLCBwcm9iZS9wcmltZSBtaWMgcGVybWlzc2lvblxuICAgIGlmIChcbiAgICAgIHBlcm1TdGF0ZSAhPT0gJ2RlbmllZCcgJiZcbiAgICAgIG5hdmlnYXRvci5tZWRpYURldmljZXM/LmdldFVzZXJNZWRpYSAmJlxuICAgICAgKGhhZEdlc3R1cmUgfHwgaGFzQWN0aXZlVXNlckdlc3R1cmUoKSlcbiAgICApIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHByb2JlU3RyZWFtID0gYXdhaXQgbmF2aWdhdG9yLm1lZGlhRGV2aWNlcy5nZXRVc2VyTWVkaWEoeyBhdWRpbzogdHJ1ZSB9KTtcbiAgICAgICAgZm9yIChjb25zdCB0cmFjayBvZiBwcm9iZVN0cmVhbS5nZXRUcmFja3MoKSkge1xuICAgICAgICAgIHRyYWNrLnN0b3AoKTtcbiAgICAgICAgfVxuICAgICAgICAvLyBNaWMgcGVybWlzc2lvbiBhbmQgaGFyZHdhcmUgYWN0dWFsbHkgd29yayFcbiAgICAgICAgaWYgKGVycm9yQ29kZSA9PT0gJ25vdC1hbGxvd2VkJyAmJiAhdGhpcy5yZXRyaWVkQWZ0ZXJNaWNQcmltZSkge1xuICAgICAgICAgIHRoaXMucmV0cmllZEFmdGVyTWljUHJpbWUgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuc3RhcnRJbnRlcm5hbCh0cnVlKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTcGVlY2hSZWNvZ25pdGlvbiBpdHNlbGYgaXMgYmxvY2tlZCBldmVuIHRob3VnaCBtaWMgZ2V0VXNlck1lZGlhIHN1Y2NlZWRlZFxuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgICBmYWxzZSxcbiAgICAgICAgICBpbklmcmFtZVxuICAgICAgICAgICAgPyAnXHUzMERFXHUzMEE0XHUzMEFGXHU2QTI5XHU5NjUwXHUzMDZGXHU4QTMxXHU1M0VGXHU2RTA4XHUzMDdGXHUzMDY3XHUzMDU5XHUzMDRDXHUzMDAxXHU1N0NCXHUzMDgxXHU4RkJDXHUzMDdGXHU3NEIwXHU1ODgzXHUzMDY3XHU5N0YzXHU1OEYwXHU4QThEXHU4QjU4QVBJXHUzMDRDXHU1MjM2XHU5NjUwXHUzMDU1XHUzMDhDXHUzMDY2XHUzMDQ0XHUzMDdFXHUzMDU5XHVGRjA4XHUzMEFEXHUzMEZDMVx1MzAxQzRcdTMwNjdcdThBNjBcdTU1MzFcdTUzRUZcdTgwRkRcdUZGMDknXG4gICAgICAgICAgICA6ICdcdTMwREVcdTMwQTRcdTMwQUZcdTZBMjlcdTk2NTBcdTMwNkZcdThBMzFcdTUzRUZcdTZFMDhcdTMwN0ZcdTMwNjdcdTMwNTlcdTMwNENcdTMwMDFcdTMwNTNcdTMwNkVcdTMwRDZcdTMwRTlcdTMwQTZcdTMwQjZcdTMwNkVcdTk3RjNcdTU4RjBcdThBOERcdThCNThcdTMwQjVcdTMwRkNcdTMwRDNcdTMwQjlcdTMwNENcdTUyMjlcdTc1MjhcdTMwNjdcdTMwNERcdTMwN0VcdTMwNUJcdTMwOTMnLFxuICAgICAgICAgICdzZXJ2aWNlX2Jsb2NrZWQnXG4gICAgICAgICk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH0gY2F0Y2ggKGd1bUVycikge1xuICAgICAgICBjb25zdCBndW1OYW1lID0gZ3VtRXJyIGluc3RhbmNlb2YgRXJyb3IgPyBndW1FcnIubmFtZSA6ICcnO1xuICAgICAgICBpZiAoZ3VtTmFtZSA9PT0gJ05vdEZvdW5kRXJyb3InIHx8IGd1bU5hbWUgPT09ICdEZXZpY2VzTm90Rm91bmRFcnJvcicpIHtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICAgJ1x1MzBERVx1MzBBNFx1MzBBRlx1NjcyQVx1NjkxQ1x1NTFGQVx1RkYwOFx1MzBERVx1MzBBNFx1MzBBRlx1MzA0Q1x1NjNBNVx1N0Q5QVx1MzA1NVx1MzA4Q1x1MzA2Nlx1MzA0NFx1MzA3RVx1MzA1Qlx1MzA5M1x1RkYwOScsXG4gICAgICAgICAgICAnbm90X2ZvdW5kJ1xuICAgICAgICAgICk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChndW1OYW1lID09PSAnTm90UmVhZGFibGVFcnJvcicgfHwgZ3VtTmFtZSA9PT0gJ1RyYWNrU3RhcnRFcnJvcicpIHtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICAgJ1x1MzBERVx1MzBBNFx1MzBBRlx1MzA0Q1x1NEVENlx1MzA2RVx1MzBBMlx1MzBEN1x1MzBFQVx1MzA4NFx1MzBCRlx1MzBENlx1MzA2N1x1NEY3Rlx1NzUyOFx1NEUyRFx1MzA2N1x1MzA1OScsXG4gICAgICAgICAgICAnZGV2aWNlX2luX3VzZSdcbiAgICAgICAgICApO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAocGVybVN0YXRlID09PSAnZ3JhbnRlZCcgJiYgaW5JZnJhbWUpIHtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgICAgIGZhbHNlLFxuICAgICAgICAgICAgJ0Nocm9tZVx1NkEyOVx1OTY1MFx1MzA2Rlx1OEEzMVx1NTNFRlx1NkUwOFx1MzA3Rlx1MzA2N1x1MzA1OVx1MzA0Q1x1MzAwMVx1NTdDQlx1MzA4MVx1OEZCQ1x1MzA3Rlx1NzRCMFx1NTg4M1x1RkYwOGlmcmFtZVx1RkYwOVx1MzA2N1x1MzBERVx1MzBBNFx1MzBBRlx1MzA0Q1x1NTIzNlx1OTY1MFx1MzA1NVx1MzA4Q1x1MzA2Nlx1MzA0NFx1MzA3RVx1MzA1OScsXG4gICAgICAgICAgICAnaWZyYW1lX3BvbGljeV9ibG9ja2VkJ1xuICAgICAgICAgICk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwZXJtU3RhdGUgPT09ICdncmFudGVkJykge1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhdHVzQ2hhbmdlKFxuICAgICAgICAgICAgZmFsc2UsXG4gICAgICAgICAgICAnQ2hyb21lXHUzMDZGXHU4QTMxXHU1M0VGXHU2RTA4XHUzMDdGXHUzMDY3XHUzMDU5XHUzMDRDXHUzMDAxT1NcdTUwNzRcdTMwNkVcdTMwRDdcdTMwRTlcdTMwQTRcdTMwRDBcdTMwQjdcdTMwRkNcdThBMkRcdTVCOUFcdTMwNjdcdTMwREVcdTMwQTRcdTMwQUZcdTMwNENcdTMwRDZcdTMwRURcdTMwQzNcdTMwQUZcdTMwNTVcdTMwOENcdTMwNjZcdTMwNDRcdTMwN0VcdTMwNTknLFxuICAgICAgICAgICAgJ3Blcm1pc3Npb25fZGVuaWVkJ1xuICAgICAgICAgICk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGRldnMudG90YWwgPT09IDApIHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhdHVzQ2hhbmdlKFxuICAgICAgICBmYWxzZSxcbiAgICAgICAgJ1x1MzBERVx1MzBBNFx1MzBBRlx1NjcyQVx1NjkxQ1x1NTFGQVx1RkYwOFx1MzBERVx1MzBBNFx1MzBBRlx1MzA0Q1x1NjNBNVx1N0Q5QVx1MzA1NVx1MzA4Q1x1MzA2Nlx1MzA0NFx1MzA3RVx1MzA1Qlx1MzA5M1x1RkYwOScsXG4gICAgICAgICdub3RfZm91bmQnXG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICghaGFkR2VzdHVyZSAmJiBwZXJtU3RhdGUgPT09ICdwcm9tcHQnKSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdcdTMwMENcdTMwQUJcdTMwRTFcdTMwRTlcdTMwRkJcdTMwREVcdTMwQTRcdTMwQUZcdTMwOTJcdTUxOERcdTYzQTVcdTdEOUFcdTMwMERcdTMwRENcdTMwQkZcdTMwRjNcdTMwOTJcdTYyQkNcdTMwNTdcdTMwNjZcdTMwREVcdTMwQTRcdTMwQUZcdTMwOTJcdThBMzFcdTUzRUZcdTMwNTdcdTMwNjZcdTMwNEZcdTMwNjBcdTMwNTVcdTMwNDQnLFxuICAgICAgICAnZ2VzdHVyZV9yZXF1aXJlZCdcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKGluSWZyYW1lKSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdcdTMwREVcdTMwQTRcdTMwQUZcdTZBMjlcdTk2NTBcdTMwNkFcdTMwNTdcdTMwMDFcdTMwN0VcdTMwNUZcdTMwNkZcdTU3Q0JcdTMwODFcdThGQkNcdTMwN0ZcdTc0QjBcdTU4ODNcdUZGMDhpZnJhbWVcdUZGMDlcdTMwNjdcdTUyMzZcdTk2NTBcdTMwNTVcdTMwOENcdTMwNjZcdTMwNDRcdTMwN0VcdTMwNTknLFxuICAgICAgICAnaWZyYW1lX3BvbGljeV9ibG9ja2VkJ1xuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShcbiAgICAgIGZhbHNlLFxuICAgICAgJ1x1MzBERVx1MzBBNFx1MzBBRlx1MzA2RVx1NkEyOVx1OTY1MFx1MzA0Q1x1MzA0Mlx1MzA4QVx1MzA3RVx1MzA1Qlx1MzA5M1x1MzAwMkNocm9tZVx1OEEyRFx1NUI5QVx1MzA2N1x1OEEzMVx1NTNFRlx1NUY4Q1x1MzAwQ1x1NTE4RFx1NjNBNVx1N0Q5QVx1MzAwRFx1MzA5Mlx1NjJCQ1x1MzA1N1x1MzA2Nlx1MzA0Rlx1MzA2MFx1MzA1NVx1MzA0NCcsXG4gICAgICAncGVybWlzc2lvbl9kZW5pZWQnXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBzdG9wKCk6IHZvaWQge1xuICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5yZXN0YXJ0VGltZXIpO1xuICAgIHRoaXMuc2hvdWxkUnVuID0gZmFsc2U7XG4gICAgdGhpcy5hY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLmNvbnN1bWVkUmVzdWx0TGVuLmNsZWFyKCk7XG4gICAgY29uc3QgcmVjID0gdGhpcy5yZWNvZ25pdGlvbjtcbiAgICB0aGlzLnJlY29nbml0aW9uID0gbnVsbDtcbiAgICBpZiAocmVjKSB7XG4gICAgICB0cnkge1xuICAgICAgICByZWMuc3RvcCgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXR1c0NoYW5nZShmYWxzZSwgJ1x1OTdGM1x1NThGMFx1OEE2MFx1NTUzMVx1MzBBQVx1MzBENScsICdvaycpO1xuICB9XG5cbiAgLyoqXG4gICAqIFB1YmxpYyBoZWxwZXIgZm9yIG1hdGNoaW5nIGFuZCBkaXNwYXRjaGluZyBhIHRyYW5zY3JpcHQgc3RyaW5nXG4gICAqIChhbHNvIHVzZWZ1bCBmb3IgZGV0ZXJtaW5pc3RpYyB0ZXN0aW5nIHdpdGhvdXQgbGl2ZSBtaWNyb3Bob25lKS5cbiAgICovXG4gIHB1YmxpYyBwcm9jZXNzVHJhbnNjcmlwdCh0cmFuc2NyaXB0OiBzdHJpbmcsIGlzRmluYWwgPSB0cnVlKTogU3BlbGxJZCB8IG51bGwge1xuICAgIGNvbnN0IHRleHQgPSB0cmFuc2NyaXB0LnRyaW0oKTtcbiAgICBpZiAoIXRleHQpIHJldHVybiBudWxsO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uVHJhbnNjcmlwdCh0ZXh0KTtcbiAgICBjb25zdCBtYXRjaGVkID0gdGhpcy5tYXRjaFNwZWxsKHRleHQpO1xuICAgIGlmIChtYXRjaGVkKSB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNwZWxsSGVhcmQobWF0Y2hlZCwgdGV4dCwgaXNGaW5hbCk7XG4gICAgfVxuICAgIHJldHVybiBtYXRjaGVkO1xuICB9XG5cbiAgcHVibGljIG1hdGNoU3BlbGwodHJhbnNjcmlwdDogc3RyaW5nKTogU3BlbGxJZCB8IG51bGwge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWQgPSB0aGlzLm5vcm1hbGl6ZUphcGFuZXNlKHRyYW5zY3JpcHQpO1xuICAgIGlmICghbm9ybWFsaXplZCkgcmV0dXJuIG51bGw7XG4gICAgZm9yIChjb25zdCBpZCBvZiBTUEVMTF9PUkRFUikge1xuICAgICAgY29uc3QgY2ZnID0gU1BFTExTW2lkXTtcbiAgICAgIGZvciAoY29uc3Qga3cgb2YgY2ZnLmtleXdvcmRzKSB7XG4gICAgICAgIGlmIChub3JtYWxpemVkLmluY2x1ZGVzKHRoaXMubm9ybWFsaXplSmFwYW5lc2Uoa3cpKSkge1xuICAgICAgICAgIHJldHVybiBpZDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgbm9ybWFsaXplSmFwYW5lc2UoaW5wdXQ6IHN0cmluZyk6IHN0cmluZyB7XG4gICAgLy8gQ29udmVydCBmdWxsLXdpZHRoIEthdGFrYW5hIChcdTMwQTEtXHUzMEY2KSB0byBIaXJhZ2FuYSAoXHUzMDQxLVx1MzA5NiksIG5vcm1hbGl6ZSBcdTMwRjQvXHUzMDk0IHZhcmlhbnRzLCBzdHJpcCBzcGFjZXMgJiBwdW5jdHVhdGlvblxuICAgIGxldCBvdXQgPSAnJztcbiAgICBjb25zdCBsb3dlciA9IGlucHV0LnRvTG93ZXJDYXNlKCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsb3dlci5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgY29kZSA9IGxvd2VyLmNoYXJDb2RlQXQoaSk7XG4gICAgICBpZiAoY29kZSA+PSAweDMwYTEgJiYgY29kZSA8PSAweDMwZjYpIHtcbiAgICAgICAgb3V0ICs9IFN0cmluZy5mcm9tQ2hhckNvZGUoY29kZSAtIDB4NjApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgb3V0ICs9IGxvd2VyW2ldO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gb3V0XG4gICAgICAucmVwbGFjZSgvXHUzMDk0XHUzMDQ3L2csICdcdTMwNzknKVxuICAgICAgLnJlcGxhY2UoL1x1MzA5NFx1MzA0MS9nLCAnXHUzMDcwJylcbiAgICAgIC5yZXBsYWNlKC9cdTMwOTRcdTMwNDMvZywgJ1x1MzA3MycpXG4gICAgICAucmVwbGFjZSgvXHUzMDk0XHUzMDQ5L2csICdcdTMwN0MnKVxuICAgICAgLnJlcGxhY2UoL1x1MzA5NC9nLCAnXHUzMDc2JylcbiAgICAgIC5yZXBsYWNlKC9bXFxzXHUzMDAxXHUzMDAyLC4hXHVGRjAxP1x1RkYxRlx1MzBGQlxcLV0vZywgJycpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgRHVlbEdhbWUgfSBmcm9tICcuL2dhbWUnO1xuaW1wb3J0IHtcbiAgTWVkaWFDaGVja1Jlc3VsdCxcbiAgaXNGZWF0dXJlQmxvY2tlZEJ5UG9saWN5LFxufSBmcm9tICcuL3N5c3RlbXMvbWVkaWFQZXJtaXNzaW9ucyc7XG5pbXBvcnQge1xuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgU1BFTExfT1JERVIsXG4gIFNQRUxMUyxcbiAgU3BlbGxJZCxcbiAgV0FORF9NQVJLRVJfTU9ERVMsXG4gIFdhbmRNYXJrZXJNb2RlLFxufSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gYnlJZDxUIGV4dGVuZHMgSFRNTEVsZW1lbnQ+KGlkOiBzdHJpbmcpOiBUIHtcbiAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7XG4gIGlmICghZWwpIHRocm93IG5ldyBFcnJvcihgTWlzc2luZyByZXF1aXJlZCBlbGVtZW50ICMke2lkfWApO1xuICByZXR1cm4gZWwgYXMgVDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBjYW52YXMgPSBieUlkPEhUTUxDYW52YXNFbGVtZW50PignZ2FtZS1jYW52YXMnKTtcbiAgY29uc3QgdmlkZW8gPSBieUlkPEhUTUxWaWRlb0VsZW1lbnQ+KCd3ZWJjYW0tdmlkZW8nKTtcbiAgY29uc3QgaHVkID0gYnlJZDxIVE1MRGl2RWxlbWVudD4oJ2h1ZCcpO1xuICBjb25zdCByZXRpY2xlID0gYnlJZDxIVE1MRGl2RWxlbWVudD4oJ3JldGljbGUnKTtcbiAgY29uc3Qgc2NyZWVuRnggPSBieUlkPEhUTUxEaXZFbGVtZW50Pignc2NyZWVuLWZ4Jyk7XG5cbiAgY29uc3QgaHBUZXh0ID0gYnlJZDxIVE1MU3BhbkVsZW1lbnQ+KCdocC10ZXh0Jyk7XG4gIGNvbnN0IGhwRmlsbCA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCdocC1maWxsJyk7XG4gIGNvbnN0IHNjb3JlVmFsID0gYnlJZDxIVE1MU3BhbkVsZW1lbnQ+KCdzY29yZS12YWwnKTtcbiAgY29uc3QgY29tYm9WYWwgPSBieUlkPEhUTUxTcGFuRWxlbWVudD4oJ2NvbWJvLXZhbCcpO1xuICBjb25zdCB3YXZlQmFkZ2UgPSBieUlkPEhUTUxEaXZFbGVtZW50Pignd2F2ZS1iYWRnZScpO1xuICBjb25zdCB2b2ljZUJhbm5lciA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCd2b2ljZS1iYW5uZXInKTtcbiAgY29uc3QgaW5jb21pbmdBbGVydCA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCdpbmNvbWluZy1hbGVydCcpO1xuICBjb25zdCBjYWxsb3V0ID0gYnlJZDxIVE1MRGl2RWxlbWVudD4oJ2NhbGxvdXQnKTtcbiAgY29uc3QgbW9kZUhpbnQgPSBieUlkPEhUTUxEaXZFbGVtZW50PignbW9kZS1oaW50Jyk7XG5cbiAgY29uc3QgbWVkaWFBbGVydCA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCdtZWRpYS1hbGVydCcpO1xuICBjb25zdCBtZWRpYUFsZXJ0VGV4dCA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCdtZWRpYS1hbGVydC10ZXh0Jyk7XG4gIGNvbnN0IGJ0blJlY29ubmVjdCA9IGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tcmVjb25uZWN0Jyk7XG4gIGNvbnN0IGJ0bkRpc21pc3NBbGVydCA9IGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tZGlzbWlzcy1hbGVydCcpO1xuXG4gIGNvbnN0IGJ0bkNhbSA9IGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tY2FtJyk7XG4gIGNvbnN0IGJ0bk1pYyA9IGJ5SWQ8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdidG4tbWljJyk7XG4gIGNvbnN0IGJ0bk11dGUgPSBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYnRuLW11dGUnKTtcbiAgY29uc3QgbWFya2VyUGFuZWwgPSBieUlkPEhUTUxEaXZFbGVtZW50PignbWFya2VyLXBhbmVsJyk7XG4gIGNvbnN0IG1hcmtlclN0YXR1cyA9IGJ5SWQ8SFRNTFNwYW5FbGVtZW50PignbWFya2VyLXN0YXR1cycpO1xuICBjb25zdCBtYXJrZXJCdXR0b25zID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLm1hcmtlci1idG4nKSk7XG5cbiAgY29uc3QgdGl0bGVTY3JlZW4gPSBieUlkPEhUTUxEaXZFbGVtZW50PigndGl0bGUtc2NyZWVuJyk7XG4gIGNvbnN0IGJ0blN0YXJ0ID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1zdGFydCcpO1xuICBjb25zdCBidG5TdGFydEFSID0gYnlJZDxIVE1MQnV0dG9uRWxlbWVudD4oJ2J0bi1zdGFydC1hcicpO1xuICBjb25zdCB0aXRsZVBvbGljeU5vdGUgPSBieUlkPEhUTUxEaXZFbGVtZW50PigndGl0bGUtcG9saWN5LW5vdGUnKTtcblxuICBjb25zdCBlbmRTY3JlZW4gPSBieUlkPEhUTUxEaXZFbGVtZW50PignZW5kLXNjcmVlbicpO1xuICBjb25zdCBlbmRTdWJ0aXRsZSA9IGJ5SWQ8SFRNTERpdkVsZW1lbnQ+KCdlbmQtc3VidGl0bGUnKTtcbiAgY29uc3QgZW5kVGl0bGUgPSBieUlkPEhUTUxIZWFkaW5nRWxlbWVudD4oJ2VuZC10aXRsZScpO1xuICBjb25zdCBlbmREZXNjID0gYnlJZDxIVE1MUGFyYWdyYXBoRWxlbWVudD4oJ2VuZC1kZXNjJyk7XG4gIGNvbnN0IGZpbmFsU2NvcmUgPSBieUlkPEhUTUxFbGVtZW50PignZmluYWwtc2NvcmUnKTtcbiAgY29uc3QgZmluYWxXYXZlID0gYnlJZDxIVE1MRWxlbWVudD4oJ2ZpbmFsLXdhdmUnKTtcbiAgY29uc3QgYmVzdFNjb3JlID0gYnlJZDxIVE1MRWxlbWVudD4oJ2Jlc3Qtc2NvcmUnKTtcbiAgY29uc3QgYnRuUmV0cnkgPSBieUlkPEhUTUxCdXR0b25FbGVtZW50PignYnRuLXJldHJ5Jyk7XG5cbiAgY29uc3Qgc3BlbGxCdXR0b25zID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnNwZWxsLWJ0bicpKTtcblxuICAvLyBQYXNzaXZlIHJlYWQtb25seSBwb2xpY3kgY2hlY2sgKG5ldmVyIHRyaWdnZXJzIHBlcm1pc3Npb24gcHJvbXB0cyB3aXRob3V0IHVzZXIgZ2VzdHVyZSlcbiAgY29uc3QgY2FtQmxvY2tlZCA9IGlzRmVhdHVyZUJsb2NrZWRCeVBvbGljeSgnY2FtZXJhJyk7XG4gIGNvbnN0IG1pY0Jsb2NrZWQgPSBpc0ZlYXR1cmVCbG9ja2VkQnlQb2xpY3koJ21pY3JvcGhvbmUnKTtcbiAgaWYgKCF3aW5kb3cuaXNTZWN1cmVDb250ZXh0KSB7XG4gICAgdGl0bGVQb2xpY3lOb3RlLnRleHRDb250ZW50ID1cbiAgICAgICdcdTIwM0IgSFRUUFNcdTc0QjBcdTU4ODNcdTMwNjdcdTMwNkZcdTMwNkFcdTMwNDRcdTMwNUZcdTMwODFcdTMwQUJcdTMwRTFcdTMwRTlcdTMwRkJcdTk3RjNcdTU4RjBcdTZBNUZcdTgwRkRcdTMwNkZcdTUyMzZcdTk2NTBcdTMwNTVcdTMwOENcdTMwNjZcdTMwNDRcdTMwN0VcdTMwNTlcdUZGMDhcdTMwREVcdTMwQTZcdTMwQjlcdTMwRkJcdTMwQkZcdTMwQzNcdTMwQzFcdTMwRkJcdTMwQURcdTMwRkNcdTY0Q0RcdTRGNUNcdTMwNjdcdTMwRDdcdTMwRUNcdTMwQTRcdTUzRUZcdTgwRkRcdUZGMDknO1xuICAgIHRpdGxlUG9saWN5Tm90ZS5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH0gZWxzZSBpZiAoY2FtQmxvY2tlZCB8fCBtaWNCbG9ja2VkKSB7XG4gICAgY29uc3QgcGFydHM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKGNhbUJsb2NrZWQpIHBhcnRzLnB1c2goJ1x1MzBBQlx1MzBFMVx1MzBFOScpO1xuICAgIGlmIChtaWNCbG9ja2VkKSBwYXJ0cy5wdXNoKCdcdTMwREVcdTMwQTRcdTMwQUYnKTtcbiAgICB0aXRsZVBvbGljeU5vdGUudGV4dENvbnRlbnQgPSBgXHUyMDNCIFx1NzNGRVx1NTcyOFx1MzA2RVx1NTdDQlx1MzA4MVx1OEZCQ1x1MzA3Rlx1NzRCMFx1NTg4M1x1RkYwOGlmcmFtZVx1RkYwOVx1MzA2RVx1NkEyOVx1OTY1MFx1OEEyRFx1NUI5QVx1MzA2Qlx1MzA4OFx1MzA4QSR7cGFydHMuam9pbignXHUzMEZCJyl9XHUzMDRDXHU1MjM2XHU5NjUwXHUzMDU1XHUzMDhDXHUzMDY2XHUzMDQ0XHUzMDdFXHUzMDU5XHUzMDAyXHU1MjI1XHUzMEJGXHUzMEQ2XHUzMDY3XHU5NThCXHUzMDRGXHUzMDRCXHUzMDAxXHUzMDBDXHU2QzdBXHU5NUQ4XHUzMDkyXHU5NThCXHU1OUNCXHUzMDBEXHUzMDRCXHUzMDg5XHUzMERFXHUzMEE2XHUzMEI5XHUzMEZCXHUzMEJGXHUzMEMzXHUzMEMxXHUzMEZCXHUzMEFEXHUzMEZDXHU2NENEXHU0RjVDXHUzMDY3XHU5MDRBXHUzMDc5XHUzMDdFXHUzMDU5XHUzMDAyYDtcbiAgICB0aXRsZVBvbGljeU5vdGUuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICB9XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBEdWVsR2FtZShjYW52YXMsIHZpZGVvKTtcblxuICBsZXQgY2FsbG91dFRpbWVyID0gMDtcbiAgbGV0IHZvaWNlVGltZXIgPSAwO1xuICBsZXQgZnhUaW1lciA9IDA7XG5cbiAgZ2FtZS5vbignc3RhdGUnLCAoczogR2FtZVN0YXRlU25hcHNob3QpID0+IHtcbiAgICBjb25zdCBwbGF5aW5nID0gcy5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICBodWQuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHBsYXlpbmcpO1xuICAgIHJldGljbGUuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHBsYXlpbmcpO1xuICAgIHJldGljbGUuY2xhc3NMaXN0LnRvZ2dsZSgnd2FuZC1sb2NrZWQnLCBzLnRyYWNraW5nQWN0aXZlICYmIHMubWFya2VyRGV0ZWN0ZWQpO1xuICAgIHJldGljbGUuY2xhc3NMaXN0LnRvZ2dsZSgncHJpbWVkJywgQm9vbGVhbihzLnByaW1lZFNwZWxsKSk7XG4gICAgcmV0aWNsZS5zdHlsZS5zZXRQcm9wZXJ0eShcbiAgICAgICctLXJldGljbGUtY29sb3InLFxuICAgICAgU1BFTExTW3MucHJpbWVkU3BlbGwgPz8gcy5zZWxlY3RlZFNwZWxsXS5jc3NDb2xvclxuICAgICk7XG5cbiAgICB0aXRsZVNjcmVlbi5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzLnNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgZW5kU2NyZWVuLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHMuc2NyZWVuICE9PSAnZ2FtZW92ZXInICYmIHMuc2NyZWVuICE9PSAndmljdG9yeScpO1xuXG4gICAgaHBUZXh0LnRleHRDb250ZW50ID0gYCR7TWF0aC5jZWlsKHMuaHApfSAvICR7cy5tYXhIcH1gO1xuICAgIGhwRmlsbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWF4KDAsIChzLmhwIC8gcy5tYXhIcCkgKiAxMDApfSVgO1xuICAgIHNjb3JlVmFsLnRleHRDb250ZW50ID0gU3RyaW5nKHMuc2NvcmUpO1xuICAgIGNvbWJvVmFsLnRleHRDb250ZW50ID0gU3RyaW5nKHMuY29tYm8pO1xuXG4gICAgYnRuQ2FtLnRleHRDb250ZW50ID0gcy5jYW1lcmFBY3RpdmUgPyAnXHVEODNEXHVEQ0Y3IEFSXHUzMEFCXHUzMEUxXHUzMEU5OiBcdTMwQUFcdTMwRjMnIDogJ1x1RDgzRFx1RENGNyBBUlx1MzBBQlx1MzBFMVx1MzBFOTogXHUzMEFBXHUzMEQ1JztcbiAgICBidG5DYW0uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgcy5jYW1lcmFBY3RpdmUpO1xuXG4gICAgYnRuTWljLnRleHRDb250ZW50ID0gcy52b2ljZUFjdGl2ZSA/ICdcdUQ4M0NcdURGOTlcdUZFMEYgXHU5N0YzXHU1OEYwXHU4QTYwXHU1NTMxOiBcdTMwQUFcdTMwRjMnIDogJ1x1RDgzQ1x1REY5OVx1RkUwRiBcdTk3RjNcdTU4RjBcdThBNjBcdTU1MzE6IFx1MzBBQVx1MzBENSc7XG4gICAgYnRuTWljLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHMudm9pY2VBY3RpdmUpO1xuXG4gICAgLy8gTWFya2VyIGNhbGlicmF0aW9uIGJhciAoc2hvd24gd2hlbmV2ZXIgd2FuZCB0cmFja2luZyBpcyBhY3RpdmUsIGV2ZW4gaWYgQVIgb3ZlcmxheSBpcyBvZmYpXG4gICAgbWFya2VyUGFuZWwuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHMudHJhY2tpbmdBY3RpdmUpO1xuICAgIG1hcmtlclN0YXR1cy50ZXh0Q29udGVudCA9IHMubWFya2VyRGV0ZWN0ZWQgPyAnXHUyNUNGIFx1Njc1Nlx1NTE0OFx1NjM1NVx1NjM0OVx1NEUyRCcgOiAnXHUyNUNCIFx1MzBERVx1MzBGQ1x1MzBBQlx1MzBGQ1x1NjNBMlx1N0QyMlx1NEUyRCc7XG4gICAgbWFya2VyU3RhdHVzLmNsYXNzTGlzdC50b2dnbGUoJ2xvY2tlZCcsIHMubWFya2VyRGV0ZWN0ZWQpO1xuICAgIGZvciAoY29uc3QgbUJ0biBvZiBtYXJrZXJCdXR0b25zKSB7XG4gICAgICBtQnRuLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgbUJ0bi5kYXRhc2V0Lm1hcmtlciA9PT0gcy5tYXJrZXJNb2RlKTtcbiAgICB9XG5cbiAgICBpZiAocy5wcmltZWRTcGVsbCkge1xuICAgICAgbW9kZUhpbnQudGV4dENvbnRlbnQgPSBgXHUyNzI4XHUzMDBDJHtTUEVMTFNbcy5wcmltZWRTcGVsbF0ubmFtZUphfVx1MzAwRFx1OEE2MFx1NTUzMVx1MzBDMVx1MzBFM1x1MzBGQ1x1MzBCOFx1NEUyRFx1RkYwMSBcdTY3NTZcdTMwOTJcdTRFMEFcdTMwNEJcdTMwODlcdTRFMEJcdTMwNzhcdTYzMkZcdTMwNjNcdTMwNjZcdTc2N0FcdTUyRDVcdUZGMDFgO1xuICAgIH0gZWxzZSBpZiAocy50cmFja2luZ0FjdGl2ZSkge1xuICAgICAgaWYgKHMudm9pY2VBY3RpdmUpIHtcbiAgICAgICAgbW9kZUhpbnQudGV4dENvbnRlbnQgPSBzLm1hcmtlckRldGVjdGVkXG4gICAgICAgICAgPyAnXHU1NDZBXHU2NTg3XHUzMDkyXHU1NTMxXHUzMDQ4XHUzMDY2XHU2NzU2XHUzMDkyXHU0RTBBXHUzMDRCXHUzMDg5XHU0RTBCXHUzMDc4XHU2MzJGXHUzMDhCXHUzMDY4XHU3NjdBXHU1MkQ1XHVGRjAxXHVGRjA4XHUzMEQ1XHUzMEExXHUzMEE0XHUzMEEyIC8gXHUzMEEyXHUzMEE0XHUzMEI5IC8gXHUzMEI1XHUzMEYzXHUzMEMwXHUzMEZDIC8gXHUzMEI3XHUzMEZDXHUzMEVCXHUzMEM5XHVGRjA5J1xuICAgICAgICAgIDogYFx1Njc1Nlx1MzA2RVx1NTE0OFx1MzA2RSR7V0FORF9NQVJLRVJfTU9ERVNbcy5tYXJrZXJNb2RlXS5sYWJlbEphfVx1MzA5Mlx1MzBBQlx1MzBFMVx1MzBFOVx1MzA2Qlx1NTQxMVx1MzA1MVx1MzA2Nlx1NzE2N1x1NkU5Nlx1NjRDRFx1NEY1Q1x1RkYwOFx1NTQ2QVx1NjU4N1x1OEE2MFx1NTUzMVx1RkYwQlx1Njc1Nlx1MzA5Mlx1NEUwQlx1NjMyRlx1MzA4QVx1MzA2N1x1NzY3QVx1NTJENVx1RkYwOWA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBtb2RlSGludC50ZXh0Q29udGVudCA9XG4gICAgICAgICAgJ1x1OTdGM1x1NThGMFx1OEE2MFx1NTUzMVx1MzA5Mlx1MzBBQVx1MzBGM1x1MzA2Qlx1MzA1N1x1MzA2Nlx1MzAwQ1x1NTQ2QVx1NjU4N1x1OEE2MFx1NTUzMVx1RkYwQlx1Njc1Nlx1MzA5Mlx1NEUwQlx1NjMyRlx1MzA4QVx1MzAwRFx1MzA2N1x1NzY3QVx1NTJENSBcdTMwRkIgXHUzMDdFXHUzMDVGXHUzMDZGXHUzMEFGXHUzMEVBXHUzMEMzXHUzMEFGIC8gWzFcdTMwMUM0XSBcdTMwNjdcdTc2N0FcdTUyRDUnO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBtb2RlSGludC50ZXh0Q29udGVudCA9XG4gICAgICAgICdcdTc1M0JcdTk3NjJcdTMwQUZcdTMwRUFcdTMwQzNcdTMwQUZcdTMwRkJcdTMwQzlcdTMwRTlcdTMwQzNcdTMwQjBcdTMwNjdcdTY3NTZcdTMwOTJcdTYzMkZcdTMwNjNcdTMwNjZcdThBNjBcdTU1MzEgXHUzMEZCIFsxXHUzMDFDNF0gXHU1NDZBXHU2NTg3XHU1MjA3XHU2NkZGIC8gW1NwYWNlXSBcdTc2N0FcdTUyRDUnO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgYnRuIG9mIHNwZWxsQnV0dG9ucykge1xuICAgICAgY29uc3QgaWQgPSBidG4uZGF0YXNldC5zcGVsbCBhcyBTcGVsbElkO1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgaWQgPT09IHMuc2VsZWN0ZWRTcGVsbCk7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgncHJpbWVkJywgaWQgPT09IHMucHJpbWVkU3BlbGwpO1xuICAgIH1cblxuICAgIGlmIChzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyB8fCBzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICBjb25zdCB3b24gPSBzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknO1xuICAgICAgZW5kU3VidGl0bGUudGV4dENvbnRlbnQgPSB3b24gPyAnU0FOQ1RVTSBERUZFTkRFRCcgOiAnRFVFTCBERUZFQVRFRCc7XG4gICAgICBlbmRUaXRsZS50ZXh0Q29udGVudCA9IHdvbiA/ICdcdTk2MzJcdTg4NUJcdTYyMTBcdTUyOUZcdUZGMDEnIDogJ1x1NTI5Qlx1NUMzRFx1MzA0RFx1MzA1Rlx1MjAyNic7XG4gICAgICBlbmREZXNjLnRleHRDb250ZW50ID0gd29uXG4gICAgICAgID8gJ1x1MzA1OVx1MzA3OVx1MzA2Nlx1MzA2RVx1OUI1NFx1NUMwRVx1NjlDQlx1N0JDOVx1NzI2OVx1MzA5Mlx1NjQ4M1x1OTAwMFx1MzA1N1x1MzAwMVx1NTNFNFx1NEVFM1x1NjZGOFx1NUVBQlx1MzA5Mlx1NUI4OFx1MzA4QVx1NjI5Q1x1MzA0RFx1MzA3RVx1MzA1N1x1MzA1Rlx1RkYwMSdcbiAgICAgICAgOiAnXHU5QjU0XHU1QzBFXHU2OUNCXHU3QkM5XHU3MjY5XHUzMDZFXHU3MzFCXHU2NTNCXHUzMDZCXHU2NTU3XHUzMDhDXHUzMDdFXHUzMDU3XHUzMDVGXHUzMDAyXHUzMEEyXHUzMEE0XHUzMEI5XHUzMDY4XHUzMEI3XHUzMEZDXHUzMEVCXHUzMEM5XHUzMDkyXHU5OUM2XHU0RjdGXHUzMDU3XHUzMDY2XHU1MThEXHU2MzExXHU2MjI2XHUzMDU3XHUzMDg4XHUzMDQ2XHVGRjAxJztcbiAgICAgIGZpbmFsU2NvcmUudGV4dENvbnRlbnQgPSBTdHJpbmcocy5zY29yZSk7XG4gICAgICBmaW5hbFdhdmUudGV4dENvbnRlbnQgPSBgJHtzLndhdmV9IC8gJHtzLm1heFdhdmVzfWA7XG4gICAgICBiZXN0U2NvcmUudGV4dENvbnRlbnQgPSBTdHJpbmcocy5oaWdoU2NvcmUpO1xuICAgIH1cbiAgfSk7XG5cbiAgZ2FtZS5vbihcbiAgICAnbWVkaWFEaWFnbm9zdGljcycsXG4gICAgKGRpYWc6IHsgY2FtZXJhOiBNZWRpYUNoZWNrUmVzdWx0IHwgbnVsbDsgdm9pY2U6IE1lZGlhQ2hlY2tSZXN1bHQgfCBudWxsIH0pID0+IHtcbiAgICAgIGNvbnN0IGxpbmVzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgaWYgKGRpYWcuY2FtZXJhICYmICFkaWFnLmNhbWVyYS5vaykge1xuICAgICAgICBsaW5lcy5wdXNoKGBcdUQ4M0RcdURDRjcgJHtkaWFnLmNhbWVyYS5tZXNzYWdlSmF9YCk7XG4gICAgICB9XG4gICAgICBpZiAoZGlhZy52b2ljZSAmJiAhZGlhZy52b2ljZS5vaykge1xuICAgICAgICBsaW5lcy5wdXNoKGBcdUQ4M0NcdURGOTlcdUZFMEYgJHtkaWFnLnZvaWNlLm1lc3NhZ2VKYX1gKTtcbiAgICAgIH1cbiAgICAgIG1lZGlhQWxlcnRUZXh0LnRleHRDb250ZW50ID0gJyc7XG4gICAgICBpZiAobGluZXMubGVuZ3RoID4gMCkge1xuICAgICAgICBmb3IgKGNvbnN0IGxpbmUgb2YgbGluZXMpIHtcbiAgICAgICAgICBjb25zdCByb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgICByb3cudGV4dENvbnRlbnQgPSBsaW5lO1xuICAgICAgICAgIG1lZGlhQWxlcnRUZXh0LmFwcGVuZENoaWxkKHJvdyk7XG4gICAgICAgIH1cbiAgICAgICAgbWVkaWFBbGVydC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBtZWRpYUFsZXJ0LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIH1cbiAgICB9XG4gICk7XG5cbiAgZ2FtZS5vbignd2F2ZUJhbm5lcicsICh0aXRsZTogc3RyaW5nKSA9PiB7XG4gICAgd2F2ZUJhZGdlLnRleHRDb250ZW50ID0gdGl0bGU7XG4gIH0pO1xuXG4gIGdhbWUub24oJ2luY29taW5nQWxlcnQnLCAoc2hvdzogYm9vbGVhbikgPT4ge1xuICAgIGluY29taW5nQWxlcnQuY2xhc3NMaXN0LnRvZ2dsZSgnc2hvdycsIHNob3cpO1xuICB9KTtcblxuICBnYW1lLm9uKCdjYWxsb3V0JywgKHRleHQ6IHN0cmluZywgY29sb3IgPSAnI2U2YzI3OCcpID0+IHtcbiAgICBjYWxsb3V0LnRleHRDb250ZW50ID0gdGV4dDtcbiAgICBjYWxsb3V0LnN0eWxlLmNvbG9yID0gY29sb3I7XG4gICAgY2FsbG91dC5jbGFzc0xpc3QuYWRkKCdzaG93Jyk7XG4gICAgd2luZG93LmNsZWFyVGltZW91dChjYWxsb3V0VGltZXIpO1xuICAgIGNhbGxvdXRUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGNhbGxvdXQuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgIH0sIDExNTApO1xuICB9KTtcblxuICBnYW1lLm9uKCd2b2ljZVRleHQnLCAodGV4dDogc3RyaW5nKSA9PiB7XG4gICAgdm9pY2VCYW5uZXIudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIHZvaWNlQmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Nob3cnKTtcbiAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHZvaWNlVGltZXIpO1xuICAgIHZvaWNlVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB2b2ljZUJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdzaG93Jyk7XG4gICAgfSwgMjYwMCk7XG4gIH0pO1xuXG4gIGdhbWUub24oJ3ZvaWNlU3RhdHVzJywgKF9hY3RpdmU6IGJvb2xlYW4sIG1lc3NhZ2U6IHN0cmluZykgPT4ge1xuICAgIHZvaWNlQmFubmVyLnRleHRDb250ZW50ID0gbWVzc2FnZTtcbiAgICB2b2ljZUJhbm5lci5jbGFzc0xpc3QuYWRkKCdzaG93Jyk7XG4gICAgd2luZG93LmNsZWFyVGltZW91dCh2b2ljZVRpbWVyKTtcbiAgICB2b2ljZVRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdm9pY2VCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgIH0sIDM0MDApO1xuICB9KTtcblxuICBnYW1lLm9uKCdzY3JlZW5GeCcsIChraW5kOiAnZGFtYWdlJyB8ICdibG9jaycpID0+IHtcbiAgICBzY3JlZW5GeC5jbGFzc0xpc3QucmVtb3ZlKCdkYW1hZ2UnLCAnYmxvY2snKTtcbiAgICBzY3JlZW5GeC5jbGFzc0xpc3QuYWRkKGtpbmQpO1xuICAgIHdpbmRvdy5jbGVhclRpbWVvdXQoZnhUaW1lcik7XG4gICAgZnhUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHNjcmVlbkZ4LmNsYXNzTGlzdC5yZW1vdmUoJ2RhbWFnZScsICdibG9jaycpO1xuICAgIH0sIDI2MCk7XG4gIH0pO1xuXG4gIGdhbWUub24oJ2FpbScsIChuZGNYOiBudW1iZXIsIG5kY1k6IG51bWJlciwgdGFyZ2V0TG9ja2VkID0gZmFsc2UpID0+IHtcbiAgICBjb25zdCBweCA9ICgobmRjWCArIDEpICogMC41KSAqIDEwMDtcbiAgICBjb25zdCBweSA9ICgoMSAtIG5kY1kpICogMC41KSAqIDEwMDtcbiAgICByZXRpY2xlLnN0eWxlLmxlZnQgPSBgJHtweH0lYDtcbiAgICByZXRpY2xlLnN0eWxlLnRvcCA9IGAke3B5fSVgO1xuICAgIHJldGljbGUuY2xhc3NMaXN0LnRvZ2dsZSgndGFyZ2V0LWxvY2snLCBCb29sZWFuKHRhcmdldExvY2tlZCkpO1xuICB9KTtcblxuICBnYW1lLm9uKCdjb29sZG93bnMnLCAoY2RzOiBSZWNvcmQ8U3BlbGxJZCwgbnVtYmVyPikgPT4ge1xuICAgIGZvciAoY29uc3QgYnRuIG9mIHNwZWxsQnV0dG9ucykge1xuICAgICAgY29uc3QgaWQgPSBidG4uZGF0YXNldC5zcGVsbCBhcyBTcGVsbElkO1xuICAgICAgY29uc3Qgb3ZlcmxheSA9IGJ0bi5xdWVyeVNlbGVjdG9yPEhUTUxEaXZFbGVtZW50PignLnNwZWxsLWNkLW92ZXJsYXknKTtcbiAgICAgIGlmICghb3ZlcmxheSkgY29udGludWU7XG4gICAgICBjb25zdCByYXRpbyA9IE1hdGgubWluKDEsIGNkc1tpZF0gLyBTUEVMTFNbaWRdLmNvb2xkb3duKTtcbiAgICAgIG92ZXJsYXkuc3R5bGUudHJhbnNmb3JtID0gYHNjYWxlWSgke3JhdGlvfSlgO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gVGl0bGUgJiBSZXRyeSBDVEFcbiAgYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgdm9pZCBnYW1lLnN0YXJ0R2FtZShmYWxzZSk7XG4gIH0pO1xuICBidG5TdGFydEFSLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIHZvaWQgZ2FtZS5zdGFydEdhbWUodHJ1ZSk7XG4gIH0pO1xuICBidG5SZXRyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICB2b2lkIGdhbWUuc3RhcnRHYW1lKGZhbHNlKTtcbiAgfSk7XG5cbiAgLy8gUmVjb25uZWN0ICYgRGlzbWlzcyBNZWRpYSBBbGVydFxuICBidG5SZWNvbm5lY3QuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgY29uc3QgcyA9IGdhbWUuZ2V0U3RhdGVTbmFwc2hvdCgpO1xuICAgIHZvaWQgZ2FtZS5yZWNvbm5lY3RNZWRpYShzLmNhbWVyYUFjdGl2ZSB8fCAhcy50cmFja2luZ0FjdGl2ZSk7XG4gIH0pO1xuICBidG5EaXNtaXNzQWxlcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgbWVkaWFBbGVydC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gIH0pO1xuXG4gIC8vIFRvcCBIVUQgdG9nZ2xlc1xuICBidG5DYW0uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgdm9pZCBnYW1lLnRvZ2dsZUNhbWVyYSgpO1xuICB9KTtcbiAgYnRuTWljLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgIGdhbWUudG9nZ2xlVm9pY2UoKTtcbiAgfSk7XG4gIGJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgZ2FtZS5hdWRpby51bmxvY2soKTtcbiAgICBjb25zdCBtdXRlZCA9IGdhbWUuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIGJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcgXHUzMERGXHUzMEU1XHUzMEZDXHUzMEM4JyA6ICdcdUQ4M0RcdUREMEEgXHU5N0YzXHU1OEYwJztcbiAgfSk7XG5cbiAgLy8gTWFya2VyIGNvbG9yIHByZXNldCB0b2dnbGVzXG4gIGZvciAoY29uc3QgbUJ0biBvZiBtYXJrZXJCdXR0b25zKSB7XG4gICAgbUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgZ2FtZS5hdWRpby51bmxvY2soKTtcbiAgICAgIGdhbWUuYXVkaW8ucGxheSgnY2xpY2snKTtcbiAgICAgIGNvbnN0IG1vZGUgPSBtQnRuLmRhdGFzZXQubWFya2VyIGFzIFdhbmRNYXJrZXJNb2RlO1xuICAgICAgZ2FtZS5zZXRNYXJrZXJNb2RlKG1vZGUpO1xuICAgIH0pO1xuICB9XG5cbiAgLy8gQm90dG9tIFNwZWxsIE1lZGFsbGlvbnNcbiAgZm9yIChjb25zdCBidG4gb2Ygc3BlbGxCdXR0b25zKSB7XG4gICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICBjb25zdCBpZCA9IGJ0bi5kYXRhc2V0LnNwZWxsIGFzIFNwZWxsSWQ7XG4gICAgICBnYW1lLmF1ZGlvLnVubG9jaygpO1xuICAgICAgY29uc3QgcHJldiA9IGdhbWUuZ2V0U3RhdGVTbmFwc2hvdCgpLnNlbGVjdGVkU3BlbGw7XG4gICAgICBnYW1lLnNlbGVjdFNwZWxsKGlkKTtcbiAgICAgIGlmIChpZCA9PT0gJ2FlZ2lzJyB8fCBwcmV2ID09PSBpZCkge1xuICAgICAgICBnYW1lLmNhc3RTcGVsbChpZCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYW1lLmF1ZGlvLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICAvLyBQb2ludGVyIGFpbSArIGNsaWNrL2RyYWctZmxpY2sgd2FuZCBzd2luZyBvbiBjYW52YXNcbiAgbGV0IHBvaW50ZXJEb3duID0gZmFsc2U7XG4gIGxldCBkb3duWCA9IDA7XG4gIGxldCBkb3duWSA9IDA7XG4gIGxldCBmbGlja2VkID0gZmFsc2U7XG5cbiAgY29uc3QgdXBkYXRlUG9pbnRlckFpbSA9IChjbGllbnRYOiBudW1iZXIsIGNsaWVudFk6IG51bWJlcikgPT4ge1xuICAgIGNvbnN0IHJlY3QgPSBjYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgaWYgKHJlY3Qud2lkdGggPD0gMCB8fCByZWN0LmhlaWdodCA8PSAwKSByZXR1cm47XG4gICAgY29uc3QgbnggPSAoKGNsaWVudFggLSByZWN0LmxlZnQpIC8gcmVjdC53aWR0aCkgKiAyIC0gMTtcbiAgICBjb25zdCBueSA9IC0oKChjbGllbnRZIC0gcmVjdC50b3ApIC8gcmVjdC5oZWlnaHQpICogMiAtIDEpO1xuICAgIGdhbWUuc2V0QWltTkRDKG54LCBueSk7XG4gIH07XG5cbiAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGUpID0+IHtcbiAgICBpZiAoZ2FtZS5nZXRTdGF0ZVNuYXBzaG90KCkuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBwb2ludGVyRG93biA9IHRydWU7XG4gICAgZmxpY2tlZCA9IGZhbHNlO1xuICAgIGRvd25YID0gZS5jbGllbnRYO1xuICAgIGRvd25ZID0gZS5jbGllbnRZO1xuICAgIGlmICghZ2FtZS5pc1dhbmRNYXJrZXJMb2NrZWQoKSkge1xuICAgICAgdXBkYXRlUG9pbnRlckFpbShlLmNsaWVudFgsIGUuY2xpZW50WSk7XG4gICAgfVxuICB9KTtcblxuICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm1vdmUnLCAoZSkgPT4ge1xuICAgIGlmIChnYW1lLmdldFN0YXRlU25hcHNob3QoKS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIC8vIERvIG5vdCBsZXQgcGFzc2l2ZSBtb3VzZSBob3ZlciBmaWdodCBhY3RpdmUgcGh5c2ljYWwgd2FuZC10aXAgbWFya2VyIGxvY2tcbiAgICBpZiAoIWdhbWUuaXNXYW5kTWFya2VyTG9ja2VkKCkpIHtcbiAgICAgIHVwZGF0ZVBvaW50ZXJBaW0oZS5jbGllbnRYLCBlLmNsaWVudFkpO1xuICAgIH1cbiAgICBpZiAocG9pbnRlckRvd24gJiYgIWZsaWNrZWQpIHtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGUuY2xpZW50WCAtIGRvd25YLCBlLmNsaWVudFkgLSBkb3duWSk7XG4gICAgICBpZiAoZGlzdCA+IDQ0KSB7XG4gICAgICAgIGZsaWNrZWQgPSB0cnVlO1xuICAgICAgICBnYW1lLmNhc3RTcGVsbCgpO1xuICAgICAgfVxuICAgIH1cbiAgfSk7XG5cbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICBpZiAocG9pbnRlckRvd24gJiYgIWZsaWNrZWQgJiYgZ2FtZS5nZXRTdGF0ZVNuYXBzaG90KCkuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIGdhbWUuY2FzdFNwZWxsKCk7XG4gICAgfVxuICAgIHBvaW50ZXJEb3duID0gZmFsc2U7XG4gICAgZmxpY2tlZCA9IGZhbHNlO1xuICB9KTtcblxuICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgKDEtNCBzZWxlY3QgJiBjYXN0LCBTcGFjZS9FbnRlciBjYXN0LCBBcnJvd3MvV0FTRCBhaW0pXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBpZiAoZS5yZXBlYXQpIHJldHVybjtcbiAgICBnYW1lLnNldEtleUhlbGQoZS5jb2RlLCB0cnVlKTtcbiAgICBjb25zdCBzY3JlZW4gPSBnYW1lLmdldFN0YXRlU25hcHNob3QoKS5zY3JlZW47XG4gICAgaWYgKHNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnIHx8IGUuY29kZSA9PT0gJ0VudGVyJykge1xuICAgICAgICB2b2lkIGdhbWUuc3RhcnRHYW1lKGZhbHNlKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBudW1NYXA6IFJlY29yZDxzdHJpbmcsIFNwZWxsSWQ+ID0ge1xuICAgICAgRGlnaXQxOiBTUEVMTF9PUkRFUlswXSxcbiAgICAgIERpZ2l0MjogU1BFTExfT1JERVJbMV0sXG4gICAgICBEaWdpdDM6IFNQRUxMX09SREVSWzJdLFxuICAgICAgRGlnaXQ0OiBTUEVMTF9PUkRFUlszXSxcbiAgICB9O1xuICAgIGNvbnN0IHNwZWxsID0gbnVtTWFwW2UuY29kZV07XG4gICAgaWYgKHNwZWxsKSB7XG4gICAgICBnYW1lLnNlbGVjdFNwZWxsKHNwZWxsKTtcbiAgICAgIGdhbWUuY2FzdFNwZWxsKHNwZWxsKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnIHx8IGUuY29kZSA9PT0gJ0VudGVyJykge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgZ2FtZS5jYXN0U3BlbGwoKTtcbiAgICB9XG4gIH0pO1xuXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXl1cCcsIChlKSA9PiB7XG4gICAgZ2FtZS5zZXRLZXlIZWxkKGUuY29kZSwgZmFsc2UpO1xuICB9KTtcblxuICBhd2FpdCBnYW1lLmluaXQoKTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUE7QUFFQSxRQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFFBQ0ksU0FBUztBQVNiLGFBQVMsU0FBUztBQUFBLElBQUM7QUFTbkIsUUFBSSxPQUFPLFFBQVE7QUFDakIsYUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxVQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsSUFDeEM7QUFXQSxhQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsV0FBSyxLQUFLO0FBQ1YsV0FBSyxVQUFVO0FBQ2YsV0FBSyxPQUFPLFFBQVE7QUFBQSxJQUN0QjtBQWFBLGFBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsVUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixjQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxNQUN2RDtBQUVBLFVBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFVBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsZUFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFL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LElBQUk7QUFBQSxJQUNKLFNBQVM7QUFBQSxJQUNULFNBQVM7QUFBQSxJQUNULFdBQVc7QUFBQSxFQUNiO0FBQ0Y7QUFZTyxJQUFNLFNBQXVDO0FBQUEsRUFDbEQsT0FBTztBQUFBLElBQ0wsSUFBSTtBQUFBLElBQ0osUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLE1BQ1I7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFBQSxFQUNBLFNBQVM7QUFBQSxJQUNQLElBQUk7QUFBQSxJQUNKLFFBQVE7QUFBQSxJQUNSLFFBQVE7QUFBQSxJQUNSLFVBQVU7QUFBQSxJQUNWLFVBQVU7QUFBQSxJQUNWLFVBQVU7QUFBQSxJQUNWLFVBQVU7QUFBQSxNQUNSO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ04sSUFBSTtBQUFBLElBQ0osUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLE1BQ1I7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUEsRUFDQSxPQUFPO0FBQUEsSUFDTCxJQUFJO0FBQUEsSUFDSixRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixVQUFVO0FBQUEsSUFDVixVQUFVO0FBQUEsSUFDVixVQUFVO0FBQUEsTUFDUjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1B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QUFBQSxJQUM1QztBQUFBLEVBQ0Y7QUFBQSxFQUNBO0FBQUEsSUFDRSxTQUFTO0FBQUEsSUFDVCxRQUFRO0FBQUEsTUFDTixFQUFFLE1BQU0sUUFBUSxHQUFHLE1BQU0sR0FBRyxLQUFLLE9BQU8sSUFBSTtBQUFBLE1BQzVDLEVBQUUsTUFBTSxTQUFTLEdBQUcsR0FBSyxHQUFHLEtBQUssT0FBTyxJQUFJO0FBQUEsSUFDOUM7QUFBQSxFQUNGO0FBQUEsRUFDQTtBQUFBLElBQ0UsU0FBUztBQUFBLElBQ1QsUUFBUTtBQUFBLE1BQ04sRUFBRSxNQUFNLFNBQVMsR0FBRyxNQUFNLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxNQUM3QyxFQUFFLE1BQU0sUUFBUSxHQUFHLEtBQUssR0FBRyxLQUFLLE9BQU8sSUFBSTtBQUFBLE1BQzNDLEVBQUUsTUFBTSxTQUFTLEdBQUcsS0FBSyxHQUFHLEtBQUssT0FBTyxFQUFJO0FBQUEsSUFDOUM7QUFBQSxFQUNGO0FBQUEsRUFDQTtBQUFBLElBQ0UsU0FBUztBQUFBLElBQ1QsUUFBUTtBQUFBLE1BQ04sRUFBRSxNQUFNLFFBQVEsR0FBRyxNQUFNLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxNQUM1QyxFQUFFLE1BQU0sU0FBUyxHQUFHLEdBQUcsR0FBRyxLQUFLLE9BQU8sSUFBSTtBQUFBLE1BQzFDLEVBQUUsTUFBTSxRQUFRLEdBQUcsS0FBSyxHQUFHLEtBQUssT0FBTyxJQUFJO0FBQUEsTUFDM0MsRUFBRSxNQUFNLFNBQVMsR0FBRyxNQUFNLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxJQUMvQztBQUFBLEVBQ0Y7QUFBQSxFQUNBO0FBQUEsSUFDRSxTQUFTO0FBQUEsSUFDVCxRQUFRO0FBQUEsTUFDTixFQUFFLE1BQU0sU0FBUyxHQUFHLE1BQU0sR0FBRyxLQUFLLE9BQU8sSUFBSTtBQUFBLE1BQzdDLEVBQUUsTUFBTSxRQUFRLEdBQUcsR0FBRyxHQUFHLEtBQUssT0FBTyxJQUFJO0FBQUEsTUFDekMsRUFBRSxNQUFNLFNBQVMsR0FBRyxLQUFLLEdBQUcsS0FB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V0FBVztBQUMzRSxXQUFLLFVBQVU7QUFBQSxJQUNqQjtBQUNBLGtCQUFjO0FBQ2QsY0FBVTtBQUFBLEVBQ1osQ0FBQztBQUdELFNBQU8saUJBQWlCLFdBQVcsQ0FBQyxNQUFNO0FBQ3hDLFFBQUksRUFBRSxPQUFRO0FBQ2QsU0FBSyxXQUFXLEVBQUUsTUFBTSxJQUFJO0FBQzVCLFVBQU0sU0FBUyxLQUFLLGlCQUFpQixFQUFFO0FBQ3ZDLFFBQUksV0FBVyxXQUFXO0FBQ3hCLFVBQUksRUFBRSxTQUFTLFdBQVcsRUFBRSxTQUFTLFNBQVM7QUFDNUMsYUFBSyxLQUFLLFVBQVUsS0FBSztBQUFBLE1BQzNCO0FBQ0E7QUFBQSxJQUNGO0FBRUEsVUFBTSxTQUFrQztBQUFBLE1BQ3RDLFFBQVEsWUFBWSxDQUFDO0FBQUEsTUFDckIsUUFBUSxZQUFZLENBQUM7QUFBQSxNQUNyQixRQUFRLFlBQVksQ0FBQztBQUFBLE1BQ3JCLFFBQVEsWUFBWSxDQUFDO0FBQUEsSUFDdkI7QUFDQSxVQUFNLFFBQVEsT0FBTyxFQUFFLElBQUk7QUFDM0IsUUFBSSxPQUFPO0FBQ1QsV0FBSyxZQUFZLEtBQUs7QUFDdEIsV0FBSyxVQUFVLEtBQUs7QUFDcEI7QUFBQSxJQUNGO0FBRUEsUUFBSSxFQUFFLFNBQVMsV0FBVyxFQUFFLFNBQVMsU0FBUztBQUM1QyxRQUFFLGVBQWU7QUFDakIsV0FBSyxVQUFVO0FBQUEsSUFDakI7QUFBQSxFQUNGLENBQUM7QUFFRCxTQUFPLGlCQUFpQixTQUFTLENBQUMsTUFBTTtBQUN0QyxTQUFLLFdBQVcsRUFBRSxNQUFNLEtBQUs7QUFBQSxFQUMvQixDQUFDO0FBRUQsUUFBTSxLQUFLLEtBQUs7QUFDbEI7QUFFQSxLQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJIb3dsZXJHbG9iYWwiLCAiSG93bGVyIiwgImUiLCAiaSIsICJIb3dsIiwgIlNvdW5kIiwgIlRIUkVFIiwgIkV2ZW50RW1pdHRlciJdCn0K
