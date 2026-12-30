/*
Emulator core bundled for the browser from these open-source packages.

--- 6502.ts 1.1.4 ---
Copyright (c) 2014 -- 2020 Christian Speckner and contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

--- thumbulator.ts ---
Copyright (c) 2017 David Welch / Christian Speckner & Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
--- microevent.ts ---
The MIT License (MIT)

Copyright (c) 2016 Christian Speckner <cnspeckn@googlemail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

--- md5 ---
Copyright © 2011-2012, Paul Vorbach.
Copyright © 2009, Jeff Mott.

All rights reserved.

Redistribution and use in source and binary forms, with or without modification,
are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.
* Redistributions in binary form must reproduce the above copyright notice, this
  list of conditions and the following disclaimer in the documentation and/or
  other materials provided with the distribution.
* Neither the name Crypto-JS nor the names of its contributors may be used to
  endorse or promote products derived from this software without specific prior
  written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR
ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

--- seedrandom (MIT, David Bau) ---

--- tslib (0BSD, Microsoft) ---
*/
var VCS = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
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
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // node_modules/tslib/tslib.es6.mjs
  var tslib_es6_exports = {};
  __export(tslib_es6_exports, {
    __addDisposableResource: () => __addDisposableResource,
    __assign: () => __assign,
    __asyncDelegator: () => __asyncDelegator,
    __asyncGenerator: () => __asyncGenerator,
    __asyncValues: () => __asyncValues,
    __await: () => __await,
    __awaiter: () => __awaiter,
    __classPrivateFieldGet: () => __classPrivateFieldGet,
    __classPrivateFieldIn: () => __classPrivateFieldIn,
    __classPrivateFieldSet: () => __classPrivateFieldSet,
    __createBinding: () => __createBinding,
    __decorate: () => __decorate,
    __disposeResources: () => __disposeResources,
    __esDecorate: () => __esDecorate,
    __exportStar: () => __exportStar,
    __extends: () => __extends,
    __generator: () => __generator,
    __importDefault: () => __importDefault,
    __importStar: () => __importStar,
    __makeTemplateObject: () => __makeTemplateObject,
    __metadata: () => __metadata,
    __param: () => __param,
    __propKey: () => __propKey,
    __read: () => __read,
    __rest: () => __rest,
    __rewriteRelativeImportExtension: () => __rewriteRelativeImportExtension,
    __runInitializers: () => __runInitializers,
    __setFunctionName: () => __setFunctionName,
    __spread: () => __spread,
    __spreadArray: () => __spreadArray,
    __spreadArrays: () => __spreadArrays,
    __values: () => __values,
    default: () => tslib_es6_default
  });
  function __extends(d, b) {
    if (typeof b !== "function" && b !== null)
      throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
  }
  function __rest(s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
          t[p[i]] = s[p[i]];
      }
    return t;
  }
  function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
  }
  function __param(paramIndex, decorator) {
    return function(target, key) {
      decorator(target, key, paramIndex);
    };
  }
  function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) {
      if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected");
      return f;
    }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
      var context = {};
      for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
      for (var p in contextIn.access) context.access[p] = contextIn.access[p];
      context.addInitializer = function(f) {
        if (done) throw new TypeError("Cannot add initializers after decoration has completed");
        extraInitializers.push(accept(f || null));
      };
      var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
      if (kind === "accessor") {
        if (result === void 0) continue;
        if (result === null || typeof result !== "object") throw new TypeError("Object expected");
        if (_ = accept(result.get)) descriptor.get = _;
        if (_ = accept(result.set)) descriptor.set = _;
        if (_ = accept(result.init)) initializers.unshift(_);
      } else if (_ = accept(result)) {
        if (kind === "field") initializers.unshift(_);
        else descriptor[key] = _;
      }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
  }
  function __runInitializers(thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
      value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
  }
  function __propKey(x) {
    return typeof x === "symbol" ? x : "".concat(x);
  }
  function __setFunctionName(f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
  }
  function __metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
  }
  function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P ? value : new P(function(resolve) {
        resolve(value);
      });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  }
  function __generator(thisArg, body) {
    var _ = { label: 0, sent: function() {
      if (t[0] & 1) throw t[1];
      return t[1];
    }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
      return this;
    }), g;
    function verb(n) {
      return function(v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while (g && (g = 0, op[0] && (_ = 0)), _) try {
        if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
        if (y = 0, t) op = [op[0] & 2, t.value];
        switch (op[0]) {
          case 0:
          case 1:
            t = op;
            break;
          case 4:
            _.label++;
            return { value: op[1], done: false };
          case 5:
            _.label++;
            y = op[1];
            op = [0];
            continue;
          case 7:
            op = _.ops.pop();
            _.trys.pop();
            continue;
          default:
            if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
              _ = 0;
              continue;
            }
            if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
              _.label = op[1];
              break;
            }
            if (op[0] === 6 && _.label < t[1]) {
              _.label = t[1];
              t = op;
              break;
            }
            if (t && _.label < t[2]) {
              _.label = t[2];
              _.ops.push(op);
              break;
            }
            if (t[2]) _.ops.pop();
            _.trys.pop();
            continue;
        }
        op = body.call(thisArg, _);
      } catch (e) {
        op = [6, e];
        y = 0;
      } finally {
        f = t = 0;
      }
      if (op[0] & 5) throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  }
  function __exportStar(m, o) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(o, p)) __createBinding(o, m, p);
  }
  function __values(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
      next: function() {
        if (o && i >= o.length) o = void 0;
        return { value: o && o[i++], done: !o };
      }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
  }
  function __read(o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
      while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    } catch (error) {
      e = { error };
    } finally {
      try {
        if (r && !r.done && (m = i["return"])) m.call(i);
      } finally {
        if (e) throw e.error;
      }
    }
    return ar;
  }
  function __spread() {
    for (var ar = [], i = 0; i < arguments.length; i++)
      ar = ar.concat(__read(arguments[i]));
    return ar;
  }
  function __spreadArrays() {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
      for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
        r[k] = a[j];
    return r;
  }
  function __spreadArray(to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
      if (ar || !(i in from)) {
        if (!ar) ar = Array.prototype.slice.call(from, 0, i);
        ar[i] = from[i];
      }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
  }
  function __await(v) {
    return this instanceof __await ? (this.v = v, this) : new __await(v);
  }
  function __asyncGenerator(thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
      return this;
    }, i;
    function awaitReturn(f) {
      return function(v) {
        return Promise.resolve(v).then(f, reject);
      };
    }
    function verb(n, f) {
      if (g[n]) {
        i[n] = function(v) {
          return new Promise(function(a, b) {
            q.push([n, v, a, b]) > 1 || resume(n, v);
          });
        };
        if (f) i[n] = f(i[n]);
      }
    }
    function resume(n, v) {
      try {
        step(g[n](v));
      } catch (e) {
        settle(q[0][3], e);
      }
    }
    function step(r) {
      r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
    }
    function fulfill(value) {
      resume("next", value);
    }
    function reject(value) {
      resume("throw", value);
    }
    function settle(f, v) {
      if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
    }
  }
  function __asyncDelegator(o) {
    var i, p;
    return i = {}, verb("next"), verb("throw", function(e) {
      throw e;
    }), verb("return"), i[Symbol.iterator] = function() {
      return this;
    }, i;
    function verb(n, f) {
      i[n] = o[n] ? function(v) {
        return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v;
      } : f;
    }
  }
  function __asyncValues(o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v2) {
        resolve({ value: v2, done: d });
      }, reject);
    }
  }
  function __makeTemplateObject(cooked, raw) {
    if (Object.defineProperty) {
      Object.defineProperty(cooked, "raw", { value: raw });
    } else {
      cooked.raw = raw;
    }
    return cooked;
  }
  function __importStar(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
    }
    __setModuleDefault(result, mod);
    return result;
  }
  function __importDefault(mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  }
  function __classPrivateFieldGet(receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
  }
  function __classPrivateFieldSet(receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
  }
  function __classPrivateFieldIn(state, receiver) {
    if (receiver === null || typeof receiver !== "object" && typeof receiver !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
    return typeof state === "function" ? receiver === state : state.has(receiver);
  }
  function __addDisposableResource(env, value, async) {
    if (value !== null && value !== void 0) {
      if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
      var dispose, inner;
      if (async) {
        if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
        dispose = value[Symbol.asyncDispose];
      }
      if (dispose === void 0) {
        if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
        dispose = value[Symbol.dispose];
        if (async) inner = dispose;
      }
      if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
      if (inner) dispose = function() {
        try {
          inner.call(this);
        } catch (e) {
          return Promise.reject(e);
        }
      };
      env.stack.push({ value, dispose, async });
    } else if (async) {
      env.stack.push({ async: true });
    }
    return value;
  }
  function __disposeResources(env) {
    function fail(e) {
      env.error = env.hasError ? new _SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
      env.hasError = true;
    }
    var r, s = 0;
    function next() {
      while (r = env.stack.pop()) {
        try {
          if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
          if (r.dispose) {
            var result = r.dispose.call(r.value);
            if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) {
              fail(e);
              return next();
            });
          } else s |= 1;
        } catch (e) {
          fail(e);
        }
      }
      if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
      if (env.hasError) throw env.error;
    }
    return next();
  }
  function __rewriteRelativeImportExtension(path, preserveJsx, extraExtensions, ignoreCase) {
    if (typeof path === "string" && /^\.\.?\//.test(path)) {
      if (extraExtensions) {
        for (var extension in extraExtensions) {
          var suffix = path.slice(-extension.length);
          if (suffix === extension || ignoreCase && suffix.toLowerCase() === extension.toLowerCase()) {
            var output = extraExtensions[extension];
            return output === extension ? path : path.slice(0, -extension.length) + output;
          }
        }
      }
      return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
        return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
      });
    }
    return path;
  }
  var extendStatics, __assign, __createBinding, __setModuleDefault, ownKeys, _SuppressedError, tslib_es6_default;
  var init_tslib_es6 = __esm({
    "node_modules/tslib/tslib.es6.mjs"() {
      extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
          d2.__proto__ = b2;
        } || function(d2, b2) {
          for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
        };
        return extendStatics(d, b);
      };
      __assign = function() {
        __assign = Object.assign || function __assign3(t) {
          for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
          }
          return t;
        };
        return __assign.apply(this, arguments);
      };
      __createBinding = Object.create ? (function(o, m, k, k2) {
        if (k2 === void 0) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
          desc = { enumerable: true, get: function() {
            return m[k];
          } };
        }
        Object.defineProperty(o, k2, desc);
      }) : (function(o, m, k, k2) {
        if (k2 === void 0) k2 = k;
        o[k2] = m[k];
      });
      __setModuleDefault = Object.create ? (function(o, v) {
        Object.defineProperty(o, "default", { enumerable: true, value: v });
      }) : function(o, v) {
        o["default"] = v;
      };
      ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      _SuppressedError = typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
        var e = new Error(message);
        return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
      };
      tslib_es6_default = {
        __extends,
        __assign,
        __rest,
        __decorate,
        __param,
        __esDecorate,
        __runInitializers,
        __propKey,
        __setFunctionName,
        __metadata,
        __awaiter,
        __generator,
        __createBinding,
        __exportStar,
        __values,
        __read,
        __spread,
        __spreadArrays,
        __spreadArray,
        __await,
        __asyncGenerator,
        __asyncDelegator,
        __asyncValues,
        __makeTemplateObject,
        __importStar,
        __importDefault,
        __classPrivateFieldGet,
        __classPrivateFieldSet,
        __classPrivateFieldIn,
        __addDisposableResource,
        __disposeResources,
        __rewriteRelativeImportExtension
      };
    }
  });

  // node_modules/microevent.ts/lib/Event.js
  var require_Event = __commonJS({
    "node_modules/microevent.ts/lib/Event.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var factories = [];
      factories[0] = function() {
        return function dispatcher0() {
        };
      };
      factories[1] = function(callback, context) {
        if (typeof context === "undefined")
          return callback;
        return function dispatcher1(payload) {
          callback(payload, context);
        };
      };
      function getFactory(handlerCount) {
        if (!factories[handlerCount])
          factories[handlerCount] = compileFactory(handlerCount);
        return factories[handlerCount];
      }
      function compileFactory(handlerCount) {
        var src = "return function dispatcher" + handlerCount + "(payload) {\n";
        var argsHandlers = [], argsContexts = [];
        for (var i = 0; i < handlerCount; i++) {
          argsHandlers.push("cb" + i);
          argsContexts.push("ctx" + i);
          src += "    cb" + i + "(payload, ctx" + i + ");\n";
        }
        src += "};";
        return new (Function.bind.apply(Function, [void 0].concat(argsHandlers.concat(argsContexts), [src])))();
      }
      var Event = (
        /** @class */
        (function() {
          function Event2() {
            this.hasHandlers = false;
            this._handlers = [];
            this._contexts = [];
            this._createDispatcher();
          }
          Event2.prototype.addHandler = function(handler, context) {
            if (!this.isHandlerAttached(handler, context)) {
              this._handlers.push(handler);
              this._contexts.push(context);
              this._createDispatcher();
              this._updateHasHandlers();
            }
            return this;
          };
          Event2.prototype.removeHandler = function(handler, context) {
            var idx = this._getHandlerIndex(handler, context);
            if (typeof idx !== "undefined") {
              this._handlers.splice(idx, 1);
              this._contexts.splice(idx, 1);
              this._createDispatcher();
              this._updateHasHandlers();
            }
            return this;
          };
          Event2.prototype.isHandlerAttached = function(handler, context) {
            return typeof this._getHandlerIndex(handler, context) !== "undefined";
          };
          Event2.prototype._updateHasHandlers = function() {
            this.hasHandlers = !!this._handlers.length;
          };
          Event2.prototype._getHandlerIndex = function(handler, context) {
            var handlerCount = this._handlers.length;
            var idx;
            for (idx = 0; idx < handlerCount; idx++) {
              if (this._handlers[idx] === handler && this._contexts[idx] === context)
                break;
            }
            return idx < handlerCount ? idx : void 0;
          };
          Event2.prototype._createDispatcher = function() {
            this.dispatch = getFactory(this._handlers.length).apply(this, this._handlers.concat(this._contexts));
          };
          return Event2;
        })()
      );
      exports.default = Event;
    }
  });

  // node_modules/microevent.ts/lib/index.js
  var require_lib = __commonJS({
    "node_modules/microevent.ts/lib/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var Event_1 = require_Event();
      exports.Event = Event_1.default;
    }
  });

  // node_modules/6502.ts/lib/machine/board/BoardInterface.js
  var require_BoardInterface = __commonJS({
    "node_modules/6502.ts/lib/machine/board/BoardInterface.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var BoardInterface;
      (function(BoardInterface2) {
        class TrapPayload {
          constructor(reason, board, message) {
            this.reason = reason;
            this.board = board;
            this.message = message;
          }
        }
        BoardInterface2.TrapPayload = TrapPayload;
      })(BoardInterface || (BoardInterface = {}));
      exports.default = BoardInterface;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/Bus.js
  var require_Bus = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/Bus.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var microevent_ts_1 = require_lib();
      var Bus = class _Bus {
        constructor() {
          this.event = {
            trap: new microevent_ts_1.Event(),
            read: new microevent_ts_1.Event(),
            write: new microevent_ts_1.Event(),
            transition: new microevent_ts_1.Event()
          };
          this._tia = null;
          this._pia = null;
          this._cartridge = null;
          this._lastDataBusValue = 0;
          this._lastAddressBusValue = 0;
        }
        setTia(tia) {
          tia.trap.addHandler((payload) => this.triggerTrap(0, "TIA: " + (payload.message || "")));
          this._tia = tia;
          return this;
        }
        setPia(pia) {
          pia.trap.addHandler((payload) => this.triggerTrap(1, "PIA: " + (payload.message || "")));
          this._pia = pia;
          return this;
        }
        setCartridge(cartridge) {
          cartridge.trap.addHandler((payload) => this.triggerTrap(2, "CARTRIDGE: " + (payload.message || "")));
          this._cartridge = cartridge;
          return this;
        }
        readWord(address) {
          return this.read(address) | this.read(address + 1 & 65535) << 8;
        }
        read(address) {
          address &= 8191;
          this.event.transition.dispatch(address);
          this._lastAddressBusValue = address;
          if (address & 4096) {
            this._lastDataBusValue = this._cartridge.read(address);
            this.event.read.dispatch(2);
          } else if (address & 128) {
            this._lastDataBusValue = this._pia.read(address);
            this.event.read.dispatch(1);
          } else {
            this._lastDataBusValue = this._tia.read(address);
            this.event.read.dispatch(0);
          }
          return this._lastDataBusValue;
        }
        write(address, value) {
          this._lastDataBusValue = value;
          address &= 8191;
          this.event.transition.dispatch(address);
          this._lastAddressBusValue = address;
          if (address & 4096) {
            this._cartridge.write(address, value);
            this.event.write.dispatch(2);
          } else if (address & 128) {
            this._pia.write(address, value);
            this.event.write.dispatch(1);
          } else {
            this._tia.write(address, value);
            this.event.write.dispatch(0);
          }
        }
        peek(address) {
          address &= 8191;
          if (address & 4096) {
            return this._cartridge.peek(address);
          } else if (address & 128) {
            return this._pia.peek(address);
          } else {
            return this._tia.peek(address);
          }
        }
        poke(address, value) {
        }
        getLastDataBusValue() {
          return this._lastDataBusValue;
        }
        setDataBusValue(value) {
          this._lastDataBusValue = value;
        }
        getLastAddresBusValue() {
          return this._lastAddressBusValue;
        }
        triggerTrap(reason, message) {
          if (this.event.trap.hasHandlers) {
            this.event.trap.dispatch(new _Bus.TrapPayload(reason, this, message));
          } else {
            throw new Error(message);
          }
        }
      };
      exports.default = Bus;
      (function(Bus2) {
        class TrapPayload {
          constructor(reason, bus, message) {
            this.reason = reason;
            this.bus = bus;
            this.message = message;
          }
        }
        Bus2.TrapPayload = TrapPayload;
      })(Bus || (Bus = {}));
      exports.default = Bus;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/Pia.js
  var require_Pia = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/Pia.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var microevent_ts_1 = require_lib();
      var Pia = class {
        constructor(_controlPanel, _joystick0, _joystick1, _rng) {
          this._controlPanel = _controlPanel;
          this._joystick0 = _joystick0;
          this._joystick1 = _joystick1;
          this._rng = _rng;
          this.trap = new microevent_ts_1.Event();
          this.ram = new Uint8Array(128);
          this._bus = null;
          this._timerValue = 255;
          this._subTimer = 0;
          this._timerDivide = 1024;
          this._interruptFlag = 0;
          this._timerWrapped = false;
          this._flagSetDuringThisCycle = false;
          this.reset();
        }
        reset() {
          for (let i = 0; i < 128; i++) {
            this.ram[i] = this._rng ? this._rng.int(255) : 0;
          }
          this._interruptFlag = 0;
          this._flagSetDuringThisCycle = false;
          this._timerDivide = 1024;
          this._subTimer = 0;
          this._rng.int(255);
          this._timerValue = 0;
          this._timerWrapped = false;
        }
        read(address) {
          if (address & 512) {
            if (address & 4) {
              return this._readTimer(address);
            } else {
              return this._readIo(address);
            }
          } else {
            return this.ram[address & 127];
          }
        }
        peek(address) {
          if (address & 512) {
            if (address & 4) {
              return this._peekTimer(address);
            } else {
              return this._readIo(address);
            }
          } else {
            return this.ram[address & 127];
          }
        }
        write(address, value) {
          if (address & 512) {
            if (address & 4) {
              return this._writeTimer(address, value);
            } else {
              return this._writeIo(address, value);
            }
          } else {
            this.ram[address & 127] = value;
          }
        }
        cycle() {
          this._cycleTimer();
        }
        getDebugState() {
          return `divider: ${this._timerDivide} raw timer: INTIM: ${this._timerValue}`;
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        _writeIo(address, value) {
        }
        _writeTimer(address, value) {
          this._interruptFlag = 0;
          switch (address & 663) {
            case 663:
              return this._setTimer(1024, value);
            case 662:
              return this._setTimer(64, value);
            case 661:
              return this._setTimer(8, value);
            case 660:
              return this._setTimer(1, value);
          }
        }
        _setTimer(divide, value) {
          this._timerDivide = divide;
          this._timerValue = value;
          this._subTimer = 0;
          this._timerWrapped = false;
        }
        _readIo(address) {
          switch (address & 643) {
            case 640:
              return (this._joystick1.getUp().read() ? 0 : 1) | (this._joystick1.getDown().read() ? 0 : 2) | (this._joystick1.getLeft().read() ? 0 : 4) | (this._joystick1.getRight().read() ? 0 : 8) | (this._joystick0.getUp().read() ? 0 : 16) | (this._joystick0.getDown().read() ? 0 : 32) | (this._joystick0.getLeft().read() ? 0 : 64) | (this._joystick0.getRight().read() ? 0 : 128);
            case 642:
              return (this._controlPanel.getResetButton().read() ? 0 : 1) | (this._controlPanel.getSelectSwitch().read() ? 0 : 2) | (this._controlPanel.getColorSwitch().read() ? 0 : 8) | (this._controlPanel.getDifficultySwitchP0().read() ? 0 : 64) | (this._controlPanel.getDifficultySwitchP1().read() ? 0 : 128);
          }
          return this._bus.getLastDataBusValue();
        }
        _readTimer(address) {
          if (address & 1) {
            const flag = this._interruptFlag;
            return flag & 128;
          } else {
            if (!this._flagSetDuringThisCycle) {
              this._interruptFlag = 0;
              this._timerWrapped = false;
            }
            return this._timerValue;
          }
        }
        _peekTimer(address) {
          return address & 1 ? this._interruptFlag & 128 : this._timerValue;
        }
        _cycleTimer() {
          this._flagSetDuringThisCycle = false;
          if (this._timerWrapped) {
            this._timerValue = this._timerValue + 255 & 255;
          } else if (this._subTimer === 0 && --this._timerValue < 0) {
            this._timerValue = 255;
            this._flagSetDuringThisCycle = true;
            this._interruptFlag = 255;
            this._timerWrapped = true;
          }
          if (++this._subTimer === this._timerDivide) {
            this._subTimer = 0;
          }
        }
      };
      exports.default = Pia;
      (function(Pia2) {
        class TrapPayload {
          constructor(reason, pia, message) {
            this.reason = reason;
            this.pia = pia;
            this.message = message;
          }
        }
        Pia2.TrapPayload = TrapPayload;
      })(Pia || (Pia = {}));
      exports.default = Pia;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/CpuInterface.js
  var require_CpuInterface = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/CpuInterface.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var CpuInterface;
      (function(CpuInterface2) {
        class State {
          constructor() {
            this.a = 0;
            this.x = 0;
            this.y = 0;
            this.s = 0;
            this.p = 0;
            this.flags = 0;
            this.irq = false;
            this.nmi = false;
          }
        }
        CpuInterface2.State = State;
      })(CpuInterface || (CpuInterface = {}));
      exports.default = CpuInterface;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/ResultImpl.js
  var require_ResultImpl = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/ResultImpl.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var ResultImpl = class {
        constructor() {
          this.cycleType = 0;
          this.address = 0;
          this.value = 0;
          this.pollInterrupts = false;
          this.nextStep = null;
        }
        read(nextStep, address) {
          this.cycleType = 0;
          this.address = address;
          this.nextStep = nextStep;
          return this;
        }
        write(nextStep, address, value) {
          this.cycleType = 1;
          this.address = address;
          this.value = value;
          this.nextStep = nextStep;
          return this;
        }
        poll(poll) {
          this.pollInterrupts = poll;
          return this;
        }
      };
      exports.default = ResultImpl;
    }
  });

  // node_modules/6502.ts/lib/tools/decorators.js
  var require_decorators = __commonJS({
    "node_modules/6502.ts/lib/tools/decorators.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.Immutable = exports.freezeImmutables = void 0;
      var immutables = /* @__PURE__ */ Symbol("immutable properties");
      function freezeImmutables(target) {
        const immutableProperties = target[immutables];
        if (!immutableProperties) {
          return;
        }
        for (const prop of immutableProperties) {
          Object.defineProperty(target, prop, { writable: false, configurable: false });
        }
      }
      exports.freezeImmutables = freezeImmutables;
      function Immutable(target, prop) {
        if (!target[immutables]) {
          Object.defineProperty(target, immutables, { value: [], writable: false, enumerable: false });
        }
        target[immutables].push(prop);
      }
      exports.Immutable = Immutable;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/vector/boot.js
  var require_boot = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/vector/boot.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.boot = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var Boot = class {
        constructor(state) {
          this.reset = () => this._result.read(this._pre1Step, 255);
          this._pre1Step = () => this._result.read(this._pre2Step, 255);
          this._pre2Step = () => this._result.read(this._stack1Step, 256);
          this._stack1Step = () => this._result.read(this._stack2Step, 511);
          this._stack2Step = () => {
            this._state.s = 253;
            return this._result.read(this._stack3Step, 510);
          };
          this._stack3Step = () => this._result.read(this._readTargetLoStep, 65532);
          this._readTargetLoStep = (operand) => {
            this._targetAddress = operand;
            return this._result.read(this._readTargetHiStep, 65533);
          };
          this._readTargetHiStep = (operand) => {
            this._targetAddress |= operand << 8;
            this._state.p = this._targetAddress;
            return null;
          };
          this._targetAddress = 0;
          this._result = new ResultImpl_1.default();
          this._state = state;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Boot.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Boot.prototype, "_pre1Step", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Boot.prototype, "_pre2Step", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Boot.prototype, "_stack1Step", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Boot.prototype, "_stack2Step", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Boot.prototype, "_stack3Step", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Boot.prototype, "_readTargetLoStep", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Boot.prototype, "_readTargetHiStep", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Boot.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Boot.prototype, "_state", void 0);
      var boot = (state) => new Boot(state);
      exports.boot = boot;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/vector/interrupt.js
  var require_interrupt = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/vector/interrupt.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.nmi = exports.irq = exports.brk = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var Interrupt = class {
        constructor(state, defaultVector, isBrk) {
          this.reset = () => this._result.read(this._dummyRead, this._state.p);
          this._dummyRead = () => {
            if (this._isBrk) {
              this._state.p = this._state.p + 1 & 65535;
            }
            return this._result.write(this._pushPch, 256 + this._state.s, this._state.p >>> 8);
          };
          this._pushPch = () => {
            this._state.s = this._state.s - 1 & 255;
            return this._result.write(this._pushPcl, 256 + this._state.s, this._state.p & 255).poll(true);
          };
          this._pushPcl = () => {
            this._state.s = this._state.s - 1 & 255;
            this._vector = this._state.nmi ? 65530 : this._defaultVector;
            return this._result.write(this._pushFlags, 256 + this._state.s, this._isBrk ? this._state.flags | 16 : this._state.flags & ~16);
          };
          this._pushFlags = () => {
            this._state.s = this._state.s - 1 & 255;
            return this._result.read(this._fetchPcl, this._vector);
          };
          this._fetchPcl = (value) => {
            this._state.flags |= 4;
            this._state.p = value;
            return this._result.read(this._fetchPch, ++this._vector);
          };
          this._fetchPch = (value) => {
            this._state.p = this._state.p | value << 8;
            this._state.nmi = this._state.irq = false;
            return null;
          };
          this._vector = 0;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._defaultVector = defaultVector;
          this._isBrk = isBrk;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Interrupt.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Interrupt.prototype, "_dummyRead", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Interrupt.prototype, "_pushPch", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Interrupt.prototype, "_pushPcl", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Interrupt.prototype, "_pushFlags", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Interrupt.prototype, "_fetchPcl", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Interrupt.prototype, "_fetchPch", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Interrupt.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Interrupt.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Number)
      ], Interrupt.prototype, "_defaultVector", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Boolean)
      ], Interrupt.prototype, "_isBrk", void 0);
      var brk = (state) => new Interrupt(state, 65534, true);
      exports.brk = brk;
      var irq = (state) => new Interrupt(state, 65534, false);
      exports.irq = irq;
      var nmi = (state) => new Interrupt(state, 65530, false);
      exports.nmi = nmi;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/vector/index.js
  var require_vector = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/vector/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.irq = exports.nmi = exports.brk = exports.boot = void 0;
      var boot_1 = require_boot();
      Object.defineProperty(exports, "boot", { enumerable: true, get: function() {
        return boot_1.boot;
      } });
      var interrupt_1 = require_interrupt();
      Object.defineProperty(exports, "brk", { enumerable: true, get: function() {
        return interrupt_1.brk;
      } });
      Object.defineProperty(exports, "nmi", { enumerable: true, get: function() {
        return interrupt_1.nmi;
      } });
      Object.defineProperty(exports, "irq", { enumerable: true, get: function() {
        return interrupt_1.irq;
      } });
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/Instruction.js
  var require_Instruction = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/Instruction.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var Instruction = class {
        constructor(operation, addressingMode, effectiveAddressingMode = addressingMode) {
          this.operation = operation;
          this.addressingMode = addressingMode;
          this.effectiveAddressingMode = effectiveAddressingMode;
        }
        getSize() {
          switch (this.effectiveAddressingMode) {
            case 1:
            case 2:
            case 6:
            case 9:
            case 8:
            case 11:
            case 5:
              return 2;
            case 3:
            case 7:
            case 10:
            case 4:
              return 3;
            default:
              return 1;
          }
        }
      };
      exports.default = Instruction;
      (function(Instruction2) {
        let OperationMap;
        (function(OperationMap2) {
          OperationMap2[OperationMap2["adc"] = 0] = "adc";
          OperationMap2[OperationMap2["and"] = 1] = "and";
          OperationMap2[OperationMap2["asl"] = 2] = "asl";
          OperationMap2[OperationMap2["bcc"] = 3] = "bcc";
          OperationMap2[OperationMap2["bcs"] = 4] = "bcs";
          OperationMap2[OperationMap2["beq"] = 5] = "beq";
          OperationMap2[OperationMap2["bit"] = 6] = "bit";
          OperationMap2[OperationMap2["bmi"] = 7] = "bmi";
          OperationMap2[OperationMap2["bne"] = 8] = "bne";
          OperationMap2[OperationMap2["bpl"] = 9] = "bpl";
          OperationMap2[OperationMap2["brk"] = 10] = "brk";
          OperationMap2[OperationMap2["bvc"] = 11] = "bvc";
          OperationMap2[OperationMap2["bvs"] = 12] = "bvs";
          OperationMap2[OperationMap2["clc"] = 13] = "clc";
          OperationMap2[OperationMap2["cld"] = 14] = "cld";
          OperationMap2[OperationMap2["cli"] = 15] = "cli";
          OperationMap2[OperationMap2["clv"] = 16] = "clv";
          OperationMap2[OperationMap2["cmp"] = 17] = "cmp";
          OperationMap2[OperationMap2["cpx"] = 18] = "cpx";
          OperationMap2[OperationMap2["cpy"] = 19] = "cpy";
          OperationMap2[OperationMap2["dec"] = 20] = "dec";
          OperationMap2[OperationMap2["dex"] = 21] = "dex";
          OperationMap2[OperationMap2["dey"] = 22] = "dey";
          OperationMap2[OperationMap2["eor"] = 23] = "eor";
          OperationMap2[OperationMap2["inc"] = 24] = "inc";
          OperationMap2[OperationMap2["inx"] = 25] = "inx";
          OperationMap2[OperationMap2["iny"] = 26] = "iny";
          OperationMap2[OperationMap2["jmp"] = 27] = "jmp";
          OperationMap2[OperationMap2["jsr"] = 28] = "jsr";
          OperationMap2[OperationMap2["lda"] = 29] = "lda";
          OperationMap2[OperationMap2["ldx"] = 30] = "ldx";
          OperationMap2[OperationMap2["ldy"] = 31] = "ldy";
          OperationMap2[OperationMap2["lsr"] = 32] = "lsr";
          OperationMap2[OperationMap2["nop"] = 33] = "nop";
          OperationMap2[OperationMap2["ora"] = 34] = "ora";
          OperationMap2[OperationMap2["pha"] = 35] = "pha";
          OperationMap2[OperationMap2["php"] = 36] = "php";
          OperationMap2[OperationMap2["pla"] = 37] = "pla";
          OperationMap2[OperationMap2["plp"] = 38] = "plp";
          OperationMap2[OperationMap2["rol"] = 39] = "rol";
          OperationMap2[OperationMap2["ror"] = 40] = "ror";
          OperationMap2[OperationMap2["rti"] = 41] = "rti";
          OperationMap2[OperationMap2["rts"] = 42] = "rts";
          OperationMap2[OperationMap2["sbc"] = 43] = "sbc";
          OperationMap2[OperationMap2["sec"] = 44] = "sec";
          OperationMap2[OperationMap2["sed"] = 45] = "sed";
          OperationMap2[OperationMap2["sei"] = 46] = "sei";
          OperationMap2[OperationMap2["sta"] = 47] = "sta";
          OperationMap2[OperationMap2["stx"] = 48] = "stx";
          OperationMap2[OperationMap2["sty"] = 49] = "sty";
          OperationMap2[OperationMap2["tax"] = 50] = "tax";
          OperationMap2[OperationMap2["tay"] = 51] = "tay";
          OperationMap2[OperationMap2["tsx"] = 52] = "tsx";
          OperationMap2[OperationMap2["txa"] = 53] = "txa";
          OperationMap2[OperationMap2["txs"] = 54] = "txs";
          OperationMap2[OperationMap2["tya"] = 55] = "tya";
          OperationMap2[OperationMap2["dop"] = 56] = "dop";
          OperationMap2[OperationMap2["top"] = 57] = "top";
          OperationMap2[OperationMap2["alr"] = 58] = "alr";
          OperationMap2[OperationMap2["axs"] = 59] = "axs";
          OperationMap2[OperationMap2["dcp"] = 60] = "dcp";
          OperationMap2[OperationMap2["lax"] = 61] = "lax";
          OperationMap2[OperationMap2["arr"] = 62] = "arr";
          OperationMap2[OperationMap2["slo"] = 63] = "slo";
          OperationMap2[OperationMap2["aax"] = 64] = "aax";
          OperationMap2[OperationMap2["lar"] = 65] = "lar";
          OperationMap2[OperationMap2["isc"] = 66] = "isc";
          OperationMap2[OperationMap2["aac"] = 67] = "aac";
          OperationMap2[OperationMap2["atx"] = 68] = "atx";
          OperationMap2[OperationMap2["rra"] = 69] = "rra";
          OperationMap2[OperationMap2["rla"] = 70] = "rla";
          OperationMap2[OperationMap2["invalid"] = 71] = "invalid";
        })(OperationMap = Instruction2.OperationMap || (Instruction2.OperationMap = {}));
        Instruction2.opcodes = new Array(256);
      })(Instruction || (Instruction = {}));
      exports.default = Instruction;
      (function(Instruction2) {
        let __init;
        (function(__init2) {
          for (let i = 0; i < 256; i++) {
            Instruction2.opcodes[i] = new Instruction2(71, 12);
          }
          let operation, addressingMode, opcode;
          for (let i = 0; i < 8; i++) {
            switch (i) {
              case 0:
                operation = 34;
                break;
              case 1:
                operation = 1;
                break;
              case 2:
                operation = 23;
                break;
              case 3:
                operation = 0;
                break;
              case 4:
                operation = 47;
                break;
              case 5:
                operation = 29;
                break;
              case 6:
                operation = 17;
                break;
              case 7:
                operation = 43;
                break;
            }
            for (let j = 0; j < 8; j++) {
              switch (j) {
                case 0:
                  addressingMode = 8;
                  break;
                case 1:
                  addressingMode = 2;
                  break;
                case 2:
                  addressingMode = 1;
                  break;
                case 3:
                  addressingMode = 3;
                  break;
                case 4:
                  addressingMode = 11;
                  break;
                case 5:
                  addressingMode = 6;
                  break;
                case 6:
                  addressingMode = 10;
                  break;
                case 7:
                  addressingMode = 7;
                  break;
              }
              if (operation === 47 && addressingMode === 1) {
                addressingMode = 12;
              }
              if (operation !== 71 && addressingMode !== 12) {
                opcode = i << 5 | j << 2 | 1;
                Instruction2.opcodes[opcode] = new Instruction2(operation, addressingMode);
              }
            }
          }
          function set(_opcode, _operation, _addressingMode, _effectiveAdressingMode) {
            if (Instruction2.opcodes[_opcode].operation !== 71) {
              throw new Error("entry for opcode " + _opcode + " already exists");
            }
            Instruction2.opcodes[_opcode] = new Instruction2(_operation, _addressingMode, _effectiveAdressingMode);
          }
          set(6, 2, 2);
          set(10, 2, 0);
          set(14, 2, 3);
          set(22, 2, 6);
          set(30, 2, 7);
          set(38, 39, 2);
          set(42, 39, 0);
          set(46, 39, 3);
          set(54, 39, 6);
          set(62, 39, 7);
          set(70, 32, 2);
          set(74, 32, 0);
          set(78, 32, 3);
          set(86, 32, 6);
          set(94, 32, 7);
          set(102, 40, 2);
          set(106, 40, 0);
          set(110, 40, 3);
          set(118, 40, 6);
          set(126, 40, 7);
          set(134, 48, 2);
          set(142, 48, 3);
          set(150, 48, 9);
          set(162, 30, 1);
          set(166, 30, 2);
          set(174, 30, 3);
          set(182, 30, 9);
          set(190, 30, 10);
          set(198, 20, 2);
          set(206, 20, 3);
          set(214, 20, 6);
          set(222, 20, 7);
          set(230, 24, 2);
          set(238, 24, 3);
          set(246, 24, 6);
          set(254, 24, 7);
          set(36, 6, 2);
          set(44, 6, 3);
          set(76, 27, 3);
          set(108, 27, 4);
          set(132, 49, 2);
          set(140, 49, 3);
          set(148, 49, 6);
          set(160, 31, 1);
          set(164, 31, 2);
          set(172, 31, 3);
          set(180, 31, 6);
          set(188, 31, 7);
          set(192, 19, 1);
          set(196, 19, 2);
          set(204, 19, 3);
          set(224, 18, 1);
          set(228, 18, 2);
          set(236, 18, 3);
          set(16, 9, 5);
          set(48, 7, 5);
          set(80, 11, 5);
          set(112, 12, 5);
          set(144, 3, 5);
          set(176, 4, 5);
          set(208, 8, 5);
          set(240, 5, 5);
          set(0, 10, 0);
          set(32, 28, 0, 3);
          set(64, 41, 0);
          set(96, 42, 0);
          set(8, 36, 0);
          set(40, 38, 0);
          set(72, 35, 0);
          set(104, 37, 0);
          set(136, 22, 0);
          set(168, 51, 0);
          set(200, 26, 0);
          set(232, 25, 0);
          set(24, 13, 0);
          set(56, 44, 0);
          set(88, 15, 0);
          set(120, 46, 0);
          set(152, 55, 0);
          set(184, 16, 0);
          set(216, 14, 0);
          set(248, 45, 0);
          set(138, 53, 0);
          set(154, 54, 0);
          set(170, 50, 0);
          set(186, 52, 0);
          set(202, 21, 0);
          set(234, 33, 0);
          set(26, 33, 0);
          set(58, 33, 0);
          set(90, 33, 0);
          set(122, 33, 0);
          set(218, 33, 0);
          set(250, 33, 0);
          set(4, 56, 2);
          set(20, 56, 6);
          set(52, 56, 6);
          set(68, 56, 2);
          set(84, 56, 6);
          set(100, 56, 2);
          set(116, 56, 6);
          set(128, 56, 1);
          set(130, 56, 1);
          set(137, 56, 1);
          set(194, 56, 1);
          set(212, 56, 6);
          set(226, 56, 1);
          set(244, 56, 6);
          set(12, 57, 3);
          set(28, 57, 7);
          set(60, 57, 7);
          set(92, 57, 7);
          set(124, 57, 7);
          set(220, 57, 7);
          set(252, 57, 7);
          set(235, 43, 1);
          set(75, 58, 1);
          set(203, 59, 1);
          set(199, 60, 2);
          set(215, 60, 6);
          set(207, 60, 3);
          set(223, 60, 7);
          set(219, 60, 10);
          set(195, 60, 8);
          set(211, 60, 11);
          set(167, 61, 2);
          set(183, 61, 9);
          set(175, 61, 3);
          set(191, 61, 10);
          set(163, 61, 8);
          set(179, 61, 11);
          set(107, 62, 1);
          set(7, 63, 2);
          set(23, 63, 6);
          set(15, 63, 3);
          set(31, 63, 7);
          set(27, 63, 10);
          set(3, 63, 8);
          set(19, 63, 11);
          set(135, 64, 2);
          set(151, 64, 9);
          set(131, 64, 8);
          set(143, 64, 3);
          set(187, 65, 10);
          set(231, 66, 2);
          set(247, 66, 6);
          set(239, 66, 3);
          set(255, 66, 7);
          set(251, 66, 10);
          set(227, 66, 8);
          set(243, 66, 11);
          set(11, 67, 1);
          set(43, 67, 1);
          set(171, 68, 1);
          set(103, 69, 2);
          set(119, 69, 6);
          set(111, 69, 3);
          set(127, 69, 7);
          set(123, 69, 10);
          set(99, 69, 8);
          set(115, 69, 11);
          set(39, 70, 2);
          set(55, 70, 6);
          set(47, 70, 3);
          set(63, 70, 7);
          set(59, 70, 10);
          set(35, 70, 8);
          set(51, 70, 11);
        })(__init = Instruction2.__init || (Instruction2.__init = {}));
      })(Instruction || (Instruction = {}));
      exports.default = Instruction;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/absolute.js
  var require_absolute = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/absolute.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.absolute = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var Absolute = class {
        constructor(state, next = () => null) {
          this.reset = () => this._result.read(this._fetchLo, this._state.p);
          this._fetchLo = (value) => {
            this._operand = value;
            this._state.p = this._state.p + 1 & 65535;
            return this._result.read(this._fetchHi, this._state.p);
          };
          this._fetchHi = (value) => {
            this._operand |= value << 8;
            this._state.p = this._state.p + 1 & 65535;
            return this._next(this._operand, this._state);
          };
          this._operand = 0;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._next = next;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Absolute.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Absolute.prototype, "_fetchLo", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Absolute.prototype, "_fetchHi", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Absolute.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Absolute.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], Absolute.prototype, "_next", void 0);
      var absolute = (state, next) => new Absolute(state, next);
      exports.absolute = absolute;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/absoluteIndexed.js
  var require_absoluteIndexed = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/absoluteIndexed.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.absoluteY = exports.absoluteX = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var AbsoluteIndexed = class _AbsoluteIndexed {
        constructor(state, indexExtractor, next = () => null, writeOp = false) {
          this.reset = () => this._result.read(this._fetchLo, this._state.p);
          this._fetchLo = (value) => {
            this._operand = value;
            this._state.p = this._state.p + 1 & 65535;
            return this._result.read(this._fetchHi, this._state.p);
          };
          this._fetchHi = (value) => {
            this._operand |= value << 8;
            this._state.p = this._state.p + 1 & 65535;
            const index = this._indexExtractor(this._state);
            this._carry = (this._operand & 255) + index > 255;
            this._operand = this._operand & 65280 | this._operand + index & 255;
            return this._carry || this._writeOp ? this._result.read(this._dereferenceAndCarry, this._operand) : this._next(this._operand, this._state);
          };
          this._dereferenceAndCarry = (value) => {
            if (this._carry) {
              this._operand = this._operand + 256 & 65535;
            }
            return this._next(this._operand, this._state);
          };
          this._operand = 0;
          this._carry = false;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._indexExtractor = indexExtractor;
          this._next = next;
          this._writeOp = writeOp;
          (0, decorators_1.freezeImmutables)(this);
        }
        static absoluteX(state, next, writeOp) {
          return new _AbsoluteIndexed(state, (s) => s.x, next, writeOp);
        }
        static absoluteY(state, next, writeOp) {
          return new _AbsoluteIndexed(state, (s) => s.y, next, writeOp);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], AbsoluteIndexed.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], AbsoluteIndexed.prototype, "_fetchLo", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], AbsoluteIndexed.prototype, "_fetchHi", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], AbsoluteIndexed.prototype, "_dereferenceAndCarry", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], AbsoluteIndexed.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], AbsoluteIndexed.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], AbsoluteIndexed.prototype, "_indexExtractor", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], AbsoluteIndexed.prototype, "_next", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Boolean)
      ], AbsoluteIndexed.prototype, "_writeOp", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function),
        tslib_1.__metadata("design:paramtypes", [CpuInterface_1.default.State, Function, Boolean]),
        tslib_1.__metadata("design:returntype", AbsoluteIndexed)
      ], AbsoluteIndexed, "absoluteX", null);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function),
        tslib_1.__metadata("design:paramtypes", [CpuInterface_1.default.State, Function, Boolean]),
        tslib_1.__metadata("design:returntype", AbsoluteIndexed)
      ], AbsoluteIndexed, "absoluteY", null);
      var absoluteX = (state, next, writeOp) => AbsoluteIndexed.absoluteX(state, next, writeOp);
      exports.absoluteX = absoluteX;
      var absoluteY = (state, next, writeOp) => AbsoluteIndexed.absoluteY(state, next, writeOp);
      exports.absoluteY = absoluteY;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/dereference.js
  var require_dereference = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/dereference.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.dereference = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var Dereference = class {
        constructor(state, next = () => null) {
          this.reset = (operand) => this._result.read(this._dereference, operand);
          this._dereference = (value) => this._next(value, this._state);
          this._result = new ResultImpl_1.default();
          this._next = next;
          this._state = state;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Dereference.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Dereference.prototype, "_dereference", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Dereference.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Dereference.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], Dereference.prototype, "_next", void 0);
      var dereference = (state, next) => new Dereference(state, next);
      exports.dereference = dereference;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/immediate.js
  var require_immediate = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/immediate.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.immediate = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var Immediate = class {
        constructor(state, next = () => null) {
          this.reset = () => this._result.read(this._fetchOperand, this._state.p);
          this._fetchOperand = (value) => {
            this._operand = value;
            this._state.p = this._state.p + 1 & 65535;
            return this._next(this._operand, this._state);
          };
          this._operand = 0;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._next = next;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Immediate.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Immediate.prototype, "_fetchOperand", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Immediate.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Immediate.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], Immediate.prototype, "_next", void 0);
      var immediate = (state, next) => new Immediate(state, next);
      exports.immediate = immediate;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/indexedIndirectX.js
  var require_indexedIndirectX = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/indexedIndirectX.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.indexedIndirectX = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var IndexedIndirectX = class {
        constructor(state, next = () => null) {
          this.reset = () => this._result.read(this._fetchAddress, this._state.p);
          this._fetchAddress = (value) => {
            this._address = value;
            this._state.p = this._state.p + 1 & 65535;
            return this._result.read(this._addIndex, this._address);
          };
          this._addIndex = (value) => {
            this._address = this._address + this._state.x & 255;
            return this._result.read(this._fetchLo, this._address);
          };
          this._fetchLo = (value) => {
            this._operand = value;
            this._address = this._address + 1 & 255;
            return this._result.read(this._fetchHi, this._address);
          };
          this._fetchHi = (value) => {
            this._operand |= value << 8;
            return this._next(this._operand, this._state);
          };
          this._operand = 0;
          this._address = 0;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._next = next;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectX.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectX.prototype, "_fetchAddress", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectX.prototype, "_addIndex", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectX.prototype, "_fetchLo", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectX.prototype, "_fetchHi", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectX.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], IndexedIndirectX.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], IndexedIndirectX.prototype, "_next", void 0);
      var indexedIndirectX = (state, next) => new IndexedIndirectX(state, next);
      exports.indexedIndirectX = indexedIndirectX;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/indirectIndexedY.js
  var require_indirectIndexedY = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/indirectIndexedY.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.indirectIndexedY = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var IndexedIndirectY = class {
        constructor(state, next = () => null, writeOp) {
          this.reset = () => this._result.read(this._fetchAddress, this._state.p);
          this._fetchAddress = (value) => {
            this._address = value;
            this._state.p = this._state.p + 1 & 65535;
            return this._result.read(this._fetchLo, this._address);
          };
          this._fetchLo = (value) => {
            this._operand = value;
            this._address = this._address + 1 & 255;
            return this._result.read(this._fetchHi, this._address);
          };
          this._fetchHi = (value) => {
            this._operand |= value << 8;
            this._carry = (this._operand & 255) + this._state.y > 255;
            this._operand = this._operand & 65280 | this._operand + this._state.y & 255;
            return this._carry || this._writeOp ? this._result.read(this._dereferenceAndCarry, this._operand) : this._next(this._operand, this._state);
          };
          this._dereferenceAndCarry = (value) => {
            if (this._carry) {
              this._operand = this._operand + 256 & 65535;
            }
            return this._next(this._operand, this._state);
          };
          this._operand = 0;
          this._address = 0;
          this._carry = false;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._next = next;
          this._writeOp = writeOp;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectY.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectY.prototype, "_fetchAddress", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectY.prototype, "_fetchLo", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectY.prototype, "_fetchHi", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectY.prototype, "_dereferenceAndCarry", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], IndexedIndirectY.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], IndexedIndirectY.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], IndexedIndirectY.prototype, "_next", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Boolean)
      ], IndexedIndirectY.prototype, "_writeOp", void 0);
      var indirectIndexedY = (state, next, writeOp) => new IndexedIndirectY(state, next, writeOp);
      exports.indirectIndexedY = indirectIndexedY;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/zeroPage.js
  var require_zeroPage = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/zeroPage.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.zeroPage = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var ZeroPage = class {
        constructor(state, next = () => null) {
          this.reset = () => this._result.read(this._fetchAddress, this._state.p);
          this._fetchAddress = (value) => {
            this._operand = value;
            this._state.p = this._state.p + 1 & 65535;
            return this._next(this._operand, this._state);
          };
          this._operand = 0;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._next = next;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ZeroPage.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ZeroPage.prototype, "_fetchAddress", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ZeroPage.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], ZeroPage.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], ZeroPage.prototype, "_next", void 0);
      var zeroPage = (state, next) => new ZeroPage(state, next);
      exports.zeroPage = zeroPage;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/zeroPageIndexed.js
  var require_zeroPageIndexed = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/zeroPageIndexed.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.zeroPageY = exports.zeroPageX = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var ZeroPageIndexed = class _ZeroPageIndexed {
        constructor(state, indexExtractor, next) {
          this.reset = () => this._result.read(this._fetchAddress, this._state.p);
          this._fetchAddress = (value) => {
            this._operand = value;
            this._state.p = this._state.p + 1 & 65535;
            return this._result.read(this._addIndex, this._operand);
          };
          this._addIndex = (value) => {
            this._operand = this._operand + this._indexExtractor(this._state) & 255;
            return this._next(this._operand, this._state);
          };
          this._operand = 0;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._indexExtractor = indexExtractor;
          this._next = next;
          (0, decorators_1.freezeImmutables)(this);
        }
        static zeroPageX(state, next = () => null) {
          return new _ZeroPageIndexed(state, (s) => s.x, next);
        }
        static zeroPageY(state, next = () => null) {
          return new _ZeroPageIndexed(state, (s) => s.y, next);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ZeroPageIndexed.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ZeroPageIndexed.prototype, "_fetchAddress", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ZeroPageIndexed.prototype, "_addIndex", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ZeroPageIndexed.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], ZeroPageIndexed.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], ZeroPageIndexed.prototype, "_next", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], ZeroPageIndexed.prototype, "_indexExtractor", void 0);
      var zeroPageX = (state, next) => ZeroPageIndexed.zeroPageX(state, next);
      exports.zeroPageX = zeroPageX;
      var zeroPageY = (state, next) => ZeroPageIndexed.zeroPageY(state, next);
      exports.zeroPageY = zeroPageY;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/index.js
  var require_addressing = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.zeroPageY = exports.zeroPageX = exports.zeroPage = exports.indirectIndexedY = exports.indexedIndirectX = exports.immediate = exports.dereference = exports.absoluteY = exports.absoluteX = exports.absolute = void 0;
      var absolute_1 = require_absolute();
      Object.defineProperty(exports, "absolute", { enumerable: true, get: function() {
        return absolute_1.absolute;
      } });
      var absoluteIndexed_1 = require_absoluteIndexed();
      Object.defineProperty(exports, "absoluteX", { enumerable: true, get: function() {
        return absoluteIndexed_1.absoluteX;
      } });
      Object.defineProperty(exports, "absoluteY", { enumerable: true, get: function() {
        return absoluteIndexed_1.absoluteY;
      } });
      var dereference_1 = require_dereference();
      Object.defineProperty(exports, "dereference", { enumerable: true, get: function() {
        return dereference_1.dereference;
      } });
      var immediate_1 = require_immediate();
      Object.defineProperty(exports, "immediate", { enumerable: true, get: function() {
        return immediate_1.immediate;
      } });
      var indexedIndirectX_1 = require_indexedIndirectX();
      Object.defineProperty(exports, "indexedIndirectX", { enumerable: true, get: function() {
        return indexedIndirectX_1.indexedIndirectX;
      } });
      var indirectIndexedY_1 = require_indirectIndexedY();
      Object.defineProperty(exports, "indirectIndexedY", { enumerable: true, get: function() {
        return indirectIndexedY_1.indirectIndexedY;
      } });
      var zeroPage_1 = require_zeroPage();
      Object.defineProperty(exports, "zeroPage", { enumerable: true, get: function() {
        return zeroPage_1.zeroPage;
      } });
      var zeroPageIndexed_1 = require_zeroPageIndexed();
      Object.defineProperty(exports, "zeroPageX", { enumerable: true, get: function() {
        return zeroPageIndexed_1.zeroPageX;
      } });
      Object.defineProperty(exports, "zeroPageY", { enumerable: true, get: function() {
        return zeroPageIndexed_1.zeroPageY;
      } });
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/branch.js
  var require_branch = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/branch.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.branch = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var Branch = class {
        constructor(state, predicate) {
          this.reset = () => this._result.read(this._fetchTarget, this._state.p).poll(true);
          this._fetchTarget = (value) => {
            this._operand = value;
            this._state.p = this._state.p + 1 & 65535;
            return this._predicate(this._state.flags) ? this._result.read(this._firstDummyRead, this._state.p) : null;
          };
          this._firstDummyRead = (value) => {
            this._target = this._state.p + (this._operand & 128 ? this._operand - 256 : this._operand) & 65535;
            if ((this._target & 65280) === (this._state.p & 65280)) {
              this._state.p = this._target;
              return null;
            }
            return this._result.read(this._secondDummyRead, this._state.p & 65280 | this._target & 255).poll(true);
          };
          this._secondDummyRead = (value) => {
            this._state.p = this._target;
            return null;
          };
          this._target = 0;
          this._operand = 0;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._predicate = predicate;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Branch.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Branch.prototype, "_fetchTarget", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Branch.prototype, "_firstDummyRead", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Branch.prototype, "_secondDummyRead", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Branch.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Branch.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], Branch.prototype, "_predicate", void 0);
      var branch = (state, predicate) => new Branch(state, predicate);
      exports.branch = branch;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/jsr.js
  var require_jsr = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/jsr.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.jsr = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var Jsr = class {
        constructor(state) {
          this.reset = () => this._result.read(this._fetchPcl, this._state.p);
          this._fetchPcl = (value) => {
            this._addressLo = value;
            this._state.p = this._state.p + 1 & 65535;
            return this._result.read(this._dummyStackRead, 256 + this._state.s);
          };
          this._dummyStackRead = () => this._result.write(this._pushPch, 256 + this._state.s, this._state.p >>> 8);
          this._pushPch = () => {
            this._state.s = this._state.s - 1 & 255;
            return this._result.write(this._pushPcl, 256 + this._state.s, this._state.p & 255);
          };
          this._pushPcl = () => {
            this._state.s = this._state.s - 1 & 255;
            return this._result.read(this._fetchPch, this._state.p);
          };
          this._fetchPch = (value) => {
            this._state.p = this._addressLo | value << 8;
            return null;
          };
          this._addressLo = 0;
          this._result = new ResultImpl_1.default();
          this._state = state;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Jsr.prototype, "_fetchPcl", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Jsr.prototype, "_dummyStackRead", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Jsr.prototype, "_pushPch", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Jsr.prototype, "_pushPcl", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Jsr.prototype, "_fetchPch", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Jsr.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Jsr.prototype, "_state", void 0);
      var jsr = (state) => new Jsr(state);
      exports.jsr = jsr;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/readModifyWrite.js
  var require_readModifyWrite = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/readModifyWrite.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.readModifyWrite = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var ReadModifyWrite = class {
        constructor(state, operation) {
          this.reset = (address) => {
            this._address = address;
            return this._result.read(this._read, address);
          };
          this._read = (value) => {
            this._operand = value;
            return this._result.write(this._dummyWrite, this._address, this._operand);
          };
          this._dummyWrite = (value) => this._result.write(this._write, this._address, this._operation(this._operand, this._state));
          this._write = () => null;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._operation = operation;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ReadModifyWrite.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ReadModifyWrite.prototype, "_read", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ReadModifyWrite.prototype, "_dummyWrite", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ReadModifyWrite.prototype, "_write", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], ReadModifyWrite.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], ReadModifyWrite.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], ReadModifyWrite.prototype, "_operation", void 0);
      var readModifyWrite = (state, operation) => new ReadModifyWrite(state, operation);
      exports.readModifyWrite = readModifyWrite;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/rts.js
  var require_rts = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/rts.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.rts = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var Rts = class {
        constructor(state) {
          this.reset = () => this._result.read(this._dummyOperandRead, this._state.p);
          this._dummyOperandRead = () => this._result.read(this._dummyStackRead, 256 + this._state.s);
          this._dummyStackRead = () => {
            this._state.s = this._state.s + 1 & 255;
            return this._result.read(this._popPcl, 256 + this._state.s);
          };
          this._popPcl = (value) => {
            this._state.p = this._state.p & 65280 | value;
            this._state.s = this._state.s + 1 & 255;
            return this._result.read(this._popPch, 256 + this._state.s);
          };
          this._popPch = (value) => {
            this._state.p = this._state.p & 255 | value << 8;
            return this._result.read(this._incrementP, this._state.p);
          };
          this._incrementP = () => {
            this._state.p = this._state.p + 1 & 65535;
            return null;
          };
          this._result = new ResultImpl_1.default();
          this._state = state;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rts.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rts.prototype, "_dummyOperandRead", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rts.prototype, "_dummyStackRead", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rts.prototype, "_popPcl", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rts.prototype, "_popPch", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rts.prototype, "_incrementP", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rts.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Rts.prototype, "_state", void 0);
      var rts = (state) => new Rts(state);
      exports.rts = rts;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/nullaryOneCycle.js
  var require_nullaryOneCycle = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/nullaryOneCycle.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.nullaryOneCycle = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var NullaryOneCycle = class {
        constructor(state, operation) {
          this.reset = () => this._result.read(this._executeOperation, this._state.p).poll(true);
          this._executeOperation = () => {
            this._operation(this._state);
            return null;
          };
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._operation = operation;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], NullaryOneCycle.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], NullaryOneCycle.prototype, "_executeOperation", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], NullaryOneCycle.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], NullaryOneCycle.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], NullaryOneCycle.prototype, "_operation", void 0);
      var nullaryOneCycle = (state, operation) => new NullaryOneCycle(state, operation);
      exports.nullaryOneCycle = nullaryOneCycle;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/pull.js
  var require_pull = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/pull.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.pull = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var decorators_1 = require_decorators();
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var Pull = class {
        constructor(state, operation) {
          this.reset = () => this._result.read(this._dummyRead, this._state.p).poll(true);
          this._dummyRead = () => this._result.read(this._incrementS, 256 + this._state.s);
          this._incrementS = () => {
            this._state.s = this._state.s + 1 & 255;
            return this._result.read(this._pull, 256 + this._state.s);
          };
          this._pull = (value) => (this._operation(this._state, value), null);
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._operation = operation;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Pull.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Pull.prototype, "_dummyRead", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Pull.prototype, "_incrementS", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Pull.prototype, "_pull", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Pull.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Pull.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], Pull.prototype, "_operation", void 0);
      var pull = (state, operation) => new Pull(state, operation);
      exports.pull = pull;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/push.js
  var require_push = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/push.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.push = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var decorators_1 = require_decorators();
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var Push = class {
        constructor(state, operation) {
          this.reset = () => this._result.read(this._dummyRead, this._state.p);
          this._dummyRead = () => this._result.write(this._push, 256 + this._state.s, this._operation(this._state));
          this._push = () => {
            this._state.s = this._state.s - 1 & 255;
            return null;
          };
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._operation = operation;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Push.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Push.prototype, "_dummyRead", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Push.prototype, "_push", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Push.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Push.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], Push.prototype, "_operation", void 0);
      var push = (state, operation) => new Push(state, operation);
      exports.push = push;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/rti.js
  var require_rti = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/rti.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.rti = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var Rti = class {
        constructor(state) {
          this.reset = () => this._result.read(this._dummyOperandRead, this._state.p);
          this._dummyOperandRead = () => this._result.read(this._dummyStackRead, 256 + this._state.s);
          this._dummyStackRead = () => {
            this._state.s = this._state.s + 1 & 255;
            return this._result.read(this._popP, 256 + this._state.s);
          };
          this._popP = (value) => {
            this._state.flags = (value | 32) & ~16;
            this._state.s = this._state.s + 1 & 255;
            return this._result.read(this._popPcl, 256 + this._state.s);
          };
          this._popPcl = (value) => {
            this._state.p = this._state.p & 65280 | value;
            this._state.s = this._state.s + 1 & 255;
            return this._result.read(this._popPch, 256 + this._state.s);
          };
          this._popPch = (value) => {
            this._state.p = this._state.p & 255 | value << 8;
            return null;
          };
          this._result = new ResultImpl_1.default();
          this._state = state;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rti.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rti.prototype, "_dummyOperandRead", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rti.prototype, "_dummyStackRead", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rti.prototype, "_popP", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rti.prototype, "_popPcl", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rti.prototype, "_popPch", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Rti.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Rti.prototype, "_state", void 0);
      var rti = (state) => new Rti(state);
      exports.rti = rti;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/write.js
  var require_write = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/write.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.write = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var Write = class {
        constructor(state, operation) {
          this.reset = (operand) => this._result.write(() => null, operand, this._operation(this._state));
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._operation = operation;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Write.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Write.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Write.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], Write.prototype, "_operation", void 0);
      var write = (state, operation) => new Write(state, operation);
      exports.write = write;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/index.js
  var require_instruction = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/instruction/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.write = exports.rti = exports.push = exports.pull = exports.nullaryOneCycle = exports.rts = exports.readModifyWrite = exports.jsr = exports.branch = void 0;
      var branch_1 = require_branch();
      Object.defineProperty(exports, "branch", { enumerable: true, get: function() {
        return branch_1.branch;
      } });
      var jsr_1 = require_jsr();
      Object.defineProperty(exports, "jsr", { enumerable: true, get: function() {
        return jsr_1.jsr;
      } });
      var readModifyWrite_1 = require_readModifyWrite();
      Object.defineProperty(exports, "readModifyWrite", { enumerable: true, get: function() {
        return readModifyWrite_1.readModifyWrite;
      } });
      var rts_1 = require_rts();
      Object.defineProperty(exports, "rts", { enumerable: true, get: function() {
        return rts_1.rts;
      } });
      var nullaryOneCycle_1 = require_nullaryOneCycle();
      Object.defineProperty(exports, "nullaryOneCycle", { enumerable: true, get: function() {
        return nullaryOneCycle_1.nullaryOneCycle;
      } });
      var pull_1 = require_pull();
      Object.defineProperty(exports, "pull", { enumerable: true, get: function() {
        return pull_1.pull;
      } });
      var push_1 = require_push();
      Object.defineProperty(exports, "push", { enumerable: true, get: function() {
        return push_1.push;
      } });
      var rti_1 = require_rti();
      Object.defineProperty(exports, "rti", { enumerable: true, get: function() {
        return rti_1.rti;
      } });
      var write_1 = require_write();
      Object.defineProperty(exports, "write", { enumerable: true, get: function() {
        return write_1.write;
      } });
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/ops.js
  var require_ops = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/ops.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.aac = exports.isc = exports.aax = exports.slo = exports.rla = exports.rra = exports.axs = exports.dcp = exports.alr = exports.arr = exports.rorRmw = exports.rorImmediate = exports.rolRmw = exports.rolImmediate = exports.lsrRmw = exports.lsrImmediate = exports.sbc = exports.cmp = exports.bit = exports.aslRmw = exports.aslImmediate = exports.adc = exports.genUnary = exports.genNullary = exports.genRmw = void 0;
      function setFlagsNZ(operand, state) {
        state.flags = state.flags & ~(128 | 2) | operand & 128 | (operand ? 0 : 2);
      }
      function genRmw(operand, state, operation) {
        const result = operation(operand);
        setFlagsNZ(result, state);
        return result;
      }
      exports.genRmw = genRmw;
      function genNullary(state, operation) {
        setFlagsNZ(operation(state), state);
      }
      exports.genNullary = genNullary;
      function genUnary(operand, state, operation) {
        setFlagsNZ(operation(operand, state), state);
        return null;
      }
      exports.genUnary = genUnary;
      function adc(operand, state) {
        if (state.flags & 8) {
          const d0 = (operand & 15) + (state.a & 15) + (state.flags & 1), d1 = (operand >>> 4) + (state.a >>> 4) + (d0 > 9 ? 1 : 0);
          state.a = d0 % 10 | d1 % 10 << 4;
          state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | (d1 > 9 ? 1 : 0);
        } else {
          const sum = state.a + operand + (state.flags & 1), result = sum & 255;
          state.flags = state.flags & ~(128 | 2 | 1 | 64) | result & 128 | (result ? 0 : 2) | sum >>> 8 | (~(operand ^ state.a) & (result ^ operand) & 128) >>> 1;
          state.a = result;
        }
        return null;
      }
      exports.adc = adc;
      function aslImmediate(state) {
        const old = state.a;
        state.a = state.a << 1 & 255;
        state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | old >>> 7;
      }
      exports.aslImmediate = aslImmediate;
      function aslRmw(operand, state) {
        const result = operand << 1 & 255;
        state.flags = state.flags & ~(128 | 2 | 1) | result & 128 | (result ? 0 : 2) | operand >>> 7;
        return result;
      }
      exports.aslRmw = aslRmw;
      function bit(operand, state) {
        state.flags = state.flags & ~(128 | 64 | 2) | operand & (128 | 64) | (operand & state.a ? 0 : 2);
        return null;
      }
      exports.bit = bit;
      function cmp(operand, state, getRegister) {
        const diff = getRegister(state) + (~operand & 255) + 1;
        state.flags = state.flags & ~(128 | 2 | 1) | diff & 128 | (diff & 255 ? 0 : 2) | diff >>> 8;
      }
      exports.cmp = cmp;
      function sbc(operand, state) {
        if (state.flags & 8) {
          const d0 = (state.a & 15) - (operand & 15) - (~state.flags & 1), d1 = (state.a >>> 4) - (operand >>> 4) - (d0 < 0 ? 1 : 0);
          state.a = (d0 < 0 ? 10 + d0 : d0) | (d1 < 0 ? 10 + d1 : d1) << 4;
          state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | (d1 < 0 ? 0 : 1);
        } else {
          operand = ~operand & 255;
          const sum = state.a + operand + (state.flags & 1), result = sum & 255;
          state.flags = state.flags & ~(128 | 2 | 1 | 64) | result & 128 | (result ? 0 : 2) | sum >>> 8 | (~(operand ^ state.a) & (result ^ operand) & 128) >>> 1;
          state.a = result;
        }
        return null;
      }
      exports.sbc = sbc;
      function lsrImmediate(state) {
        const old = state.a;
        state.a = state.a >>> 1;
        state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | old & 1;
      }
      exports.lsrImmediate = lsrImmediate;
      function lsrRmw(operand, state) {
        const result = operand >>> 1;
        state.flags = state.flags & ~(128 | 2 | 1) | result & 128 | (result ? 0 : 2) | operand & 1;
        return result;
      }
      exports.lsrRmw = lsrRmw;
      function rolImmediate(state) {
        const old = state.a;
        state.a = state.a << 1 & 255 | state.flags & 1;
        state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | old >>> 7;
      }
      exports.rolImmediate = rolImmediate;
      function rolRmw(operand, state) {
        const result = operand << 1 & 255 | state.flags & 1;
        state.flags = state.flags & ~(128 | 2 | 1) | result & 128 | (result ? 0 : 2) | operand >>> 7;
        return result;
      }
      exports.rolRmw = rolRmw;
      function rorImmediate(state) {
        const old = state.a;
        state.a = state.a >>> 1 | (state.flags & 1) << 7;
        state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | old & 1;
      }
      exports.rorImmediate = rorImmediate;
      function rorRmw(operand, state) {
        const result = operand >>> 1 | (state.flags & 1) << 7;
        state.flags = state.flags & ~(128 | 2 | 1) | result & 128 | (result ? 0 : 2) | operand & 1;
        return result;
      }
      exports.rorRmw = rorRmw;
      function arr(operand, state) {
        state.a = (state.a & operand) >>> 1 | (state.flags & 1 ? 128 : 0);
        state.flags = state.flags & ~(1 | 128 | 2 | 64) | (state.a & 64) >>> 6 | (state.a ? 0 : 2) | state.a & 128 | state.a & 64 ^ (state.a & 32) << 1;
      }
      exports.arr = arr;
      function alr(operand, state) {
        const i = state.a & operand;
        state.a = i >>> 1;
        state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | i & 1;
        return null;
      }
      exports.alr = alr;
      function dcp(operand, state) {
        const result = operand + 255 & 255;
        const diff = state.a + (~result & 255) + 1;
        state.flags = state.flags & ~(128 | 2 | 1) | diff & 128 | (diff & 255 ? 0 : 2) | diff >>> 8;
        return result;
      }
      exports.dcp = dcp;
      function axs(operand, state) {
        const value = (state.a & state.x) + (~operand & 255) + 1;
        state.x = value & 255;
        state.flags = state.flags & ~(128 | 2 | 1) | state.x & 128 | (state.x & 255 ? 0 : 2) | value >>> 8;
        return null;
      }
      exports.axs = axs;
      function rra(operand, state) {
        const result = operand >>> 1 | (state.flags & 1) << 7;
        state.flags = state.flags & ~1 | operand & 1;
        adc(result, state);
        return result;
      }
      exports.rra = rra;
      function rla(operand, state) {
        const result = operand << 1 & 255 | state.flags & 1;
        state.flags = state.flags & ~1 | operand >>> 7;
        setFlagsNZ(state.a &= result, state);
        return result;
      }
      exports.rla = rla;
      function slo(operand, state) {
        state.flags = state.flags & ~1 | operand >>> 7;
        const result = operand << 1 & 255;
        state.a = state.a | result;
        setFlagsNZ(state.a, state);
        return result;
      }
      exports.slo = slo;
      function aax(state) {
        const result = state.a & state.x;
        setFlagsNZ(result, state);
        return result;
      }
      exports.aax = aax;
      function isc(operand, state) {
        const result = operand + 1 & 255;
        sbc(result, state);
        return result;
      }
      exports.isc = isc;
      function aac(operand, state) {
        state.a &= operand;
        setFlagsNZ(state.a, state);
        state.flags = state.flags & ~1 | (state.a & 128) >>> 7;
        return null;
      }
      exports.aac = aac;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/indirect.js
  var require_indirect = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/addressing/indirect.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.indirect = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ResultImpl_1 = tslib_1.__importDefault(require_ResultImpl());
      var decorators_1 = require_decorators();
      var Indirect = class {
        constructor(state, next = () => null) {
          this.reset = () => this._result.read(this._fetchAddressLo, this._state.p);
          this._fetchAddressLo = (value) => {
            this._address = value;
            this._state.p = this._state.p + 1 & 65535;
            return this._result.read(this._fetchAddressHi, this._state.p);
          };
          this._fetchAddressHi = (value) => {
            this._address |= value << 8;
            this._state.p = this._state.p + 1 & 65535;
            return this._result.read(this._fetchLo, this._address);
          };
          this._fetchLo = (value) => {
            this._operand = value;
            if ((this._address & 255) === 255) {
              this._address &= 65280;
            } else {
              this._address = this._address + 1 & 65535;
            }
            return this._result.read(this._fetchHi, this._address);
          };
          this._fetchHi = (value) => {
            this._operand |= value << 8;
            return this._next(this._operand, this._state);
          };
          this._operand = 0;
          this._address = 0;
          this._result = new ResultImpl_1.default();
          this._state = state;
          this._next = next;
          (0, decorators_1.freezeImmutables)(this);
        }
      };
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Indirect.prototype, "reset", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Indirect.prototype, "_fetchAddressLo", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Indirect.prototype, "_fetchAddressHi", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Indirect.prototype, "_fetchLo", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Indirect.prototype, "_fetchHi", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Object)
      ], Indirect.prototype, "_result", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", CpuInterface_1.default.State)
      ], Indirect.prototype, "_state", void 0);
      tslib_1.__decorate([
        decorators_1.Immutable,
        tslib_1.__metadata("design:type", Function)
      ], Indirect.prototype, "_next", void 0);
      var indirect = (state, next) => new Indirect(state, next);
      exports.indirect = indirect;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/statemachine/Compiler.js
  var require_Compiler = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/statemachine/Compiler.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var Instruction_1 = tslib_1.__importDefault(require_Instruction());
      var addressing_1 = require_addressing();
      var instruction_1 = require_instruction();
      var ops = tslib_1.__importStar(require_ops());
      var indirect_1 = require_indirect();
      var vector_1 = require_vector();
      var Compiler = class {
        constructor(_state) {
          this._state = _state;
        }
        compile(op) {
          const instruction = Instruction_1.default.opcodes[op];
          switch (instruction.operation) {
            case 0:
              return this._createAddressing(instruction.addressingMode, ops.adc, {
                deref: true
              });
            case 1:
              return this._createAddressing(instruction.addressingMode, (o, s) => ops.genUnary(o, s, (operand, state) => state.a = state.a & operand), {
                deref: true
              });
            case 2:
              return instruction.addressingMode === 0 ? (0, instruction_1.nullaryOneCycle)(this._state, ops.aslImmediate) : this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, ops.aslRmw).reset, { writeOp: true });
            case 6:
              return this._createAddressing(instruction.addressingMode, ops.bit, {
                deref: true
              });
            case 10:
              return (0, vector_1.brk)(this._state);
            case 17:
              return this._createAddressing(instruction.addressingMode, (o, s) => (ops.cmp(o, s, (state) => state.a), null), {
                deref: true
              });
            case 18:
              return this._createAddressing(instruction.addressingMode, (o, s) => (ops.cmp(o, s, (state) => state.x), null), {
                deref: true
              });
            case 19:
              return this._createAddressing(instruction.addressingMode, (o, s) => (ops.cmp(o, s, (state) => state.y), null), {
                deref: true
              });
            case 20:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, (s, o) => ops.genRmw(s, o, (x) => x - 1 & 255)).reset, {
                writeOp: true
              });
            case 21:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => ops.genNullary(s, (state) => state.x = state.x - 1 & 255));
            case 22:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => ops.genNullary(s, (state) => state.y = state.y - 1 & 255));
            case 24:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, (s, o) => ops.genRmw(s, o, (x) => x + 1 & 255)).reset, {
                writeOp: true
              });
            case 25:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => ops.genNullary(s, (state) => state.x = state.x + 1 & 255));
            case 26:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => ops.genNullary(s, (state) => state.y = state.y + 1 & 255));
            case 23:
              return this._createAddressing(instruction.addressingMode, (o, s) => ops.genUnary(o, s, (operand, state) => state.a = state.a ^ operand), {
                deref: true
              });
            case 27:
              return this._createAddressing(instruction.addressingMode, (o, s) => (s.p = o, null));
            case 28:
              return (0, instruction_1.jsr)(this._state);
            case 29:
              return this._createAddressing(instruction.addressingMode, (o, s) => ops.genUnary(o, s, (operand, state) => state.a = operand), {
                deref: true
              });
            case 30:
              return this._createAddressing(instruction.addressingMode, (o, s) => ops.genUnary(o, s, (operand, state) => state.x = operand), {
                deref: true
              });
            case 31:
              return this._createAddressing(instruction.addressingMode, (o, s) => ops.genUnary(o, s, (operand, state) => state.y = operand), {
                deref: true
              });
            case 32:
              return instruction.addressingMode === 0 ? (0, instruction_1.nullaryOneCycle)(this._state, ops.lsrImmediate) : this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, ops.lsrRmw).reset, { writeOp: true });
            case 33:
              return (0, instruction_1.nullaryOneCycle)(this._state, () => void 0);
            case 34:
              return this._createAddressing(instruction.addressingMode, (o, s) => ops.genUnary(o, s, (operand, state) => state.a |= operand), { deref: true });
            case 35:
              return (0, instruction_1.push)(this._state, (s) => s.a);
            case 36:
              return (0, instruction_1.push)(this._state, (s) => s.flags | 16);
            case 37:
              return (0, instruction_1.pull)(this._state, (s, o) => ops.genNullary(s, (state) => state.a = o));
            case 38:
              return (0, instruction_1.pull)(this._state, (s, o) => s.flags = (o | 32) & ~16);
            case 39:
              return instruction.addressingMode === 0 ? (0, instruction_1.nullaryOneCycle)(this._state, ops.rolImmediate) : this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, ops.rolRmw).reset, { writeOp: true });
            case 40:
              return instruction.addressingMode === 0 ? (0, instruction_1.nullaryOneCycle)(this._state, ops.rorImmediate) : this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, ops.rorRmw).reset, { writeOp: true });
            case 41:
              return (0, instruction_1.rti)(this._state);
            case 42:
              return (0, instruction_1.rts)(this._state);
            case 43:
              return this._createAddressing(instruction.addressingMode, ops.sbc, {
                deref: true
              });
            case 48:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.write)(this._state, (s) => s.x).reset, {
                writeOp: true
              });
            case 49:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.write)(this._state, (s) => s.y).reset, {
                writeOp: true
              });
            case 50:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => ops.genNullary(s, (state) => state.x = state.a));
            case 51:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => ops.genNullary(s, (state) => state.y = state.a));
            case 52:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => ops.genNullary(s, (state) => state.x = state.s));
            case 53:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => ops.genNullary(s, (state) => state.a = state.x));
            case 54:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => s.s = s.x);
            case 55:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => ops.genNullary(s, (state) => state.a = state.y));
            case 3:
              return (0, instruction_1.branch)(this._state, (flags) => (flags & 1) === 0);
            case 4:
              return (0, instruction_1.branch)(this._state, (flags) => (flags & 1) > 0);
            case 8:
              return (0, instruction_1.branch)(this._state, (flags) => (flags & 2) === 0);
            case 5:
              return (0, instruction_1.branch)(this._state, (flags) => (flags & 2) > 0);
            case 9:
              return (0, instruction_1.branch)(this._state, (flags) => (flags & 128) === 0);
            case 7:
              return (0, instruction_1.branch)(this._state, (flags) => (flags & 128) > 0);
            case 11:
              return (0, instruction_1.branch)(this._state, (flags) => (flags & 64) === 0);
            case 12:
              return (0, instruction_1.branch)(this._state, (flags) => (flags & 64) > 0);
            case 44:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => s.flags |= 1);
            case 45:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => s.flags |= 8);
            case 46:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => s.flags |= 4);
            case 47:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.write)(this._state, (s) => s.a).reset, {
                writeOp: true
              });
            case 13:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => s.flags &= ~1);
            case 14:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => s.flags &= ~8);
            case 15:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => s.flags &= ~4);
            case 16:
              return (0, instruction_1.nullaryOneCycle)(this._state, (s) => s.flags &= ~64);
            case 56:
            case 57:
              return this._createAddressing(instruction.addressingMode, () => null, { deref: true });
            case 67:
              return this._createAddressing(instruction.addressingMode, ops.aac);
            case 64:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.write)(this._state, ops.aax).reset, {
                writeOp: true
              });
            case 58:
              return this._createAddressing(instruction.addressingMode, ops.alr, {
                deref: true
              });
            case 62:
              return this._createAddressing(instruction.addressingMode, (o, s) => (ops.arr(o, s), null), {
                deref: true
              });
            case 59:
              return this._createAddressing(instruction.addressingMode, ops.axs, {
                deref: true
              });
            case 68:
              return this._createAddressing(instruction.addressingMode, (o, s) => ops.genUnary(o, s, (operand, state) => state.x = state.a = state.a & operand), {
                deref: true
              });
            case 60:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, ops.dcp).reset, {
                writeOp: true
              });
            case 66:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, ops.isc).reset, {
                writeOp: true
              });
            case 61:
              return this._createAddressing(instruction.addressingMode, (o, s) => ops.genUnary(o, s, (operand, state) => state.a = state.x = operand), {
                deref: true
              });
            case 65:
              return this._createAddressing(instruction.addressingMode, (o, s) => ops.genUnary(o, s, (operand, state) => state.s = state.x = state.a = state.s & operand), { deref: true });
            case 70:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, ops.rla).reset, {
                writeOp: true
              });
            case 69:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, ops.rra).reset, {
                writeOp: true
              });
            case 63:
              return this._createAddressing(instruction.addressingMode, (0, instruction_1.readModifyWrite)(this._state, ops.slo).reset, {
                writeOp: true
              });
            default:
              return null;
          }
        }
        _createAddressing(addressingMode, next, { deref = false, writeOp = false } = {}) {
          if (deref && addressingMode !== 1) {
            next = (0, addressing_1.dereference)(this._state, next).reset;
          }
          switch (addressingMode) {
            case 1:
              return (0, addressing_1.immediate)(this._state, next);
            case 2:
              return (0, addressing_1.zeroPage)(this._state, next);
            case 3:
              return (0, addressing_1.absolute)(this._state, next);
            case 6:
              return (0, addressing_1.zeroPageX)(this._state, next);
            case 9:
              return (0, addressing_1.zeroPageY)(this._state, next);
            case 7:
              return (0, addressing_1.absoluteX)(this._state, next, writeOp);
            case 10:
              return (0, addressing_1.absoluteY)(this._state, next, writeOp);
            case 8:
              return (0, addressing_1.indexedIndirectX)(this._state, next);
            case 11:
              return (0, addressing_1.indirectIndexedY)(this._state, next, writeOp);
            case 4:
              return (0, indirect_1.indirect)(this._state, next);
            default:
              throw new Error(`invalid addressing mode ${addressingMode}`);
          }
        }
      };
      exports.default = Compiler;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/StateMachineCpu.js
  var require_StateMachineCpu = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/StateMachineCpu.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var vector_1 = require_vector();
      var Compiler_1 = tslib_1.__importDefault(require_Compiler());
      var StateMachineCpu = class {
        constructor(_bus, _rng) {
          this._bus = _bus;
          this._rng = _rng;
          this.executionState = 0;
          this.state = new CpuInterface_1.default.State();
          this._invalidInstructionCallback = null;
          this._interruptPending = false;
          this._nmiPending = false;
          this._halt = false;
          this._pollInterruptsAfterLastInstruction = false;
          this._lastInstructionPointer = 0;
          this._operations = new Array(255);
          this._opBoot = (0, vector_1.boot)(this.state);
          this._opIrq = (0, vector_1.irq)(this.state);
          this._opNmi = (0, vector_1.nmi)(this.state);
          const compiler = new Compiler_1.default(this.state);
          for (let op = 0; op < 256; op++) {
            this._operations[op] = compiler.compile(op);
          }
          this.reset();
        }
        reset() {
          this.state.a = this._rng ? this._rng.int(255) : 0;
          this.state.x = this._rng ? this._rng.int(255) : 0;
          this.state.y = this._rng ? this._rng.int(255) : 0;
          this.state.s = 253;
          this.state.p = this._rng ? this._rng.int(65535) : 0;
          this.state.flags = (this._rng ? this._rng.int(255) : 0) | 4 | 32 | 16;
          this.state.irq = false;
          this.state.nmi = false;
          this.executionState = 0;
          this._interruptPending = false;
          this._nmiPending = false;
          this._halt = false;
          this._lastResult = this._opBoot.reset(void 0);
          this._lastInstructionPointer = 0;
          return this;
        }
        setInterrupt(i) {
          this._interruptPending = i;
          return this;
        }
        isInterrupt() {
          return this._interruptPending;
        }
        nmi() {
          this._nmiPending = true;
          return this;
        }
        halt() {
          this._halt = true;
          return this;
        }
        resume() {
          this._halt = false;
          return this;
        }
        isHalt() {
          return this._halt;
        }
        setInvalidInstructionCallback(callback) {
          this._invalidInstructionCallback = callback;
          return this;
        }
        getInvalidInstructionCallback() {
          return this._invalidInstructionCallback;
        }
        getLastInstructionPointer() {
          return this._lastInstructionPointer;
        }
        cycle() {
          if (this._halt && (!this._lastResult || this._lastResult.cycleType === 0)) {
            return this;
          }
          if (this.executionState === 1) {
            this._fetch();
            return this;
          }
          let value;
          switch (this._lastResult.cycleType) {
            case 0:
              value = this._bus.read(this._lastResult.address);
              break;
            case 1:
              value = this._lastResult.value;
              this._bus.write(this._lastResult.address, value);
              break;
            default:
              throw new Error("invalid cycle type");
          }
          if (this._lastResult.pollInterrupts) {
            this._pollInterrupts();
            this._lastResult.pollInterrupts = false;
            this._pollInterruptsAfterLastInstruction = false;
          }
          this._lastResult = this._lastResult.nextStep(value);
          if (this._lastResult === null) {
            this.executionState = 1;
          }
          return this;
        }
        _fetch() {
          if (this._pollInterruptsAfterLastInstruction) {
            this._pollInterrupts();
          }
          this._lastInstructionPointer = this.state.p;
          let operation;
          const opcode = this._bus.read(this.state.p);
          if (this.state.nmi) {
            operation = this._opNmi;
            this._pollInterruptsAfterLastInstruction = false;
          } else if (this.state.irq) {
            operation = this._opIrq;
            this._pollInterruptsAfterLastInstruction = false;
          } else {
            operation = this._operations[opcode];
            this.state.p = this.state.p + 1 & 65535;
            this._pollInterruptsAfterLastInstruction = true;
          }
          if (!operation) {
            if (this._invalidInstructionCallback) {
              this._invalidInstructionCallback(this);
            }
            return;
          }
          this.executionState = 2;
          this._lastResult = operation.reset(void 0);
        }
        _pollInterrupts() {
          this.state.irq = false;
          if (this._nmiPending) {
            this.state.nmi = true;
            this._nmiPending = false;
            return;
          }
          if (this._interruptPending && !this.state.nmi && !(this.state.flags & 4)) {
            this.state.irq = true;
          }
        }
      };
      exports.default = StateMachineCpu;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/ops.js
  var require_ops2 = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/ops.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.opTxa = exports.opTsx = exports.opTay = exports.opTax = exports.opSty = exports.opStx = exports.opSta = exports.opSei = exports.opSed = exports.opSec = exports.opSbc = exports.opRts = exports.opRti = exports.opRorMem = exports.opRorAcc = exports.opRolMem = exports.opRolAcc = exports.opPla = exports.opPha = exports.opPlp = exports.opPhp = exports.opOra = exports.opNop = exports.opLsrMem = exports.opLsrAcc = exports.opLdy = exports.opLdx = exports.opLda = exports.opJsr = exports.opJmp = exports.opIny = exports.opInx = exports.opInc = exports.opDey = exports.opEor = exports.opDex = exports.opDec = exports.opCpy = exports.opCpx = exports.opCmp = exports.opClv = exports.opCli = exports.opCld = exports.opClc = exports.opBrk = exports.opBit = exports.opAslMem = exports.opAslAcc = exports.opAnd = exports.opAdc = void 0;
      exports.opRla = exports.opRra = exports.opAtx = exports.opAac = exports.opIsc = exports.opLar = exports.opAax = exports.opSlo = exports.opArr = exports.opLax = exports.opDcp = exports.opAxs = exports.opAlr = exports.opTya = exports.opTxs = void 0;
      function restoreFlagsFromStack(state, bus) {
        state.s = state.s + 1 & 255;
        state.flags = (bus.read(256 + state.s) | 32) & ~16;
      }
      function setFlagsNZ(state, operand) {
        state.flags = state.flags & ~(128 | 2) | operand & 128 | (operand ? 0 : 2);
      }
      function opAdc(state, bus, operand) {
        if (state.flags & 8) {
          const d0 = (operand & 15) + (state.a & 15) + (state.flags & 1), d1 = (operand >>> 4) + (state.a >>> 4) + (d0 > 9 ? 1 : 0);
          state.a = d0 % 10 | d1 % 10 << 4;
          state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | (d1 > 9 ? 1 : 0);
        } else {
          const sum = state.a + operand + (state.flags & 1), result = sum & 255;
          state.flags = state.flags & ~(128 | 2 | 1 | 64) | result & 128 | (result ? 0 : 2) | sum >>> 8 | (~(operand ^ state.a) & (result ^ operand) & 128) >>> 1;
          state.a = result;
        }
      }
      exports.opAdc = opAdc;
      function opAnd(state, bus, operand) {
        state.a &= operand;
        setFlagsNZ(state, state.a);
      }
      exports.opAnd = opAnd;
      function opAslAcc(state) {
        const old = state.a;
        state.a = state.a << 1 & 255;
        state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | old >>> 7;
      }
      exports.opAslAcc = opAslAcc;
      function opAslMem(state, bus, operand) {
        const old = bus.read(operand), value = old << 1 & 255;
        bus.write(operand, value);
        state.flags = state.flags & ~(128 | 2 | 1) | value & 128 | (value ? 0 : 2) | old >>> 7;
      }
      exports.opAslMem = opAslMem;
      function opBit(state, bus, operand) {
        state.flags = state.flags & ~(128 | 64 | 2) | operand & (128 | 64) | (operand & state.a ? 0 : 2);
      }
      exports.opBit = opBit;
      function opBrk(state, bus) {
        const nextOpAddr = state.p + 1 & 65535;
        let vector = 65534;
        if (state.nmi) {
          vector = 65530;
          state.nmi = false;
        }
        state.nmi = state.irq = false;
        bus.write(state.s + 256, nextOpAddr >>> 8 & 255);
        state.s = state.s + 255 & 255;
        bus.write(state.s + 256, nextOpAddr & 255);
        state.s = state.s + 255 & 255;
        bus.write(state.s + 256, state.flags | 16);
        state.s = state.s + 255 & 255;
        state.flags |= 4;
        state.p = bus.readWord(vector);
      }
      exports.opBrk = opBrk;
      function opClc(state) {
        state.flags &= ~1;
      }
      exports.opClc = opClc;
      function opCld(state) {
        state.flags &= ~8;
      }
      exports.opCld = opCld;
      function opCli(state) {
        state.flags &= ~4;
      }
      exports.opCli = opCli;
      function opClv(state) {
        state.flags &= ~64;
      }
      exports.opClv = opClv;
      function opCmp(state, bus, operand) {
        const diff = state.a + (~operand & 255) + 1;
        state.flags = state.flags & ~(128 | 2 | 1) | diff & 128 | (diff & 255 ? 0 : 2) | diff >>> 8;
      }
      exports.opCmp = opCmp;
      function opCpx(state, bus, operand) {
        const diff = state.x + (~operand & 255) + 1;
        state.flags = state.flags & ~(128 | 2 | 1) | diff & 128 | (diff & 255 ? 0 : 2) | diff >>> 8;
      }
      exports.opCpx = opCpx;
      function opCpy(state, bus, operand) {
        const diff = state.y + (~operand & 255) + 1;
        state.flags = state.flags & ~(128 | 2 | 1) | diff & 128 | (diff & 255 ? 0 : 2) | diff >>> 8;
      }
      exports.opCpy = opCpy;
      function opDec(state, bus, operand) {
        const value = bus.read(operand) + 255 & 255;
        bus.write(operand, value);
        setFlagsNZ(state, value);
      }
      exports.opDec = opDec;
      function opDex(state) {
        state.x = state.x + 255 & 255;
        setFlagsNZ(state, state.x);
      }
      exports.opDex = opDex;
      function opEor(state, bus, operand) {
        state.a = state.a ^ operand;
        setFlagsNZ(state, state.a);
      }
      exports.opEor = opEor;
      function opDey(state) {
        state.y = state.y + 255 & 255;
        setFlagsNZ(state, state.y);
      }
      exports.opDey = opDey;
      function opInc(state, bus, operand) {
        const value = bus.read(operand) + 1 & 255;
        bus.write(operand, value);
        setFlagsNZ(state, value);
      }
      exports.opInc = opInc;
      function opInx(state) {
        state.x = state.x + 1 & 255;
        setFlagsNZ(state, state.x);
      }
      exports.opInx = opInx;
      function opIny(state) {
        state.y = state.y + 1 & 255;
        setFlagsNZ(state, state.y);
      }
      exports.opIny = opIny;
      function opJmp(state, bus, operand) {
        state.p = operand;
      }
      exports.opJmp = opJmp;
      function opJsr(state, bus, operand) {
        const returnPtr = state.p + 1 & 65535, addrLo = bus.read(state.p);
        bus.read(256 + state.s);
        bus.write(256 + state.s, returnPtr >>> 8);
        state.s = state.s + 255 & 255;
        bus.write(256 + state.s, returnPtr & 255);
        state.s = state.s + 255 & 255;
        state.p = addrLo | bus.read(state.p + 1 & 65535) << 8;
      }
      exports.opJsr = opJsr;
      function opLda(state, bus, operand, addressingMode) {
        state.a = addressingMode === 1 ? operand : bus.read(operand);
        setFlagsNZ(state, state.a);
      }
      exports.opLda = opLda;
      function opLdx(state, bus, operand, addressingMode) {
        state.x = addressingMode === 1 ? operand : bus.read(operand);
        setFlagsNZ(state, state.x);
      }
      exports.opLdx = opLdx;
      function opLdy(state, bus, operand, addressingMode) {
        state.y = addressingMode === 1 ? operand : bus.read(operand);
        setFlagsNZ(state, state.y);
      }
      exports.opLdy = opLdy;
      function opLsrAcc(state) {
        const old = state.a;
        state.a = state.a >>> 1;
        state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | old & 1;
      }
      exports.opLsrAcc = opLsrAcc;
      function opLsrMem(state, bus, operand) {
        const old = bus.read(operand), value = old >>> 1;
        bus.write(operand, value);
        state.flags = state.flags & ~(128 | 2 | 1) | value & 128 | (value ? 0 : 2) | old & 1;
      }
      exports.opLsrMem = opLsrMem;
      function opNop() {
      }
      exports.opNop = opNop;
      function opOra(state, bus, operand) {
        state.a |= operand;
        setFlagsNZ(state, state.a);
      }
      exports.opOra = opOra;
      function opPhp(state, bus) {
        bus.write(256 + state.s, state.flags | 16);
        state.s = state.s + 255 & 255;
      }
      exports.opPhp = opPhp;
      function opPlp(state, bus) {
        restoreFlagsFromStack(state, bus);
      }
      exports.opPlp = opPlp;
      function opPha(state, bus) {
        bus.write(256 + state.s, state.a);
        state.s = state.s + 255 & 255;
      }
      exports.opPha = opPha;
      function opPla(state, bus) {
        state.s = state.s + 1 & 255;
        state.a = bus.read(256 + state.s);
        setFlagsNZ(state, state.a);
      }
      exports.opPla = opPla;
      function opRolAcc(state) {
        const old = state.a;
        state.a = state.a << 1 & 255 | state.flags & 1;
        state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | old >>> 7;
      }
      exports.opRolAcc = opRolAcc;
      function opRolMem(state, bus, operand) {
        const old = bus.read(operand), value = old << 1 & 255 | state.flags & 1;
        bus.write(operand, value);
        state.flags = state.flags & ~(128 | 2 | 1) | value & 128 | (value ? 0 : 2) | old >>> 7;
      }
      exports.opRolMem = opRolMem;
      function opRorAcc(state) {
        const old = state.a;
        state.a = state.a >>> 1 | (state.flags & 1) << 7;
        state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | old & 1;
      }
      exports.opRorAcc = opRorAcc;
      function opRorMem(state, bus, operand) {
        const old = bus.read(operand), value = old >>> 1 | (state.flags & 1) << 7;
        bus.write(operand, value);
        state.flags = state.flags & ~(128 | 2 | 1) | value & 128 | (value ? 0 : 2) | old & 1;
      }
      exports.opRorMem = opRorMem;
      function opRti(state, bus) {
        let returnPtr;
        restoreFlagsFromStack(state, bus);
        state.s = state.s + 1 & 255;
        returnPtr = bus.read(256 + state.s);
        state.s = state.s + 1 & 255;
        returnPtr |= bus.read(256 + state.s) << 8;
        state.p = returnPtr;
      }
      exports.opRti = opRti;
      function opRts(state, bus) {
        let returnPtr;
        bus.read(256 + state.s);
        state.s = state.s + 1 & 255;
        returnPtr = bus.read(256 + state.s);
        state.s = state.s + 1 & 255;
        returnPtr += bus.read(256 + state.s) << 8;
        state.p = returnPtr + 1 & 65535;
      }
      exports.opRts = opRts;
      function opSbc(state, bus, operand) {
        if (state.flags & 8) {
          const d0 = (state.a & 15) - (operand & 15) - (~state.flags & 1), d1 = (state.a >>> 4) - (operand >>> 4) - (d0 < 0 ? 1 : 0);
          state.a = (d0 < 0 ? 10 + d0 : d0) | (d1 < 0 ? 10 + d1 : d1) << 4;
          state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | (d1 < 0 ? 0 : 1);
        } else {
          operand = ~operand & 255;
          const sum = state.a + operand + (state.flags & 1), result = sum & 255;
          state.flags = state.flags & ~(128 | 2 | 1 | 64) | result & 128 | (result ? 0 : 2) | sum >>> 8 | (~(operand ^ state.a) & (result ^ operand) & 128) >>> 1;
          state.a = result;
        }
      }
      exports.opSbc = opSbc;
      function opSec(state) {
        state.flags |= 1;
      }
      exports.opSec = opSec;
      function opSed(state) {
        state.flags |= 8;
      }
      exports.opSed = opSed;
      function opSei(state) {
        state.flags |= 4;
      }
      exports.opSei = opSei;
      function opSta(state, bus, operand) {
        bus.write(operand, state.a);
      }
      exports.opSta = opSta;
      function opStx(state, bus, operand) {
        bus.write(operand, state.x);
      }
      exports.opStx = opStx;
      function opSty(state, bus, operand) {
        bus.write(operand, state.y);
      }
      exports.opSty = opSty;
      function opTax(state) {
        state.x = state.a;
        setFlagsNZ(state, state.a);
      }
      exports.opTax = opTax;
      function opTay(state) {
        state.y = state.a;
        setFlagsNZ(state, state.a);
      }
      exports.opTay = opTay;
      function opTsx(state) {
        state.x = state.s;
        setFlagsNZ(state, state.x);
      }
      exports.opTsx = opTsx;
      function opTxa(state) {
        state.a = state.x;
        setFlagsNZ(state, state.a);
      }
      exports.opTxa = opTxa;
      function opTxs(state) {
        state.s = state.x;
      }
      exports.opTxs = opTxs;
      function opTya(state) {
        state.a = state.y;
        setFlagsNZ(state, state.a);
      }
      exports.opTya = opTya;
      function opAlr(state, bus, operand) {
        const i = state.a & operand;
        state.a = i >>> 1;
        state.flags = state.flags & ~(128 | 2 | 1) | state.a & 128 | (state.a ? 0 : 2) | i & 1;
      }
      exports.opAlr = opAlr;
      function opAxs(state, bus, operand) {
        const value = (state.a & state.x) + (~operand & 255) + 1;
        state.x = value & 255;
        state.flags = state.flags & ~(128 | 2 | 1) | state.x & 128 | (state.x & 255 ? 0 : 2) | value >>> 8;
      }
      exports.opAxs = opAxs;
      function opDcp(state, bus, operand) {
        const value = bus.read(operand) + 255 & 255;
        bus.write(operand, value);
        const diff = state.a + (~value & 255) + 1;
        state.flags = state.flags & ~(128 | 2 | 1) | diff & 128 | (diff & 255 ? 0 : 2) | diff >>> 8;
      }
      exports.opDcp = opDcp;
      function opLax(state, bus, operand) {
        state.a = operand;
        state.x = operand;
        setFlagsNZ(state, operand);
      }
      exports.opLax = opLax;
      function opArr(state, bus, operand) {
        state.a = (state.a & operand) >>> 1 | (state.flags & 1 ? 128 : 0);
        state.flags = state.flags & ~(1 | 128 | 2 | 64) | (state.a & 64) >>> 6 | (state.a ? 0 : 2) | state.a & 128 | state.a & 64 ^ (state.a & 32) << 1;
      }
      exports.opArr = opArr;
      function opSlo(state, bus, operand) {
        let value = bus.read(operand);
        state.flags = state.flags & ~1 | value >>> 7;
        value = value << 1 & 255;
        bus.write(operand, value);
        state.a = state.a | value;
        setFlagsNZ(state, state.a);
      }
      exports.opSlo = opSlo;
      function opAax(state, bus, operand) {
        const value = state.x & state.a;
        bus.write(operand, value);
        setFlagsNZ(state, value);
      }
      exports.opAax = opAax;
      function opLar(state, bus, operand) {
        state.s = state.a = state.x = state.s & operand;
        setFlagsNZ(state, state.a);
      }
      exports.opLar = opLar;
      function opIsc(state, bus, operand) {
        const value = bus.read(operand) + 1 & 255;
        bus.write(operand, value);
        opSbc(state, bus, value);
      }
      exports.opIsc = opIsc;
      function opAac(state, bus, operand) {
        state.a &= operand;
        setFlagsNZ(state, state.a);
        state.flags = state.flags & ~1 | (state.a & 128) >>> 7;
      }
      exports.opAac = opAac;
      function opAtx(state, bus, operand) {
        state.a &= operand;
        state.x = state.a;
        setFlagsNZ(state, state.a);
      }
      exports.opAtx = opAtx;
      function opRra(state, bus, operand) {
        const old = bus.read(operand), value = old >>> 1 | (state.flags & 1) << 7;
        bus.write(operand, value);
        state.flags = state.flags & ~1 | old & 1;
        opAdc(state, bus, value);
      }
      exports.opRra = opRra;
      function opRla(state, bus, operand) {
        const old = bus.read(operand), value = old << 1 & 255 | state.flags & 1;
        bus.write(operand, value);
        state.flags = state.flags & ~1 | old >>> 7;
        opAnd(state, bus, value);
      }
      exports.opRla = opRla;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/BatchedAccessCpu.js
  var require_BatchedAccessCpu = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/BatchedAccessCpu.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = exports.opNmi = exports.opIrq = exports.opBoot = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var Instruction_1 = tslib_1.__importDefault(require_Instruction());
      var CpuInterface_1 = tslib_1.__importDefault(require_CpuInterface());
      var ops = tslib_1.__importStar(require_ops2());
      function opBoot(state, bus) {
        state.p = bus.readWord(65532);
      }
      exports.opBoot = opBoot;
      function dispatchInterrupt(state, bus, vector) {
        const nextOpAddr = state.p;
        if (state.nmi) {
          vector = 65530;
        }
        state.nmi = state.irq = false;
        bus.write(state.s + 256, nextOpAddr >>> 8 & 255);
        state.s = state.s + 255 & 255;
        bus.write(state.s + 256, nextOpAddr & 255);
        state.s = state.s + 255 & 255;
        bus.write(state.s + 256, state.flags & ~16);
        state.s = state.s + 255 & 255;
        state.flags |= 4;
        state.p = bus.readWord(vector);
      }
      function opIrq(state, bus) {
        dispatchInterrupt(state, bus, 65534);
      }
      exports.opIrq = opIrq;
      function opNmi(state, bus) {
        dispatchInterrupt(state, bus, 65530);
      }
      exports.opNmi = opNmi;
      var BatchedAccessCpu = class {
        constructor(_bus, _rng) {
          this._bus = _bus;
          this._rng = _rng;
          this.executionState = 0;
          this.state = new CpuInterface_1.default.State();
          this._opCycles = 0;
          this._instructionCallback = null;
          this._invalidInstructionCallback = null;
          this._interruptPending = false;
          this._nmiPending = false;
          this._interuptCheck = 0;
          this._halted = false;
          this._operand = 0;
          this._lastInstructionPointer = 0;
          this._currentAddressingMode = 12;
          this._dereference = false;
          this.reset();
        }
        setInterrupt(irq) {
          this._interruptPending = irq;
          return this;
        }
        isInterrupt() {
          return this._interruptPending;
        }
        nmi() {
          this._nmiPending = true;
          return this;
        }
        halt() {
          this._halted = true;
          return this;
        }
        resume() {
          this._halted = false;
          return this;
        }
        isHalt() {
          return this._halted;
        }
        setInvalidInstructionCallback(callback) {
          this._invalidInstructionCallback = callback;
          return this;
        }
        getInvalidInstructionCallback() {
          return this._invalidInstructionCallback;
        }
        getLastInstructionPointer() {
          return this._lastInstructionPointer;
        }
        reset() {
          this.state.a = this._rng ? this._rng.int(255) : 0;
          this.state.x = this._rng ? this._rng.int(255) : 0;
          this.state.y = this._rng ? this._rng.int(255) : 0;
          this.state.s = 253;
          this.state.p = this._rng ? this._rng.int(65535) : 0;
          this.state.flags = (this._rng ? this._rng.int(255) : 0) | 4 | 32 | 16;
          this.state.irq = false;
          this.state.nmi = false;
          this.executionState = 0;
          this._opCycles = 7;
          this._interruptPending = false;
          this._nmiPending = false;
          this._instructionCallback = opBoot;
          return this;
        }
        cycle() {
          if (this._halted) {
            return this;
          }
          switch (this.executionState) {
            case 0:
            case 2:
              if (--this._opCycles === 0) {
                if (this._dereference) {
                  this._operand = this._bus.read(this._operand);
                }
                if (this._interuptCheck === 1) {
                  this._checkForInterrupts();
                }
                this._instructionCallback(this.state, this._bus, this._operand, this._currentAddressingMode);
                this.executionState = 1;
                if (this._interuptCheck === 0) {
                  this._checkForInterrupts();
                }
              }
              break;
            case 1:
              if (this.state.nmi) {
                this._instructionCallback = opNmi;
                this._opCycles = 6;
                this.state.nmi = this.state.irq = false;
                this._interuptCheck = 1;
                this.executionState = 2;
                return this;
              }
              if (this.state.irq) {
                this._instructionCallback = opIrq;
                this._opCycles = 6;
                this.state.nmi = this.state.irq = false;
                this._interuptCheck = 1;
                this.executionState = 2;
                return this;
              }
              this._fetch();
              break;
          }
          return this;
        }
        _fetch() {
          const instruction = Instruction_1.default.opcodes[this._bus.read(this.state.p)];
          let addressingMode = instruction.addressingMode, dereference = false, slowIndexedAccess = false;
          this._lastInstructionPointer = this.state.p;
          this._currentAddressingMode = addressingMode;
          this._interuptCheck = 0;
          switch (instruction.operation) {
            case 0:
              this._opCycles = 0;
              this._instructionCallback = ops.opAdc;
              dereference = true;
              break;
            case 1:
              this._opCycles = 0;
              this._instructionCallback = ops.opAnd;
              dereference = true;
              break;
            case 2:
              if (addressingMode === 0) {
                this._opCycles = 1;
                this._instructionCallback = ops.opAslAcc;
              } else {
                this._opCycles = 3;
                this._instructionCallback = ops.opAslMem;
                slowIndexedAccess = true;
              }
              break;
            case 3:
              if (this.state.flags & 1) {
                addressingMode = 0;
                this._instructionCallback = ops.opNop;
                this.state.p = this.state.p + 1 & 65535;
                this._opCycles = 1;
              } else {
                this._instructionCallback = ops.opJmp;
                this._opCycles = 0;
              }
              break;
            case 4:
              if (this.state.flags & 1) {
                this._instructionCallback = ops.opJmp;
                this._opCycles = 0;
              } else {
                addressingMode = 0;
                this._instructionCallback = ops.opNop;
                this.state.p = this.state.p + 1 & 65535;
                this._opCycles = 1;
              }
              break;
            case 5:
              if (this.state.flags & 2) {
                this._instructionCallback = ops.opJmp;
                this._opCycles = 0;
              } else {
                addressingMode = 0;
                this._instructionCallback = ops.opNop;
                this.state.p = this.state.p + 1 & 65535;
                this._opCycles = 1;
              }
              break;
            case 6:
              this._opCycles = 0;
              this._instructionCallback = ops.opBit;
              dereference = true;
              break;
            case 7:
              if (this.state.flags & 128) {
                this._instructionCallback = ops.opJmp;
                this._opCycles = 0;
              } else {
                addressingMode = 0;
                this._instructionCallback = ops.opNop;
                this.state.p = this.state.p + 1 & 65535;
                this._opCycles = 1;
              }
              break;
            case 8:
              if (this.state.flags & 2) {
                addressingMode = 0;
                this._instructionCallback = ops.opNop;
                this.state.p = this.state.p + 1 & 65535;
                this._opCycles = 1;
              } else {
                this._instructionCallback = ops.opJmp;
                this._opCycles = 0;
              }
              break;
            case 9:
              if (this.state.flags & 128) {
                addressingMode = 0;
                this._instructionCallback = ops.opNop;
                this.state.p = this.state.p + 1 & 65535;
                this._opCycles = 1;
              } else {
                this._instructionCallback = ops.opJmp;
                this._opCycles = 0;
              }
              break;
            case 11:
              if (this.state.flags & 64) {
                addressingMode = 0;
                this._instructionCallback = ops.opNop;
                this.state.p = this.state.p + 1 & 65535;
                this._opCycles = 1;
              } else {
                this._instructionCallback = ops.opJmp;
                this._opCycles = 0;
              }
              break;
            case 12:
              if (this.state.flags & 64) {
                this._instructionCallback = ops.opJmp;
                this._opCycles = 0;
              } else {
                addressingMode = 0;
                this._instructionCallback = ops.opNop;
                this.state.p = this.state.p + 1 & 65535;
                this._opCycles = 1;
              }
              break;
            case 10:
              this._opCycles = 6;
              this._instructionCallback = ops.opBrk;
              this._interuptCheck = 1;
              break;
            case 13:
              this._opCycles = 1;
              this._instructionCallback = ops.opClc;
              break;
            case 14:
              this._opCycles = 1;
              this._instructionCallback = ops.opCld;
              break;
            case 15:
              this._opCycles = 1;
              this._instructionCallback = ops.opCli;
              this._interuptCheck = 1;
              break;
            case 16:
              this._opCycles = 1;
              this._instructionCallback = ops.opClv;
              break;
            case 17:
              this._opCycles = 0;
              this._instructionCallback = ops.opCmp;
              dereference = true;
              break;
            case 18:
              this._opCycles = 0;
              this._instructionCallback = ops.opCpx;
              dereference = true;
              break;
            case 19:
              this._opCycles = 0;
              this._instructionCallback = ops.opCpy;
              dereference = true;
              break;
            case 20:
              this._opCycles = 3;
              this._instructionCallback = ops.opDec;
              slowIndexedAccess = true;
              break;
            case 21:
              this._opCycles = 1;
              this._instructionCallback = ops.opDex;
              break;
            case 22:
              this._opCycles = 1;
              this._instructionCallback = ops.opDey;
              break;
            case 23:
              this._opCycles = 0;
              this._instructionCallback = ops.opEor;
              dereference = true;
              break;
            case 24:
              this._opCycles = 3;
              this._instructionCallback = ops.opInc;
              slowIndexedAccess = true;
              break;
            case 25:
              this._opCycles = 1;
              this._instructionCallback = ops.opInx;
              break;
            case 26:
              this._opCycles = 1;
              this._instructionCallback = ops.opIny;
              break;
            case 27:
              this._opCycles = 0;
              this._instructionCallback = ops.opJmp;
              break;
            case 28:
              this._opCycles = 5;
              this._instructionCallback = ops.opJsr;
              break;
            case 29:
              this._opCycles = addressingMode === 1 ? 0 : 1;
              this._instructionCallback = ops.opLda;
              break;
            case 30:
              this._opCycles = addressingMode === 1 ? 0 : 1;
              this._instructionCallback = ops.opLdx;
              break;
            case 31:
              this._opCycles = addressingMode === 1 ? 0 : 1;
              this._instructionCallback = ops.opLdy;
              break;
            case 32:
              if (addressingMode === 0) {
                this._opCycles = 1;
                this._instructionCallback = ops.opLsrAcc;
              } else {
                this._opCycles = 3;
                this._instructionCallback = ops.opLsrMem;
                slowIndexedAccess = true;
              }
              break;
            case 33:
              this._opCycles = 1;
              this._instructionCallback = ops.opNop;
              break;
            case 56:
            case 57:
              this._opCycles = 0;
              dereference = true;
              this._instructionCallback = ops.opNop;
              break;
            case 34:
              this._opCycles = 0;
              this._instructionCallback = ops.opOra;
              dereference = true;
              break;
            case 36:
              this._opCycles = 2;
              this._instructionCallback = ops.opPhp;
              break;
            case 35:
              this._opCycles = 2;
              this._instructionCallback = ops.opPha;
              break;
            case 37:
              this._opCycles = 3;
              this._instructionCallback = ops.opPla;
              break;
            case 38:
              this._opCycles = 3;
              this._instructionCallback = ops.opPlp;
              this._interuptCheck = 1;
              break;
            case 39:
              if (addressingMode === 0) {
                this._opCycles = 1;
                this._instructionCallback = ops.opRolAcc;
              } else {
                this._opCycles = 3;
                this._instructionCallback = ops.opRolMem;
                slowIndexedAccess = true;
              }
              break;
            case 40:
              if (addressingMode === 0) {
                this._opCycles = 1;
                this._instructionCallback = ops.opRorAcc;
              } else {
                this._opCycles = 3;
                this._instructionCallback = ops.opRorMem;
                slowIndexedAccess = true;
              }
              break;
            case 41:
              this._opCycles = 5;
              this._instructionCallback = ops.opRti;
              break;
            case 42:
              this._opCycles = 5;
              this._instructionCallback = ops.opRts;
              break;
            case 43:
              this._opCycles = 0;
              this._instructionCallback = ops.opSbc;
              dereference = true;
              break;
            case 44:
              this._opCycles = 1;
              this._instructionCallback = ops.opSec;
              break;
            case 45:
              this._opCycles = 1;
              this._instructionCallback = ops.opSed;
              break;
            case 46:
              this._opCycles = 1;
              this._instructionCallback = ops.opSei;
              this._interuptCheck = 1;
              break;
            case 47:
              this._opCycles = 1;
              this._instructionCallback = ops.opSta;
              slowIndexedAccess = true;
              break;
            case 48:
              this._opCycles = 1;
              this._instructionCallback = ops.opStx;
              slowIndexedAccess = true;
              break;
            case 49:
              this._opCycles = 1;
              this._instructionCallback = ops.opSty;
              slowIndexedAccess = true;
              break;
            case 50:
              this._opCycles = 1;
              this._instructionCallback = ops.opTax;
              break;
            case 51:
              this._opCycles = 1;
              this._instructionCallback = ops.opTay;
              break;
            case 52:
              this._opCycles = 1;
              this._instructionCallback = ops.opTsx;
              break;
            case 53:
              this._opCycles = 1;
              this._instructionCallback = ops.opTxa;
              break;
            case 54:
              this._opCycles = 1;
              this._instructionCallback = ops.opTxs;
              break;
            case 55:
              this._opCycles = 1;
              this._instructionCallback = ops.opTya;
              break;
            case 62:
              this._opCycles = 0;
              this._instructionCallback = ops.opArr;
              break;
            case 58:
              this._opCycles = 0;
              this._instructionCallback = ops.opAlr;
              break;
            case 59:
              this._opCycles = 0;
              this._instructionCallback = ops.opAxs;
              break;
            case 60:
              this._opCycles = 3;
              this._instructionCallback = ops.opDcp;
              slowIndexedAccess = true;
              break;
            case 61:
              this._opCycles = 0;
              this._instructionCallback = ops.opLax;
              dereference = true;
              break;
            case 63:
              this._opCycles = 3;
              this._instructionCallback = ops.opSlo;
              slowIndexedAccess = true;
              dereference = false;
              break;
            case 64:
              this._opCycles = 1;
              this._instructionCallback = ops.opAax;
              break;
            case 65:
              this._opCycles = 0;
              this._instructionCallback = ops.opLar;
              dereference = true;
              break;
            case 66:
              this._opCycles = 3;
              this._instructionCallback = ops.opIsc;
              slowIndexedAccess = true;
              break;
            case 67:
              this._opCycles = 0;
              this._instructionCallback = ops.opAac;
              break;
            case 68:
              this._opCycles = 0;
              this._instructionCallback = ops.opAtx;
              break;
            case 69:
              this._opCycles = 3;
              dereference = false;
              slowIndexedAccess = true;
              this._instructionCallback = ops.opRra;
              break;
            case 70:
              this._opCycles = 3;
              dereference = false;
              slowIndexedAccess = true;
              this._instructionCallback = ops.opRla;
              break;
            default:
              if (this._invalidInstructionCallback) {
                this._invalidInstructionCallback(this);
              }
              return;
          }
          this.state.p = this.state.p + 1 & 65535;
          let value, base;
          switch (addressingMode) {
            case 1:
              this._operand = this._bus.read(this.state.p);
              dereference = false;
              this.state.p = this.state.p + 1 & 65535;
              this._opCycles++;
              break;
            case 2:
              this._operand = this._bus.read(this.state.p);
              this.state.p = this.state.p + 1 & 65535;
              this._opCycles++;
              break;
            case 3:
              this._operand = this._bus.readWord(this.state.p);
              this.state.p = this.state.p + 2 & 65535;
              this._opCycles += 2;
              break;
            case 4:
              value = this._bus.readWord(this.state.p);
              if ((value & 255) === 255) {
                this._operand = this._bus.read(value) + (this._bus.read(value & 65280) << 8);
              } else {
                this._operand = this._bus.readWord(value);
              }
              this.state.p = this.state.p + 2 & 65535;
              this._opCycles += 4;
              break;
            case 5:
              value = this._bus.read(this.state.p);
              value = value & 128 ? -(~(value - 1) & 255) : value;
              this._operand = this.state.p + value + 65537 & 65535;
              this.state.p = this.state.p + 1 & 65535;
              this._opCycles += (this._operand & 65280) !== (this.state.p & 65280) ? 3 : 2;
              break;
            case 6:
              base = this._bus.read(this.state.p);
              this._bus.read(base);
              this._operand = base + this.state.x & 255;
              this.state.p = this.state.p + 1 & 65535;
              this._opCycles += 2;
              break;
            case 7:
              value = this._bus.readWord(this.state.p);
              this._operand = value + this.state.x & 65535;
              if ((this._operand & 65280) !== (value & 65280)) {
                this._bus.read(value & 65280 | this._operand & 255);
              }
              this._opCycles += slowIndexedAccess || (this._operand & 65280) !== (value & 65280) ? 3 : 2;
              this.state.p = this.state.p + 2 & 65535;
              break;
            case 9:
              base = this._bus.read(this.state.p);
              this._bus.read(base);
              this._operand = base + this.state.y & 255;
              this.state.p = this.state.p + 1 & 65535;
              this._opCycles += 2;
              break;
            case 10:
              value = this._bus.readWord(this.state.p);
              this._operand = value + this.state.y & 65535;
              if ((this._operand & 65280) !== (value & 65280)) {
                this._bus.read(value & 65280 | this._operand & 255);
              }
              this._opCycles += slowIndexedAccess || (this._operand & 65280) !== (value & 65280) ? 3 : 2;
              this.state.p = this.state.p + 2 & 65535;
              break;
            case 8:
              base = this._bus.read(this.state.p);
              this._bus.read(base);
              value = base + this.state.x & 255;
              if (value === 255) {
                this._operand = this._bus.read(255) + (this._bus.read(0) << 8);
              } else {
                this._operand = this._bus.readWord(value);
              }
              this._opCycles += 4;
              this.state.p = this.state.p + 1 & 65535;
              break;
            case 11:
              value = this._bus.read(this.state.p);
              if (value === 255) {
                value = this._bus.read(255) + (this._bus.read(0) << 8);
              } else {
                value = this._bus.readWord(value);
              }
              this._operand = value + this.state.y & 65535;
              if ((this._operand & 65280) !== (value & 65280)) {
                this._bus.read(value & 65280 | this._operand & 255);
              }
              this._opCycles += slowIndexedAccess || (value & 65280) !== (this._operand & 65280) ? 4 : 3;
              this.state.p = this.state.p + 1 & 65535;
              break;
          }
          this._dereference = dereference;
          if (dereference) {
            this._opCycles++;
          }
          this.executionState = 2;
        }
        _checkForInterrupts() {
          if (this._nmiPending) {
            this.state.irq = false;
            this.state.nmi = true;
            this._nmiPending = false;
          }
          if (this._interruptPending && !this.state.nmi && !(this.state.flags & 4)) {
            this.state.irq = true;
          }
        }
      };
      exports.default = BatchedAccessCpu;
    }
  });

  // node_modules/6502.ts/lib/machine/cpu/Factory.js
  var require_Factory = __commonJS({
    "node_modules/6502.ts/lib/machine/cpu/Factory.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var StateMachineCpu_1 = tslib_1.__importDefault(require_StateMachineCpu());
      var BatchedAccessCpu_1 = tslib_1.__importDefault(require_BatchedAccessCpu());
      var Factory = class _Factory {
        constructor(_type) {
          this._type = _type;
        }
        create(bus, rng) {
          switch (this._type) {
            case _Factory.Type.stateMachine:
              return new StateMachineCpu_1.default(bus, rng);
            case _Factory.Type.batchedAccess:
              return new BatchedAccessCpu_1.default(bus, rng);
            default:
              throw new Error("invalid CPU type");
          }
        }
      };
      (function(Factory2) {
        let Type;
        (function(Type2) {
          Type2[Type2["stateMachine"] = 0] = "stateMachine";
          Type2[Type2["batchedAccess"] = 1] = "batchedAccess";
        })(Type = Factory2.Type || (Factory2.Type = {}));
      })(Factory || (Factory = {}));
      exports.default = Factory;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/Config.js
  var require_Config = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/Config.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var Factory_1 = tslib_1.__importDefault(require_Factory());
      var Config;
      (function(Config2) {
        function create(config = {}) {
          return Object.assign({ tvMode: 0, enableAudio: true, randomSeed: -1, emulatePaddles: true, frameStart: -1, pcmAudio: false, cpuType: Factory_1.default.Type.stateMachine }, config);
        }
        Config2.create = create;
        function getClockHz(config) {
          switch (config.tvMode) {
            case 0:
              return 262 * 228 * 60;
            case 1:
            case 2:
              return 312 * 228 * 50;
          }
        }
        Config2.getClockHz = getClockHz;
      })(Config || (Config = {}));
      exports.default = Config;
    }
  });

  // node_modules/6502.ts/lib/tools/AudioOutputBuffer.js
  var require_AudioOutputBuffer = __commonJS({
    "node_modules/6502.ts/lib/tools/AudioOutputBuffer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var AudioOutputBuffer = class {
        constructor(_content, _sampleRate) {
          this._content = _content;
          this._sampleRate = _sampleRate;
        }
        getLength() {
          return this._content.length;
        }
        getContent() {
          return this._content;
        }
        getSampleRate() {
          return this._sampleRate;
        }
        replaceUnderlyingBuffer(buffer) {
          this._content = buffer;
        }
      };
      exports.default = AudioOutputBuffer;
    }
  });

  // node_modules/6502.ts/lib/tools/base64.js
  var require_base64 = __commonJS({
    "node_modules/6502.ts/lib/tools/base64.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.decode = exports.__init = void 0;
      var encodingsString = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      var encodings = new Uint8Array(256);
      var __init;
      (function(__init2) {
        let i;
        for (i = 0; i < 256; i++) {
          encodings[i] = 255;
        }
        for (i = 0; i < 64; i++) {
          encodings[encodingsString.charCodeAt(i)] = i;
        }
        encodings["=".charCodeAt(0)] = 0;
      })(__init = exports.__init || (exports.__init = {}));
      function decodeChar(data, idx) {
        const value = encodings[data.charCodeAt(idx)];
        if (value > 63) {
          throw new Error('invalid base64 character "' + data[idx] + '" at index ' + idx);
        }
        return value;
      }
      function decodeNibble(data, idx) {
        return (decodeChar(data, idx) << 18) + (decodeChar(data, idx + 1) << 12) + (decodeChar(data, idx + 2) << 6) + decodeChar(data, idx + 3);
      }
      function getPadding(data) {
        let padding = 0, idx = data.length - 1;
        while (idx >= 0 && data[idx--] === "=") {
          padding++;
        }
        return padding;
      }
      function decode(data) {
        if (data.length % 4 !== 0) {
          throw new Error("invalid base64 data --- char count mismatch");
        }
        const nibbles = data.length / 4, decodedSize = nibbles * 3 - getPadding(data), decoded = new Uint8Array(decodedSize);
        let idx = 0;
        for (let i = 0; i < nibbles; i++) {
          const nibble = decodeNibble(data, i * 4);
          for (let j = 0; j < 3 && idx < decodedSize; j++) {
            decoded[idx++] = nibble >>> 8 * (2 - j) & 255;
          }
        }
        return decoded;
      }
      exports.decode = decode;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/ToneGenerator.js
  var require_ToneGenerator = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/ToneGenerator.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var Config_1 = tslib_1.__importDefault(require_Config());
      var AudioOutputBuffer_1 = tslib_1.__importDefault(require_AudioOutputBuffer());
      var base64_1 = require_base64();
      var FREQUENCY_DIVISIORS = (0, base64_1.decode)("AQEPAQEBAQEBAQEBAwMDAQ==");
      var POLY0 = new Int8Array([1]);
      var POLY1 = new Int8Array([1, 1]);
      var POLY2 = new Int8Array([16, 15]);
      var POLY4 = (0, base64_1.decode)("AQICAQEBBAM=");
      var POLY5 = (0, base64_1.decode)("AQIBAQICBQQCAQMBAQEBBA==");
      var POLY9 = (0, base64_1.decode)("AQQBAwIEAQIDAgEBAQEBAQIEAgEEAQECAgEDAgEDAQEBBAEBAQECAQECBgECAgECAQIBAQIBBgIBAgIBAQEBAgICAgcCAwICAQEBAwIBAQIBAQcBAQMBAQIDAwEBAQICAQECAgQDBQEDAQEFAgEBAQIBAgEDAQIFAQECAQEBBQEBAQEBAQEBBgEBAQIBAQEBBAIBAQMBAwYDAgMBAQIBAgQBAQEDAQEBAQMBAgEEAgIDBAEBBAECAQICAgEBBAMBBAQJBQQBBQMBAQMCAgIBBQECAQEBAgMBAgEBAwQCBQICAQIDAQEBAQECAQMDAwIBAgEBAQEBAwMBAgIDAQMBCA==");
      var POLY68 = (0, base64_1.decode)("BQYEBQoFAwcECgYDBgQJBg==");
      var POLY465 = (0, base64_1.decode)("AgMCAQQBBgoCBAIBAQQFCQMDBAEBAQgFBQUEAQEBCAQCCAMDAQEHBAIHBQEDAQcEAQQIAgEDBAcBAwcDAgEGBgICBAUDAgYGAQMDAgUDBwMEAwICAgUJAwEFAwECAgsFAQUDAQECDAUBAgUCAQEMBgECBQECAQoGAwICBAECBgo=");
      var POLYS = [
        POLY0,
        POLY4,
        POLY4,
        POLY465,
        POLY1,
        POLY1,
        POLY2,
        POLY5,
        POLY9,
        POLY5,
        POLY2,
        POLY0,
        POLY1,
        POLY1,
        POLY2,
        POLY68
      ];
      var ToneGenerator = class {
        constructor(_config) {
          this._config = _config;
        }
        setConfig(config) {
          this._config = config;
        }
        getKey(tone, frequency) {
          if (POLYS[tone] === POLY1 && FREQUENCY_DIVISIORS[tone] * (frequency + 1) === 1) {
            return 0;
          }
          return tone << 5 | frequency;
        }
        getBuffer(key) {
          const tone = key >>> 5 & 15, frequency = key & 31;
          const poly = POLYS[tone];
          let length = 0;
          for (let i = 0; i < poly.length; i++) {
            length += poly[i];
          }
          length = length * FREQUENCY_DIVISIORS[tone] * (frequency + 1);
          const content = new Float32Array(length);
          const sampleRate = Config_1.default.getClockHz(this._config) / 114;
          let f = 0;
          let count = 0;
          let offset = 0;
          let state = true;
          for (let i = 0; i < length; i++) {
            f++;
            if (f === FREQUENCY_DIVISIORS[tone] * (frequency + 1)) {
              f = 0;
              count++;
              if (count === poly[offset]) {
                offset++;
                count = 0;
                if (poly.length === offset) {
                  offset = 0;
                }
              }
              state = !(offset & 1);
            }
            content[i] = state ? 1 : -1;
          }
          return new AudioOutputBuffer_1.default(content, sampleRate);
        }
      };
      exports.default = ToneGenerator;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/WaveformAudio.js
  var require_WaveformAudio = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/WaveformAudio.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var microevent_ts_1 = require_lib();
      var ToneGenerator_1 = tslib_1.__importDefault(require_ToneGenerator());
      var WaveformAudio = class {
        constructor(_config) {
          this._config = _config;
          this.bufferChanged = new microevent_ts_1.Event();
          this.volumeChanged = new microevent_ts_1.Event();
          this.stop = new microevent_ts_1.Event();
          this._volume = -1;
          this._tone = -1;
          this._frequency = -1;
          this._active = false;
          this._toneGenerator = null;
          this._toneGenerator = new ToneGenerator_1.default(this._config);
          this.reset();
        }
        reset() {
          this._volume = -1;
          this._tone = -1;
          this._frequency = -1;
        }
        audc(value) {
          value &= 15;
          if (value === this._tone) {
            return;
          }
          this._tone = value;
          this._dispatchBufferChanged();
        }
        audf(value) {
          value &= 31;
          if (value === this._frequency) {
            return;
          }
          this._frequency = value;
          this._dispatchBufferChanged();
        }
        audv(value) {
          value &= 15;
          if (value === this._volume) {
            return;
          }
          this._volume = value / 15;
          this.volumeChanged.dispatch(this._volume);
        }
        setActive(active) {
          this._active = active;
          if (active) {
            this._dispatchBufferChanged();
          } else {
            this.stop.dispatch(void 0);
          }
        }
        getVolume() {
          return this._volume >= 0 ? this._volume : 0;
        }
        getBuffer(key) {
          return this._toneGenerator.getBuffer(key);
        }
        _getKey() {
          return this._toneGenerator.getKey(this._tone, this._frequency);
        }
        _dispatchBufferChanged() {
          if (this._active && this.bufferChanged.hasHandlers) {
            this.bufferChanged.dispatch(this._getKey());
          }
        }
      };
      exports.default = WaveformAudio;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/PCMChannel.js
  var require_PCMChannel = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/PCMChannel.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var PCMChannel = class {
        constructor() {
          this._audv = 0;
          this._audc = 0;
          this._audf = 0;
          this._clkEnable = false;
          this._noiseFeedback = false;
          this._noiseCounterBit4 = false;
          this._pulseCounterHold = false;
          this._divCounter = 0;
          this._noiseCounter = 0;
          this._pulseCounter = 0;
          this.reset();
        }
        reset() {
          this._audc = this._audf = this._audv = 0;
          this._clkEnable = false;
          this._noiseFeedback = false;
          this._noiseCounterBit4 = false;
          this._pulseCounterHold = false;
          this._divCounter = 0;
          this._noiseCounter = 0;
          this._pulseCounter = 0;
        }
        phase0() {
          if (this._clkEnable) {
            this._noiseCounterBit4 = !!(this._noiseCounter & 1);
            switch (this._audc & 3) {
              case 0:
              case 1:
                this._pulseCounterHold = false;
                break;
              case 2:
                this._pulseCounterHold = (this._noiseCounter & 30) !== 2;
                break;
              case 3:
                this._pulseCounterHold = !this._noiseCounterBit4;
                break;
            }
            switch (this._audc & 3) {
              case 0:
                this._noiseFeedback = !!((this._pulseCounter ^ this._noiseCounter) & 1) || !(this._noiseCounter !== 0 || this._pulseCounter !== 10) || !(this._audc & 12);
                break;
              default:
                this._noiseFeedback = !!((this._noiseCounter & 4 ? 1 : 0) ^ this._noiseCounter & 1) || this._noiseCounter === 0;
                break;
            }
          }
          this._clkEnable = this._divCounter === this._audf;
          if (this._divCounter === this._audf || this._divCounter === 31) {
            this._divCounter = 0;
          } else {
            this._divCounter++;
          }
        }
        phase1() {
          let pulseFeedback = false;
          if (this._clkEnable) {
            switch (this._audc >>> 2) {
              case 0:
                pulseFeedback = !!((this._pulseCounter & 2 ? 1 : 0) ^ this._pulseCounter & 1) && this._pulseCounter !== 10 && !!(this._audc & 3);
                break;
              case 1:
                pulseFeedback = !(this._pulseCounter & 8);
                break;
              case 2:
                pulseFeedback = !this._noiseCounterBit4;
                break;
              case 3:
                pulseFeedback = !(!!(this._pulseCounter & 2) || !(this._pulseCounter & 14));
                break;
            }
            this._noiseCounter >>>= 1;
            if (this._noiseFeedback) {
              this._noiseCounter |= 16;
            }
            if (!this._pulseCounterHold) {
              this._pulseCounter = ~(this._pulseCounter >>> 1) & 7;
              if (pulseFeedback) {
                this._pulseCounter |= 8;
              }
            }
          }
          return (this._pulseCounter & 1) * this._audv;
        }
        audc(value) {
          this._audc = value & 15;
        }
        audf(value) {
          this._audf = value & 31;
        }
        audv(value) {
          this._audv = value & 15;
        }
      };
      exports.default = PCMChannel;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/PCMAudio.js
  var require_PCMAudio = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/PCMAudio.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = exports.__init = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var microevent_ts_1 = require_lib();
      var PCMChannel_1 = tslib_1.__importDefault(require_PCMChannel());
      var R_MAX = 30;
      var R = 1;
      var VOL_MAX = 30;
      var mixingTable = new Float32Array(VOL_MAX + 1);
      var __init;
      (function(__init2) {
        for (let vol = 0; vol <= VOL_MAX; vol++) {
          mixingTable[vol] = vol / VOL_MAX * (R_MAX + R * VOL_MAX) / (R_MAX + R * vol);
        }
      })(__init = exports.__init || (exports.__init = {}));
      var PCMAudio = class {
        constructor(_config) {
          this._config = _config;
          this.newFrame = new microevent_ts_1.Event();
          this.togglePause = new microevent_ts_1.Event();
          this._currentOutputBuffer = null;
          this._bufferIndex = 0;
          this._sampleRate = 0;
          this._counter = 0;
          this._isActive = false;
          this._channel0 = new PCMChannel_1.default();
          this._channel1 = new PCMChannel_1.default();
          this._sampleRate = (this._config.tvMode === 0 ? 60 * 262 : 50 * 312) * 2;
          this._frameSize = (this._config.tvMode === 0 ? 262 : 312) * 4;
          this.reset();
        }
        getChannels() {
          return [
            {
              audv: (value) => this._channel0.audv(value),
              audc: (value) => this._channel0.audc(value),
              audf: (value) => this._channel0.audf(value),
              reset: () => this.reset(),
              setActive: (active) => this.setActive(active)
            },
            {
              audv: (value) => this._channel1.audv(value),
              audc: (value) => this._channel1.audc(value),
              audf: (value) => this._channel1.audf(value),
              reset: () => void 0,
              setActive: () => void 0
            }
          ];
        }
        reset() {
          this._bufferIndex = 0;
          this._counter = 0;
          this._channel0.reset();
          this._channel1.reset();
        }
        tick() {
          switch (this._counter) {
            case 9:
            case 81:
              this._channel0.phase0();
              this._channel1.phase0();
              break;
            case 37:
            case 149:
              this._currentOutputBuffer.getContent()[this._bufferIndex++] = mixingTable[this._channel0.phase1() + this._channel1.phase1()];
              if (this._bufferIndex === this._currentOutputBuffer.getLength()) {
                this._dispatchBuffer();
              }
              break;
          }
          if (++this._counter === 228) {
            this._counter = 0;
          }
        }
        isPaused() {
          return !this._isActive;
        }
        setActive(isActive) {
          if (isActive === this._isActive) {
            return;
          }
          this._isActive = isActive;
          this.togglePause.dispatch(!isActive);
        }
        getSampleRate() {
          return this._sampleRate;
        }
        getFrameSize() {
          return this._frameSize;
        }
        setFrameBufferFactory(factory) {
          this._bufferFactory = factory;
          if (!this._currentOutputBuffer && factory) {
            this._currentOutputBuffer = factory();
            this._bufferIndex = 0;
          }
        }
        _dispatchBuffer() {
          this.newFrame.dispatch(this._currentOutputBuffer);
          this._currentOutputBuffer = this._bufferFactory ? this._bufferFactory() : null;
          this._bufferIndex = 0;
        }
      };
      exports.default = PCMAudio;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/drawCounterDecodes.js
  var require_drawCounterDecodes = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/drawCounterDecodes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.decodesPlayer = exports.decodesMissile = void 0;
      var decodes0 = new Uint8Array(160);
      var decodes1 = new Uint8Array(160);
      var decodes2 = new Uint8Array(160);
      var decodes3 = new Uint8Array(160);
      var decodes4 = new Uint8Array(160);
      var decodes6 = new Uint8Array(160);
      exports.decodesMissile = [
        decodes0,
        decodes1,
        decodes2,
        decodes3,
        decodes4,
        decodes0,
        decodes6,
        decodes0
      ];
      exports.decodesPlayer = [
        decodes0,
        decodes1,
        decodes2,
        decodes3,
        decodes4,
        decodes0,
        decodes6,
        decodes0
      ];
      [decodes0, decodes1, decodes2, decodes3, decodes4, decodes6].forEach((decodes) => {
        for (let i = 0; i < 160; i++) {
          decodes[i] = 0;
        }
        decodes[156] = 1;
      });
      decodes1[12] = 1;
      decodes2[28] = 1;
      decodes3[12] = decodes3[28] = 1;
      decodes4[60] = 1;
      decodes6[28] = decodes6[60] = 1;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/Missile.js
  var require_Missile = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/Missile.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var drawCounterDecodes_1 = require_drawCounterDecodes();
      var Missile = class {
        constructor(_collisionMask, _flushLineCache) {
          this._collisionMask = _collisionMask;
          this._flushLineCache = _flushLineCache;
          this.color = 4294967295;
          this.collision = 0;
          this._enabled = false;
          this._enam = false;
          this._resmp = -1;
          this._hmmClocks = 0;
          this._counter = 0;
          this._moving = false;
          this._width = 1;
          this._effectiveWidth = 0;
          this._lastMovementTick = 0;
          this._rendering = false;
          this._renderCounter = -4;
          this._widths = new Uint8Array([1, 2, 4, 8]);
          this.reset();
        }
        reset() {
          this.color = 4294967295;
          this._width = 1;
          this._enabled = false;
          this._counter = 0;
          this._rendering = false;
          this._renderCounter = -4;
          this._moving = false;
          this._hmmClocks = 0;
          this._decodes = drawCounterDecodes_1.decodesMissile[0];
          this._resmp = 0;
          this._enam = false;
          this._effectiveWidth = 0;
          this._lastMovementTick = 0;
        }
        enam(value) {
          const enam = (value & 2) > 0, enabled = enam && this._resmp === 0;
          if (enam !== this._enam || enabled !== this._enabled) {
            this._flushLineCache();
          }
          this._enam = enam;
          this._enabled = enabled;
        }
        hmm(value) {
          this._hmmClocks = value >>> 4 ^ 8;
        }
        resm(counter, hblank) {
          this._counter = counter;
          if (this._rendering) {
            if (this._renderCounter < 0) {
              this._renderCounter = -4 + (counter - 157);
            } else {
              switch (this._width) {
                case 8:
                  this._renderCounter = counter - 157 + (this._renderCounter >= 4 ? 4 : 0);
                  break;
                case 4:
                  this._renderCounter = counter - 157;
                  break;
                case 2:
                  if (hblank) {
                    this._rendering = this._renderCounter > 1;
                  } else if (this._renderCounter === 0) {
                    this._renderCounter++;
                  }
                  break;
                default:
                  if (hblank) {
                    this._rendering = this._renderCounter > 0;
                  }
                  break;
              }
            }
          }
        }
        resmp(value, player) {
          const resmp = value & 2;
          if (resmp === this._resmp) {
            return;
          }
          this._flushLineCache();
          this._resmp = resmp;
          if (resmp) {
            this._enabled = false;
          } else {
            this._enabled = this._enam;
            this._counter = player.getRespClock();
          }
        }
        nusiz(value) {
          this._width = this._widths[(value & 48) >>> 4];
          this._decodes = drawCounterDecodes_1.decodesMissile[value & 7];
          if (this._rendering && this._renderCounter >= this._width) {
            this._rendering = false;
          }
        }
        startMovement() {
          this._moving = true;
        }
        movementTick(clock, apply) {
          this._lastMovementTick = this._counter;
          if (clock === this._hmmClocks) {
            this._moving = false;
          }
          if (this._moving && apply) {
            this.tick(false);
          }
          return this._moving;
        }
        tick(isReceivingHclock) {
          this.collision = this._rendering && this._renderCounter >= 0 && this._enabled ? 0 : this._collisionMask;
          const starfieldEffect = this._moving && isReceivingHclock;
          if (this._decodes[this._counter] && !this._resmp) {
            const starfieldDelta = (this._counter - this._lastMovementTick + 160) % 4;
            this._rendering = true;
            this._renderCounter = -4;
            if (starfieldEffect && starfieldDelta === 3 && this._width < 4) {
              this._renderCounter++;
            }
            switch (starfieldDelta) {
              case 3:
                this._effectiveWidth = this._width === 1 ? 2 : this._width;
                break;
              case 2:
                this._effectiveWidth = 0;
                break;
              default:
                this._effectiveWidth = this._width;
                break;
            }
          } else if (this._rendering && ++this._renderCounter >= (starfieldEffect ? this._effectiveWidth : this._width)) {
            this._rendering = false;
          }
          if (++this._counter >= 160) {
            this._counter = 0;
          }
        }
        getPixel(colorIn) {
          return this.collision ? colorIn : this.color;
        }
        setColor(color) {
          if (color !== this.color && this._enabled) {
            this._flushLineCache();
          }
          this.color = color;
        }
      };
      exports.default = Missile;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/Playfield.js
  var require_Playfield = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/Playfield.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var Playfield = class {
        constructor(_collisionMask, _flushLineCache) {
          this._collisionMask = _collisionMask;
          this._flushLineCache = _flushLineCache;
          this.collision = 0;
          this._colorLeft = 0;
          this._colorRight = 0;
          this._color = 0;
          this._colorP0 = 0;
          this._colorP1 = 0;
          this._colorMode = 0;
          this._pattern = 0;
          this._refp = false;
          this._reflected = false;
          this._pf0 = 0;
          this._pf1 = 0;
          this._pf2 = 0;
          this._x = 0;
          this.reset();
        }
        reset() {
          this._pattern = 0;
          this._reflected = false;
          this._refp = false;
          this._pf0 = 0;
          this._pf1 = 0;
          this._pf2 = 0;
          this._color = 0;
          this._colorP0 = 0;
          this._colorP1 = 0;
          this._colorMode = 0;
          this._applyColors();
        }
        pf0(value) {
          if (this._pf0 === value >>> 4) {
            return;
          }
          this._flushLineCache();
          this._pf0 = value >>> 4;
          this._pattern = this._pattern & 1048560 | this._pf0;
        }
        pf1(value) {
          if (this._pf1 === value) {
            return;
          }
          this._flushLineCache();
          this._pf1 = value;
          this._pattern = this._pattern & 1044495 | (value & 128) >>> 3 | (value & 64) >>> 1 | (value & 32) << 1 | (value & 16) << 3 | (value & 8) << 5 | (value & 4) << 7 | (value & 2) << 9 | (value & 1) << 11;
        }
        pf2(value) {
          if (this._pf2 === value) {
            return;
          }
          this._flushLineCache();
          this._pf2 = value;
          this._pattern = this._pattern & 4095 | (value & 255) << 12;
        }
        ctrlpf(value) {
          const reflected = (value & 1) > 0, colorMode = (value & 6) === 2 ? 1 : 0;
          if (reflected === this._reflected && colorMode === this._colorMode) {
            return;
          }
          this._flushLineCache();
          this._reflected = reflected;
          this._colorMode = colorMode;
          this._applyColors();
        }
        setColor(color) {
          if (color !== this._color && this._colorMode === 0) {
            this._flushLineCache();
          }
          this._color = color;
          this._applyColors();
        }
        setColorP0(color) {
          if (color !== this._colorP0 && this._colorMode === 1) {
            this._flushLineCache();
          }
          this._colorP0 = color;
          this._applyColors();
        }
        setColorP1(color) {
          if (color !== this._colorP1 && this._colorMode === 1) {
            this._flushLineCache();
          }
          this._colorP1 = color;
          this._applyColors();
        }
        tick(x) {
          this._x = x;
          if (x === 80 || x === 0) {
            this._refp = this._reflected;
          }
          if (x & 3) {
            return;
          }
          let currentPixel;
          if (this._pattern === 0) {
            currentPixel = 0;
          } else if (x < 80) {
            currentPixel = this._pattern & 1 << (x >>> 2);
          } else if (this._refp) {
            currentPixel = this._pattern & 1 << 39 - (x >>> 2);
          } else {
            currentPixel = this._pattern & 1 << (x >>> 2) - 20;
          }
          this.collision = currentPixel ? 0 : this._collisionMask;
        }
        getPixel(colorIn) {
          if (!this.collision) {
            return this._x < 80 ? this._colorLeft : this._colorRight;
          }
          return colorIn;
        }
        _applyColors() {
          switch (this._colorMode) {
            case 0:
              this._colorLeft = this._colorRight = this._color;
              break;
            case 1:
              this._colorLeft = this._colorP0;
              this._colorRight = this._colorP1;
              break;
          }
        }
      };
      exports.default = Playfield;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/Player.js
  var require_Player = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/Player.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var drawCounterDecodes_1 = require_drawCounterDecodes();
      var Player = class {
        constructor(_collisionMask, _flushLineCache) {
          this._collisionMask = _collisionMask;
          this._flushLineCache = _flushLineCache;
          this.color = 4294967295;
          this.collision = 0;
          this._hmmClocks = 0;
          this._counter = 0;
          this._moving = false;
          this._divider = 1;
          this._dividerPending = 1;
          this._dividerChangeCounter = -1;
          this._sampleCounter = 0;
          this._rendering = false;
          this._renderCounter = -5;
          this._renderCounterTripPoint = 0;
          this._patternNew = 0;
          this._patternOld = 0;
          this._pattern = 0;
          this._reflected = false;
          this._delaying = false;
          this.reset();
        }
        reset() {
          this.color = 4294967295;
          this.collision = 0;
          this._hmmClocks = 0;
          this._counter = 0;
          this._moving = false;
          this._rendering = false;
          this._renderCounter = -5;
          this._decodes = drawCounterDecodes_1.decodesPlayer[0];
          this._patternNew = 0;
          this._patternOld = 0;
          this._pattern = 0;
          this._reflected = false;
          this._delaying = false;
          this._sampleCounter = 0;
          this._dividerPending = 0;
          this._dividerChangeCounter = -1;
          this._setDivider(1);
        }
        grp(pattern) {
          if (pattern === this._patternNew) {
            return;
          }
          this._patternNew = pattern;
          if (!this._delaying) {
            this._flushLineCache();
            this._updatePattern();
          }
        }
        hmp(value) {
          this._hmmClocks = value >>> 4 ^ 8;
        }
        nusiz(value, hblank) {
          const masked = value & 7;
          switch (masked) {
            case 5:
              this._dividerPending = 2;
              break;
            case 7:
              this._dividerPending = 4;
              break;
            default:
              this._dividerPending = 1;
          }
          const oldDecodes = this._decodes;
          this._decodes = drawCounterDecodes_1.decodesPlayer[masked];
          if (this._decodes !== oldDecodes && this._rendering && this._renderCounter - -5 < 2 && !this._decodes[(this._counter - this._renderCounter + -5 + 159) % 160]) {
            this._rendering = false;
          }
          if (this._dividerPending === this._divider) {
            return;
          }
          if (!this._rendering) {
            this._setDivider(this._dividerPending);
            return;
          }
          const delta = this._renderCounter - -5;
          switch (this._divider << 4 | this._dividerPending) {
            case 18:
            case 20:
              if (hblank) {
                if (delta < 4) {
                  this._setDivider(this._dividerPending);
                } else {
                  this._dividerChangeCounter = delta < 5 ? 1 : 0;
                }
              } else {
                if (delta < 3) {
                  this._setDivider(this._dividerPending);
                } else {
                  this._dividerChangeCounter = 1;
                }
              }
              break;
            case 33:
            case 65:
              if (delta < (hblank ? 4 : 3)) {
                this._setDivider(this._dividerPending);
              } else if (delta < (hblank ? 6 : 5)) {
                this._setDivider(this._dividerPending);
                this._renderCounter--;
              } else {
                this._dividerChangeCounter = hblank ? 0 : 1;
              }
              break;
            case 66:
            case 36:
              if (this._renderCounter < 1 || hblank && this._renderCounter % this._divider === 1) {
                this._setDivider(this._dividerPending);
              } else {
                this._dividerChangeCounter = this._divider - (this._renderCounter - 1) % this._divider;
              }
              break;
            default:
              throw new Error("cannot happen");
          }
        }
        resp(counter) {
          this._counter = counter;
          if (this._rendering && this._renderCounter - -5 < 4) {
            this._renderCounter = -5 + (counter - 157);
          }
        }
        refp(value) {
          const oldReflected = this._reflected;
          this._reflected = (value & 8) > 0;
          if (this._reflected !== oldReflected) {
            this._flushLineCache();
            this._updatePattern();
          }
        }
        vdelp(value) {
          const oldDelaying = this._delaying;
          this._delaying = (value & 1) > 0;
          if (this._delaying !== oldDelaying) {
            this._flushLineCache();
            this._updatePattern();
          }
        }
        startMovement() {
          this._moving = true;
        }
        movementTick(clock, apply) {
          if (clock === this._hmmClocks) {
            this._moving = false;
          }
          if (this._moving && apply) {
            this.tick();
          }
          return this._moving;
        }
        tick() {
          this.collision = this._rendering && this._renderCounter >= this._renderCounterTripPoint && this._pattern & 1 << this._sampleCounter ? 0 : this._collisionMask;
          if (this._decodes[this._counter]) {
            this._rendering = true;
            this._renderCounter = -5;
            this._sampleCounter = 0;
          } else if (this._rendering) {
            this._renderCounter++;
            switch (this._divider) {
              case 1:
                if (this._renderCounter > 0) {
                  this._sampleCounter++;
                }
                if (this._renderCounter >= 0 && this._dividerChangeCounter >= 0 && this._dividerChangeCounter-- === 0) {
                  this._setDivider(this._dividerPending);
                }
                break;
              default:
                if (this._renderCounter > 1 && (this._renderCounter - 1) % this._divider === 0) {
                  this._sampleCounter++;
                }
                if (this._renderCounter > 0 && this._dividerChangeCounter >= 0 && this._dividerChangeCounter-- === 0) {
                  this._setDivider(this._dividerPending);
                }
                break;
            }
            if (this._sampleCounter > 7) {
              this._rendering = false;
            }
          }
          if (++this._counter >= 160) {
            this._counter = 0;
          }
        }
        getPixel(colorIn) {
          return this.collision ? colorIn : this.color;
        }
        shufflePatterns() {
          const oldPatternOld = this._patternOld;
          this._patternOld = this._patternNew;
          if (this._delaying && oldPatternOld !== this._patternOld) {
            this._flushLineCache();
            this._updatePattern();
          }
        }
        getRespClock() {
          switch (this._divider) {
            case 1:
              return (this._counter - 5 + 160) % 160;
            case 2:
              return (this._counter - 9 + 160) % 160;
            case 4:
              return (this._counter - 12 + 160) % 160;
            default:
              throw new Error(`cannot happen: invalid divider ${this._divider}`);
          }
        }
        setColor(color) {
          if (color !== this.color && this._pattern) {
            this._flushLineCache();
          }
          this.color = color;
        }
        _updatePattern() {
          this._pattern = this._delaying ? this._patternOld : this._patternNew;
          if (!this._reflected) {
            this._pattern = (this._pattern & 1) << 7 | (this._pattern & 2) << 5 | (this._pattern & 4) << 3 | (this._pattern & 8) << 1 | (this._pattern & 16) >>> 1 | (this._pattern & 32) >>> 3 | (this._pattern & 64) >>> 5 | (this._pattern & 128) >>> 7;
          }
        }
        _setDivider(divider) {
          this._divider = divider;
          this._renderCounterTripPoint = divider === 1 ? 0 : 1;
        }
      };
      exports.default = Player;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/Ball.js
  var require_Ball = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/Ball.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var Ball = class {
        constructor(_collisionMask, _flushLineCache) {
          this._collisionMask = _collisionMask;
          this._flushLineCache = _flushLineCache;
          this.color = 4294967295;
          this.collision = 0;
          this._enabledOld = false;
          this._enabledNew = false;
          this._enabled = false;
          this._hmmClocks = 0;
          this._counter = 0;
          this._moving = false;
          this._width = 1;
          this._effectiveWidth = 0;
          this._lastMovementTick = 0;
          this._rendering = false;
          this._renderCounter = -4;
          this._widths = new Uint8Array([1, 2, 4, 8]);
          this._delaying = false;
          this.reset();
        }
        reset() {
          this.color = 4294967295;
          this.collision = 0;
          this._width = 1;
          this._enabledOld = false;
          this._enabledNew = false;
          this._enabled = false;
          this._counter = 0;
          this._rendering = false;
          this._renderCounter = -4;
          this._moving = false;
          this._hmmClocks = 0;
          this._delaying = false;
          this._effectiveWidth = 0;
          this._lastMovementTick = 0;
        }
        enabl(value) {
          const enabledNewOldValue = this._enabledNew;
          this._enabledNew = (value & 2) > 0;
          if (enabledNewOldValue !== this._enabledNew && !this._delaying) {
            this._flushLineCache();
            this._updateEnabled();
          }
        }
        hmbl(value) {
          this._hmmClocks = value >>> 4 ^ 8;
        }
        resbl(counter) {
          this._counter = counter;
          this._rendering = true;
          this._renderCounter = -4 + (counter - 157);
        }
        ctrlpf(value) {
          const width = this._widths[(value & 48) >>> 4];
          if (width !== this._width) {
            this._flushLineCache();
          }
          this._width = width;
        }
        vdelbl(value) {
          const oldDelaying = this._delaying;
          this._delaying = (value & 1) > 0;
          if (oldDelaying !== this._delaying) {
            this._flushLineCache();
            this._updateEnabled();
          }
        }
        startMovement() {
          this._moving = true;
        }
        movementTick(clock, apply) {
          this._lastMovementTick = this._counter;
          if (clock === this._hmmClocks) {
            this._moving = false;
          }
          if (this._moving && apply) {
            this.tick(false);
          }
          return this._moving;
        }
        tick(isReceivingHclock) {
          this.collision = this._rendering && this._renderCounter >= 0 && this._enabled ? 0 : this._collisionMask;
          const starfieldEffect = this._moving && isReceivingHclock;
          if (this._counter === 156) {
            const starfieldDelta = (this._counter - this._lastMovementTick + 160) % 4;
            this._rendering = true;
            this._renderCounter = -4;
            if (starfieldEffect && starfieldDelta === 3 && this._width < 4) {
              this._renderCounter++;
            }
            switch (starfieldDelta) {
              case 3:
                this._effectiveWidth = this._width === 1 ? 2 : this._width;
                break;
              case 2:
                this._effectiveWidth = 0;
                break;
              default:
                this._effectiveWidth = this._width;
                break;
            }
          } else if (this._rendering && ++this._renderCounter >= (starfieldEffect ? this._effectiveWidth : this._width)) {
            this._rendering = false;
          }
          if (++this._counter >= 160) {
            this._counter = 0;
          }
        }
        getPixel(colorIn) {
          return this.collision ? colorIn : this.color;
        }
        shuffleStatus() {
          const oldEnabledOld = this._enabledOld;
          this._enabledOld = this._enabledNew;
          if (this._delaying && this._enabledOld !== oldEnabledOld) {
            this._flushLineCache();
            this._updateEnabled();
          }
        }
        setColor(color) {
          if (color !== this.color && this._enabled) {
            this._flushLineCache();
          }
          this.color = color;
        }
        _updateEnabled() {
          this._enabled = this._delaying ? this._enabledOld : this._enabledNew;
        }
      };
      exports.default = Ball;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/LatchedInput.js
  var require_LatchedInput = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/LatchedInput.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var LatchedInput = class {
        constructor(_switch) {
          this._switch = _switch;
          this._modeLatched = false;
          this._latchedValue = 0;
          this.reset();
        }
        reset() {
          this._modeLatched = false;
          this._latchedValue = 0;
        }
        vblank(value) {
          if (value & 64) {
            this._modeLatched = true;
          } else {
            this._modeLatched = false;
            this._latchedValue = 128;
          }
        }
        inpt() {
          let value = this._switch.read() ? 0 : 128;
          if (this._modeLatched) {
            this._latchedValue &= value;
            value = this._latchedValue;
          }
          return value;
        }
      };
      exports.default = LatchedInput;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/PaddleReader.js
  var require_PaddleReader = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/PaddleReader.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var C = 68e-9;
      var RPOT = 1e6;
      var R0 = 1800;
      var U = 5;
      var LINES_FULL = 380;
      var PaddleReader = class {
        constructor(clockFreq, _paddle) {
          this._paddle = _paddle;
          this._uThresh = 0;
          this._u = 0;
          this._dumped = false;
          this._value = 0.5;
          this._timestamp = 0;
          this._cpuTimeProvider = null;
          this._uThresh = U * (1 - Math.exp(-LINES_FULL * 228 / clockFreq / (RPOT + R0) / C));
          this._paddle.valueChanged.addHandler((value) => {
            this._updateValue();
            this._value = value;
          });
          this.reset();
        }
        setCpuTimeProvider(provider) {
          this._cpuTimeProvider = provider;
          this._timestamp = this._cpuTimeProvider();
        }
        reset() {
          this._u = 0;
          this._value = this._paddle.getValue();
          this._dumped = false;
          this._timestamp = this._cpuTimeProvider ? this._cpuTimeProvider() : 0;
        }
        vblank(value) {
          const oldValue = this._dumped;
          if (value & 128) {
            this._dumped = true;
            this._u = 0;
          } else if (oldValue) {
            this._dumped = false;
            this._timestamp = this._cpuTimeProvider();
          }
        }
        inpt() {
          this._updateValue();
          const state = this._dumped ? false : this._u >= this._uThresh;
          return state ? 128 : 0;
        }
        _updateValue() {
          if (this._dumped) {
            return;
          }
          const timestamp = this._cpuTimeProvider();
          this._u = U * (1 - (1 - this._u / U) * Math.exp(-(timestamp - this._timestamp) / (this._value * RPOT + R0) / C));
          this._timestamp = timestamp;
        }
      };
      exports.default = PaddleReader;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/FrameManager.js
  var require_FrameManager = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/FrameManager.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var microevent_ts_1 = require_lib();
      var FrameManager = class {
        constructor(_config) {
          this._config = _config;
          this.newFrame = new microevent_ts_1.Event();
          this.vblank = false;
          this.surfaceBuffer = null;
          this._vblankLines = 0;
          this._kernelLines = 0;
          this._overscanLines = 0;
          this._linesWithoutVsync = 0;
          this._state = 0;
          this._vsync = false;
          this._lineInState = 0;
          this._surfaceFactory = null;
          this._surface = null;
          this._frameStart = -1;
          switch (this._config.tvMode) {
            case 0:
              this._vblankLines = 40;
              this._kernelLines = 192;
              this._overscanLines = 30;
              break;
            case 1:
            case 2:
              this._vblankLines = 48;
              this._kernelLines = 228;
              this._overscanLines = 36;
              break;
            default:
              throw new Error(`invalid tv mode ${this._config.tvMode}`);
          }
          this._frameStart = this._config.frameStart;
          this.reset();
        }
        reset() {
          this.vblank = false;
          this.surfaceBuffer = null;
          this._linesWithoutVsync = 0;
          this._state = 0;
          this._vsync = false;
          this._lineInState = 0;
          this._surface = null;
        }
        nextLine() {
          if (!this._surfaceFactory) {
            return;
          }
          this._lineInState++;
          switch (this._state) {
            case 0:
            case 1:
              if (++this._linesWithoutVsync > 150) {
                this._setState(2);
              }
              break;
            case 2:
              if (this._frameStart >= 0) {
                if (this._lineInState > this._frameStart) {
                  this._startFrame();
                }
              } else {
                if (this._lineInState >= (this.vblank ? this._vblankLines : this._vblankLines - 10)) {
                  this._startFrame();
                }
              }
              break;
            case 3:
              if (this._lineInState >= this._kernelLines + 20) {
                this._finalizeFrame();
              }
              break;
            case 4:
              if (this._lineInState >= this._overscanLines - 20) {
                this._setState(0);
              }
              break;
          }
        }
        isRendering() {
          return this._state === 3 && !!this._surface;
        }
        setVblank(vblank) {
          if (this._surfaceFactory) {
            this.vblank = vblank;
          }
        }
        setVsync(vsync) {
          if (!this._surfaceFactory || vsync === this._vsync) {
            return;
          }
          this._vsync = vsync;
          switch (this._state) {
            case 0:
              this._linesWithoutVsync = 0;
            case 2:
            case 4:
              if (vsync) {
                this._setState(1);
              }
              break;
            case 1:
              if (!vsync) {
                this._setState(2);
              }
              break;
            case 3:
              if (vsync) {
                this._finalizeFrame();
              }
              break;
          }
        }
        getHeight() {
          return this._kernelLines + 20;
        }
        setSurfaceFactory(factory) {
          this._surfaceFactory = factory;
        }
        getCurrentLine() {
          return this._state === 3 ? this._lineInState : 0;
        }
        getDebugState() {
          return `${this._getReadableState()}, line = ${this._lineInState}, vblank = ${this.vblank ? "1" : "0"}`;
        }
        _getReadableState() {
          switch (this._state) {
            case 0:
              return `wait for vsync start`;
            case 1:
              return `wait for vsync end`;
            case 2:
              return `wait for frame start`;
            case 3:
              return `frame`;
            case 4:
              return `overscan`;
          }
        }
        _startFrame() {
          this._setState(3);
          this._surface = this._surfaceFactory();
          this.surfaceBuffer = this._surface.getBuffer();
        }
        _finalizeFrame() {
          if (this._state !== 3) {
            throw new Error(`finalize frame in invalid state ${this._state}`);
          }
          this.newFrame.dispatch(this._surface);
          this._setState(4);
        }
        _setState(newState) {
          this._state = newState;
          this._lineInState = 0;
        }
      };
      exports.default = FrameManager;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/DelayQueue.js
  var require_DelayQueue = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/DelayQueue.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var DelayQueue = class {
        constructor(_length, size) {
          this._length = _length;
          this._nextIndex = 0;
          this._indices = new Uint8Array(255);
          this._queue = new Array(this._length);
          for (let i = 0; i < this._length; i++) {
            this._queue[i] = new QueueEntry(size);
          }
        }
        reset() {
          for (let i = 0; i < this._length; i++) {
            this._queue[i].nextIndex = 0;
          }
        }
        push(address, value, delay) {
          if (delay >= this._length) {
            throw new Error("delay exceeds queue length");
          }
          const currentIndex = this._indices[address];
          if (currentIndex < this._length) {
            this._queue[currentIndex].remove(address);
          }
          const index = (this._nextIndex + delay) % this._length;
          this._queue[index].push(address, value);
          this._indices[address] = index;
          return this;
        }
        execute(handler, scope) {
          const entry = this._queue[this._nextIndex];
          this._nextIndex = (this._nextIndex + 1) % this._length;
          for (let i = 0; i < entry.nextIndex; i++) {
            handler(entry.addresses[i], entry.values[i], scope);
            this._indices[entry.addresses[i]] = 255;
          }
          entry.nextIndex = 0;
        }
      };
      exports.default = DelayQueue;
      var QueueEntry = class {
        constructor(size) {
          this.size = size;
          this.nextIndex = 0;
          this.addresses = new Uint8Array(size);
          this.values = new Uint8Array(size);
        }
        push(address, value) {
          if (this.nextIndex >= this.size) {
            throw new Error("delay queue overflow");
          }
          this.addresses[this.nextIndex] = address;
          this.values[this.nextIndex] = value;
          this.nextIndex++;
        }
        remove(address) {
          let i;
          for (i = 0; i < this.nextIndex; i++) {
            if (this.addresses[i] === address) {
              break;
            }
          }
          if (i < this.nextIndex) {
            this.addresses[i] = this.addresses[this.nextIndex - 1];
            this.values[i] = this.values[this.nextIndex - 1];
            this.nextIndex--;
          }
        }
      };
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/palette.js
  var require_palette = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/palette.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.SECAM = exports.PAL = exports.NTSC = void 0;
      exports.NTSC = new Uint32Array([
        4278190080,
        4283058762,
        4285493103,
        4287532686,
        4289374890,
        4290822336,
        4292269782,
        4293717228,
        4278208584,
        4279200105,
        4280125062,
        4280984226,
        4281711547,
        4282438354,
        4283099368,
        4283759868,
        4278201468,
        4279322768,
        4280378018,
        4281367220,
        4282224835,
        4283081938,
        4283807711,
        4284532972,
        4278197392,
        4279581091,
        4280832949,
        4282019014,
        4283073237,
        4284061667,
        4284984048,
        4285840636,
        4278190228,
        4279900839,
        4281479864,
        4282927304,
        4284243158,
        4285493220,
        4286611696,
        4287664380,
        4284743812,
        4286192023,
        4287574184,
        4288825016,
        4289944006,
        4290997460,
        4291984608,
        4292906220,
        4286840912,
        4288289128,
        4289540221,
        4290791058,
        4291844516,
        4292897973,
        4293819589,
        4294741204,
        4287627284,
        4288879155,
        4290064974,
        4291184744,
        4292172927,
        4293095317,
        4293951657,
        4294742204,
        4287889408,
        4289141272,
        4290261549,
        4291315778,
        4292238420,
        4293160805,
        4293951605,
        4294742148,
        4287110144,
        4288494360,
        4289746733,
        4290933314,
        4291988052,
        4292976741,
        4293899637,
        4294756484,
        4284755968,
        4286599192,
        4288179501,
        4289759298,
        4291141716,
        4292458341,
        4293643381,
        4294762628,
        4281352192,
        4283327e3,
        4285104429,
        4286750274,
        4288264276,
        4289646949,
        4290963317,
        4292148356,
        4278207488,
        4279920154,
        4281500722,
        4282949704,
        4284267100,
        4285518447,
        4286638208,
        4287691920,
        4278205460,
        4279787317,
        4281171538,
        4282555502,
        4283742087,
        4284862622,
        4285917108,
        4286905544,
        4278204464,
        4279654736,
        4281038445,
        4282290824,
        4283411360,
        4284465847,
        4285454540,
        4286377184,
        4278201416,
        4279520617,
        4280707718,
        4281894562,
        4282884027,
        4283872978,
        4284730600,
        4285587708
      ]);
      exports.PAL = new Uint32Array([
        4278190080,
        4281019179,
        4283585106,
        4285953654,
        4288124823,
        4290164406,
        4292006610,
        4293717228,
        4278190080,
        4281019179,
        4283585106,
        4285953654,
        4288124823,
        4290164406,
        4292006610,
        4293717228,
        4278212736,
        4279923094,
        4281501611,
        4282948798,
        4284264399,
        4285513951,
        4286632430,
        4287684860,
        4278213700,
        4279925086,
        4281504630,
        4282952844,
        4284269216,
        4285519795,
        4286638788,
        4287691988,
        4278203504,
        4279914889,
        4281494432,
        4282942646,
        4284259017,
        4285509596,
        4286628588,
        4287681788,
        4279526400,
        4281696282,
        4283602994,
        4285444168,
        4287087964,
        4288600431,
        4290046848,
        4291361936,
        4279500912,
        4281670281,
        4283576992,
        4285417654,
        4287061193,
        4288573404,
        4290019564,
        4291334396,
        4284242944,
        4285953562,
        4287532594,
        4288980040,
        4290295900,
        4291545967,
        4292664448,
        4293717136,
        4284219504,
        4285799044,
        4287181462,
        4288563368,
        4289748151,
        4290867142,
        4291920083,
        4292907232,
        4285545472,
        4287191577,
        4288705839,
        4290154052,
        4291405143,
        4292655720,
        4293709433,
        4294762632,
        4285530200,
        4287175278,
        4288688771,
        4290136214,
        4291386535,
        4292636599,
        4293689542,
        4294742228,
        4285538304,
        4287184665,
        4288698927,
        4290147396,
        4291398487,
        4292649320,
        4293703033,
        4294756488,
        4286578740,
        4288027210,
        4289409631,
        4290660466,
        4291779715,
        4292833171,
        4293820578,
        4294742192,
        4287102976,
        4288485914,
        4289737266,
        4290922568,
        4291976284,
        4292964207,
        4293886080,
        4294742160,
        4278190080,
        4281019179,
        4283585106,
        4285953654,
        4288124823,
        4290164406,
        4292006610,
        4293717228,
        4278190080,
        4281019179,
        4283585106,
        4285953654,
        4288124823,
        4290164406,
        4292006610,
        4293717228
      ]);
      exports.SECAM = new Uint32Array([
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295,
        4278190080,
        4294910241,
        4286135536,
        4294922495,
        4278255487,
        4294967167,
        4282384383,
        4294967295
      ]);
    }
  });

  // node_modules/6502.ts/lib/machine/stella/tia/Tia.js
  var require_Tia = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/tia/Tia.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var microevent_ts_1 = require_lib();
      var WaveformAudio_1 = tslib_1.__importDefault(require_WaveformAudio());
      var PCMAudio_1 = tslib_1.__importDefault(require_PCMAudio());
      var Missile_1 = tslib_1.__importDefault(require_Missile());
      var Playfield_1 = tslib_1.__importDefault(require_Playfield());
      var Player_1 = tslib_1.__importDefault(require_Player());
      var Ball_1 = tslib_1.__importDefault(require_Ball());
      var LatchedInput_1 = tslib_1.__importDefault(require_LatchedInput());
      var PaddleReader_1 = tslib_1.__importDefault(require_PaddleReader());
      var FrameManager_1 = tslib_1.__importDefault(require_FrameManager());
      var DelayQueue_1 = tslib_1.__importDefault(require_DelayQueue());
      var palette = tslib_1.__importStar(require_palette());
      var Tia = class _Tia {
        constructor(_config, joystick0, joystick1, paddles) {
          this._config = _config;
          this.newFrame = new microevent_ts_1.Event();
          this.trap = new microevent_ts_1.Event();
          this._cpu = null;
          this._bus = null;
          this._delayQueue = new DelayQueue_1.default(10, 20);
          this._hstate = 0;
          this._hctr = 0;
          this._collisionUpdateRequired = false;
          this._movementClock = 0;
          this._movementInProgress = false;
          this._extendedHblank = false;
          this._xDelta = 0;
          this._linesSinceChange = 0;
          this._maxLinesTotal = 0;
          this._colorBk = 4278190080;
          this._priority = 0;
          this._collisionMask = 0;
          this._player0 = new Player_1.default(31744, () => this._flushLineCache());
          this._player1 = new Player_1.default(17344, () => this._flushLineCache());
          this._missile0 = new Missile_1.default(8760, () => this._flushLineCache());
          this._missile1 = new Missile_1.default(4390, () => this._flushLineCache());
          this._playfield = new Playfield_1.default(1099, () => this._flushLineCache());
          this._ball = new Ball_1.default(2197, () => this._flushLineCache());
          this._waveformAudio = new Array(2);
          this._pcmAudio = null;
          this._audio = new Array(2);
          this._frameManager = new FrameManager_1.default(this._config);
          this._frameManager.newFrame.addHandler(_Tia._onNewFrame, this);
          this._palette = this._getPalette(this._config);
          this._input0 = new LatchedInput_1.default(joystick0.getFire());
          this._input1 = new LatchedInput_1.default(joystick1.getFire());
          this._pcmAudio = new PCMAudio_1.default(this._config);
          const pcmChannels = this._pcmAudio.getChannels();
          for (let i = 0; i < 2; i++) {
            this._waveformAudio[i] = new WaveformAudio_1.default(this._config);
            this._audio[i] = this._config.pcmAudio ? pcmChannels[i] : this._waveformAudio[i];
          }
          const clockFreq = this._getClockFreq(this._config);
          this._paddles = new Array(4);
          for (let i = 0; i < 4; i++) {
            this._paddles[i] = new PaddleReader_1.default(clockFreq, paddles[i]);
          }
          this.reset();
        }
        reset() {
          this._hctr = 0;
          this._movementInProgress = false;
          this._extendedHblank = false;
          this._movementClock = 0;
          this._priority = 0;
          this._hstate = 0;
          this._collisionMask = 0;
          this._colorBk = 4278190080;
          this._linesSinceChange = 0;
          this._collisionUpdateRequired = false;
          this._maxLinesTotal = 0;
          this._xDelta = 0;
          this._delayQueue.reset();
          this._frameManager.reset();
          this._missile0.reset();
          this._missile1.reset();
          this._player0.reset();
          this._player1.reset();
          this._playfield.reset();
          this._ball.reset();
          this._audio[0].reset();
          this._audio[1].reset();
          this._input0.reset();
          this._input1.reset();
          for (let i = 0; i < 4; i++) {
            this._paddles[i].reset();
          }
          if (this._cpu) {
            this._cpu.resume();
          }
        }
        setCpu(cpu) {
          this._cpu = cpu;
          return this;
        }
        setCpuTimeProvider(provider) {
          for (let i = 0; i < 4; i++) {
            this._paddles[i].setCpuTimeProvider(provider);
          }
          return this;
        }
        getWidth() {
          return 160;
        }
        getHeight() {
          return this._frameManager.getHeight();
        }
        setSurfaceFactory(factory) {
          this._frameManager.setSurfaceFactory(factory);
          return this;
        }
        getWaveformChannel(i) {
          return this._waveformAudio[i];
        }
        getPCMChannel() {
          return this._pcmAudio;
        }
        setAudioEnabled(state) {
          this._audio[0].setActive(state && this._config.enableAudio);
          this._audio[1].setActive(state && this._config.enableAudio);
        }
        read(address) {
          const lastDataBusValue = this._bus.getLastDataBusValue();
          let result;
          switch (address & 15) {
            case 8:
              result = (this._config.emulatePaddles ? this._paddles[0].inpt() : 0) | lastDataBusValue & 64;
              break;
            case 9:
              result = (this._config.emulatePaddles ? this._paddles[1].inpt() : 0) | lastDataBusValue & 64;
              break;
            case 10:
              result = (this._config.emulatePaddles ? this._paddles[2].inpt() : 0) | lastDataBusValue & 64;
              break;
            case 11:
              result = (this._config.emulatePaddles ? this._paddles[3].inpt() : 0) | lastDataBusValue & 64;
              break;
            case 12:
              result = this._input0.inpt() | lastDataBusValue & 64;
              break;
            case 13:
              result = this._input1.inpt() | lastDataBusValue & 64;
              break;
            case 0:
              result = (this._collisionMask & 8760 & 31744 ? 64 : 0) | (this._collisionMask & 8760 & 17344 ? 128 : 0);
              break;
            case 1:
              result = (this._collisionMask & 4390 & 17344 ? 64 : 0) | (this._collisionMask & 4390 & 31744 ? 128 : 0);
              break;
            case 2:
              result = (this._collisionMask & 31744 & 2197 ? 64 : 0) | (this._collisionMask & 31744 & 1099 ? 128 : 0);
              break;
            case 3:
              result = (this._collisionMask & 17344 & 2197 ? 64 : 0) | (this._collisionMask & 17344 & 1099 ? 128 : 0);
              break;
            case 4:
              result = (this._collisionMask & 8760 & 2197 ? 64 : 0) | (this._collisionMask & 8760 & 1099 ? 128 : 0);
              break;
            case 5:
              result = (this._collisionMask & 4390 & 2197 ? 64 : 0) | (this._collisionMask & 4390 & 1099 ? 128 : 0);
              break;
            case 7:
              result = (this._collisionMask & 8760 & 4390 ? 64 : 0) | (this._collisionMask & 31744 & 17344 ? 128 : 0);
              break;
            case 6:
              result = this._collisionMask & 2197 & 1099 ? 128 : 0;
              break;
            default:
              result = 0;
              break;
          }
          return result & 192 | lastDataBusValue & 63;
        }
        peek(address) {
          return this.read(address);
        }
        write(address, value) {
          let v = 0;
          switch (address & 63) {
            case 2:
              this._cpu.halt();
              break;
            case 3:
              this._flushLineCache();
              this._rsync();
              break;
            case 0:
              this._frameManager.setVsync((value & 2) > 0);
              break;
            case 1:
              this._input0.vblank(value);
              this._input1.vblank(value);
              for (let i = 0; i < 4; i++) {
                this._paddles[i].vblank(value);
              }
              this._delayQueue.push(1, value, 1);
              break;
            case 29:
              this._delayQueue.push(29, value, 1);
              break;
            case 30:
              this._delayQueue.push(30, value, 1);
              break;
            case 34:
              this._delayQueue.push(34, value, 2);
              break;
            case 35:
              this._delayQueue.push(35, value, 2);
              break;
            case 18:
              this._flushLineCache();
              this._missile0.resm(this._resxCounter(), this._hstate === 0);
              break;
            case 19:
              this._flushLineCache();
              this._missile1.resm(this._resxCounter(), this._hstate === 0);
              break;
            case 40:
              this._missile0.resmp(value, this._player0);
              break;
            case 41:
              this._missile1.resmp(value, this._player1);
              break;
            case 43:
              this._delayQueue.push(43, value, 2);
              break;
            case 4:
              this._flushLineCache();
              this._missile0.nusiz(value);
              this._player0.nusiz(value, this._hstate === 0);
              break;
            case 5:
              this._flushLineCache();
              this._missile1.nusiz(value);
              this._player1.nusiz(value, this._hstate === 0);
              break;
            case 42:
              this._delayQueue.push(42, value, 6);
              break;
            case 9:
              this._flushLineCache();
              this._colorBk = this._palette[(value & 255) >>> 1];
              break;
            case 6:
              v = this._palette[(value & 255) >>> 1];
              this._missile0.setColor(v);
              this._player0.setColor(v);
              this._playfield.setColorP0(v);
              break;
            case 7:
              v = this._palette[(value & 255) >>> 1];
              this._missile1.setColor(v);
              this._player1.setColor(v);
              this._playfield.setColorP1(v);
              break;
            case 13:
              this._delayQueue.push(13, value, 2);
              break;
            case 14:
              this._delayQueue.push(14, value, 2);
              break;
            case 15:
              this._delayQueue.push(15, value, 2);
              break;
            case 10:
              this._setPriority(value);
              this._playfield.ctrlpf(value);
              this._ball.ctrlpf(value);
              break;
            case 8:
              this._flushLineCache();
              v = this._palette[(value & 255) >>> 1];
              this._playfield.setColor(v);
              this._ball.color = v;
              break;
            case 27:
              this._delayQueue.push(27, value, 1).push(241, 0, 1);
              break;
            case 28:
              this._delayQueue.push(28, value, 1).push(240, 0, 1).push(242, 0, 1);
              break;
            case 16:
              this._flushLineCache();
              this._player0.resp(this._resxCounter());
              break;
            case 17:
              this._flushLineCache();
              this._player1.resp(this._resxCounter());
              break;
            case 11:
              this._delayQueue.push(11, value, 1);
              break;
            case 12:
              this._delayQueue.push(12, value, 1);
              break;
            case 32:
              this._delayQueue.push(32, value, 2);
              break;
            case 33:
              this._delayQueue.push(33, value, 2);
              break;
            case 37:
              this._player0.vdelp(value);
              break;
            case 38:
              this._player1.vdelp(value);
              break;
            case 31:
              this._delayQueue.push(31, value, 1);
              break;
            case 36:
              this._delayQueue.push(36, value, 2);
              break;
            case 20:
              this._flushLineCache();
              this._ball.resbl(this._resxCounter());
              break;
            case 39:
              this._ball.vdelbl(value);
              break;
            case 44:
              this._flushLineCache();
              this._collisionMask = 0;
              break;
            case 21:
              this._audio[0].audc(value);
              break;
            case 22:
              this._audio[1].audc(value);
              break;
            case 23:
              this._audio[0].audf(value);
              break;
            case 24:
              this._audio[1].audf(value);
              break;
            case 25:
              this._audio[0].audv(value);
              break;
            case 26:
              this._audio[1].audv(value);
              break;
          }
        }
        getDebugState() {
          return `hclock: ${this._hctr}   line: ${this._frameManager.getCurrentLine()}
` + this._frameManager.getDebugState();
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        cycle() {
          this._delayQueue.execute(_Tia._delayedWrite, this);
          this._collisionUpdateRequired = false;
          if (this._linesSinceChange < 2) {
            this._tickMovement();
            if (this._hstate === 0) {
              this._tickHblank();
            } else {
              this._tickHframe();
            }
            if (this._collisionUpdateRequired && !this._frameManager.vblank) {
              this._updateCollision();
            }
          } else {
            if (this._hctr === 0) {
              this._cpu.resume();
            }
          }
          if (++this._hctr >= 228) {
            this._nextLine();
          }
          if (this._config.pcmAudio) {
            this._pcmAudio.tick();
          }
        }
        static _delayedWrite(address, value, self2) {
          switch (address) {
            case 1:
              self2._flushLineCache();
              self2._frameManager.setVblank((value & 2) > 0);
              break;
            case 42:
              self2._flushLineCache();
              self2._movementClock = 0;
              self2._movementInProgress = true;
              if (!self2._extendedHblank) {
                self2._clearHmoveComb();
                self2._extendedHblank = true;
              }
              self2._missile0.startMovement();
              self2._missile1.startMovement();
              self2._player0.startMovement();
              self2._player1.startMovement();
              self2._ball.startMovement();
              break;
            case 13:
              self2._playfield.pf0(value);
              break;
            case 14:
              self2._playfield.pf1(value);
              break;
            case 15:
              self2._playfield.pf2(value);
              break;
            case 27:
              self2._player0.grp(value);
              break;
            case 28:
              self2._player1.grp(value);
              break;
            case 240:
              self2._player0.shufflePatterns();
              break;
            case 241:
              self2._player1.shufflePatterns();
              break;
            case 32:
              self2._player0.hmp(value);
              break;
            case 33:
              self2._player1.hmp(value);
              break;
            case 34:
              self2._missile0.hmm(value);
              break;
            case 35:
              self2._missile1.hmm(value);
              break;
            case 36:
              self2._ball.hmbl(value);
              break;
            case 43:
              self2._missile0.hmm(0);
              self2._missile1.hmm(0);
              self2._player0.hmp(0);
              self2._player1.hmp(0);
              self2._ball.hmbl(0);
              break;
            case 11:
              self2._player0.refp(value);
              break;
            case 12:
              self2._player1.refp(value);
              break;
            case 242:
              self2._ball.shuffleStatus();
              break;
            case 31:
              self2._ball.enabl(value);
              break;
            case 29:
              self2._missile0.enam(value);
              break;
            case 30:
              self2._missile1.enam(value);
              break;
          }
        }
        static _onNewFrame(surface, self2) {
          const linesTotal = self2._frameManager.getCurrentLine();
          if (linesTotal > self2._maxLinesTotal) {
            self2._maxLinesTotal = linesTotal;
          }
          if (linesTotal < self2._maxLinesTotal) {
            const buffer = surface.getBuffer(), base = 160 * linesTotal, boundary = self2._maxLinesTotal * 160;
            for (let i = base; i < boundary; i++) {
              buffer[i] = 4278190080;
            }
          }
          self2.newFrame.dispatch(surface);
        }
        _tickMovement() {
          if (!this._movementInProgress) {
            return;
          }
          if ((this._hctr & 3) === 0) {
            const apply = this._hstate === 0;
            let m = false;
            const movementCounter = this._movementClock > 15 ? 0 : this._movementClock;
            m = this._missile0.movementTick(movementCounter, apply) || m;
            m = this._missile1.movementTick(movementCounter, apply) || m;
            m = this._player0.movementTick(movementCounter, apply) || m;
            m = this._player1.movementTick(movementCounter, apply) || m;
            m = this._ball.movementTick(movementCounter, apply) || m;
            this._movementInProgress = m;
            this._collisionUpdateRequired = m;
            this._movementClock++;
          }
        }
        _tickHblank() {
          switch (this._hctr) {
            case 0:
              this._extendedHblank = false;
              this._cpu.resume();
              break;
            case 67:
              if (!this._extendedHblank) {
                this._hstate = 1;
              }
              break;
            case 75:
              if (this._extendedHblank) {
                this._hstate = 1;
              }
              break;
          }
          if (this._extendedHblank && this._hctr > 67) {
            this._playfield.tick(this._hctr - 68 + this._xDelta);
          }
        }
        _tickHframe() {
          const y = this._frameManager.getCurrentLine(), x = this._hctr - 68 + this._xDelta;
          this._collisionUpdateRequired = true;
          this._playfield.tick(x);
          this._tickSprites();
          if (this._frameManager.isRendering()) {
            this._renderPixel(x, y);
          }
        }
        _tickSprites() {
          this._missile0.tick(true);
          this._missile1.tick(true);
          this._player0.tick();
          this._player1.tick();
          this._ball.tick(true);
        }
        _nextLine() {
          if (this._linesSinceChange >= 2) {
            this._cloneLastLine();
          }
          this._hctr = 0;
          this._playfield.tick(0);
          if (!this._movementInProgress) {
            this._linesSinceChange++;
          }
          this._hstate = 0;
          this._xDelta = 0;
          this._frameManager.nextLine();
          if (this._frameManager.isRendering() && this._frameManager.getCurrentLine() === 0) {
            this._flushLineCache();
          }
        }
        _cloneLastLine() {
          const y = this._frameManager.getCurrentLine();
          if (!this._frameManager.isRendering() || y === 0) {
            return;
          }
          const delta = y * 160, prevDelta = (y - 1) * 160;
          for (let x = 0; x < 160; x++) {
            this._frameManager.surfaceBuffer[delta + x] = this._frameManager.surfaceBuffer[prevDelta + x];
          }
        }
        _getPalette(config) {
          switch (config.tvMode) {
            case 0:
              return palette.NTSC;
            case 1:
              return palette.PAL;
            case 2:
              return palette.SECAM;
            default:
              throw new Error("invalid TV mode");
          }
        }
        _getClockFreq(config) {
          return config.tvMode === 0 ? 60 * 228 * 262 : 50 * 228 * 312;
        }
        _renderPixel(x, y) {
          if (this._frameManager.vblank) {
            this._frameManager.surfaceBuffer[y * 160 + x] = 4278190080;
            return;
          }
          let color = this._colorBk;
          switch (this._priority) {
            case 0:
              color = this._playfield.getPixel(color);
              color = this._ball.getPixel(color);
              color = this._missile1.getPixel(color);
              color = this._player1.getPixel(color);
              color = this._missile0.getPixel(color);
              color = this._player0.getPixel(color);
              break;
            case 1:
              color = this._missile1.getPixel(color);
              color = this._player1.getPixel(color);
              color = this._missile0.getPixel(color);
              color = this._player0.getPixel(color);
              color = this._playfield.getPixel(color);
              color = this._ball.getPixel(color);
              break;
            case 2:
              color = this._ball.getPixel(color);
              color = this._missile1.getPixel(color);
              color = this._player1.getPixel(color);
              color = this._playfield.getPixel(color);
              color = this._missile0.getPixel(color);
              color = this._player0.getPixel(color);
              break;
            default:
              throw new Error("invalid priority");
          }
          this._frameManager.surfaceBuffer[y * 160 + x] = color;
        }
        _updateCollision() {
          this._collisionMask |= ~this._player0.collision & ~this._player1.collision & ~this._missile0.collision & ~this._missile1.collision & ~this._ball.collision & ~this._playfield.collision;
        }
        _clearHmoveComb() {
          if (this._frameManager.isRendering() && this._hstate === 0) {
            const offset = this._frameManager.getCurrentLine() * 160;
            for (let i = 0; i < 8; i++) {
              this._frameManager.surfaceBuffer[offset + i] = 4278190080;
            }
          }
        }
        _resxCounter() {
          return this._hstate === 0 ? this._hctr >= 73 ? 158 : 159 : 157;
        }
        _rsync() {
          const x = this._hctr > 68 ? this._hctr - 68 : 0;
          this._xDelta = 157 - x;
          if (this._frameManager.isRendering()) {
            const y = this._frameManager.getCurrentLine(), base = y * 160 + x, boundary = base + (y + 1) * 160;
            for (let i = base; i < boundary; i++) {
              this._frameManager.surfaceBuffer[i] = 4278190080;
            }
          }
          this._hctr = 225;
        }
        _setPriority(value) {
          const priority = value & 4 ? 1 : value & 2 ? 2 : 0;
          if (priority !== this._priority) {
            this._flushLineCache();
            this._priority = priority;
          }
        }
        _flushLineCache() {
          const wasCaching = this._linesSinceChange >= 2;
          this._linesSinceChange = 0;
          if (wasCaching) {
            const rewindCycles = this._hctr;
            for (this._hctr = 0; this._hctr < rewindCycles; this._hctr++) {
              if (this._hstate === 0) {
                this._tickHblank();
              } else {
                this._tickHframe();
              }
            }
          }
        }
      };
      exports.default = Tia;
      (function(Tia2) {
        class TrapPayload {
          constructor(reason, tia, message) {
            this.reason = reason;
            this.tia = tia;
            this.message = message;
          }
        }
        Tia2.TrapPayload = TrapPayload;
      })(Tia || (Tia = {}));
      exports.default = Tia;
    }
  });

  // node_modules/6502.ts/lib/machine/io/Switch.js
  var require_Switch = __commonJS({
    "node_modules/6502.ts/lib/machine/io/Switch.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var microevent_ts_1 = require_lib();
      var Switch = class {
        constructor(_state = false) {
          this._state = _state;
          this.stateChanged = new microevent_ts_1.Event();
          this.beforeRead = new microevent_ts_1.Event();
        }
        read() {
          this.beforeRead.dispatch(this);
          return this._state;
        }
        peek() {
          return this._state;
        }
        toggle(state) {
          if (this._state === state) {
            return;
          }
          this._state = state;
          this.stateChanged.dispatch(state);
        }
      };
      exports.default = Switch;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/ControlPanel.js
  var require_ControlPanel = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/ControlPanel.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var Switch_1 = tslib_1.__importDefault(require_Switch());
      var ControlPanel = class {
        constructor() {
          this._selectSwitch = new Switch_1.default();
          this._resetButton = new Switch_1.default();
          this._colorSwitch = new Switch_1.default();
          this._difficutlyP0 = new Switch_1.default();
          this._difficutlyP1 = new Switch_1.default();
        }
        getSelectSwitch() {
          return this._selectSwitch;
        }
        getResetButton() {
          return this._resetButton;
        }
        getColorSwitch() {
          return this._colorSwitch;
        }
        getDifficultySwitchP0() {
          return this._difficutlyP0;
        }
        getDifficultySwitchP1() {
          return this._difficutlyP1;
        }
      };
      exports.default = ControlPanel;
    }
  });

  // node_modules/6502.ts/lib/machine/io/DigitalJoystick.js
  var require_DigitalJoystick = __commonJS({
    "node_modules/6502.ts/lib/machine/io/DigitalJoystick.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var Switch_1 = tslib_1.__importDefault(require_Switch());
      var DigitalJoystick = class {
        constructor() {
          this._left = new Switch_1.default();
          this._right = new Switch_1.default();
          this._up = new Switch_1.default();
          this._down = new Switch_1.default();
          this._fire = new Switch_1.default();
        }
        getLeft() {
          return this._left;
        }
        getRight() {
          return this._right;
        }
        getUp() {
          return this._up;
        }
        getDown() {
          return this._down;
        }
        getFire() {
          return this._fire;
        }
      };
      exports.default = DigitalJoystick;
    }
  });

  // node_modules/6502.ts/lib/machine/io/Paddle.js
  var require_Paddle = __commonJS({
    "node_modules/6502.ts/lib/machine/io/Paddle.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var microevent_ts_1 = require_lib();
      var Switch_1 = tslib_1.__importDefault(require_Switch());
      var Paddle = class {
        constructor() {
          this.valueChanged = new microevent_ts_1.Event();
          this._fireSwitch = new Switch_1.default();
          this._value = 0.5;
        }
        setValue(value) {
          this._value = value;
          this.valueChanged.dispatch(value);
        }
        getValue() {
          return this._value;
        }
        getFire() {
          return this._fireSwitch;
        }
      };
      exports.default = Paddle;
    }
  });

  // node_modules/seedrandom/lib/alea.js
  var require_alea = __commonJS({
    "node_modules/seedrandom/lib/alea.js"(exports, module) {
      (function(global, module2, define2) {
        function Alea(seed) {
          var me = this, mash = Mash();
          me.next = function() {
            var t = 2091639 * me.s0 + me.c * 23283064365386963e-26;
            me.s0 = me.s1;
            me.s1 = me.s2;
            return me.s2 = t - (me.c = t | 0);
          };
          me.c = 1;
          me.s0 = mash(" ");
          me.s1 = mash(" ");
          me.s2 = mash(" ");
          me.s0 -= mash(seed);
          if (me.s0 < 0) {
            me.s0 += 1;
          }
          me.s1 -= mash(seed);
          if (me.s1 < 0) {
            me.s1 += 1;
          }
          me.s2 -= mash(seed);
          if (me.s2 < 0) {
            me.s2 += 1;
          }
          mash = null;
        }
        function copy(f, t) {
          t.c = f.c;
          t.s0 = f.s0;
          t.s1 = f.s1;
          t.s2 = f.s2;
          return t;
        }
        function impl(seed, opts) {
          var xg = new Alea(seed), state = opts && opts.state, prng = xg.next;
          prng.int32 = function() {
            return xg.next() * 4294967296 | 0;
          };
          prng.double = function() {
            return prng() + (prng() * 2097152 | 0) * 11102230246251565e-32;
          };
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        function Mash() {
          var n = 4022871197;
          var mash = function(data) {
            data = String(data);
            for (var i = 0; i < data.length; i++) {
              n += data.charCodeAt(i);
              var h = 0.02519603282416938 * n;
              n = h >>> 0;
              h -= n;
              h *= n;
              n = h >>> 0;
              h -= n;
              n += h * 4294967296;
            }
            return (n >>> 0) * 23283064365386963e-26;
          };
          return mash;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.alea = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/lib/xor128.js
  var require_xor128 = __commonJS({
    "node_modules/seedrandom/lib/xor128.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this, strseed = "";
          me.x = 0;
          me.y = 0;
          me.z = 0;
          me.w = 0;
          me.next = function() {
            var t = me.x ^ me.x << 11;
            me.x = me.y;
            me.y = me.z;
            me.z = me.w;
            return me.w ^= me.w >>> 19 ^ t ^ t >>> 8;
          };
          if (seed === (seed | 0)) {
            me.x = seed;
          } else {
            strseed += seed;
          }
          for (var k = 0; k < strseed.length + 64; k++) {
            me.x ^= strseed.charCodeAt(k) | 0;
            me.next();
          }
        }
        function copy(f, t) {
          t.x = f.x;
          t.y = f.y;
          t.z = f.z;
          t.w = f.w;
          return t;
        }
        function impl(seed, opts) {
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xor128 = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/lib/xorwow.js
  var require_xorwow = __commonJS({
    "node_modules/seedrandom/lib/xorwow.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this, strseed = "";
          me.next = function() {
            var t = me.x ^ me.x >>> 2;
            me.x = me.y;
            me.y = me.z;
            me.z = me.w;
            me.w = me.v;
            return (me.d = me.d + 362437 | 0) + (me.v = me.v ^ me.v << 4 ^ (t ^ t << 1)) | 0;
          };
          me.x = 0;
          me.y = 0;
          me.z = 0;
          me.w = 0;
          me.v = 0;
          if (seed === (seed | 0)) {
            me.x = seed;
          } else {
            strseed += seed;
          }
          for (var k = 0; k < strseed.length + 64; k++) {
            me.x ^= strseed.charCodeAt(k) | 0;
            if (k == strseed.length) {
              me.d = me.x << 10 ^ me.x >>> 4;
            }
            me.next();
          }
        }
        function copy(f, t) {
          t.x = f.x;
          t.y = f.y;
          t.z = f.z;
          t.w = f.w;
          t.v = f.v;
          t.d = f.d;
          return t;
        }
        function impl(seed, opts) {
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xorwow = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/lib/xorshift7.js
  var require_xorshift7 = __commonJS({
    "node_modules/seedrandom/lib/xorshift7.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this;
          me.next = function() {
            var X = me.x, i = me.i, t, v, w;
            t = X[i];
            t ^= t >>> 7;
            v = t ^ t << 24;
            t = X[i + 1 & 7];
            v ^= t ^ t >>> 10;
            t = X[i + 3 & 7];
            v ^= t ^ t >>> 3;
            t = X[i + 4 & 7];
            v ^= t ^ t << 7;
            t = X[i + 7 & 7];
            t = t ^ t << 13;
            v ^= t ^ t << 9;
            X[i] = v;
            me.i = i + 1 & 7;
            return v;
          };
          function init(me2, seed2) {
            var j, w, X = [];
            if (seed2 === (seed2 | 0)) {
              w = X[0] = seed2;
            } else {
              seed2 = "" + seed2;
              for (j = 0; j < seed2.length; ++j) {
                X[j & 7] = X[j & 7] << 15 ^ seed2.charCodeAt(j) + X[j + 1 & 7] << 13;
              }
            }
            while (X.length < 8) X.push(0);
            for (j = 0; j < 8 && X[j] === 0; ++j) ;
            if (j == 8) w = X[7] = -1;
            else w = X[j];
            me2.x = X;
            me2.i = 0;
            for (j = 256; j > 0; --j) {
              me2.next();
            }
          }
          init(me, seed);
        }
        function copy(f, t) {
          t.x = f.x.slice();
          t.i = f.i;
          return t;
        }
        function impl(seed, opts) {
          if (seed == null) seed = +/* @__PURE__ */ new Date();
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (state.x) copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xorshift7 = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/lib/xor4096.js
  var require_xor4096 = __commonJS({
    "node_modules/seedrandom/lib/xor4096.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this;
          me.next = function() {
            var w = me.w, X = me.X, i = me.i, t, v;
            me.w = w = w + 1640531527 | 0;
            v = X[i + 34 & 127];
            t = X[i = i + 1 & 127];
            v ^= v << 13;
            t ^= t << 17;
            v ^= v >>> 15;
            t ^= t >>> 12;
            v = X[i] = v ^ t;
            me.i = i;
            return v + (w ^ w >>> 16) | 0;
          };
          function init(me2, seed2) {
            var t, v, i, j, w, X = [], limit = 128;
            if (seed2 === (seed2 | 0)) {
              v = seed2;
              seed2 = null;
            } else {
              seed2 = seed2 + "\0";
              v = 0;
              limit = Math.max(limit, seed2.length);
            }
            for (i = 0, j = -32; j < limit; ++j) {
              if (seed2) v ^= seed2.charCodeAt((j + 32) % seed2.length);
              if (j === 0) w = v;
              v ^= v << 10;
              v ^= v >>> 15;
              v ^= v << 4;
              v ^= v >>> 13;
              if (j >= 0) {
                w = w + 1640531527 | 0;
                t = X[j & 127] ^= v + w;
                i = 0 == t ? i + 1 : 0;
              }
            }
            if (i >= 128) {
              X[(seed2 && seed2.length || 0) & 127] = -1;
            }
            i = 127;
            for (j = 4 * 128; j > 0; --j) {
              v = X[i + 34 & 127];
              t = X[i = i + 1 & 127];
              v ^= v << 13;
              t ^= t << 17;
              v ^= v >>> 15;
              t ^= t >>> 12;
              X[i] = v ^ t;
            }
            me2.w = w;
            me2.X = X;
            me2.i = i;
          }
          init(me, seed);
        }
        function copy(f, t) {
          t.i = f.i;
          t.w = f.w;
          t.X = f.X.slice();
          return t;
        }
        ;
        function impl(seed, opts) {
          if (seed == null) seed = +/* @__PURE__ */ new Date();
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (state.X) copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.xor4096 = impl;
        }
      })(
        exports,
        // window object or global
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // node_modules/seedrandom/lib/tychei.js
  var require_tychei = __commonJS({
    "node_modules/seedrandom/lib/tychei.js"(exports, module) {
      (function(global, module2, define2) {
        function XorGen(seed) {
          var me = this, strseed = "";
          me.next = function() {
            var b = me.b, c = me.c, d = me.d, a = me.a;
            b = b << 25 ^ b >>> 7 ^ c;
            c = c - d | 0;
            d = d << 24 ^ d >>> 8 ^ a;
            a = a - b | 0;
            me.b = b = b << 20 ^ b >>> 12 ^ c;
            me.c = c = c - d | 0;
            me.d = d << 16 ^ c >>> 16 ^ a;
            return me.a = a - b | 0;
          };
          me.a = 0;
          me.b = 0;
          me.c = 2654435769 | 0;
          me.d = 1367130551;
          if (seed === Math.floor(seed)) {
            me.a = seed / 4294967296 | 0;
            me.b = seed | 0;
          } else {
            strseed += seed;
          }
          for (var k = 0; k < strseed.length + 20; k++) {
            me.b ^= strseed.charCodeAt(k) | 0;
            me.next();
          }
        }
        function copy(f, t) {
          t.a = f.a;
          t.b = f.b;
          t.c = f.c;
          t.d = f.d;
          return t;
        }
        ;
        function impl(seed, opts) {
          var xg = new XorGen(seed), state = opts && opts.state, prng = function() {
            return (xg.next() >>> 0) / 4294967296;
          };
          prng.double = function() {
            do {
              var top = xg.next() >>> 11, bot = (xg.next() >>> 0) / 4294967296, result = (top + bot) / (1 << 21);
            } while (result === 0);
            return result;
          };
          prng.int32 = xg.next;
          prng.quick = prng;
          if (state) {
            if (typeof state == "object") copy(state, xg);
            prng.state = function() {
              return copy(xg, {});
            };
          }
          return prng;
        }
        if (module2 && module2.exports) {
          module2.exports = impl;
        } else if (define2 && define2.amd) {
          define2(function() {
            return impl;
          });
        } else {
          this.tychei = impl;
        }
      })(
        exports,
        typeof module == "object" && module,
        // present in node.js
        typeof define == "function" && define
        // present with an AMD loader
      );
    }
  });

  // empty.js
  var require_empty = __commonJS({
    "empty.js"(exports, module) {
      module.exports = {};
    }
  });

  // node_modules/seedrandom/seedrandom.js
  var require_seedrandom = __commonJS({
    "node_modules/seedrandom/seedrandom.js"(exports, module) {
      (function(global, pool, math) {
        var width = 256, chunks = 6, digits = 52, rngname = "random", startdenom = math.pow(width, chunks), significance = math.pow(2, digits), overflow = significance * 2, mask = width - 1, nodecrypto;
        function seedrandom(seed, options, callback) {
          var key = [];
          options = options == true ? { entropy: true } : options || {};
          var shortseed = mixkey(flatten(
            options.entropy ? [seed, tostring(pool)] : seed == null ? autoseed() : seed,
            3
          ), key);
          var arc4 = new ARC4(key);
          var prng = function() {
            var n = arc4.g(chunks), d = startdenom, x = 0;
            while (n < significance) {
              n = (n + x) * width;
              d *= width;
              x = arc4.g(1);
            }
            while (n >= overflow) {
              n /= 2;
              d /= 2;
              x >>>= 1;
            }
            return (n + x) / d;
          };
          prng.int32 = function() {
            return arc4.g(4) | 0;
          };
          prng.quick = function() {
            return arc4.g(4) / 4294967296;
          };
          prng.double = prng;
          mixkey(tostring(arc4.S), pool);
          return (options.pass || callback || function(prng2, seed2, is_math_call, state) {
            if (state) {
              if (state.S) {
                copy(state, arc4);
              }
              prng2.state = function() {
                return copy(arc4, {});
              };
            }
            if (is_math_call) {
              math[rngname] = prng2;
              return seed2;
            } else return prng2;
          })(
            prng,
            shortseed,
            "global" in options ? options.global : this == math,
            options.state
          );
        }
        function ARC4(key) {
          var t, keylen = key.length, me = this, i = 0, j = me.i = me.j = 0, s = me.S = [];
          if (!keylen) {
            key = [keylen++];
          }
          while (i < width) {
            s[i] = i++;
          }
          for (i = 0; i < width; i++) {
            s[i] = s[j = mask & j + key[i % keylen] + (t = s[i])];
            s[j] = t;
          }
          (me.g = function(count) {
            var t2, r = 0, i2 = me.i, j2 = me.j, s2 = me.S;
            while (count--) {
              t2 = s2[i2 = mask & i2 + 1];
              r = r * width + s2[mask & (s2[i2] = s2[j2 = mask & j2 + t2]) + (s2[j2] = t2)];
            }
            me.i = i2;
            me.j = j2;
            return r;
          })(width);
        }
        function copy(f, t) {
          t.i = f.i;
          t.j = f.j;
          t.S = f.S.slice();
          return t;
        }
        ;
        function flatten(obj, depth) {
          var result = [], typ = typeof obj, prop;
          if (depth && typ == "object") {
            for (prop in obj) {
              try {
                result.push(flatten(obj[prop], depth - 1));
              } catch (e) {
              }
            }
          }
          return result.length ? result : typ == "string" ? obj : obj + "\0";
        }
        function mixkey(seed, key) {
          var stringseed = seed + "", smear, j = 0;
          while (j < stringseed.length) {
            key[mask & j] = mask & (smear ^= key[mask & j] * 19) + stringseed.charCodeAt(j++);
          }
          return tostring(key);
        }
        function autoseed() {
          try {
            var out;
            if (nodecrypto && (out = nodecrypto.randomBytes)) {
              out = out(width);
            } else {
              out = new Uint8Array(width);
              (global.crypto || global.msCrypto).getRandomValues(out);
            }
            return tostring(out);
          } catch (e) {
            var browser = global.navigator, plugins = browser && browser.plugins;
            return [+/* @__PURE__ */ new Date(), global, plugins, global.screen, tostring(pool)];
          }
        }
        function tostring(a) {
          return String.fromCharCode.apply(0, a);
        }
        mixkey(math.random(), pool);
        if (typeof module == "object" && module.exports) {
          module.exports = seedrandom;
          try {
            nodecrypto = require_empty();
          } catch (ex) {
          }
        } else if (typeof define == "function" && define.amd) {
          define(function() {
            return seedrandom;
          });
        } else {
          math["seed" + rngname] = seedrandom;
        }
      })(
        // global: `self` in browsers (including strict mode and web workers),
        // otherwise `this` in Node and other environments
        typeof self !== "undefined" ? self : exports,
        [],
        // pool: entropy pool starts empty
        Math
        // math: package containing random, pow, and seedrandom
      );
    }
  });

  // node_modules/seedrandom/index.js
  var require_seedrandom2 = __commonJS({
    "node_modules/seedrandom/index.js"(exports, module) {
      var alea = require_alea();
      var xor128 = require_xor128();
      var xorwow = require_xorwow();
      var xorshift7 = require_xorshift7();
      var xor4096 = require_xor4096();
      var tychei = require_tychei();
      var sr = require_seedrandom();
      sr.alea = alea;
      sr.xor128 = xor128;
      sr.xorwow = xorwow;
      sr.xorshift7 = xorshift7;
      sr.xor4096 = xor4096;
      sr.tychei = tychei;
      module.exports = sr;
    }
  });

  // node_modules/6502.ts/lib/tools/rng/SeedrandomGenerator.js
  var require_SeedrandomGenerator = __commonJS({
    "node_modules/6502.ts/lib/tools/rng/SeedrandomGenerator.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var SeedrandomGenerator = class {
        constructor(_rng) {
          this._rng = _rng;
        }
        single() {
          return this._rng.quick();
        }
        double() {
          return this._rng.double();
        }
        int32() {
          return this._rng.int32();
        }
        int(max) {
          return (this._rng.int32() >>> 0) % (max + 1);
        }
        saveState() {
          return this._rng.state();
        }
      };
      exports.default = SeedrandomGenerator;
    }
  });

  // node_modules/6502.ts/lib/tools/rng/factory.js
  var require_factory = __commonJS({
    "node_modules/6502.ts/lib/tools/rng/factory.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.restoreRng = exports.createRng = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var seedrandom = tslib_1.__importStar(require_seedrandom2());
      var SeedrandomGenerator_1 = tslib_1.__importDefault(require_SeedrandomGenerator());
      function createRng(seed) {
        if (seed < 0) {
          seed = Math.random();
        }
        return new SeedrandomGenerator_1.default(seedrandom.alea(seed, {
          state: true
        }));
      }
      exports.createRng = createRng;
      function restoreRng(state) {
        return new SeedrandomGenerator_1.default(seedrandom.alea("", {
          state
        }));
      }
      exports.restoreRng = restoreRng;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/Board.js
  var require_Board = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/Board.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var microevent_ts_1 = require_lib();
      var BoardInterface_1 = tslib_1.__importDefault(require_BoardInterface());
      var Bus_1 = tslib_1.__importDefault(require_Bus());
      var Pia_1 = tslib_1.__importDefault(require_Pia());
      var Tia_1 = tslib_1.__importDefault(require_Tia());
      var Config_1 = tslib_1.__importDefault(require_Config());
      var ControlPanel_1 = tslib_1.__importDefault(require_ControlPanel());
      var DigitalJoystick_1 = tslib_1.__importDefault(require_DigitalJoystick());
      var Paddle_1 = tslib_1.__importDefault(require_Paddle());
      var factory_1 = require_factory();
      var Factory_1 = tslib_1.__importDefault(require_Factory());
      var Board = class _Board {
        constructor(_config, cartridge, cpuFactory) {
          this._config = _config;
          this.trap = new microevent_ts_1.Event();
          this.clock = new microevent_ts_1.Event();
          this.cpuClock = new microevent_ts_1.Event();
          this.systemReset = new microevent_ts_1.Event();
          this._clockMode = 1;
          this._cpuCycles = 0;
          this._trap = false;
          this._audioEnabled = true;
          this._suspended = true;
          this._subClock = 0;
          this._clockHz = 0;
          this._sliceSize = 0;
          this._timer = {
            tick: (clocks) => this.tick(clocks),
            start: (scheduler) => this._start(scheduler),
            stop: () => this._stop(),
            isRunning: () => !!this._runTask
          };
          this._rng = (0, factory_1.createRng)(_config.randomSeed < 0 ? Math.random() : _config.randomSeed);
          cartridge.randomize(this._rng);
          const bus = new Bus_1.default();
          if (typeof cpuFactory === "undefined") {
            cpuFactory = (_bus, rng) => new Factory_1.default(_config.cpuType).create(_bus, rng);
          }
          const controlPanel = new ControlPanel_1.default(), joystick0 = new DigitalJoystick_1.default(), joystick1 = new DigitalJoystick_1.default(), paddles = new Array(4);
          for (let i = 0; i < 4; i++) {
            paddles[i] = new Paddle_1.default();
          }
          const cpu = cpuFactory(bus, this._rng);
          const pia = new Pia_1.default(controlPanel, joystick0, joystick1, this._rng);
          const tia = new Tia_1.default(_config, joystick0, joystick1, paddles);
          cpu.setInvalidInstructionCallback(() => this._onInvalidInstruction());
          tia.setCpu(cpu).setBus(bus).setCpuTimeProvider(() => this.getCpuTime());
          cartridge.setCpu(cpu).setBus(bus).setCpuTimeProvider(() => this.getCpuTime()).setRng(this._rng);
          pia.setBus(bus);
          bus.setTia(tia).setPia(pia).setCartridge(cartridge);
          this._bus = bus;
          this._cpu = cpu;
          this._tia = tia;
          this._pia = pia;
          this._cartridge = cartridge;
          this._controlPanel = controlPanel;
          this._joystick0 = joystick0;
          this._joystick1 = joystick1;
          this._paddles = paddles;
          this._bus.event.trap.addHandler((payload) => this.triggerTrap(1, payload.message));
          this._clockHz = Config_1.default.getClockHz(_config);
          this._sliceSize = 228 * (_config.tvMode === 0 ? 262 : 312);
          this.reset();
        }
        getCpu() {
          return this._cpu;
        }
        getBus() {
          return this._bus;
        }
        getVideoOutput() {
          return this._tia;
        }
        getWaveformChannels() {
          return [0, 1].map((i) => this._tia.getWaveformChannel(i));
        }
        getPCMChannel() {
          return this._tia.getPCMChannel();
        }
        getTimer() {
          return this._timer;
        }
        getConfig() {
          return this._config;
        }
        reset() {
          this._cpu.reset();
          this._tia.reset();
          this._pia.reset();
          this._cartridge.reset();
          this._controlPanel.getResetButton().toggle(false);
          this._controlPanel.getSelectSwitch().toggle(false);
          this._controlPanel.getColorSwitch().toggle(false);
          this._controlPanel.getDifficultySwitchP0().toggle(true);
          this._controlPanel.getDifficultySwitchP1().toggle(true);
          this._subClock = 0;
          this._cpuCycles = 0;
          this.systemReset.dispatch();
          return this;
        }
        boot() {
          let cycles = 0, cpuCycles = 0;
          this.reset();
          if (this._cpu.executionState !== 0) {
            throw new Error("Already booted!");
          }
          while (this._cpu.executionState !== 1) {
            this._cycle();
            cycles++;
            if (this._subClock === 0) {
              cpuCycles++;
            }
          }
          this.cpuClock.dispatch(cpuCycles);
          this.clock.dispatch(cycles);
          return this;
        }
        suspend() {
          this._suspended = true;
          this._updateAudioState();
        }
        resume() {
          this._suspended = false;
          this._updateAudioState();
        }
        setAudioEnabled(state) {
          this._audioEnabled = state;
          this._updateAudioState();
        }
        triggerTrap(reason, message) {
          this._stop();
          this._trap = true;
          if (this.trap.hasHandlers) {
            this.trap.dispatch(new BoardInterface_1.default.TrapPayload(reason, this, message));
          } else {
            throw new Error(message);
          }
          return this;
        }
        getControlPanel() {
          return this._controlPanel;
        }
        getJoystick0() {
          return this._joystick0;
        }
        getJoystick1() {
          return this._joystick1;
        }
        getBoardStateDebug() {
          const sep = "============";
          return "TIA:\n" + sep + "\n" + this._tia.getDebugState() + `

PIA:
${sep}
${this._pia.getDebugState()}
`;
        }
        setClockMode(clockMode) {
          this._clockMode = clockMode;
          return this;
        }
        getClockMode() {
          return this._clockMode;
        }
        getPaddle(idx) {
          return this._paddles[idx];
        }
        getCpuTime() {
          return this._cpuCycles / Config_1.default.getClockHz(this._config) * 3;
        }
        tick(requestedCycles) {
          let i = 0, cycles = 0, cpuCycles = 0, lastExecutionState = this._cpu.executionState;
          this._trap = false;
          while (i++ < requestedCycles && !this._trap) {
            this._cycle();
            cycles++;
            if (this._subClock === 0) {
              cpuCycles++;
              this._cpuCycles++;
            }
            if (lastExecutionState !== this._cpu.executionState) {
              lastExecutionState = this._cpu.executionState;
              if (this._cpu.executionState === 1) {
                this._cartridge.notifyCpuCycleComplete();
                if (this._clockMode === 0 && cpuCycles > 0 && this.cpuClock.hasHandlers) {
                  this.cpuClock.dispatch(cpuCycles);
                  cpuCycles = 0;
                }
              }
            }
          }
          if (cpuCycles > 0 && this.cpuClock.hasHandlers) {
            this.cpuClock.dispatch(cpuCycles);
          }
          if (cycles > 0 && this.clock.hasHandlers) {
            this.clock.dispatch(cycles);
          }
          return cycles;
        }
        getSubclock() {
          return this._subClock;
        }
        static _executeSlice(board, _timeSlice) {
          const slice = _timeSlice ? Math.round(_timeSlice * board._clockHz / 1e3) : board._sliceSize;
          return board.tick(slice) / board._clockHz * 1e3;
        }
        _updateAudioState() {
          this._tia.setAudioEnabled(this._audioEnabled && !this._suspended);
        }
        _cycle() {
          this._tia.cycle();
          if (this._subClock++ >= 2) {
            this._pia.cycle();
            this._cpu.cycle();
            this._subClock = 0;
          }
        }
        _start(scheduler) {
          if (this._runTask) {
            return;
          }
          this._runTask = scheduler.start(_Board._executeSlice, this, 1e3 / (this._config.tvMode === 0 ? 60 : 50));
        }
        _stop() {
          if (!this._runTask) {
            return;
          }
          this._runTask.stop();
          this._runTask = void 0;
        }
        _onInvalidInstruction() {
          this.triggerTrap(0, "invalid instruction");
        }
      };
      exports.default = Board;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeInterface.js
  var require_CartridgeInterface = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeInterface.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var CartridgeInterface;
      (function(CartridgeInterface2) {
        class TrapPayload {
          constructor(reason, cartridge, message) {
            this.reason = reason;
            this.cartridge = cartridge;
            this.message = message;
          }
        }
        CartridgeInterface2.TrapPayload = TrapPayload;
      })(CartridgeInterface || (CartridgeInterface = {}));
      exports.default = CartridgeInterface;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeInfo.js
  var require_CartridgeInfo = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeInfo.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var CartridgeInfo;
      (function(CartridgeInfo2) {
        let CartridgeType;
        (function(CartridgeType2) {
          CartridgeType2["vanilla_2k"] = "vanilla_2k";
          CartridgeType2["vanilla_4k"] = "vanilla_4k";
          CartridgeType2["bankswitch_2k_cv"] = "bankswitch_2k_cv";
          CartridgeType2["bankswitch_8k_F8"] = "bankswitch_8k_F8";
          CartridgeType2["bankswitch_8k_E0"] = "bankswitch_8k_E0";
          CartridgeType2["bankswitch_8k_3F"] = "bankswitch_8k_3F";
          CartridgeType2["bankswitch_8k_FE"] = "bankswitch_8k_FE";
          CartridgeType2["bankswitch_8k_UA"] = "bankswitch_8k_UA";
          CartridgeType2["bankswitch_8k_DPC"] = "bankswitch_8k_DPC";
          CartridgeType2["bankswitch_8k_econobanking"] = "bankswitch_8k_econobanking";
          CartridgeType2["bankswitch_8k_pp"] = "bankswitch_8k_pp";
          CartridgeType2["bankswitch_12k_FA"] = "bankswitch_12k_FA";
          CartridgeType2["bankswitch_16k_F6"] = "bankswitch_16k_F6";
          CartridgeType2["bankswitch_16k_E7"] = "bankswitch_16k_E7";
          CartridgeType2["bankswitch_FA2"] = "bankswitch_FA2";
          CartridgeType2["bankswitch_32k_F4"] = "bankswitch_32k_F4";
          CartridgeType2["bankswitch_64k_F0"] = "bankswitch_64k_F0";
          CartridgeType2["bankswitch_64k_EF"] = "bankswitch_64k_EF";
          CartridgeType2["bankswitch_3E"] = "bankswitch_3E";
          CartridgeType2["bankswitch_supercharger"] = "bankswitch_supercharger";
          CartridgeType2["bankswitch_dpc_plus"] = "bankswitch_dpc_plus";
          CartridgeType2["bankswitch_cdf"] = "bankswitch_cdf";
          CartridgeType2["unknown"] = "unknown";
        })(CartridgeType = CartridgeInfo2.CartridgeType || (CartridgeInfo2.CartridgeType = {}));
        function getAllTypes() {
          return [
            CartridgeType.vanilla_2k,
            CartridgeType.vanilla_4k,
            CartridgeType.bankswitch_2k_cv,
            CartridgeType.bankswitch_8k_F8,
            CartridgeType.bankswitch_8k_E0,
            CartridgeType.bankswitch_8k_3F,
            CartridgeType.bankswitch_8k_FE,
            CartridgeType.bankswitch_8k_UA,
            CartridgeType.bankswitch_8k_econobanking,
            CartridgeType.bankswitch_8k_pp,
            CartridgeType.bankswitch_12k_FA,
            CartridgeType.bankswitch_8k_DPC,
            CartridgeType.bankswitch_16k_F6,
            CartridgeType.bankswitch_16k_E7,
            CartridgeType.bankswitch_FA2,
            CartridgeType.bankswitch_32k_F4,
            CartridgeType.bankswitch_3E,
            CartridgeType.bankswitch_64k_F0,
            CartridgeType.bankswitch_64k_EF,
            CartridgeType.bankswitch_supercharger,
            CartridgeType.bankswitch_dpc_plus,
            CartridgeType.bankswitch_cdf,
            CartridgeType.unknown
          ];
        }
        CartridgeInfo2.getAllTypes = getAllTypes;
        function describeCartridgeType(cartridgeType) {
          switch (cartridgeType) {
            case CartridgeType.vanilla_2k:
              return "plain 2k";
            case CartridgeType.vanilla_4k:
              return "plain 4k";
            case CartridgeType.bankswitch_2k_cv:
              return "2k CommaVideo scheme";
            case CartridgeType.bankswitch_8k_F8:
              return "bankswitched 8k, F8 (Atari) scheme";
            case CartridgeType.bankswitch_8k_E0:
              return "bankswitched 8k, E0 (Parker Bros.) scheme";
            case CartridgeType.bankswitch_8k_3F:
              return "bankswitched 8k, 3F (Tigervision) scheme";
            case CartridgeType.bankswitch_8k_FE:
              return "bankswitched 8k, FE (Activision) scheme";
            case CartridgeType.bankswitch_8k_UA:
              return "bankswitched 8k, UA (Pleiades) scheme";
            case CartridgeType.bankswitch_8k_pp:
              return "bankswitched 8k, Pink Panther scheme";
            case CartridgeType.bankswitch_12k_FA:
              return "bankswitched 12k, FA (CBS) scheme";
            case CartridgeType.bankswitch_8k_DPC:
              return "bankswitched 8k + DPC";
            case CartridgeType.bankswitch_8k_econobanking:
              return "bankswitched 8k, econobanking scheme";
            case CartridgeType.bankswitch_16k_F6:
              return "bankswitched 16k, F6 (Atari) scheme";
            case CartridgeType.bankswitch_16k_E7:
              return "bankswitched 16k, E7 (M-Network) scheme";
            case CartridgeType.bankswitch_FA2:
              return "bankswitched 28k/29k, FA2 (modified CBS) scheme";
            case CartridgeType.bankswitch_32k_F4:
              return "bankswitched 32k, F4 (Atari) scheme";
            case CartridgeType.bankswitch_3E:
              return "bankswitched 3E (Tigervision + RAM) scheme";
            case CartridgeType.bankswitch_64k_F0:
              return "bankswitched 64k, F0 (Megaboy) scheme";
            case CartridgeType.bankswitch_64k_EF:
              return "bankswitched 64k, EFSC (Homestar Runner) scheme";
            case CartridgeType.bankswitch_supercharger:
              return "bankswitched supercharger";
            case CartridgeType.bankswitch_dpc_plus:
              return "bankswitched DPC+";
            case CartridgeType.bankswitch_cdf:
              return "bankswitched CDF";
            case CartridgeType.unknown:
              return "unknown";
          }
        }
        CartridgeInfo2.describeCartridgeType = describeCartridgeType;
      })(CartridgeInfo || (CartridgeInfo = {}));
      exports.default = CartridgeInfo;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/AbstractCartridge.js
  var require_AbstractCartridge = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/AbstractCartridge.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var microevent_ts_1 = require_lib();
      var CartridgeInterface_1 = tslib_1.__importDefault(require_CartridgeInterface());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var AbstractCartridge = class {
        constructor() {
          this.trap = new microevent_ts_1.Event();
        }
        init() {
          return tslib_1.__awaiter(this, void 0, void 0, function* () {
          });
        }
        reset() {
        }
        read(address) {
          return 0;
        }
        peek(address) {
          return this.read(address);
        }
        write(address, value) {
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.unknown;
        }
        setCpu(cpu) {
          return this;
        }
        setBus(bus) {
          return this;
        }
        setRng(rng) {
          return this;
        }
        setCpuTimeProvider(provider) {
          return this;
        }
        notifyCpuCycleComplete() {
        }
        randomize(rng) {
        }
        triggerTrap(reason, message) {
          if (this.trap.hasHandlers) {
            this.trap.dispatch(new CartridgeInterface_1.default.TrapPayload(reason, this, message));
          } else {
            throw new Error(message);
          }
        }
      };
      exports.default = AbstractCartridge;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/Cartridge2k.js
  var require_Cartridge2k = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/Cartridge2k.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      function nextPowerOfTwo(x) {
        let v = 1;
        while (v < x) {
          v *= 2;
        }
        return v;
      }
      function padBuffer(buffer) {
        const paddedLength = nextPowerOfTwo(buffer.length);
        if (paddedLength === buffer.length) {
          return buffer;
        }
        const paddedBuffer = new Uint8Array(paddedLength);
        for (let i = 0; i < paddedLength; i++) {
          paddedBuffer[paddedLength - i - 1] = i < buffer.length ? buffer[buffer.length - i - 1] : 0;
        }
        return paddedBuffer;
      }
      var Cartridge2k = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._rom = new Uint8Array(2048);
          if (buffer.length > 2048) {
            throw new Error(`buffer is not a 2k cartridge image: wrong length ${buffer.length}`);
          }
          const paddedBuffer = padBuffer(buffer);
          for (let i = 0; i < 2048; i++) {
            this._rom[i] = buffer[i % paddedBuffer.length];
          }
        }
        read(address) {
          return this._rom[address & 2047];
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.vanilla_2k;
        }
      };
      exports.default = Cartridge2k;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/Cartridge4k.js
  var require_Cartridge4k = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/Cartridge4k.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var Cartridge4k = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._rom = new Uint8Array(4096);
          if (buffer.length !== 4096) {
            console.warn(`buffer has invalid size for 4K image: ${buffer.length} bytes`);
          }
          const len = Math.min(4096, buffer.length);
          for (let i = 0; i < 4096 && i < buffer.length; i++) {
            this._rom[4095 - i] = buffer[len - 1 - i];
          }
        }
        read(address) {
          return this._rom[address & 4095];
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.vanilla_4k;
        }
      };
      exports.default = Cartridge4k;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/util.js
  var require_util = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/util.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.searchForSignature = exports.searchForSignatures = void 0;
      function searchForSignatures(buffer, signatures) {
        const candidates = [], counts = signatures.map((signature) => 0);
        for (let i = 0; i < buffer.length; i++) {
          for (let iCandidate = 0; iCandidate < candidates.length; iCandidate++) {
            const candidate = candidates[iCandidate], signature = signatures[candidate.signature];
            if (buffer[i] === signature[candidate.nextIndex]) {
              if (++candidate.nextIndex === signature.length) {
                counts[candidate.signature]++;
                candidates.splice(iCandidate, 1);
                iCandidate--;
              }
            } else {
              candidates.splice(iCandidate, 1);
              iCandidate--;
            }
          }
          for (let iSignature = 0; iSignature < signatures.length; iSignature++) {
            const signature = signatures[iSignature];
            if (signature.length > 0 && buffer[i] === signature[0]) {
              if (signature.length === 1) {
                counts[iSignature]++;
              } else {
                candidates.push({
                  signature: iSignature,
                  nextIndex: 1
                });
              }
            }
          }
        }
        return counts;
      }
      exports.searchForSignatures = searchForSignatures;
      function searchForSignature(buffer, signature) {
        for (let i = 0; i < buffer.length; i++) {
          let j;
          for (j = 0; j < signature.length && (buffer[i + j] === signature[j] || signature[j] < 0); j++) {
          }
          if (j === signature.length) {
            return i;
          }
        }
        return -1;
      }
      exports.searchForSignature = searchForSignature;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeCV.js
  var require_CartridgeCV = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeCV.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var util_1 = require_util();
      var CartridgeCV = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._rom = new Uint8Array(2048);
          this._ram = new Uint8Array(1024);
          if (buffer.length !== 2048) {
            throw new Error(`buffer is not a 2k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 2048; i++) {
            this._rom[i] = buffer[i];
          }
        }
        static matchesBuffer(buffer) {
          const signatureCounts = (0, util_1.searchForSignatures)(buffer, [[157, 255, 243], [153, 0, 244]]);
          return signatureCounts[0] > 0 || signatureCounts[1] > 0;
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        randomize(rng) {
          for (let i = 0; i < 1024; i++) {
            this._ram[i] = rng.int(255);
          }
        }
        read(address) {
          address &= 4095;
          if (address < 1024) {
            return this._ram[address];
          }
          if (address < 2048) {
            return this._ram[address & 1023] = this._bus.getLastDataBusValue();
          }
          return this._rom[address & 2047];
        }
        write(address, value) {
          address &= 4095;
          if (address >= 1024 && address < 2048) {
            this._ram[address & 1023] = value;
          }
        }
        peek(address) {
          address &= 4095;
          if (address < 1024) {
            return this._ram[address];
          }
          if (address < 2048) {
            return 0;
          }
          return this._rom[address & 2047];
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_2k_cv;
        }
      };
      exports.default = CartridgeCV;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeF8.js
  var require_CartridgeF8 = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeF8.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeF8 = class extends AbstractCartridge_1.default {
        constructor(buffer, _supportSC = true) {
          super();
          this._supportSC = _supportSC;
          this._bank = null;
          this._bank0 = new Uint8Array(4096);
          this._bank1 = new Uint8Array(4096);
          this._hasSC = false;
          this._saraRAM = new Uint8Array(128);
          this._bus = null;
          if (buffer.length !== 8192) {
            throw new Error(`buffer is not an 8k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 4096; i++) {
            this._bank0[i] = buffer[i];
            this._bank1[i] = buffer[4096 + i];
          }
          this.reset();
        }
        static matchesBuffer(buffer) {
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, [[141, 249, 31]]);
          return signatureCounts[0] >= 2;
        }
        reset() {
          this._bank = this._bank1;
          this._hasSC = false;
        }
        read(address) {
          this._access(address & 4095, this._bus.getLastDataBusValue());
          return this.peek(address);
        }
        peek(address) {
          address &= 4095;
          if (this._hasSC && address >= 128 && address < 256) {
            return this._saraRAM[address - 128];
          }
          return this._bank[address];
        }
        write(address, value) {
          address &= 4095;
          if (address < 128 && this._supportSC) {
            this._hasSC = true;
          }
          this._access(address, value);
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_F8;
        }
        randomize(rng) {
          for (let i = 0; i < this._saraRAM.length; i++) {
            this._saraRAM[i] = rng.int(255);
          }
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        _access(address, value) {
          if (address < 128 && this._hasSC) {
            this._saraRAM[address] = value & 255;
            return;
          }
          switch (address) {
            case 4088:
              this._bank = this._bank0;
              break;
            case 4089:
              this._bank = this._bank1;
              break;
          }
        }
      };
      exports.default = CartridgeF8;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeF6.js
  var require_CartridgeF6 = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeF6.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var CartridgeF6 = class extends AbstractCartridge_1.default {
        constructor(buffer, _supportSC = true) {
          super();
          this._supportSC = _supportSC;
          this._bank = null;
          this._bank0 = new Uint8Array(4096);
          this._bank1 = new Uint8Array(4096);
          this._bank2 = new Uint8Array(4096);
          this._bank3 = new Uint8Array(4096);
          this._hasSC = false;
          this._saraRAM = new Uint8Array(128);
          this._bus = null;
          if (buffer.length !== 16384) {
            throw new Error(`buffer is not a 16k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 4096; i++) {
            this._bank0[i] = buffer[i];
            this._bank1[i] = buffer[4096 + i];
            this._bank2[i] = buffer[8192 + i];
            this._bank3[i] = buffer[12288 + i];
          }
          this.reset();
        }
        reset() {
          this._bank = this._bank0;
          this._hasSC = false;
        }
        read(address) {
          this._access(address & 4095, this._bus.getLastDataBusValue());
          return this.peek(address);
        }
        peek(address) {
          address &= 4095;
          if (this._hasSC && address >= 128 && address < 256) {
            return this._saraRAM[address - 128];
          }
          return this._bank[address];
        }
        write(address, value) {
          address &= 4095;
          if (address < 128 && this._supportSC) {
            this._hasSC = true;
          }
          this._access(address, value);
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_16k_F6;
        }
        randomize(rng) {
          for (let i = 0; i < this._saraRAM.length; i++) {
            this._saraRAM[i] = rng.int(255);
          }
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        _access(address, value) {
          if (address < 128 && this._hasSC) {
            this._saraRAM[address] = value & 255;
            return;
          }
          switch (address) {
            case 4086:
              this._bank = this._bank0;
              break;
            case 4087:
              this._bank = this._bank1;
              break;
            case 4088:
              this._bank = this._bank2;
              break;
            case 4089:
              this._bank = this._bank3;
              break;
          }
        }
      };
      exports.default = CartridgeF6;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeE0.js
  var require_CartridgeE0 = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeE0.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var CartridgeE0 = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._banks = new Array(8);
          this._activeBanks = new Array(4);
          if (buffer.length !== 8192) {
            throw new Error(`buffer is not an 8k cartridge image: invalid length ${buffer.length}`);
          }
          for (let i = 0; i < 8; i++) {
            this._banks[i] = new Uint8Array(1024);
          }
          for (let i = 0; i < 1024; i++) {
            for (let j = 0; j < 8; j++) {
              this._banks[j][i] = buffer[j * 1024 + i];
            }
          }
          this.reset();
        }
        static matchesBuffer(buffer) {
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, [
            [141, 224, 31],
            [141, 224, 95],
            [141, 233, 255],
            [12, 224, 31],
            [173, 224, 31],
            [173, 233, 255],
            [173, 237, 255],
            [173, 243, 191]
          ]);
          for (let i = 0; i < signatureCounts.length; i++) {
            if (signatureCounts[i] > 0) {
              return true;
            }
          }
          return false;
        }
        reset() {
          for (let i = 0; i < 4; i++) {
            this._activeBanks[i] = this._banks[7];
          }
        }
        read(address) {
          address &= 4095;
          if (address >= 4064 && address < 4088) {
            this._handleBankswitch(address);
          }
          return this._activeBanks[address >> 10][address & 1023];
        }
        peek(address) {
          address &= 4095;
          return this._activeBanks[address >> 10][address & 1023];
        }
        write(address, value) {
          const addressMasked = address & 4095;
          if (addressMasked >= 4064 && addressMasked < 4088) {
            this._handleBankswitch(addressMasked);
          }
          return super.write(address, value);
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_E0;
        }
        _handleBankswitch(address) {
          if (address < 4072) {
            this._activeBanks[0] = this._banks[address - 4064];
          } else if (address < 4080) {
            this._activeBanks[1] = this._banks[address - 4072];
          } else {
            this._activeBanks[2] = this._banks[address - 4080];
          }
        }
      };
      exports.default = CartridgeE0;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeFE.js
  var require_CartridgeFE = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeFE.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeFE = class _CartridgeFE extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._bank0 = new Uint8Array(4096);
          this._bank1 = new Uint8Array(4096);
          this._lastAccessWasFE = false;
          this._lastAddressBusValue = -1;
          if (buffer.length !== 8192) {
            throw new Error(`buffer is not an 8k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 4096; i++) {
            this._bank0[i] = buffer[i];
            this._bank1[i] = buffer[4096 + i];
          }
          this.reset();
        }
        static matchesBuffer(buffer) {
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, [
            [32, 0, 208, 198, 197],
            [32, 195, 248, 165, 130],
            [208, 251, 32, 115, 254],
            [32, 0, 240, 132, 214]
          ]);
          for (let i = 0; i < signatureCounts.length; i++) {
            if (signatureCounts[i] > 0) {
              return true;
            }
          }
          return false;
        }
        reset() {
          this._bank = this._bank0;
          this._lastAccessWasFE = false;
          this._lastAddressBusValue = -1;
        }
        read(address) {
          return this._bank[address & 4095];
        }
        write(address, value) {
          super.write(address, value);
        }
        setBus(bus) {
          this._bus = bus;
          this._bus.event.read.addHandler(_CartridgeFE._onBusAccess, this);
          this._bus.event.write.addHandler(_CartridgeFE._onBusAccess, this);
          return this;
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_FE;
        }
        static _onBusAccess(accessType, self2) {
          const previousAddressBusValue = self2._lastAddressBusValue;
          self2._lastAddressBusValue = self2._bus.getLastAddresBusValue();
          if (self2._lastAddressBusValue === previousAddressBusValue) {
            return;
          }
          if (self2._lastAccessWasFE) {
            const dataBusHiBits = self2._bus.getLastDataBusValue() & 224;
            self2._bank = dataBusHiBits === 0 ? self2._bank0 : (self2._bus.getLastDataBusValue() & 32) > 0 ? self2._bank0 : self2._bank1;
          }
          self2._lastAccessWasFE = self2._lastAddressBusValue === 510;
        }
      };
      exports.default = CartridgeFE;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/Cartridge3F.js
  var require_Cartridge3F = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/Cartridge3F.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var Cartridge3F = class _Cartridge3F extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._banks = new Array(4);
          this._bus = null;
          if (buffer.length !== 8192) {
            throw new Error(`buffer is not an 8k cartridge image: invalid length ${buffer.length}`);
          }
          for (let i = 0; i < 4; i++) {
            this._banks[i] = new Uint8Array(2048);
          }
          this._bank1 = this._banks[3];
          this._bank0 = this._banks[0];
          for (let i = 0; i < 2048; i++) {
            for (let j = 0; j < 4; j++) {
              this._banks[j][i] = buffer[2048 * j + i];
            }
          }
        }
        static matchesBuffer(buffer) {
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, [[133, 63]]);
          return signatureCounts[0] >= 2;
        }
        reset() {
          this._bank0 = this._banks[0];
        }
        setBus(bus) {
          this._bus = bus;
          this._bus.event.read.addHandler(_Cartridge3F._onBusAccess, this);
          this._bus.event.write.addHandler(_Cartridge3F._onBusAccess, this);
          return this;
        }
        read(address) {
          address &= 4095;
          return address < 2048 ? this._bank0[address] : this._bank1[address & 2047];
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_3F;
        }
        static _onBusAccess(accessType, self2) {
          if (self2._bus.getLastAddresBusValue() === 63) {
            self2._bank0 = self2._banks[self2._bus.getLastDataBusValue() & 3];
          }
        }
      };
      exports.default = Cartridge3F;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/Cartridge3E.js
  var require_Cartridge3E = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/Cartridge3E.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var Cartridge3E = class _Cartridge3E extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._banks = null;
          this._ramSelect = false;
          this._ramBanks = new Array(256);
          this._bus = null;
          if ((buffer.length & 2047) !== 0) {
            throw new Error(`buffer length ${buffer.length} is not a multiple of 2k`);
          }
          const bankCount = buffer.length >>> 11;
          if (bankCount < 2) {
            throw new Error("image must have at least 2k");
          }
          this._banks = new Array(bankCount);
          for (let i = 0; i < bankCount; i++) {
            this._banks[i] = new Uint8Array(2048);
          }
          for (let i = 0; i <= 255; i++) {
            this._ramBanks[i] = new Uint8Array(1024);
          }
          this._ramBank = this._ramBanks[0];
          this._bank1 = this._banks[bankCount - 1];
          this._bank0 = this._banks[0];
          for (let i = 0; i < 2048; i++) {
            for (let j = 0; j < bankCount; j++) {
              this._banks[j][i] = buffer[2048 * j + i];
            }
          }
        }
        static matchesBuffer(buffer) {
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, [[133, 62, 169, 0]]);
          return signatureCounts[0] >= 1;
        }
        reset() {
          this._bank0 = this._banks[0];
        }
        randomize(rng) {
          for (let i = 0; i < this._ramBanks.length; i++) {
            for (let j = 0; j < 1024; j++) {
              this._ramBanks[i][j] = rng.int(255);
            }
          }
        }
        setBus(bus) {
          this._bus = bus;
          this._bus.event.read.addHandler(_Cartridge3E._onBusAccess, this);
          this._bus.event.write.addHandler(_Cartridge3E._onBusAccess, this);
          return this;
        }
        read(address) {
          address &= 4095;
          if (this._ramSelect) {
            if (address < 1024) {
              return this._ramBank[address];
            }
            if (address < 2048) {
              return this._ramBank[address & 1023] = this._bus.getLastDataBusValue();
            }
            return this._bank1[address & 2047];
          }
          return address < 2048 ? this._bank0[address] : this._bank1[address & 2047];
        }
        peek(address) {
          address &= 4095;
          if (this._ramSelect) {
            if (address < 1024) {
              return this._ramBank[address];
            }
            if (address < 2048) {
              return this._bus.getLastDataBusValue();
            }
            return this._bank1[address & 2047];
          }
          return address < 2048 ? this._bank0[address] : this._bank1[address & 2047];
        }
        write(address, value) {
          if (!this._ramSelect) {
            return;
          }
          address &= 4095;
          if (address >= 1024 && address < 2048) {
            this._ramBank[address & 1023] = value;
          }
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_3E;
        }
        static _onBusAccess(accessType, self2) {
          switch (self2._bus.getLastAddresBusValue()) {
            case 63:
              self2._ramSelect = false;
              self2._bank0 = self2._banks[self2._bus.getLastDataBusValue() % self2._banks.length];
              break;
            case 62:
              self2._ramSelect = true;
              self2._ramBank = self2._ramBanks[self2._bus.getLastDataBusValue() % 32];
              break;
          }
        }
      };
      exports.default = Cartridge3E;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeUA.js
  var require_CartridgeUA = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeUA.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeUA = class _CartridgeUA extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._bus = null;
          this._bank = null;
          this._bank0 = new Uint8Array(4096);
          this._bank1 = new Uint8Array(4096);
          if (buffer.length !== 8192) {
            throw new Error(`buffer is not an 8k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 4096; i++) {
            this._bank0[i] = buffer[i];
            this._bank1[i] = buffer[4096 + i];
          }
          this.reset();
        }
        static matchesBuffer(buffer) {
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, [
            [141, 64, 2],
            [173, 64, 2],
            [189, 31, 2]
          ]);
          for (let i = 0; i < signatureCounts.length; i++) {
            if (signatureCounts[i] > 0) {
              return true;
            }
          }
          return false;
        }
        reset() {
          this._bank = this._bank0;
        }
        read(address) {
          return this._bank[address & 4095];
        }
        setBus(bus) {
          this._bus = bus;
          bus.event.read.addHandler(_CartridgeUA._onBusAccess, this);
          bus.event.write.addHandler(_CartridgeUA._onBusAccess, this);
          return this;
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_UA;
        }
        static _onBusAccess(accessType, self2) {
          switch (self2._bus.getLastAddresBusValue()) {
            case 544:
              self2._bank = self2._bank0;
              break;
            case 576:
              self2._bank = self2._bank1;
              break;
          }
        }
      };
      exports.default = CartridgeUA;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeFA.js
  var require_CartridgeFA = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeFA.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var CartridgeFA = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._bank0 = new Uint8Array(4096);
          this._bank1 = new Uint8Array(4096);
          this._bank2 = new Uint8Array(4096);
          this._ram = new Uint8Array(256);
          if (buffer.length !== 12288) {
            throw new Error(`buffer is not a 12k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 4096; i++) {
            this._bank0[i] = buffer[i];
            this._bank1[i] = buffer[4096 + i];
            this._bank2[i] = buffer[8192 + i];
          }
          this.reset();
        }
        reset() {
          this._bank = this._bank0;
        }
        randomize(rng) {
          for (let i = 0; i < this._ram.length; i++) {
            this._ram[i] = rng.int(255);
          }
        }
        read(address) {
          this._handleBankswitch(address & 4095);
          return this.peek(address);
        }
        peek(address) {
          address &= 4095;
          if (address >= 256 && address < 512) {
            return this._ram[address & 255];
          } else {
            return this._bank[address];
          }
        }
        write(address, value) {
          address &= 4095;
          this._handleBankswitch(address);
          if (address < 256) {
            this._ram[address] = value & 255;
          } else {
            super.write(address, value);
          }
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_12k_FA;
        }
        _handleBankswitch(address) {
          switch (address) {
            case 4088:
              this._bank = this._bank0;
              break;
            case 4089:
              this._bank = this._bank1;
              break;
            case 4090:
              this._bank = this._bank2;
              break;
          }
        }
      };
      exports.default = CartridgeFA;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeE7.js
  var require_CartridgeE7 = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeE7.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var CartrdigeE7 = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._banks = new Array(8);
          this._ram0 = new Uint8Array(1024);
          this._ram1Banks = new Array(4);
          this._ram0Enabled = false;
          if (buffer.length !== 16384) {
            throw new Error(`buffer is not a 16k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 8; i++) {
            this._banks[i] = new Uint8Array(2048);
          }
          for (let i = 0; i < 4; i++) {
            this._ram1Banks[i] = new Uint8Array(256);
          }
          for (let i = 0; i < 2048; i++) {
            for (let j = 0; j < 8; j++) {
              this._banks[j][i] = buffer[j * 2048 + i];
            }
          }
          this.reset();
        }
        static matchesBuffer(buffer) {
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, [
            [173, 226, 255],
            [173, 229, 255],
            [173, 229, 31],
            [173, 231, 31],
            [12, 231, 31],
            [141, 231, 255],
            [141, 231, 31]
          ]);
          for (let i = 0; i < signatureCounts.length; i++) {
            if (signatureCounts[i] > 0) {
              return true;
            }
          }
          return false;
        }
        reset() {
          this._bank0 = this._banks[0];
          this._ram1 = this._ram1Banks[0];
          this._ram0Enabled = false;
        }
        read(address) {
          this._handleBankswitch(address & 4095);
          return this.peek(address);
        }
        peek(address) {
          address &= 4095;
          if (address < 2048) {
            if (this._ram0Enabled) {
              return address >= 1024 ? this._ram0[address - 1024] : 0;
            } else {
              return this._bank0[address];
            }
          }
          if (address <= 2559) {
            return address >= 2304 ? this._ram1[address - 2304] : 0;
          }
          return this._banks[7][2047 - (4095 - address)];
        }
        write(address, value) {
          address &= 4095;
          this._handleBankswitch(address);
          if (address < 1024) {
            if (this._ram0Enabled) {
              this._ram0[address] = value;
            } else {
              super.write(address, value);
            }
          } else if (address < 2048) {
            super.write(address, value);
          } else if (address < 2303) {
            this._ram1[address - 2048] = value;
          } else {
            super.write(address, value);
          }
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_16k_E7;
        }
        randomize(rng) {
          for (let i = 0; i < 4; i++) {
            for (let j = 0; j < this._ram1Banks[i].length; j++) {
              this._ram1Banks[i][j] = rng.int(255);
            }
          }
          for (let i = 0; i < this._ram0.length; i++) {
            this._ram0[i] = rng.int(255);
          }
        }
        _handleBankswitch(address) {
          if (address < 4064) {
            return;
          }
          if (address <= 4070) {
            this._bank0 = this._banks[address & 15];
            this._ram0Enabled = false;
          } else if (address === 4071) {
            this._ram0Enabled = true;
          } else if (address <= 4075) {
            this._ram1 = this._ram1Banks[address - 4072];
          }
        }
      };
      exports.default = CartrdigeE7;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeF0.js
  var require_CartridgeF0 = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeF0.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var CartridgeF0 = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._banks = new Array(16);
          this._bankIdx = 0;
          if (buffer.length !== 65536) {
            throw new Error(`buffer is not a 64k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 16; i++) {
            this._banks[i] = new Uint8Array(4096);
          }
          for (let i = 0; i < 4096; i++) {
            for (let j = 0; j < 16; j++) {
              this._banks[j][i] = buffer[j * 4096 + i];
            }
          }
          this.reset();
        }
        reset() {
          this._bankIdx = 0;
          this._currentBank = this._banks[this._bankIdx];
        }
        read(address) {
          address &= 4095;
          this._handleBankswitch(address);
          return this._currentBank[address];
        }
        peek(address) {
          return this._currentBank[address & 4095];
        }
        write(address, value) {
          address &= 4095;
          this._handleBankswitch(address);
          super.write(address, value);
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_64k_F0;
        }
        _handleBankswitch(address) {
          if (address === 4080) {
            this._bankIdx = this._bankIdx + 1 & 15;
            this._currentBank = this._banks[this._bankIdx];
          }
        }
      };
      exports.default = CartridgeF0;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeEF.js
  var require_CartridgeEF = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeEF.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeEF = class extends AbstractCartridge_1.default {
        constructor(buffer, _supportSC = true) {
          super();
          this._supportSC = _supportSC;
          this._bus = null;
          this._banks = new Array(16);
          this._ram = new Uint8Array(128);
          this._hasSC = false;
          if (buffer.length !== 65536) {
            throw new Error(`buffer is not a 64k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 16; i++) {
            this._banks[i] = new Uint8Array(4096);
          }
          for (let i = 0; i < 4096; i++) {
            for (let j = 0; j < 16; j++) {
              this._banks[j][i] = buffer[j * 4096 + i];
            }
          }
          this.reset();
        }
        static matchesBuffer(buffer) {
          const matchMagic = (magicString) => {
            const magic = magicString.split("").map((x) => x.charCodeAt(0));
            for (let i = 0; i < magic.length; i++) {
              if (magic[i] !== buffer[65528 + i]) {
                return false;
              }
            }
            return true;
          };
          if (buffer.length !== 65536) {
            return false;
          }
          if (matchMagic("efef") || matchMagic("efsc")) {
            return true;
          }
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, [
            [12, 224, 255],
            [173, 224, 255],
            [12, 224, 31],
            [173, 224, 31]
          ]);
          for (let i = 0; i < 4; i++) {
            if (signatureCounts[i] > 0) {
              return true;
            }
          }
          return false;
        }
        reset() {
          this._bank = this._banks[15];
          this._hasSC = false;
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_64k_EF;
        }
        randomize(rng) {
          for (let i = 0; i < this._ram.length; i++) {
            this._ram[i] = rng.int(255);
          }
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        read(address) {
          this._access(address & 4095, this._bus.getLastDataBusValue());
          return this.peek(address);
        }
        peek(address) {
          address &= 4095;
          if (this._hasSC && address >= 128 && address < 256) {
            return this._ram[address - 128];
          } else {
            return this._bank[address];
          }
        }
        write(address, value) {
          address &= 4095;
          if (address < 128 && this._supportSC) {
            this._hasSC = true;
          }
          this._access(address, value);
        }
        _access(address, value) {
          if (address < 128 && this._hasSC) {
            this._ram[address] = value;
            return;
          }
          if (address >= 4064 && address <= 4079) {
            this._bank = this._banks[address - 4064];
          }
        }
      };
      exports.default = CartridgeEF;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeF4.js
  var require_CartridgeF4 = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeF4.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var CartridgeF4 = class extends AbstractCartridge_1.default {
        constructor(buffer, _supportSC = true) {
          super();
          this._supportSC = _supportSC;
          this._bus = null;
          this._banks = new Array(8);
          this._ram = new Uint8Array(128);
          this._hasSC = false;
          if (buffer.length !== 32768) {
            throw new Error(`buffer is not a 32k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 8; i++) {
            this._banks[i] = new Uint8Array(4096);
          }
          for (let i = 0; i < 4096; i++) {
            for (let j = 0; j < 8; j++) {
              this._banks[j][i] = buffer[j * 4096 + i];
            }
          }
          this.reset();
        }
        reset() {
          this._bank = this._banks[0];
          this._hasSC = false;
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_32k_F4;
        }
        randomize(rng) {
          for (let i = 0; i < this._ram.length; i++) {
            this._ram[i] = rng.int(255);
          }
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        read(address) {
          this._access(address & 4095, this._bus.getLastDataBusValue());
          return this.peek(address);
        }
        peek(address) {
          address &= 4095;
          if (this._hasSC && address >= 128 && address < 256) {
            return this._ram[address - 128];
          } else {
            return this._bank[address];
          }
        }
        write(address, value) {
          address &= 4095;
          if (address < 128 && this._supportSC) {
            this._hasSC = true;
          }
          this._access(address, value);
        }
        _access(address, value) {
          if (address < 128 && this._hasSC) {
            this._ram[address] = value;
            return;
          }
          if (address >= 4084 && address <= 4091) {
            this._bank = this._banks[address - 4084];
          }
        }
      };
      exports.default = CartridgeF4;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeFA2.js
  var require_CartridgeFA2 = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeFA2.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeFA2 = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._banks = new Array(7);
          this._ram = new Uint8Array(256);
          this._savedRam = new Uint8Array(256);
          this._accessCounter = 0;
          this._accessCounterLimit = 0;
          if (buffer.length !== 28672 && buffer.length !== 29696) {
            throw new Error(`buffer is not a 28k/29k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 7; i++) {
            this._banks[i] = new Uint8Array(4096);
          }
          const offset = buffer.length === 28672 ? 0 : 1024;
          for (let i = 0; i < 4096; i++) {
            for (let j = 0; j < 7; j++) {
              this._banks[j][i] = buffer[j * 4096 + i + offset];
            }
          }
          this.reset();
        }
        static matchesBuffer(buffer) {
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, [
            [160, 193, 31, 224],
            [0, 128, 2, 224]
          ]);
          return signatureCounts[0] > 0 || signatureCounts[1] > 0;
        }
        reset() {
          this._accessCounter = 0;
          this._accessCounterLimit = 0;
          this._bank = this._banks[0];
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_FA2;
        }
        randomize(rng) {
          for (let i = 0; i < this._ram.length; i++) {
            this._ram[i] = rng.int(255);
          }
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        read(address) {
          this.write(address & 4095, this._bus.getLastDataBusValue());
          return this.peek(address);
        }
        peek(address) {
          address &= 4095;
          if (address >= 256 && address < 512) {
            return this._ram[address - 256];
          } else if (address === 4084) {
            return this._accessCounter >= this._accessCounterLimit ? this._bank[address] & ~64 : this._bank[address] | 64;
          } else {
            return this._bank[address];
          }
        }
        write(address, value) {
          address &= 4095;
          this._accessCounter++;
          if (address < 256) {
            this._ram[address] = value;
            return;
          }
          if (address === 4084) {
            return this._handleIo();
          }
          if (address >= 4085 && address <= 4091) {
            this._bank = this._banks[address - 4085];
          }
        }
        _handleIo() {
          if (this._accessCounter < this._accessCounterLimit) {
            return;
          }
          if (this._ram[255] === 1) {
            for (let i = 0; i < 256; i++) {
              this._ram[i] = this._savedRam[i];
            }
            this._accessCounterLimit = 10;
          } else if (this._ram[255] === 2) {
            for (let i = 0; i < 256; i++) {
              this._savedRam[i] = this._ram[i];
            }
            this._accessCounterLimit = 100;
          } else {
            return;
          }
          this._accessCounter = 0;
          this._ram[255] = 0;
        }
      };
      exports.default = CartridgeFA2;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/supercharger/Header.js
  var require_Header = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/supercharger/Header.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var Header = class {
        constructor(buffer) {
          this.blockLocation = null;
          this.blockChecksum = null;
          this.startAddressLow = buffer[8192];
          this.startAddressHigh = buffer[8193];
          this.controlWord = buffer[8194];
          this.blockCount = buffer[8195];
          this.checksum = buffer[8196];
          this.multiloadId = buffer[8197];
          this.progressBarSpeedLow = buffer[8198];
          this.progressBarSpeedHigh = buffer[8199];
          this.blockLocation = new Uint8Array(this.blockCount);
          this.blockChecksum = new Uint8Array(this.blockCount);
          for (let i = 0; i < this.blockCount; i++) {
            this.blockLocation[i] = buffer[8192 + 16 + i];
            this.blockChecksum[i] = buffer[8192 + 64 + i];
          }
        }
        verify() {
          const checksum = this.startAddressLow + this.startAddressHigh + this.controlWord + this.blockCount + this.checksum + this.multiloadId + this.progressBarSpeedLow + this.progressBarSpeedHigh;
          return (checksum & 255) === 85;
        }
      };
      exports.default = Header;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/supercharger/blob.js
  var require_blob = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/supercharger/blob.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.bios = void 0;
      var base64_1 = require_base64();
      exports.bios = (0, base64_1.decode)("pfpMGPj//3jYqQCi/5qqqJUA6ND7TBj4ogKGAa4G8I74/6IArADw6rwA98oQ9qAAoiiUBMoQ+6ILvHT4lIHKEPhMgQCiHKAAlIHKEPuiBr1/+JX6yhD4rvD/hoC8APCt8f+u8v+G/q7z/4b/ov+gAJpM+gCN+f+t+//Q+0xE+I34/0wAAA==");
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeSupercharger.js
  var require_CartridgeSupercharger = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeSupercharger.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var Header_1 = tslib_1.__importDefault(require_Header());
      var blob_1 = require_blob();
      var CartridgeSupercharger = class _CartridgeSupercharger extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._loadCount = 0;
          this._loads = null;
          this._headers = null;
          this._rom = new Uint8Array(2048);
          this._ramBanks = new Array(3);
          this._bank0 = null;
          this._bank1 = null;
          this._bank1Type = 1;
          this._transitionCount = 0;
          this._pendingWriteData = 0;
          this._pendingWrite = false;
          this._lastAddressBusValue = -1;
          this._writeRamEnabled = false;
          this._loadInProgress = false;
          this._loadTimestamp = 0;
          this._cpuTimeProvider = null;
          if (buffer.length % 8448 !== 0) {
            throw new Error(`not a supercharger image --- invalid size`);
          }
          this._loadCount = buffer.length / 8448;
          this._loads = new Array(this._loadCount);
          this._headers = new Array(this._loadCount);
          for (let i = 0; i < this._loadCount; i++) {
            this._loads[i] = new Uint8Array(8448);
          }
          for (let i = 0; i < 8448; i++) {
            for (let j = 0; j < this._loadCount; j++) {
              this._loads[j][i] = buffer[j * 8448 + i];
            }
          }
          for (let i = 0; i < this._loadCount; i++) {
            this._headers[i] = new Header_1.default(this._loads[i]);
            if (!this._headers[i].verify()) {
              console.log(`load ${i} has invalid checksum`);
            }
          }
          for (let i = 0; i < 3; i++) {
            this._ramBanks[i] = new Uint8Array(2048);
          }
          this._setupRom();
          this.reset();
        }
        reset() {
          this._setBankswitchMode(0);
          this._transitionCount = 0;
          this._pendingWrite = false;
          this._pendingWriteData = 0;
          this._lastAddressBusValue = -1;
          this._writeRamEnabled = false;
          this._loadInProgress = false;
          this._loadTimestamp = 0;
        }
        setBus(bus) {
          this._bus = bus;
          this._bus.event.transition.addHandler(_CartridgeSupercharger._onBusTransition, this);
          return this;
        }
        setCpuTimeProvider(provider) {
          this._cpuTimeProvider = provider;
          return this;
        }
        setRng(rng) {
          this._rng = rng;
          return this;
        }
        read(address) {
          return this._access(address, this._bus.getLastDataBusValue());
        }
        peek(address) {
          address &= 4095;
          return address < 2048 ? this._bank0[address] : this._bank1[address & 2047];
        }
        write(address, value) {
          this._access(address, value);
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_supercharger;
        }
        static _onBusTransition(address, self2) {
          self2._lastAddressBusValue = self2._bus.getLastAddresBusValue();
          if (address !== self2._lastAddressBusValue && !self2._loadInProgress) {
            if (self2._transitionCount <= 5) {
              self2._transitionCount++;
            }
          }
        }
        _access(address, value) {
          address &= 4095;
          if (this._loadInProgress) {
            if (this._cpuTimeProvider() - this._loadTimestamp > 1e-3) {
              this._loadInProgress = false;
            } else {
              return value;
            }
          }
          const readValue = address < 2048 ? this._bank0[address] : this._bank1[address & 2047];
          if ((address & 3840) === 0 && (!this._pendingWrite || !this._writeRamEnabled)) {
            this._pendingWriteData = address & 255;
            this._transitionCount = 0;
            this._pendingWrite = true;
            return readValue;
          }
          if (address === 4088) {
            this._setBankswitchMode((this._pendingWriteData & 28) >>> 2);
            this._writeRamEnabled = (this._pendingWriteData & 2) > 0;
            this._pendingWrite = false;
            return readValue;
          }
          if (address === 4089 && this._bank1Type === 1 && (this._lastAddressBusValue & 8191) < 255) {
            this._loadIntoRam(value);
            return readValue;
          }
          if (this._pendingWrite && this._writeRamEnabled && this._transitionCount === 5) {
            this._pendingWrite = false;
            if (address < 2048) {
              this._bank0[address] = this._pendingWriteData;
            } else if (this._bank1Type === 0) {
              this._bank1[address & 2047] = this._pendingWriteData;
            } else {
              return readValue;
            }
            return this._pendingWriteData;
          }
          return readValue;
        }
        _setBankswitchMode(mode) {
          switch (mode) {
            case 0:
              return this._configureBanks(2, 1);
            case 1:
              return this._configureBanks(0, 1);
            case 2:
              return this._configureBanks(2, 0, 0);
            case 3:
              return this._configureBanks(0, 0, 2);
            case 4:
              return this._configureBanks(2, 1);
            case 5:
              return this._configureBanks(1, 1);
            case 6:
              return this._configureBanks(2, 0, 1);
            case 7:
              return this._configureBanks(1, 0, 2);
            default:
              throw new Error("invalid bankswitching mode");
          }
        }
        _configureBanks(bank0, bank1Type, bank1 = 0) {
          this._bank0 = this._ramBanks[bank0];
          this._bank1Type = bank1Type;
          this._bank1 = bank1Type === 0 ? this._ramBanks[bank1] : this._rom;
        }
        _setupRom() {
          for (let i = 0; i < 2048; i++) {
            this._rom[i] = 0;
          }
          for (let i = 0; i < blob_1.bios.length; i++) {
            this._rom[i] = blob_1.bios[i];
          }
          this._rom[2047] = this._rom[2045] = 248;
          this._rom[2046] = this._rom[2044] = 7;
        }
        _loadIntoRam(loadId) {
          let loadIndex;
          for (loadIndex = 0; loadIndex < this._loadCount; loadIndex++) {
            if (this._headers[loadIndex].multiloadId === loadId || this._loadCount === 1) {
              break;
            }
          }
          if (loadIndex >= this._loadCount) {
            console.log(`no load with id ${loadId}`);
          }
          const header = this._headers[loadIndex], load = this._loads[loadIndex];
          for (let blockIdx = 0; blockIdx < header.blockCount; blockIdx++) {
            const location = header.blockLocation[blockIdx];
            let bank = location & 3;
            if (bank > 2) {
              bank = 0;
              console.log(`invalid bank for block ${blockIdx}, load ${loadIndex}`);
            }
            const base = ((location & 28) >>> 2) * 256;
            let checksum = location + header.blockChecksum[blockIdx];
            for (let i = 0; i < 256; i++) {
              checksum += load[256 * blockIdx + i];
              this._ramBanks[bank][base + i] = load[256 * blockIdx + i];
            }
            if ((checksum & 255) !== 85) {
              console.log(`load ${loadIndex}, block ${blockIdx}: invalid checksum`);
            }
          }
          this._rom[2032] = header.controlWord;
          this._rom[2033] = this._rng.int(255);
          this._rom[2034] = header.startAddressLow;
          this._rom[2035] = header.startAddressHigh;
          this._loadInProgress = true;
          this._loadTimestamp = this._cpuTimeProvider();
        }
      };
      exports.default = CartridgeSupercharger;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeDPC.js
  var require_CartridgeDPC = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeDPC.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var mixerTable = new Uint8Array([0, 4, 5, 9, 6, 10, 11, 15]);
      var CartridgeDPC = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._bank0 = new Uint8Array(4096);
          this._bank1 = new Uint8Array(4096);
          this._fetcherData = new Uint8Array(2048);
          this._fetchers = new Array(8);
          this._rng = 1;
          this._cpuTimeProvider = null;
          this._lastCpuTime = 0;
          this._clockAccumulator = 0;
          if (buffer.length < 10240) {
            throw new Error(`buffer is not a DPC image: too small ${buffer.length}`);
          }
          for (let i = 0; i < 8; i++) {
            this._fetchers[i] = new Fetcher();
          }
          for (let i = 0; i < 4096; i++) {
            this._bank0[i] = buffer[i];
            this._bank1[i] = buffer[4096 + i];
          }
          for (let i = 0; i < 2048; i++) {
            this._fetcherData[i] = buffer[8192 + i];
          }
          this.reset();
        }
        reset() {
          this._bank = this._bank1;
          this._rng = 1;
          this._fetchers.forEach((fetcher) => fetcher.reset());
          this._lastCpuTime = 0;
          this._clockAccumulator = 0;
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_DPC;
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        setCpuTimeProvider(provider) {
          this._cpuTimeProvider = provider;
          return this;
        }
        read(address) {
          return this._access(address, this._bus.getLastDataBusValue());
        }
        peek(address) {
          return this._bank[address & 4095];
        }
        write(address, value) {
          this._access(address, value);
        }
        _access(address, value) {
          address &= 4095;
          if (address > 127) {
            switch (address) {
              case 4088:
                this._bank = this._bank0;
                break;
              case 4089:
                this._bank = this._bank1;
                break;
              default:
                break;
            }
            return this._bank[address];
          }
          if (address < 8) {
            if (address & 4) {
              this._clockMusicFetchers();
              return mixerTable[this._fetchers[5].mask & 4 | this._fetchers[6].mask & 2 | this._fetchers[7].mask & 1];
            } else {
              return this._randomNext();
            }
          }
          if (address < 64) {
            const fetcher = this._fetchers[address - 8 & 7], mask = fetcher.mask;
            let fetchedData = this._fetcherData[2047 - fetcher.pointer];
            fetcher.next();
            switch (address - 8 >>> 3) {
              case 0:
                return fetchedData;
              case 1:
                return fetchedData & mask;
              case 2:
                fetchedData &= mask;
                return (fetchedData << 4 | fetchedData >>> 4) & 255;
              case 3:
                fetchedData &= mask;
                return (fetchedData & 1) << 7 | (fetchedData & 2) << 5 | (fetchedData & 4) << 3 | (fetchedData & 8) << 1 | (fetchedData & 16) >>> 1 | (fetchedData & 32) >>> 3 | (fetchedData & 64) >>> 5 | (fetchedData & 128) >>> 7;
              case 4:
                return (fetchedData & mask) >>> 1;
              case 5:
                return fetchedData << 1 & mask;
              case 6:
                return mask;
            }
          }
          if (address < 96) {
            const fetcher = this._fetchers[address - 64 & 7];
            switch (address - 64 >>> 3) {
              case 0:
                this._clockMusicFetchers();
                fetcher.setStart(value);
                break;
              case 1:
                this._clockMusicFetchers();
                fetcher.setEnd(value);
                break;
              case 2:
                fetcher.setLow(value);
                break;
              case 3:
                fetcher.setHigh(value);
                if (address > 92) {
                  fetcher.setMusicMode(value);
                }
                break;
            }
            return this._bank[address];
          }
          if (address >= 112 && address < 120) {
            this._rng = 1;
            return this._bank[address];
          }
          return this._bank[address];
        }
        _randomNext() {
          const oldRng = this._rng;
          this._rng = (this._rng << 1 | ~(this._rng >>> 7 ^ this._rng >>> 5 ^ (this._rng >>> 4 ^ this._rng >>> 3)) & 1) & 255;
          return oldRng;
        }
        _clockMusicFetchers() {
          const cpuTime = this._cpuTimeProvider();
          this._clockAccumulator += (cpuTime - this._lastCpuTime) * 2e4;
          this._lastCpuTime = cpuTime;
          const clocks = Math.floor(this._clockAccumulator);
          this._clockAccumulator -= clocks;
          if (clocks === 0) {
            return;
          }
          for (let i = 5; i < 8; i++) {
            this._fetchers[i].forwardClock(clocks);
          }
        }
      };
      exports.default = CartridgeDPC;
      var Fetcher = class {
        constructor() {
          this.pointer = 0;
          this.start = 0;
          this.end = 0;
          this.musicMode = false;
          this.mask = 0;
        }
        contructor() {
          this.reset();
        }
        reset() {
          this.pointer = this.start = this.end = this.mask = 0;
          this.musicMode = false;
        }
        next() {
          if (this.musicMode) {
            return;
          }
          this.pointer = this.pointer + 2047 & 2047;
          this._updateMask();
        }
        setStart(start) {
          this.start = start;
          this.mask = 0;
          this._updateMask();
        }
        setEnd(end) {
          this.end = end;
          this._updateMask();
        }
        setLow(value) {
          this.pointer = this.pointer & 1792 | value;
          this._updateMask();
        }
        setHigh(value) {
          this.pointer = this.pointer & 255 | (value & 7) << 8;
          this._updateMask();
        }
        setMusicMode(value) {
          this.musicMode = (value & 16) !== 0;
        }
        forwardClock(clocks) {
          if (!this.musicMode) {
            return;
          }
          const period = this.start + 1, newPointerLow = ((this.pointer & 255) + period - clocks % period) % period, distanceStart = 256 + this.start - newPointerLow & 255, distanceEnd = 256 + this.end - newPointerLow & 255;
          this.pointer = this.pointer & 1792 | newPointerLow;
          this.mask = distanceStart > distanceEnd ? 0 : 255;
        }
        _updateMask() {
          if ((this.pointer & 255) === this.start) {
            this.mask = 255;
          }
          if ((this.pointer & 255) === this.end) {
            this.mask = 0;
          }
        }
      };
    }
  });

  // node_modules/thumbulator.ts/node_modules/tslib/tslib.es6.js
  var tslib_es6_exports2 = {};
  __export(tslib_es6_exports2, {
    __assign: () => __assign2,
    __asyncDelegator: () => __asyncDelegator2,
    __asyncGenerator: () => __asyncGenerator2,
    __asyncValues: () => __asyncValues2,
    __await: () => __await2,
    __awaiter: () => __awaiter2,
    __classPrivateFieldGet: () => __classPrivateFieldGet2,
    __classPrivateFieldSet: () => __classPrivateFieldSet2,
    __createBinding: () => __createBinding2,
    __decorate: () => __decorate2,
    __exportStar: () => __exportStar2,
    __extends: () => __extends2,
    __generator: () => __generator2,
    __importDefault: () => __importDefault2,
    __importStar: () => __importStar2,
    __makeTemplateObject: () => __makeTemplateObject2,
    __metadata: () => __metadata2,
    __param: () => __param2,
    __read: () => __read2,
    __rest: () => __rest2,
    __spread: () => __spread2,
    __spreadArrays: () => __spreadArrays2,
    __values: () => __values2
  });
  function __extends2(d, b) {
    extendStatics2(d, b);
    function __() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
  }
  function __rest2(s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
        if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
          t[p[i]] = s[p[i]];
      }
    return t;
  }
  function __decorate2(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
  }
  function __param2(paramIndex, decorator) {
    return function(target, key) {
      decorator(target, key, paramIndex);
    };
  }
  function __metadata2(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
  }
  function __awaiter2(thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P ? value : new P(function(resolve) {
        resolve(value);
      });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  }
  function __generator2(thisArg, body) {
    var _ = { label: 0, sent: function() {
      if (t[0] & 1) throw t[1];
      return t[1];
    }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
      return this;
    }), g;
    function verb(n) {
      return function(v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while (_) try {
        if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
        if (y = 0, t) op = [op[0] & 2, t.value];
        switch (op[0]) {
          case 0:
          case 1:
            t = op;
            break;
          case 4:
            _.label++;
            return { value: op[1], done: false };
          case 5:
            _.label++;
            y = op[1];
            op = [0];
            continue;
          case 7:
            op = _.ops.pop();
            _.trys.pop();
            continue;
          default:
            if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
              _ = 0;
              continue;
            }
            if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
              _.label = op[1];
              break;
            }
            if (op[0] === 6 && _.label < t[1]) {
              _.label = t[1];
              t = op;
              break;
            }
            if (t && _.label < t[2]) {
              _.label = t[2];
              _.ops.push(op);
              break;
            }
            if (t[2]) _.ops.pop();
            _.trys.pop();
            continue;
        }
        op = body.call(thisArg, _);
      } catch (e) {
        op = [6, e];
        y = 0;
      } finally {
        f = t = 0;
      }
      if (op[0] & 5) throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  }
  function __createBinding2(o, m, k, k2) {
    if (k2 === void 0) k2 = k;
    o[k2] = m[k];
  }
  function __exportStar2(m, exports) {
    for (var p in m) if (p !== "default" && !exports.hasOwnProperty(p)) exports[p] = m[p];
  }
  function __values2(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
      next: function() {
        if (o && i >= o.length) o = void 0;
        return { value: o && o[i++], done: !o };
      }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
  }
  function __read2(o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
      while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    } catch (error) {
      e = { error };
    } finally {
      try {
        if (r && !r.done && (m = i["return"])) m.call(i);
      } finally {
        if (e) throw e.error;
      }
    }
    return ar;
  }
  function __spread2() {
    for (var ar = [], i = 0; i < arguments.length; i++)
      ar = ar.concat(__read2(arguments[i]));
    return ar;
  }
  function __spreadArrays2() {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
      for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
        r[k] = a[j];
    return r;
  }
  function __await2(v) {
    return this instanceof __await2 ? (this.v = v, this) : new __await2(v);
  }
  function __asyncGenerator2(thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i;
    function verb(n) {
      if (g[n]) i[n] = function(v) {
        return new Promise(function(a, b) {
          q.push([n, v, a, b]) > 1 || resume(n, v);
        });
      };
    }
    function resume(n, v) {
      try {
        step(g[n](v));
      } catch (e) {
        settle(q[0][3], e);
      }
    }
    function step(r) {
      r.value instanceof __await2 ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
    }
    function fulfill(value) {
      resume("next", value);
    }
    function reject(value) {
      resume("throw", value);
    }
    function settle(f, v) {
      if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
    }
  }
  function __asyncDelegator2(o) {
    var i, p;
    return i = {}, verb("next"), verb("throw", function(e) {
      throw e;
    }), verb("return"), i[Symbol.iterator] = function() {
      return this;
    }, i;
    function verb(n, f) {
      i[n] = o[n] ? function(v) {
        return (p = !p) ? { value: __await2(o[n](v)), done: n === "return" } : f ? f(v) : v;
      } : f;
    }
  }
  function __asyncValues2(o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values2 === "function" ? __values2(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
      return this;
    }, i);
    function verb(n) {
      i[n] = o[n] && function(v) {
        return new Promise(function(resolve, reject) {
          v = o[n](v), settle(resolve, reject, v.done, v.value);
        });
      };
    }
    function settle(resolve, reject, d, v) {
      Promise.resolve(v).then(function(v2) {
        resolve({ value: v2, done: d });
      }, reject);
    }
  }
  function __makeTemplateObject2(cooked, raw) {
    if (Object.defineProperty) {
      Object.defineProperty(cooked, "raw", { value: raw });
    } else {
      cooked.raw = raw;
    }
    return cooked;
  }
  function __importStar2(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) {
      for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    }
    result.default = mod;
    return result;
  }
  function __importDefault2(mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  }
  function __classPrivateFieldGet2(receiver, privateMap) {
    if (!privateMap.has(receiver)) {
      throw new TypeError("attempted to get private field on non-instance");
    }
    return privateMap.get(receiver);
  }
  function __classPrivateFieldSet2(receiver, privateMap, value) {
    if (!privateMap.has(receiver)) {
      throw new TypeError("attempted to set private field on non-instance");
    }
    privateMap.set(receiver, value);
    return value;
  }
  var extendStatics2, __assign2;
  var init_tslib_es62 = __esm({
    "node_modules/thumbulator.ts/node_modules/tslib/tslib.es6.js"() {
      extendStatics2 = function(d, b) {
        extendStatics2 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
          d2.__proto__ = b2;
        } || function(d2, b2) {
          for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
        };
        return extendStatics2(d, b);
      };
      __assign2 = function() {
        __assign2 = Object.assign || function __assign3(t) {
          for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
          }
          return t;
        };
        return __assign2.apply(this, arguments);
      };
    }
  });

  // node_modules/thumbulator.ts/lib/native/thumbulator.js
  var require_thumbulator = __commonJS({
    "node_modules/thumbulator.ts/lib/native/thumbulator.js"(exports, module) {
      var Module = (function() {
        var _scriptDir = typeof document !== "undefined" && document.currentScript ? document.currentScript.src : void 0;
        return (function(Module2) {
          Module2 = Module2 || {};
          var Module2 = typeof Module2 !== "undefined" ? Module2 : {};
          var moduleOverrides = {};
          var key;
          for (key in Module2) {
            if (Module2.hasOwnProperty(key)) {
              moduleOverrides[key] = Module2[key];
            }
          }
          var arguments_ = [];
          var thisProgram = "./this.program";
          var quit_ = function(status, toThrow) {
            throw toThrow;
          };
          var ENVIRONMENT_IS_WEB = false;
          var ENVIRONMENT_IS_WORKER = false;
          var ENVIRONMENT_IS_NODE = false;
          var ENVIRONMENT_HAS_NODE = false;
          var ENVIRONMENT_IS_SHELL = false;
          ENVIRONMENT_IS_WEB = typeof window === "object";
          ENVIRONMENT_IS_WORKER = typeof importScripts === "function";
          ENVIRONMENT_HAS_NODE = typeof process === "object" && typeof process.versions === "object" && typeof process.versions.node === "string";
          ENVIRONMENT_IS_NODE = ENVIRONMENT_HAS_NODE && !ENVIRONMENT_IS_WEB && !ENVIRONMENT_IS_WORKER;
          ENVIRONMENT_IS_SHELL = !ENVIRONMENT_IS_WEB && !ENVIRONMENT_IS_NODE && !ENVIRONMENT_IS_WORKER;
          var scriptDirectory = "";
          function locateFile(path) {
            if (Module2["locateFile"]) {
              return Module2["locateFile"](path, scriptDirectory);
            }
            return scriptDirectory + path;
          }
          var read_, readAsync, readBinary, setWindowTitle;
          if (ENVIRONMENT_IS_NODE) {
            scriptDirectory = __dirname + "/";
            var nodeFS;
            var nodePath;
            read_ = function shell_read(filename, binary) {
              var ret;
              ret = tryParseAsDataURI(filename);
              if (!ret) {
                if (!nodeFS) nodeFS = require_empty();
                if (!nodePath) nodePath = require_empty();
                filename = nodePath["normalize"](filename);
                ret = nodeFS["readFileSync"](filename);
              }
              return binary ? ret : ret.toString();
            };
            readBinary = function readBinary2(filename) {
              var ret = read_(filename, true);
              if (!ret.buffer) {
                ret = new Uint8Array(ret);
              }
              assert(ret.buffer);
              return ret;
            };
            if (process["argv"].length > 1) {
              thisProgram = process["argv"][1].replace(/\\/g, "/");
            }
            arguments_ = process["argv"].slice(2);
            process["on"]("unhandledRejection", abort);
            quit_ = function(status) {
              process["exit"](status);
            };
            Module2["inspect"] = function() {
              return "[Emscripten Module object]";
            };
          } else if (ENVIRONMENT_IS_SHELL) {
            if (typeof read != "undefined") {
              read_ = function shell_read(f) {
                var data2 = tryParseAsDataURI(f);
                if (data2) {
                  return intArrayToString(data2);
                }
                return read(f);
              };
            }
            readBinary = function readBinary2(f) {
              var data2;
              data2 = tryParseAsDataURI(f);
              if (data2) {
                return data2;
              }
              if (typeof readbuffer === "function") {
                return new Uint8Array(readbuffer(f));
              }
              data2 = read(f, "binary");
              assert(typeof data2 === "object");
              return data2;
            };
            if (typeof scriptArgs != "undefined") {
              arguments_ = scriptArgs;
            } else if (typeof arguments != "undefined") {
              arguments_ = arguments;
            }
            if (typeof quit === "function") {
              quit_ = function(status) {
                quit(status);
              };
            }
            if (typeof print !== "undefined") {
              if (typeof console === "undefined") console = {};
              console.log = print;
              console.warn = console.error = typeof printErr !== "undefined" ? printErr : print;
            }
          } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
            if (ENVIRONMENT_IS_WORKER) {
              scriptDirectory = self.location.href;
            } else if (document.currentScript) {
              scriptDirectory = document.currentScript.src;
            }
            if (_scriptDir) {
              scriptDirectory = _scriptDir;
            }
            if (scriptDirectory.indexOf("blob:") !== 0) {
              scriptDirectory = scriptDirectory.substr(0, scriptDirectory.lastIndexOf("/") + 1);
            } else {
              scriptDirectory = "";
            }
            read_ = function shell_read(url) {
              try {
                var xhr = new XMLHttpRequest();
                xhr.open("GET", url, false);
                xhr.send(null);
                return xhr.responseText;
              } catch (err2) {
                var data2 = tryParseAsDataURI(url);
                if (data2) {
                  return intArrayToString(data2);
                }
                throw err2;
              }
            };
            if (ENVIRONMENT_IS_WORKER) {
              readBinary = function readBinary2(url) {
                try {
                  var xhr = new XMLHttpRequest();
                  xhr.open("GET", url, false);
                  xhr.responseType = "arraybuffer";
                  xhr.send(null);
                  return new Uint8Array(xhr.response);
                } catch (err2) {
                  var data2 = tryParseAsDataURI(url);
                  if (data2) {
                    return data2;
                  }
                  throw err2;
                }
              };
            }
            readAsync = function readAsync2(url, onload, onerror) {
              var xhr = new XMLHttpRequest();
              xhr.open("GET", url, true);
              xhr.responseType = "arraybuffer";
              xhr.onload = function xhr_onload() {
                if (xhr.status == 200 || xhr.status == 0 && xhr.response) {
                  onload(xhr.response);
                  return;
                }
                var data2 = tryParseAsDataURI(url);
                if (data2) {
                  onload(data2.buffer);
                  return;
                }
                onerror();
              };
              xhr.onerror = onerror;
              xhr.send(null);
            };
            setWindowTitle = function(title) {
              document.title = title;
            };
          } else {
          }
          var out = Module2["print"] || console.log.bind(console);
          var err = Module2["printErr"] || console.warn.bind(console);
          for (key in moduleOverrides) {
            if (moduleOverrides.hasOwnProperty(key)) {
              Module2[key] = moduleOverrides[key];
            }
          }
          moduleOverrides = null;
          if (Module2["arguments"]) arguments_ = Module2["arguments"];
          if (Module2["thisProgram"]) thisProgram = Module2["thisProgram"];
          if (Module2["quit"]) quit_ = Module2["quit"];
          var STACK_ALIGN = 16;
          function dynamicAlloc(size) {
            var ret = HEAP32[DYNAMICTOP_PTR >> 2];
            var end = ret + size + 15 & -16;
            if (end > _emscripten_get_heap_size()) {
              abort();
            }
            HEAP32[DYNAMICTOP_PTR >> 2] = end;
            return ret;
          }
          function getNativeTypeSize(type) {
            switch (type) {
              case "i1":
              case "i8":
                return 1;
              case "i16":
                return 2;
              case "i32":
                return 4;
              case "i64":
                return 8;
              case "float":
                return 4;
              case "double":
                return 8;
              default: {
                if (type[type.length - 1] === "*") {
                  return 4;
                } else if (type[0] === "i") {
                  var bits = parseInt(type.substr(1));
                  assert(bits % 8 === 0, "getNativeTypeSize invalid bits " + bits + ", type " + type);
                  return bits / 8;
                } else {
                  return 0;
                }
              }
            }
          }
          function warnOnce(text) {
            if (!warnOnce.shown) warnOnce.shown = {};
            if (!warnOnce.shown[text]) {
              warnOnce.shown[text] = 1;
              err(text);
            }
          }
          var jsCallStartIndex = 1;
          var functionPointers = new Array(0);
          var funcWrappers = {};
          function dynCall(sig, ptr, args) {
            if (args && args.length) {
              return Module2["dynCall_" + sig].apply(null, [ptr].concat(args));
            } else {
              return Module2["dynCall_" + sig].call(null, ptr);
            }
          }
          var tempRet0 = 0;
          var setTempRet0 = function(value) {
            tempRet0 = value;
          };
          var getTempRet0 = function() {
            return tempRet0;
          };
          var GLOBAL_BASE = 8;
          var wasmBinary;
          if (Module2["wasmBinary"]) wasmBinary = Module2["wasmBinary"];
          var noExitRuntime;
          if (Module2["noExitRuntime"]) noExitRuntime = Module2["noExitRuntime"];
          function setValue(ptr, value, type, noSafe) {
            type = type || "i8";
            if (type.charAt(type.length - 1) === "*") type = "i32";
            switch (type) {
              case "i1":
                HEAP8[ptr >> 0] = value;
                break;
              case "i8":
                HEAP8[ptr >> 0] = value;
                break;
              case "i16":
                HEAP16[ptr >> 1] = value;
                break;
              case "i32":
                HEAP32[ptr >> 2] = value;
                break;
              case "i64":
                tempI64 = [value >>> 0, (tempDouble = value, +Math_abs(tempDouble) >= 1 ? tempDouble > 0 ? (Math_min(+Math_floor(tempDouble / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math_ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[ptr >> 2] = tempI64[0], HEAP32[ptr + 4 >> 2] = tempI64[1];
                break;
              case "float":
                HEAPF32[ptr >> 2] = value;
                break;
              case "double":
                HEAPF64[ptr >> 3] = value;
                break;
              default:
                abort("invalid type for setValue: " + type);
            }
          }
          var ABORT = false;
          var EXITSTATUS = 0;
          function assert(condition, text) {
            if (!condition) {
              abort("Assertion failed: " + text);
            }
          }
          function getCFunc(ident) {
            var func = Module2["_" + ident];
            assert(func, "Cannot call unknown function " + ident + ", make sure it is exported");
            return func;
          }
          function ccall(ident, returnType, argTypes, args, opts) {
            var toC = { "string": function(str) {
              var ret2 = 0;
              if (str !== null && str !== void 0 && str !== 0) {
                var len = (str.length << 2) + 1;
                ret2 = stackAlloc(len);
                stringToUTF8(str, ret2, len);
              }
              return ret2;
            }, "array": function(arr) {
              var ret2 = stackAlloc(arr.length);
              writeArrayToMemory(arr, ret2);
              return ret2;
            } };
            function convertReturnValue(ret2) {
              if (returnType === "string") return UTF8ToString(ret2);
              if (returnType === "boolean") return Boolean(ret2);
              return ret2;
            }
            var func = getCFunc(ident);
            var cArgs = [];
            var stack = 0;
            if (args) {
              for (var i = 0; i < args.length; i++) {
                var converter = toC[argTypes[i]];
                if (converter) {
                  if (stack === 0) stack = stackSave();
                  cArgs[i] = converter(args[i]);
                } else {
                  cArgs[i] = args[i];
                }
              }
            }
            var ret = func.apply(null, cArgs);
            ret = convertReturnValue(ret);
            if (stack !== 0) stackRestore(stack);
            return ret;
          }
          var ALLOC_NONE = 3;
          var UTF8Decoder = typeof TextDecoder !== "undefined" ? new TextDecoder("utf8") : void 0;
          function UTF8ArrayToString(u8Array, idx, maxBytesToRead) {
            var endIdx = idx + maxBytesToRead;
            var endPtr = idx;
            while (u8Array[endPtr] && !(endPtr >= endIdx)) ++endPtr;
            if (endPtr - idx > 16 && u8Array.subarray && UTF8Decoder) {
              return UTF8Decoder.decode(u8Array.subarray(idx, endPtr));
            } else {
              var str = "";
              while (idx < endPtr) {
                var u0 = u8Array[idx++];
                if (!(u0 & 128)) {
                  str += String.fromCharCode(u0);
                  continue;
                }
                var u1 = u8Array[idx++] & 63;
                if ((u0 & 224) == 192) {
                  str += String.fromCharCode((u0 & 31) << 6 | u1);
                  continue;
                }
                var u2 = u8Array[idx++] & 63;
                if ((u0 & 240) == 224) {
                  u0 = (u0 & 15) << 12 | u1 << 6 | u2;
                } else {
                  u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | u8Array[idx++] & 63;
                }
                if (u0 < 65536) {
                  str += String.fromCharCode(u0);
                } else {
                  var ch = u0 - 65536;
                  str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
                }
              }
            }
            return str;
          }
          function UTF8ToString(ptr, maxBytesToRead) {
            return ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : "";
          }
          function stringToUTF8Array(str, outU8Array, outIdx, maxBytesToWrite) {
            if (!(maxBytesToWrite > 0)) return 0;
            var startIdx = outIdx;
            var endIdx = outIdx + maxBytesToWrite - 1;
            for (var i = 0; i < str.length; ++i) {
              var u = str.charCodeAt(i);
              if (u >= 55296 && u <= 57343) {
                var u1 = str.charCodeAt(++i);
                u = 65536 + ((u & 1023) << 10) | u1 & 1023;
              }
              if (u <= 127) {
                if (outIdx >= endIdx) break;
                outU8Array[outIdx++] = u;
              } else if (u <= 2047) {
                if (outIdx + 1 >= endIdx) break;
                outU8Array[outIdx++] = 192 | u >> 6;
                outU8Array[outIdx++] = 128 | u & 63;
              } else if (u <= 65535) {
                if (outIdx + 2 >= endIdx) break;
                outU8Array[outIdx++] = 224 | u >> 12;
                outU8Array[outIdx++] = 128 | u >> 6 & 63;
                outU8Array[outIdx++] = 128 | u & 63;
              } else {
                if (outIdx + 3 >= endIdx) break;
                outU8Array[outIdx++] = 240 | u >> 18;
                outU8Array[outIdx++] = 128 | u >> 12 & 63;
                outU8Array[outIdx++] = 128 | u >> 6 & 63;
                outU8Array[outIdx++] = 128 | u & 63;
              }
            }
            outU8Array[outIdx] = 0;
            return outIdx - startIdx;
          }
          function stringToUTF8(str, outPtr, maxBytesToWrite) {
            return stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
          }
          function lengthBytesUTF8(str) {
            var len = 0;
            for (var i = 0; i < str.length; ++i) {
              var u = str.charCodeAt(i);
              if (u >= 55296 && u <= 57343) u = 65536 + ((u & 1023) << 10) | str.charCodeAt(++i) & 1023;
              if (u <= 127) ++len;
              else if (u <= 2047) len += 2;
              else if (u <= 65535) len += 3;
              else len += 4;
            }
            return len;
          }
          var UTF16Decoder = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-16le") : void 0;
          function writeArrayToMemory(array, buffer2) {
            HEAP8.set(array, buffer2);
          }
          function writeAsciiToMemory(str, buffer2, dontAddNull) {
            for (var i = 0; i < str.length; ++i) {
              HEAP8[buffer2++ >> 0] = str.charCodeAt(i);
            }
            if (!dontAddNull) HEAP8[buffer2 >> 0] = 0;
          }
          var buffer, HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAPF64;
          function updateGlobalBufferAndViews(buf) {
            buffer = buf;
            Module2["HEAP8"] = HEAP8 = new Int8Array(buf);
            Module2["HEAP16"] = HEAP16 = new Int16Array(buf);
            Module2["HEAP32"] = HEAP32 = new Int32Array(buf);
            Module2["HEAPU8"] = HEAPU8 = new Uint8Array(buf);
            Module2["HEAPU16"] = HEAPU16 = new Uint16Array(buf);
            Module2["HEAPU32"] = HEAPU32 = new Uint32Array(buf);
            Module2["HEAPF32"] = HEAPF32 = new Float32Array(buf);
            Module2["HEAPF64"] = HEAPF64 = new Float64Array(buf);
          }
          var STACK_BASE = 3680, DYNAMIC_BASE = 13920, DYNAMICTOP_PTR = 3648;
          var INITIAL_TOTAL_MEMORY = Module2["TOTAL_MEMORY"] || 16777216;
          if (Module2["buffer"]) {
            buffer = Module2["buffer"];
          } else {
            buffer = new ArrayBuffer(INITIAL_TOTAL_MEMORY);
          }
          INITIAL_TOTAL_MEMORY = buffer.byteLength;
          updateGlobalBufferAndViews(buffer);
          HEAP32[DYNAMICTOP_PTR >> 2] = DYNAMIC_BASE;
          function callRuntimeCallbacks(callbacks) {
            while (callbacks.length > 0) {
              var callback = callbacks.shift();
              if (typeof callback == "function") {
                callback();
                continue;
              }
              var func = callback.func;
              if (typeof func === "number") {
                if (callback.arg === void 0) {
                  Module2["dynCall_v"](func);
                } else {
                  Module2["dynCall_vi"](func, callback.arg);
                }
              } else {
                func(callback.arg === void 0 ? null : callback.arg);
              }
            }
          }
          var __ATPRERUN__ = [];
          var __ATINIT__ = [];
          var __ATMAIN__ = [];
          var __ATPOSTRUN__ = [];
          var runtimeInitialized = false;
          var runtimeExited = false;
          function preRun() {
            if (Module2["preRun"]) {
              if (typeof Module2["preRun"] == "function") Module2["preRun"] = [Module2["preRun"]];
              while (Module2["preRun"].length) {
                addOnPreRun(Module2["preRun"].shift());
              }
            }
            callRuntimeCallbacks(__ATPRERUN__);
          }
          function initRuntime() {
            runtimeInitialized = true;
            callRuntimeCallbacks(__ATINIT__);
          }
          function preMain() {
            callRuntimeCallbacks(__ATMAIN__);
          }
          function exitRuntime() {
            runtimeExited = true;
          }
          function postRun() {
            if (Module2["postRun"]) {
              if (typeof Module2["postRun"] == "function") Module2["postRun"] = [Module2["postRun"]];
              while (Module2["postRun"].length) {
                addOnPostRun(Module2["postRun"].shift());
              }
            }
            callRuntimeCallbacks(__ATPOSTRUN__);
          }
          function addOnPreRun(cb) {
            __ATPRERUN__.unshift(cb);
          }
          function addOnPostRun(cb) {
            __ATPOSTRUN__.unshift(cb);
          }
          var Math_abs = Math.abs;
          var Math_ceil = Math.ceil;
          var Math_floor = Math.floor;
          var Math_min = Math.min;
          var runDependencies = 0;
          var runDependencyWatcher = null;
          var dependenciesFulfilled = null;
          function addRunDependency(id) {
            runDependencies++;
            if (Module2["monitorRunDependencies"]) {
              Module2["monitorRunDependencies"](runDependencies);
            }
          }
          function removeRunDependency(id) {
            runDependencies--;
            if (Module2["monitorRunDependencies"]) {
              Module2["monitorRunDependencies"](runDependencies);
            }
            if (runDependencies == 0) {
              if (runDependencyWatcher !== null) {
                clearInterval(runDependencyWatcher);
                runDependencyWatcher = null;
              }
              if (dependenciesFulfilled) {
                var callback = dependenciesFulfilled;
                dependenciesFulfilled = null;
                callback();
              }
            }
          }
          Module2["preloadedImages"] = {};
          Module2["preloadedAudios"] = {};
          var memoryInitializer = null;
          var dataURIPrefix = "data:application/octet-stream;base64,";
          function isDataURI(filename) {
            return String.prototype.startsWith ? filename.startsWith(dataURIPrefix) : filename.indexOf(dataURIPrefix) === 0;
          }
          var tempDouble;
          var tempI64;
          var ASM_CONSTS = [function($0) {
            return Module2.trapOnInstructionFetch($0);
          }, function($0) {
            return Module2.busRead32($0);
          }, function($0, $1) {
            Module2.busWrite32($0, $1);
          }, function($0) {
            return Module2.busRead16($0);
          }, function($0, $1) {
            return Module2.trapOnBx32($0, $1);
          }, function($0, $1) {
            Module2.busWrite16($0, $1);
          }];
          function _emscripten_asm_const_iii(code, a0, a1) {
            return ASM_CONSTS[code](a0, a1);
          }
          function _emscripten_asm_const_ii(code, a0) {
            return ASM_CONSTS[code](a0);
          }
          memoryInitializer = "data:application/octet-stream;base64,AAAAAAAAAAARAAoAERERAAAAAAUAAAAAAAAJAAAAAAsAAAAAAAAAABEADwoREREDCgcAARMJCwsAAAkGCwAACwAGEQAAABEREQAAAAAAAAAAAAAAAAAAAAALAAAAAAAAAAARAAoKERERAAoAAAIACQsAAAAJAAsAAAsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAADAAAAAAMAAAAAAkMAAAAAAAMAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAA0AAAAEDQAAAAAJDgAAAAAADgAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAPAAAAAA8AAAAACRAAAAAAABAAABAAABIAAAASEhIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEgAAABISEgAAAAAAAAkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsAAAAAAAAAAAAAAAoAAAAACgAAAAAJCwAAAAAACwAACwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAMAAAAAAwAAAAACQwAAAAAAAwAAAwAADAxMjM0NTY3ODlBQkNERUYFAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAQAAAHkNAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAD//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABkCwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHRodW1idWxhdG9yAHsgcmV0dXJuIE1vZHVsZS5idXNSZWFkMTYoJDApOyB9AHsgcmV0dXJuIE1vZHVsZS5idXNSZWFkMzIoJDApOyB9AHsgTW9kdWxlLmJ1c1dyaXRlMTYoJDAsICQxKTsgfQB7IE1vZHVsZS5idXNXcml0ZTMyKCQwLCAkMSk7IH0AcGMgaGFzIGxzYml0IHNldCAweCUwOFgKAHsgcmV0dXJuIE1vZHVsZS50cmFwT25JbnN0cnVjdGlvbkZldGNoKCQwKTsgfQAtLS0gMHglMDhYOiAweCUwNFggAGFkYyByJXUsciV1CgBhZGRzIHIldSxyJXUsIzB4JVgKAGFkZHMgciV1LCMweCUwMlgKAGFkZHMgciV1LHIldSxyJXUKAGFkZCByJXUsciV1CgBhZGQgcGMsLi4uIHByb2R1Y2VkIGFuIGFybSBhZGRyZXNzIDB4JTA4WCAweCUwOFgKAGFkZCByJXUsUEMsIzB4JTAyWAoAYWRkIHIldSxTUCwjMHglMDJYCgBhZGQgU1AsIzB4JTAyWAoAYW5kcyByJXUsciV1CgBhc3JzIHIldSxyJXUsIzB4JVgKAGFzcnMgciV1LHIldQoAYmVxIDB4JTA4WAoAYm5lIDB4JTA4WAoAYmNzIDB4JTA4WAoAYmNjIDB4JTA4WAoAYm1pIDB4JTA4WAoAYnBsIDB4JTA4WAoAYnZzIDB4JTA4WAoAYnZjIDB4JTA4WAoAYmhpIDB4JTA4WAoAYmxzIDB4JTA4WAoAYmdlIDB4JTA4WAoAYmx0IDB4JTA4WAoAYmd0IDB4JTA4WAoAYmxlIDB4JTA4WAoAQiAweCUwOFgKAGJpY3MgciV1LHIldQoAYmtwdCAweCUwMlgKAGJsIDB4JTA4WAoAYmx4IHIldQoAY2Fubm90IGJyYW5jaCB0byBhcm0gMHglMDhYIDB4JTA0WAoAYnggciV1CgB7IHJldHVybiBNb2R1bGUudHJhcE9uQngzMigkMCwgJDEpOyB9AGNtbnMgciV1LHIldQoAY21wIHIldSwjMHglMDJYCgBjbXBzIHIldSxyJXUKAGNwcyBUT0RPCgBjcHkgciV1LHIldQoAZW9ycyByJXUsciV1CgBsZG1pYSByJXUhLHsAciV1AH0KAGxkciByJXUsW3IldSwjMHglWF0KAGxkciByJXUsW3IldSxyJXVdCgBsZHIgciV1LFtQQysjMHglWF0KAGxkciByJXUsW1NQKyMweCVYXQoAbGRyYiByJXUsW3IldSwjMHglWF0KAGxkcmIgciV1LFtyJXUsciV1XQoAbGRyaCByJXUsW3IldSwjMHglWF0KAGxkcmggciV1LFtyJXUsciV1XQoAbGRyc2IgciV1LFtyJXUsciV1XQoAbGRyc2ggciV1LFtyJXUsciV1XQoAbHNscyByJXUsciV1LCMweCVYCgBsc2xzIHIldSxyJXUKAGxzcnMgciV1LHIldSwjMHglWAoAbHNycyByJXUsciV1CgBtb3ZzIHIldSwjMHglMDJYCgBtb3ZzIHIldSxyJXUKAG1vdiByJXUsciV1CgBtdWxzIHIldSxyJXUKAG12bnMgciV1LHIldQoAbmVncyByJXUsciV1CgBvcnJzIHIldSxyJXUKAHBvcCB7AHBjAHBvcCB7cmN9IHdpdGggYW4gQVJNIGFkZHJlc3MgcGMgMHglMDhYIHBvcHBlZCAweCUwOFgKAHB1c2ggewBscgBwdXNoIHtscn0gd2l0aCBhbiBBUk0gYWRkcmVzcyBwYyAweCUwOFggcG9wcGVkIDB4JTA4WAoAcmV2IHIldSxyJXUKAHJldjE2IHIldSxyJXUKAHJldnNoIHIldSxyJXUKAHJvcnMgciV1LHIldQoAc2JjIHIldSxyJXUKAHNldGVuZCBub3QgaW1wbGVtZW50ZWQKAHN0bWlhIHIldSEsewBzdHIgciV1LFtyJXUsIzB4JVhdCgBzdHIgciV1LFtyJXUsciV1XQoAc3RyIHIldSxbU1AsIzB4JVhdCgBzdHJiIHIldSxbciV1LCMweCVYXQoAc3RyYiByJXUsW3IldSxyJXVdCgBzdHJoIHIldSxbciV1LCMweCVYXQoAc3RyaCByJXUsW3IldSxyJXVdCgBzdWJzIHIldSxyJXUsIzB4JVgKAHN1YnMgciV1LCMweCUwMlgKAHN1YnMgciV1LHIldSxyJXUKAHN1YiBTUCwjMHglMDJYCgBzd2kgMHglMDJYCgAKCnN3aSAweCUwMlgKAHN4dGIgciV1LHIldQoAc3h0aCByJXUsciV1CgB0c3QgciV1LHIldQoAdXh0YiByJXUsciV1CgB1eHRoIHIldSxyJXUKAGludmFsaWQgaW5zdHJ1Y3Rpb24gMHglMDhYIDB4JTA0WAoALSsgICAwWDB4AChudWxsKQAtMFgrMFggMFgtMHgrMHggMHgAaW5mAElORgBuYW4ATkFOAC4=";
          var tempDoublePtr = 3664;
          function demangle(func) {
            return func;
          }
          function demangleAll(text) {
            var regex = /\b__Z[\w\d_]+/g;
            return text.replace(regex, function(x) {
              var y = demangle(x);
              return x === y ? x : y + " [" + x + "]";
            });
          }
          function jsStackTrace() {
            var err2 = new Error();
            if (!err2.stack) {
              try {
                throw new Error(0);
              } catch (e) {
                err2 = e;
              }
              if (!err2.stack) {
                return "(no stack trace available)";
              }
            }
            return err2.stack.toString();
          }
          function stackTrace() {
            var js = jsStackTrace();
            if (Module2["extraStackTrace"]) js += "\n" + Module2["extraStackTrace"]();
            return demangleAll(js);
          }
          var PATH = { splitPath: function(filename) {
            var splitPathRe = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
            return splitPathRe.exec(filename).slice(1);
          }, normalizeArray: function(parts, allowAboveRoot) {
            var up = 0;
            for (var i = parts.length - 1; i >= 0; i--) {
              var last = parts[i];
              if (last === ".") {
                parts.splice(i, 1);
              } else if (last === "..") {
                parts.splice(i, 1);
                up++;
              } else if (up) {
                parts.splice(i, 1);
                up--;
              }
            }
            if (allowAboveRoot) {
              for (; up; up--) {
                parts.unshift("..");
              }
            }
            return parts;
          }, normalize: function(path) {
            var isAbsolute = path.charAt(0) === "/", trailingSlash = path.substr(-1) === "/";
            path = PATH.normalizeArray(path.split("/").filter(function(p) {
              return !!p;
            }), !isAbsolute).join("/");
            if (!path && !isAbsolute) {
              path = ".";
            }
            if (path && trailingSlash) {
              path += "/";
            }
            return (isAbsolute ? "/" : "") + path;
          }, dirname: function(path) {
            var result = PATH.splitPath(path), root = result[0], dir = result[1];
            if (!root && !dir) {
              return ".";
            }
            if (dir) {
              dir = dir.substr(0, dir.length - 1);
            }
            return root + dir;
          }, basename: function(path) {
            if (path === "/") return "/";
            var lastSlash = path.lastIndexOf("/");
            if (lastSlash === -1) return path;
            return path.substr(lastSlash + 1);
          }, extname: function(path) {
            return PATH.splitPath(path)[3];
          }, join: function() {
            var paths = Array.prototype.slice.call(arguments, 0);
            return PATH.normalize(paths.join("/"));
          }, join2: function(l, r) {
            return PATH.normalize(l + "/" + r);
          } };
          var SYSCALLS = { buffers: [null, [], []], printChar: function(stream, curr) {
            var buffer2 = SYSCALLS.buffers[stream];
            if (curr === 0 || curr === 10) {
              (stream === 1 ? out : err)(UTF8ArrayToString(buffer2, 0));
              buffer2.length = 0;
            } else {
              buffer2.push(curr);
            }
          }, varargs: 0, get: function(varargs) {
            SYSCALLS.varargs += 4;
            var ret = HEAP32[SYSCALLS.varargs - 4 >> 2];
            return ret;
          }, getStr: function() {
            var ret = UTF8ToString(SYSCALLS.get());
            return ret;
          }, get64: function() {
            var low = SYSCALLS.get(), high = SYSCALLS.get();
            return low;
          }, getZero: function() {
            SYSCALLS.get();
          } };
          function ___syscall140(which, varargs) {
            SYSCALLS.varargs = varargs;
            try {
              var stream = SYSCALLS.getStreamFromFD(), offset_high = SYSCALLS.get(), offset_low = SYSCALLS.get(), result = SYSCALLS.get(), whence = SYSCALLS.get();
              return 0;
            } catch (e) {
              if (typeof FS === "undefined" || !(e instanceof FS.ErrnoError)) abort(e);
              return -e.errno;
            }
          }
          function ___syscall6(which, varargs) {
            SYSCALLS.varargs = varargs;
            try {
              var stream = SYSCALLS.getStreamFromFD();
              return 0;
            } catch (e) {
              if (typeof FS === "undefined" || !(e instanceof FS.ErrnoError)) abort(e);
              return -e.errno;
            }
          }
          function flush_NO_FILESYSTEM() {
            var fflush = Module2["_fflush"];
            if (fflush) fflush(0);
            var buffers = SYSCALLS.buffers;
            if (buffers[1].length) SYSCALLS.printChar(1, 10);
            if (buffers[2].length) SYSCALLS.printChar(2, 10);
          }
          function _fd_write(stream, iov, iovcnt, pnum) {
            try {
              var num = 0;
              for (var i = 0; i < iovcnt; i++) {
                var ptr = HEAP32[iov + i * 8 >> 2];
                var len = HEAP32[iov + (i * 8 + 4) >> 2];
                for (var j = 0; j < len; j++) {
                  SYSCALLS.printChar(stream, HEAPU8[ptr + j]);
                }
                num += len;
              }
              HEAP32[pnum >> 2] = num;
              return 0;
            } catch (e) {
              if (typeof FS === "undefined" || !(e instanceof FS.ErrnoError)) abort(e);
              return -e.errno;
            }
          }
          function ___wasi_fd_write() {
            return _fd_write.apply(null, arguments);
          }
          function _emscripten_get_heap_size() {
            return HEAP8.length;
          }
          function _exit(status) {
            exit(status);
          }
          function _emscripten_memcpy_big(dest, src, num) {
            HEAPU8.set(HEAPU8.subarray(src, src + num), dest);
          }
          function ___setErrNo(value) {
            if (Module2["___errno_location"]) HEAP32[Module2["___errno_location"]() >> 2] = value;
            return value;
          }
          function abortOnCannotGrowMemory(requestedSize) {
            abort("OOM");
          }
          function _emscripten_resize_heap(requestedSize) {
            abortOnCannotGrowMemory(requestedSize);
          }
          var ASSERTIONS = false;
          function intArrayToString(array) {
            var ret = [];
            for (var i = 0; i < array.length; i++) {
              var chr = array[i];
              if (chr > 255) {
                if (ASSERTIONS) {
                  assert(false, "Character code " + chr + " (" + String.fromCharCode(chr) + ")  at offset " + i + " not in 0x00-0xFF.");
                }
                chr &= 255;
              }
              ret.push(String.fromCharCode(chr));
            }
            return ret.join("");
          }
          var decodeBase64 = typeof atob === "function" ? atob : function(input) {
            var keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
            var output = "";
            var chr1, chr2, chr3;
            var enc1, enc2, enc3, enc4;
            var i = 0;
            input = input.replace(/[^A-Za-z0-9\+\/\=]/g, "");
            do {
              enc1 = keyStr.indexOf(input.charAt(i++));
              enc2 = keyStr.indexOf(input.charAt(i++));
              enc3 = keyStr.indexOf(input.charAt(i++));
              enc4 = keyStr.indexOf(input.charAt(i++));
              chr1 = enc1 << 2 | enc2 >> 4;
              chr2 = (enc2 & 15) << 4 | enc3 >> 2;
              chr3 = (enc3 & 3) << 6 | enc4;
              output = output + String.fromCharCode(chr1);
              if (enc3 !== 64) {
                output = output + String.fromCharCode(chr2);
              }
              if (enc4 !== 64) {
                output = output + String.fromCharCode(chr3);
              }
            } while (i < input.length);
            return output;
          };
          function intArrayFromBase64(s) {
            if (typeof ENVIRONMENT_IS_NODE === "boolean" && ENVIRONMENT_IS_NODE) {
              var buf;
              try {
                buf = Buffer.from(s, "base64");
              } catch (_) {
                buf = new Buffer(s, "base64");
              }
              return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
            }
            try {
              var decoded = decodeBase64(s);
              var bytes = new Uint8Array(decoded.length);
              for (var i = 0; i < decoded.length; ++i) {
                bytes[i] = decoded.charCodeAt(i);
              }
              return bytes;
            } catch (_) {
              throw new Error("Converting base64 string to bytes failed.");
            }
          }
          function tryParseAsDataURI(filename) {
            if (!isDataURI(filename)) {
              return;
            }
            return intArrayFromBase64(filename.slice(dataURIPrefix.length));
          }
          var asmGlobalArg = { "Math": Math, "Int8Array": Int8Array, "Int16Array": Int16Array, "Int32Array": Int32Array, "Uint8Array": Uint8Array, "Uint16Array": Uint16Array, "Float32Array": Float32Array, "Float64Array": Float64Array };
          var asmLibraryArg = { "a": abort, "b": setTempRet0, "c": getTempRet0, "d": ___setErrNo, "e": ___syscall140, "f": ___syscall6, "g": ___wasi_fd_write, "h": _emscripten_asm_const_ii, "i": _emscripten_asm_const_iii, "j": _emscripten_get_heap_size, "k": _emscripten_memcpy_big, "l": _emscripten_resize_heap, "m": _exit, "n": _fd_write, "o": abortOnCannotGrowMemory, "p": demangle, "q": demangleAll, "r": flush_NO_FILESYSTEM, "s": jsStackTrace, "t": stackTrace, "u": tempDoublePtr, "v": DYNAMICTOP_PTR };
          var asm = (
            /** @suppress {uselessCode} */
            (function(global, env, buffer2) {
              ;
              var a = new global.Int8Array(buffer2), b = new global.Int16Array(buffer2), c = new global.Int32Array(buffer2), d = new global.Uint8Array(buffer2), e = new global.Uint16Array(buffer2), f = new global.Float32Array(buffer2), g = new global.Float64Array(buffer2), h = env.u | 0, i = env.v | 0, j = 0, k = 0, l = 0, m = 0, n = 0, o = 0, p = 0, q = 0, r = global.Math.imul, s = global.Math.clz32, t = env.a, u = env.b, v = env.c, w = env.d, x = env.e, y = env.f, z = env.g, A = env.h, B = env.i, C = env.j, D = env.k, E = env.l, F = env.m, G = env.n, H = env.o, I = env.p, J = env.q, K = env.r, L = env.s, M = env.t, N = 3680, O = 13920, P = 0;
              function V(a2) {
                a2 = a2 | 0;
                var b2 = 0;
                b2 = N;
                N = N + a2 | 0;
                N = N + 15 & -16;
                return b2 | 0;
              }
              function W() {
                return N | 0;
              }
              function X(a2) {
                a2 = a2 | 0;
                N = a2;
              }
              function Y(a2, b2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                N = a2;
                O = b2;
              }
              function Z(a2) {
                a2 = a2 | 0;
                c[712] = a2;
                return;
              }
              function _() {
                return 888;
              }
              function $(a2) {
                a2 = a2 | 0;
                var b2 = 0, d2 = 0, e2 = 0, f2 = 0, g2 = 0;
                c[713] = 0;
                if (!a2) {
                  f2 = 0;
                  return f2 | 0;
                }
                b2 = 0;
                d2 = 0;
                while (1) {
                  g2 = fa() | 0;
                  e2 = (c[713] | 0) != 0;
                  d2 = (g2 | 0) == 0 ? d2 : g2;
                  b2 = b2 + 1 | 0;
                  if (e2 | (g2 | 0) == 0 ^ 1) break;
                  if (b2 >>> 0 >= a2 >>> 0) {
                    b2 = 0;
                    f2 = 6;
                    break;
                  }
                }
                if ((f2 | 0) == 6) return b2 | 0;
                g2 = e2 ? 10 : d2;
                return g2 | 0;
              }
              function aa() {
                c[713] = 1;
                return;
              }
              function ba(b2) {
                b2 = b2 | 0;
                a[3440] = b2;
                return;
              }
              function ca(a2) {
                a2 = a2 | 0;
                var b2 = 0, d2 = 0;
                d2 = N;
                N = N + 16 | 0;
                b2 = c[2784 + ((a2 & 15) << 2) >> 2] | 0;
                if ((a2 & 15 | 0) != 15) {
                  N = d2;
                  return b2 | 0;
                }
                if (b2 & 1 | 0) {
                  a2 = c[160] | 0;
                  c[d2 >> 2] = b2;
                  va(a2, 1028, d2) | 0;
                }
                b2 = b2 & -2;
                N = d2;
                return b2 | 0;
              }
              function da(a2, b2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c[2784 + ((a2 & 15) << 2) >> 2] = (a2 & 15 | 0) == 15 ? b2 & -2 : b2;
                return;
              }
              function ea() {
                c[714] = 4;
                c[715] = 0;
                c[716] = 0;
                c[717] = 0;
                c[718] = 0;
                return 0;
              }
              function fa() {
                var b2 = 0, d2 = 0, e2 = 0, f2 = 0, g2 = 0, h2 = 0, i2 = 0, j2 = 0, k2 = 0, l2 = 0, m2 = 0, n2 = 0, o2 = 0;
                o2 = N;
                N = N + 1232 | 0;
                d2 = c[711] | 0;
                if (d2 & 1 | 0) {
                  n2 = c[160] | 0;
                  c[o2 >> 2] = d2;
                  va(n2, 1028, o2) | 0;
                }
                b2 = c[712] | 0;
                if (!b2) {
                  b2 = A(0, (d2 & -2) + -2 | 0) | 0;
                  if (b2 | 0) {
                    n2 = b2;
                    N = o2;
                    return n2 | 0;
                  }
                } else if (((d2 & -2) + -2 | 0) == (b2 | 0)) {
                  n2 = 20;
                  N = o2;
                  return n2 | 0;
                }
                if ((d2 & -2) >>> 0 > 4026531839 & (c[717] | 0) != 0) {
                  c[717] = 0;
                  n2 = c[709] | 0;
                  c[696] = A(1, n2 | 0) | 0;
                  c[697] = A(1, n2 + 4 | 0) | 0;
                  c[698] = A(1, n2 + 8 | 0) | 0;
                  c[699] = A(1, n2 + 12 | 0) | 0;
                  c[708] = A(1, n2 + 16 | 0) | 0;
                  c[710] = A(1, n2 + 20 | 0) | 0;
                  e2 = A(1, n2 + 24 | 0) | 0;
                  c[718] = A(1, n2 + 28 | 0) | 0;
                  c[709] = n2 + 32;
                } else e2 = d2 & -2;
                b2 = c[714] | 0;
                do
                  if (b2 & 1) {
                    d2 = c[716] | 0;
                    if (!d2) {
                      c[716] = c[715];
                      c[714] = b2 | 65536;
                      b2 = b2 | 65536;
                      break;
                    } else {
                      c[716] = d2 + -1;
                      break;
                    }
                  }
                while (0);
                if ((b2 & 3 | 0) == 3 ? (b2 & 65536 | 0) != 0 & (c[717] | 0) == 0 : 0) {
                  f2 = c[709] | 0;
                  d2 = c[718] | 0;
                  a: do
                    if ((f2 + -4 & -268435456 | 0) == -536870912) switch ((f2 + 536813548 | 0) >>> 2 | f2 + 536813548 << 30 | 0) {
                      case 0: {
                        c[714] = d2 & 65543;
                        if ((b2 & 1 | 0) != 0 | (d2 & 1 | 0) == 0) break a;
                        c[716] = c[715];
                        break a;
                      }
                      case 1: {
                        c[715] = d2 & 16777215;
                        break a;
                      }
                      case 2: {
                        c[716] = d2 & 16777215;
                        break a;
                      }
                      case 3:
                        break a;
                      default:
                        break a;
                    }
                    else B(2, f2 + -4 | 0, d2 | 0) | 0;
                  while (0);
                  b: do
                    if ((f2 + -8 & -268435456 | 0) == -536870912) switch ((f2 + 536813544 | 0) >>> 2 | f2 + 536813544 << 30 | 0) {
                      case 0: {
                        n2 = c[714] | 0;
                        c[714] = e2 & 65543;
                        if ((e2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) break b;
                        c[716] = c[715];
                        break b;
                      }
                      case 1: {
                        c[715] = e2 & 16777215;
                        break b;
                      }
                      case 2: {
                        c[716] = e2 & 16777215;
                        break b;
                      }
                      case 3:
                        break b;
                      default:
                        break b;
                    }
                    else B(2, f2 + -8 | 0, e2 | 0) | 0;
                  while (0);
                  b2 = c[710] | 0;
                  c: do
                    if ((f2 + -12 & -268435456 | 0) == -536870912) switch ((f2 + 536813540 | 0) >>> 2 | f2 + 536813540 << 30 | 0) {
                      case 0: {
                        n2 = c[714] | 0;
                        c[714] = b2 & 65543;
                        if ((b2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) break c;
                        c[716] = c[715];
                        break c;
                      }
                      case 1: {
                        c[715] = b2 & 16777215;
                        break c;
                      }
                      case 2: {
                        c[716] = b2 & 16777215;
                        break c;
                      }
                      case 3:
                        break c;
                      default:
                        break c;
                    }
                    else B(2, f2 + -12 | 0, b2 | 0) | 0;
                  while (0);
                  b2 = c[708] | 0;
                  d: do
                    if ((f2 + -16 & -268435456 | 0) == -536870912) switch ((f2 + 536813536 | 0) >>> 2 | f2 + 536813536 << 30 | 0) {
                      case 0: {
                        n2 = c[714] | 0;
                        c[714] = b2 & 65543;
                        if ((b2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) break d;
                        c[716] = c[715];
                        break d;
                      }
                      case 1: {
                        c[715] = b2 & 16777215;
                        break d;
                      }
                      case 2: {
                        c[716] = b2 & 16777215;
                        break d;
                      }
                      case 3:
                        break d;
                      default:
                        break d;
                    }
                    else B(2, f2 + -16 | 0, b2 | 0) | 0;
                  while (0);
                  b2 = c[699] | 0;
                  e: do
                    if ((f2 + -20 & -268435456 | 0) == -536870912) switch ((f2 + 536813532 | 0) >>> 2 | f2 + 536813532 << 30 | 0) {
                      case 0: {
                        n2 = c[714] | 0;
                        c[714] = b2 & 65543;
                        if ((b2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) break e;
                        c[716] = c[715];
                        break e;
                      }
                      case 1: {
                        c[715] = b2 & 16777215;
                        break e;
                      }
                      case 2: {
                        c[716] = b2 & 16777215;
                        break e;
                      }
                      case 3:
                        break e;
                      default:
                        break e;
                    }
                    else B(2, f2 + -20 | 0, b2 | 0) | 0;
                  while (0);
                  b2 = c[698] | 0;
                  f: do
                    if ((f2 + -24 & -268435456 | 0) == -536870912) switch ((f2 + 536813528 | 0) >>> 2 | f2 + 536813528 << 30 | 0) {
                      case 0: {
                        n2 = c[714] | 0;
                        c[714] = b2 & 65543;
                        if ((b2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) break f;
                        c[716] = c[715];
                        break f;
                      }
                      case 1: {
                        c[715] = b2 & 16777215;
                        break f;
                      }
                      case 2: {
                        c[716] = b2 & 16777215;
                        break f;
                      }
                      case 3:
                        break f;
                      default:
                        break f;
                    }
                    else B(2, f2 + -24 | 0, b2 | 0) | 0;
                  while (0);
                  b2 = c[697] | 0;
                  g: do
                    if ((f2 + -28 & -268435456 | 0) == -536870912) switch ((f2 + 536813524 | 0) >>> 2 | f2 + 536813524 << 30 | 0) {
                      case 0: {
                        n2 = c[714] | 0;
                        c[714] = b2 & 65543;
                        if ((b2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) break g;
                        c[716] = c[715];
                        break g;
                      }
                      case 1: {
                        c[715] = b2 & 16777215;
                        break g;
                      }
                      case 2: {
                        c[716] = b2 & 16777215;
                        break g;
                      }
                      case 3:
                        break g;
                      default:
                        break g;
                    }
                    else B(2, f2 + -28 | 0, b2 | 0) | 0;
                  while (0);
                  b2 = c[696] | 0;
                  h: do
                    if ((f2 + -32 & -268435456 | 0) == -536870912) switch ((f2 + 536813520 | 0) >>> 2 | f2 + 536813520 << 30 | 0) {
                      case 0: {
                        n2 = c[714] | 0;
                        c[714] = b2 & 65543;
                        if ((b2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) break h;
                        c[716] = c[715];
                        break h;
                      }
                      case 1: {
                        c[715] = b2 & 16777215;
                        break h;
                      }
                      case 2: {
                        c[716] = b2 & 16777215;
                        break h;
                      }
                      case 3:
                        break h;
                      default:
                        break h;
                    }
                    else B(2, f2 + -32 | 0, b2 | 0) | 0;
                  while (0);
                  c[709] = f2 + -32;
                  e2 = (A(1, 60) | 0) + 2 | 0;
                  c[710] = -7;
                  c[717] = 1;
                }
                g2 = e2 + -2 | 0;
                n2 = A(3, g2 | 0) | 0;
                m2 = e2 + 2 | 0;
                c[711] = m2 & -2;
                if (a[3440] | 0) {
                  l2 = c[160] | 0;
                  c[o2 + 8 >> 2] = g2;
                  c[o2 + 8 + 4 >> 2] = n2;
                  va(l2, 1099, o2 + 8 | 0) | 0;
                }
                if ((n2 & 65472 | 0) == 16704) {
                  if (a[3440] | 0) {
                    m2 = c[160] | 0;
                    c[o2 + 16 >> 2] = n2 & 7;
                    c[o2 + 16 + 4 >> 2] = n2 >>> 3 & 7;
                    va(m2, 1119, o2 + 16 | 0) | 0;
                  }
                  d2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                  e2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                  m2 = c[718] | 0;
                  c[2784 + ((n2 & 7) << 2) >> 2] = e2 + d2 + (m2 >>> 29 & 1);
                  b2 = (e2 + d2 + (m2 >>> 29 & 1) | 0) < 0 ? m2 | -2147483648 : m2 & 2147483647;
                  b2 = (e2 + d2 + (m2 >>> 29 & 1) | 0) == 0 ? b2 | 1073741824 : b2 & -1073741825;
                  c[718] = b2;
                  if (!(b2 & 536870912)) {
                    n2 = ((e2 >>> 31) + (d2 >>> 31) + (((e2 & 2147483647) + (d2 & 2147483647) | 0) >>> 31) & 2 | 0) == 0 ? b2 & -536870913 : b2 | 536870912;
                    c[718] = (((e2 & 2147483647) + (d2 & 2147483647) | 0) >>> 31 | 0) == (((e2 >>> 31) + (d2 >>> 31) + (((e2 & 2147483647) + (d2 & 2147483647) | 0) >>> 31) | 0) >>> 1 & 1 | 0) ? n2 & -268435457 : n2 | 268435456;
                    n2 = 0;
                    N = o2;
                    return n2 | 0;
                  } else {
                    m2 = (e2 >>> 31) + (d2 >>> 31) + (((e2 & 2147483647) + (d2 & 2147483647) + 1 | 0) >>> 31) | 0;
                    n2 = (m2 & 2 | 0) == 0 ? b2 & -536870913 : b2 | 536870912;
                    c[718] = (((e2 & 2147483647) + (d2 & 2147483647) + 1 | 0) >>> 31 | 0) == (m2 >>> 1 & 1 | 0) ? n2 & -268435457 : n2 | 268435456;
                    n2 = 0;
                    N = o2;
                    return n2 | 0;
                  }
                }
                if ((n2 & 65024 | 0) == 7168 ? n2 >>> 6 & 7 | 0 : 0) {
                  if (a[3440] | 0) {
                    m2 = c[160] | 0;
                    c[o2 + 24 >> 2] = n2 & 7;
                    c[o2 + 24 + 4 >> 2] = n2 >>> 3 & 7;
                    c[o2 + 24 + 8 >> 2] = n2 >>> 6 & 7;
                    va(m2, 1132, o2 + 24 | 0) | 0;
                  }
                  l2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                  c[2784 + ((n2 & 7) << 2) >> 2] = l2 + (n2 >>> 6 & 7);
                  m2 = c[718] | 0;
                  m2 = (l2 + (n2 >>> 6 & 7) | 0) < 0 ? m2 | -2147483648 : m2 & 2147483647;
                  m2 = (l2 + (n2 >>> 6 & 7) | 0) == 0 ? m2 | 1073741824 : m2 & -1073741825;
                  m2 = ((((l2 & 2147483647) + (n2 >>> 6 & 7) | 0) >>> 31) + (l2 >>> 31) & 2 | 0) == 0 ? m2 & -536870913 : m2 | 536870912;
                  c[718] = (((l2 & 2147483647) + (n2 >>> 6 & 7) | 0) >>> 31 | 0) == (((((l2 & 2147483647) + (n2 >>> 6 & 7) | 0) >>> 31) + (l2 >>> 31) | 0) >>> 1 | 0) ? m2 & -268435457 : m2 | 268435456;
                  n2 = 0;
                  N = o2;
                  return n2 | 0;
                }
                if ((n2 & 63488 | 0) == 12288) {
                  if (a[3440] | 0) {
                    m2 = c[160] | 0;
                    c[o2 + 40 >> 2] = n2 >>> 8 & 7;
                    c[o2 + 40 + 4 >> 2] = n2 & 255;
                    va(m2, 1152, o2 + 40 | 0) | 0;
                  }
                  l2 = c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] | 0;
                  c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] = l2 + (n2 & 255);
                  m2 = c[718] | 0;
                  m2 = (l2 + (n2 & 255) | 0) < 0 ? m2 | -2147483648 : m2 & 2147483647;
                  m2 = (l2 + (n2 & 255) | 0) == 0 ? m2 | 1073741824 : m2 & -1073741825;
                  m2 = ((((l2 & 2147483647) + (n2 & 255) | 0) >>> 31) + (l2 >>> 31) & 2 | 0) == 0 ? m2 & -536870913 : m2 | 536870912;
                  c[718] = (((l2 & 2147483647) + (n2 & 255) | 0) >>> 31 | 0) == (((((l2 & 2147483647) + (n2 & 255) | 0) >>> 31) + (l2 >>> 31) | 0) >>> 1 | 0) ? m2 & -268435457 : m2 | 268435456;
                  n2 = 0;
                  N = o2;
                  return n2 | 0;
                }
                if ((n2 & 65024 | 0) == 6144) {
                  if (a[3440] | 0) {
                    m2 = c[160] | 0;
                    c[o2 + 48 >> 2] = n2 & 7;
                    c[o2 + 48 + 4 >> 2] = n2 >>> 3 & 7;
                    c[o2 + 48 + 8 >> 2] = n2 >>> 6 & 7;
                    va(m2, 1170, o2 + 48 | 0) | 0;
                  }
                  m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                  l2 = c[2784 + ((n2 >>> 6 & 7) << 2) >> 2] | 0;
                  c[2784 + ((n2 & 7) << 2) >> 2] = l2 + m2;
                  n2 = c[718] | 0;
                  n2 = (l2 + m2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                  n2 = (l2 + m2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                  n2 = ((l2 >>> 31) + (m2 >>> 31) + (((l2 & 2147483647) + (m2 & 2147483647) | 0) >>> 31) & 2 | 0) == 0 ? n2 & -536870913 : n2 | 536870912;
                  c[718] = (((l2 & 2147483647) + (m2 & 2147483647) | 0) >>> 31 | 0) == (((l2 >>> 31) + (m2 >>> 31) + (((l2 & 2147483647) + (m2 & 2147483647) | 0) >>> 31) | 0) >>> 1 & 1 | 0) ? n2 & -268435457 : n2 | 268435456;
                  n2 = 0;
                  N = o2;
                  return n2 | 0;
                }
                if ((n2 & 65280 | 0) == 17408) {
                  if (a[3440] | 0) {
                    l2 = c[160] | 0;
                    c[o2 + 64 >> 2] = n2 >>> 4 & 8 | n2 & 7;
                    c[o2 + 64 + 4 >> 2] = n2 >>> 3 & 15;
                    va(l2, 1188, o2 + 64 | 0) | 0;
                  }
                  b2 = c[2784 + ((n2 >>> 4 & 8 | n2 & 7) << 2) >> 2] | 0;
                  if ((n2 >>> 4 & 8 | n2 & 7 | 0) == 15) {
                    if (b2 & 1 | 0) {
                      l2 = c[160] | 0;
                      c[o2 + 72 >> 2] = b2;
                      va(l2, 1028, o2 + 72 | 0) | 0;
                    }
                    b2 = b2 & -2;
                  }
                  d2 = c[2784 + ((n2 >>> 3 & 15) << 2) >> 2] | 0;
                  if ((n2 >>> 3 & 15 | 0) == 15) {
                    if (d2 & 1 | 0) {
                      l2 = c[160] | 0;
                      c[o2 + 80 >> 2] = d2;
                      va(l2, 1028, o2 + 80 | 0) | 0;
                    }
                    d2 = d2 & -2;
                  }
                  b2 = d2 + b2 | 0;
                  if ((n2 >>> 4 & 8 | n2 & 7 | 0) != 15) {
                    c[2784 + ((n2 >>> 4 & 8 | n2 & 7) << 2) >> 2] = b2;
                    n2 = 0;
                    N = o2;
                    return n2 | 0;
                  }
                  if (!(b2 & 1)) {
                    n2 = c[160] | 0;
                    c[o2 + 88 >> 2] = m2;
                    c[o2 + 88 + 4 >> 2] = b2;
                    va(n2, 1201, o2 + 88 | 0) | 0;
                    F(1);
                  }
                  c[711] = b2 + 2 & -2;
                  n2 = 0;
                  N = o2;
                  return n2 | 0;
                }
                d2 = n2 & 63488;
                switch (d2 << 16 >> 16) {
                  case -24576: {
                    if (a[3440] | 0) {
                      m2 = c[160] | 0;
                      c[o2 + 96 >> 2] = n2 >>> 8 & 7;
                      c[o2 + 96 + 4 >> 2] = n2 << 2 & 1020;
                      va(m2, 1251, o2 + 96 | 0) | 0;
                    }
                    b2 = c[711] | 0;
                    if (b2 & 1 | 0) {
                      m2 = c[160] | 0;
                      c[o2 + 104 >> 2] = b2;
                      va(m2, 1028, o2 + 104 | 0) | 0;
                    }
                    c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] = (b2 & -4) + (n2 << 2 & 1020);
                    n2 = 0;
                    N = o2;
                    return n2 | 0;
                  }
                  case -22528: {
                    if (a[3440] | 0) {
                      m2 = c[160] | 0;
                      c[o2 + 112 >> 2] = n2 >>> 8 & 7;
                      c[o2 + 112 + 4 >> 2] = n2 << 2 & 1020;
                      va(m2, 1271, o2 + 112 | 0) | 0;
                    }
                    c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] = (c[709] | 0) + (n2 << 2 & 1020);
                    n2 = 0;
                    N = o2;
                    return n2 | 0;
                  }
                  default: {
                    if ((n2 & 65408 | 0) == 45056) {
                      if (a[3440] | 0) {
                        m2 = c[160] | 0;
                        c[o2 + 120 >> 2] = n2 << 2 & 508;
                        va(m2, 1291, o2 + 120 | 0) | 0;
                      }
                      c[709] = (c[709] | 0) + (n2 << 2 & 508);
                      n2 = 0;
                      N = o2;
                      return n2 | 0;
                    }
                    if ((n2 & 65472 | 0) == 16384) {
                      if (a[3440] | 0) {
                        m2 = c[160] | 0;
                        c[o2 + 128 >> 2] = n2 & 7;
                        c[o2 + 128 + 4 >> 2] = n2 >>> 3 & 7;
                        va(m2, 1307, o2 + 128 | 0) | 0;
                      }
                      m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] & c[2784 + ((n2 & 7) << 2) >> 2];
                      c[2784 + ((n2 & 7) << 2) >> 2] = m2;
                      n2 = c[718] | 0;
                      n2 = (m2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                      c[718] = (m2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                      n2 = 0;
                      N = o2;
                      return n2 | 0;
                    }
                    if ((n2 & 63488 | 0) == 4096) {
                      if (a[3440] | 0) {
                        m2 = c[160] | 0;
                        c[o2 + 136 >> 2] = n2 & 7;
                        c[o2 + 136 + 4 >> 2] = n2 >>> 3 & 7;
                        c[o2 + 136 + 8 >> 2] = n2 >>> 6 & 31;
                        va(m2, 1321, o2 + 136 | 0) | 0;
                      }
                      d2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                      do
                        if (!(n2 >>> 6 & 31)) {
                          b2 = c[718] | 0;
                          if ((d2 | 0) < 0) {
                            c[718] = b2 | 536870912;
                            c[2784 + ((n2 & 7) << 2) >> 2] = -1;
                            b2 = b2 | 536870912;
                            h2 = 141;
                            break;
                          } else {
                            c[718] = b2 & -536870913;
                            c[2784 + ((n2 & 7) << 2) >> 2] = 0;
                            b2 = b2 & 1610612735;
                            h2 = 143;
                            break;
                          }
                        } else {
                          b2 = c[718] | 0;
                          b2 = (d2 & 1 << (n2 >>> 6 & 31) + -1 | 0) == 0 ? b2 & -536870913 : b2 | 536870912;
                          c[718] = b2;
                          d2 = ((d2 | 0) < 0 ? -1 << 32 - (n2 >>> 6 & 31) : 0) | d2 >>> (n2 >>> 6 & 31);
                          c[2784 + ((n2 & 7) << 2) >> 2] = d2;
                          if ((d2 | 0) >= 0) if (!d2) {
                            b2 = b2 & 1073741823;
                            h2 = 143;
                          } else b2 = b2 & 1073741823;
                          else h2 = 141;
                        }
                      while (0);
                      if ((h2 | 0) == 141) b2 = b2 & 1073741823 | -2147483648;
                      else if ((h2 | 0) == 143) b2 = b2 | 1073741824;
                      c[718] = b2;
                      n2 = 0;
                      N = o2;
                      return n2 | 0;
                    }
                    if ((n2 & 65472 | 0) == 16640) {
                      if (a[3440] | 0) {
                        m2 = c[160] | 0;
                        c[o2 + 152 >> 2] = n2 & 7;
                        c[o2 + 152 + 4 >> 2] = n2 >>> 3 & 7;
                        va(m2, 1341, o2 + 152 | 0) | 0;
                      }
                      d2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                      b2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] & 255;
                      do
                        if (b2) {
                          if (b2 >>> 0 < 32) {
                            h2 = c[718] | 0;
                            h2 = (1 << b2 + -1 & d2 | 0) == 0 ? h2 & -536870913 : h2 | 536870912;
                            c[718] = h2;
                            b2 = ((d2 | 0) < 0 ? -1 << 32 - b2 : 0) | d2 >>> b2;
                            d2 = h2;
                            h2 = 155;
                            break;
                          }
                          b2 = c[718] | 0;
                          if ((d2 | 0) < 0) {
                            c[718] = b2 | 536870912;
                            c[2784 + ((n2 & 7) << 2) >> 2] = -1;
                            b2 = b2 | -1610612736;
                            h2 = 156;
                            break;
                          } else {
                            c[718] = b2 & -536870913;
                            c[2784 + ((n2 & 7) << 2) >> 2] = 0;
                            b2 = b2 & 536870911;
                            h2 = 158;
                            break;
                          }
                        } else {
                          b2 = d2;
                          d2 = c[718] | 0;
                          h2 = 155;
                        }
                      while (0);
                      do
                        if ((h2 | 0) == 155) {
                          c[2784 + ((n2 & 7) << 2) >> 2] = b2;
                          if ((b2 | 0) < 0) {
                            b2 = d2 | -2147483648;
                            h2 = 156;
                            break;
                          }
                          if (!b2) {
                            b2 = d2 & 2147483647;
                            h2 = 158;
                          } else b2 = d2 & 1073741823;
                        }
                      while (0);
                      if ((h2 | 0) == 156) b2 = b2 & -1073741825;
                      else if ((h2 | 0) == 158) b2 = b2 | 1073741824;
                      c[718] = b2;
                      n2 = 0;
                      N = o2;
                      return n2 | 0;
                    }
                    i: do
                      if ((n2 & 61440 | 0) == 53248) {
                        f2 = (((n2 & 128 | 0) == 0 ? n2 & 255 : n2 | -256) << 1) + m2 | 0;
                        do
                          switch (n2 >>> 8 & 15) {
                            case 0: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 160 >> 2] = f2 + -1;
                                va(n2, 1355, o2 + 160 | 0) | 0;
                              }
                              if (!(c[718] & 1073741824)) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 1: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 168 >> 2] = f2 + -1;
                                va(n2, 1367, o2 + 168 | 0) | 0;
                              }
                              if (c[718] & 1073741824 | 0) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 2: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 176 >> 2] = f2 + -1;
                                va(n2, 1379, o2 + 176 | 0) | 0;
                              }
                              if (!(c[718] & 536870912)) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 3: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 184 >> 2] = f2 + -1;
                                va(n2, 1391, o2 + 184 | 0) | 0;
                              }
                              if (c[718] & 536870912 | 0) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 4: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 192 >> 2] = f2 + -1;
                                va(n2, 1403, o2 + 192 | 0) | 0;
                              }
                              if ((c[718] | 0) >= 0) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 5: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 200 >> 2] = f2 + -1;
                                va(n2, 1415, o2 + 200 | 0) | 0;
                              }
                              if ((c[718] | 0) < 0) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 6: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 208 >> 2] = f2 + -1;
                                va(n2, 1427, o2 + 208 | 0) | 0;
                              }
                              if (!(c[718] & 268435456)) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 7: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 216 >> 2] = f2 + -1;
                                va(n2, 1439, o2 + 216 | 0) | 0;
                              }
                              if (c[718] & 268435456 | 0) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 8: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 224 >> 2] = f2 + -1;
                                va(n2, 1451, o2 + 224 | 0) | 0;
                              }
                              if ((c[718] & 1610612736 | 0) != 536870912) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 9: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 232 >> 2] = f2 + -1;
                                va(n2, 1463, o2 + 232 | 0) | 0;
                              }
                              if ((c[718] & 1610612736 | 0) == 536870912) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 10: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 240 >> 2] = f2 + -1;
                                va(n2, 1475, o2 + 240 | 0) | 0;
                              }
                              b2 = c[718] & -1879048192;
                              j: do
                                if ((b2 | 0) < 0) {
                                  switch (b2 | 0) {
                                    case -1879048192:
                                      break j;
                                    default:
                                      b2 = 0;
                                  }
                                  N = o2;
                                  return b2 | 0;
                                } else {
                                  switch (b2 | 0) {
                                    case 0:
                                      break j;
                                    default:
                                      b2 = 0;
                                  }
                                  N = o2;
                                  return b2 | 0;
                                }
                              while (0);
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 11: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 248 >> 2] = f2 + -1;
                                va(n2, 1487, o2 + 248 | 0) | 0;
                              }
                              b2 = c[718] & -1879048192;
                              k: do
                                if ((b2 | 0) < 268435456) {
                                  switch (b2 | 0) {
                                    case -2147483648:
                                      break k;
                                    default:
                                      b2 = 0;
                                  }
                                  N = o2;
                                  return b2 | 0;
                                } else {
                                  switch (b2 | 0) {
                                    case 268435456:
                                      break k;
                                    default:
                                      b2 = 0;
                                  }
                                  N = o2;
                                  return b2 | 0;
                                }
                              while (0);
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 12: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 256 >> 2] = f2 + -1;
                                va(n2, 1499, o2 + 256 | 0) | 0;
                              }
                              n2 = c[718] | 0;
                              if (n2 & 1073741824 | 0 ? 1 : (((n2 & -1879048192 | 0) == 0 ? (n2 & -1879048192 | 0) == -1879048192 ? 2 : 1 : (n2 & -1879048192 | 0) == -1879048192 & 1) | 0) == 0) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            case 13: {
                              if (a[3440] | 0) {
                                n2 = c[160] | 0;
                                c[o2 + 264 >> 2] = f2 + -1;
                                va(n2, 1511, o2 + 264 | 0) | 0;
                              }
                              n2 = c[718] | 0;
                              if ((((n2 & -1879048192 | 0) == -2147483648 ? (n2 & -1879048192 | 0) == 268435456 ? 2 : 1 : (n2 & -1879048192 | 0) == 268435456 & 1) | 0) == (0 - (n2 >>> 30 & 1) | 0)) {
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              c[711] = f2 + 2 & -2;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            default:
                              break i;
                          }
                        while (0);
                      }
                    while (0);
                    if ((n2 & 63488 | 0) == 57344) {
                      b2 = (((n2 & 1024 | 0) == 0 ? n2 & 2047 : n2 | -2048) << 1) + m2 | 0;
                      if (a[3440] | 0) {
                        n2 = c[160] | 0;
                        c[o2 + 272 >> 2] = b2 + -1;
                        va(n2, 1523, o2 + 272 | 0) | 0;
                      }
                      c[711] = b2 + 2 & -2;
                      n2 = 0;
                      N = o2;
                      return n2 | 0;
                    }
                    if ((n2 & 65472 | 0) == 17280) {
                      if (a[3440] | 0) {
                        m2 = c[160] | 0;
                        c[o2 + 280 >> 2] = n2 & 7;
                        c[o2 + 280 + 4 >> 2] = n2 >>> 3 & 7;
                        va(m2, 1533, o2 + 280 | 0) | 0;
                      }
                      m2 = c[2784 + ((n2 & 7) << 2) >> 2] & ~c[2784 + ((n2 >>> 3 & 7) << 2) >> 2];
                      c[2784 + ((n2 & 7) << 2) >> 2] = m2;
                      n2 = c[718] | 0;
                      n2 = (m2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                      c[718] = (m2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                      n2 = 0;
                      N = o2;
                      return n2 | 0;
                    }
                    if ((n2 & 65280 | 0) == 48640) {
                      m2 = c[160] | 0;
                      c[o2 + 288 >> 2] = n2 & 255;
                      va(m2, 1547, o2 + 288 | 0) | 0;
                      n2 = 1;
                      N = o2;
                      return n2 | 0;
                    }
                    l: do
                      if ((n2 & 57344 | 0) == 57344) {
                        if ((n2 & 6144) < 4096) {
                          switch (n2 & 6144) {
                            case 2048:
                              break;
                            default:
                              break l;
                          }
                          b2 = (c[710] | 0) + (n2 << 1 & 4094) & -4 | 2;
                          if (a[3440] | 0) {
                            n2 = c[160] | 0;
                            c[o2 + 304 >> 2] = b2 + -3;
                            va(n2, 1560, o2 + 304 | 0) | 0;
                          }
                          c[710] = e2 | 1;
                          c[711] = b2;
                          n2 = 0;
                          N = o2;
                          return n2 | 0;
                        }
                        switch (n2 & 6144) {
                          case 4096: {
                            if (a[3440] | 0) Na(10, c[160] | 0) | 0;
                            c[710] = (((n2 & 1024 | 0) == 0 ? n2 & 2047 : n2 | 1046528) << 12) + m2;
                            n2 = 0;
                            N = o2;
                            return n2 | 0;
                          }
                          case 6144: {
                            b2 = (c[710] | 0) + (n2 << 1 & 4094) | 0;
                            if (a[3440] | 0) {
                              n2 = c[160] | 0;
                              c[o2 + 296 >> 2] = b2 + -1;
                              va(n2, 1560, o2 + 296 | 0) | 0;
                            }
                            c[710] = e2 | 1;
                            c[711] = b2 + 2 & -2;
                            n2 = 0;
                            N = o2;
                            return n2 | 0;
                          }
                          default:
                            break l;
                        }
                      }
                    while (0);
                    switch ((n2 & 65415) << 16 >> 16) {
                      case 18304: {
                        if (a[3440] | 0) {
                          l2 = c[160] | 0;
                          c[o2 + 312 >> 2] = n2 >>> 3 & 15;
                          va(l2, 1571, o2 + 312 | 0) | 0;
                        }
                        b2 = c[2784 + ((n2 >>> 3 & 15) << 2) >> 2] | 0;
                        if ((n2 >>> 3 & 15 | 0) == 15) {
                          if (b2 & 1 | 0) {
                            l2 = c[160] | 0;
                            c[o2 + 320 >> 2] = b2;
                            va(l2, 1028, o2 + 320 | 0) | 0;
                          }
                          b2 = b2 & -2;
                        }
                        b2 = b2 + 2 | 0;
                        if (!(b2 & 1)) {
                          l2 = c[160] | 0;
                          c[o2 + 328 >> 2] = m2;
                          c[o2 + 328 + 4 >> 2] = n2;
                          va(l2, 1580, o2 + 328 | 0) | 0;
                          n2 = 2;
                          N = o2;
                          return n2 | 0;
                        } else {
                          c[710] = e2 | 1;
                          c[711] = b2 & -2;
                          n2 = 0;
                          N = o2;
                          return n2 | 0;
                        }
                      }
                      case 18176: {
                        if (a[3440] | 0) {
                          m2 = c[160] | 0;
                          c[o2 + 336 >> 2] = n2 >>> 3 & 15;
                          va(m2, 1616, o2 + 336 | 0) | 0;
                        }
                        b2 = c[2784 + ((n2 >>> 3 & 15) << 2) >> 2] | 0;
                        if ((n2 >>> 3 & 15 | 0) == 15) {
                          if (b2 & 1 | 0) {
                            n2 = c[160] | 0;
                            c[o2 + 344 >> 2] = b2;
                            va(n2, 1028, o2 + 344 | 0) | 0;
                          }
                          b2 = b2 & -2;
                        }
                        b2 = b2 + 2 | 0;
                        if (b2 & 1 | 0) {
                          c[711] = b2 & -2;
                          n2 = 0;
                          N = o2;
                          return n2 | 0;
                        }
                        b2 = B(4, g2 | 0, b2 | 0) | 0;
                        if (b2 | 0) {
                          n2 = b2;
                          N = o2;
                          return n2 | 0;
                        }
                        c[711] = (c[710] | 0) + 2 & -2;
                        n2 = 0;
                        N = o2;
                        return n2 | 0;
                      }
                      default: {
                        if ((n2 & 65472 | 0) == 17088) {
                          if (a[3440] | 0) {
                            m2 = c[160] | 0;
                            c[o2 + 352 >> 2] = n2 & 7;
                            c[o2 + 352 + 4 >> 2] = n2 >>> 3 & 7;
                            va(m2, 1662, o2 + 352 | 0) | 0;
                          }
                          m2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                          l2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                          n2 = c[718] | 0;
                          n2 = (l2 + m2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                          n2 = (l2 + m2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                          n2 = ((l2 >>> 31) + (m2 >>> 31) + (((l2 & 2147483647) + (m2 & 2147483647) | 0) >>> 31) & 2 | 0) == 0 ? n2 & -536870913 : n2 | 536870912;
                          c[718] = (((l2 & 2147483647) + (m2 & 2147483647) | 0) >>> 31 | 0) == (((l2 >>> 31) + (m2 >>> 31) + (((l2 & 2147483647) + (m2 & 2147483647) | 0) >>> 31) | 0) >>> 1 & 1 | 0) ? n2 & -268435457 : n2 | 268435456;
                          n2 = 0;
                          N = o2;
                          return n2 | 0;
                        }
                        if ((n2 & 63488 | 0) == 10240) {
                          if (a[3440] | 0) {
                            m2 = c[160] | 0;
                            c[o2 + 360 >> 2] = n2 >>> 8 & 7;
                            c[o2 + 360 + 4 >> 2] = n2 & 255;
                            va(m2, 1676, o2 + 360 | 0) | 0;
                          }
                          k2 = c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] | 0;
                          m2 = c[718] | 0;
                          m2 = (k2 - (n2 & 255) | 0) < 0 ? m2 | -2147483648 : m2 & 2147483647;
                          m2 = (k2 - (n2 & 255) | 0) == 0 ? m2 | 1073741824 : m2 & -1073741825;
                          l2 = (k2 >>> 31) + 1 + ((-2147483648 - (n2 & 255) + (k2 & 2147483647) | 0) >>> 31) | 0;
                          m2 = (l2 & 2 | 0) == 0 ? m2 & -536870913 : m2 | 536870912;
                          c[718] = ((-2147483648 - (n2 & 255) + (k2 & 2147483647) | 0) >>> 31 | 0) == (l2 >>> 1 & 1 | 0) ? m2 & -268435457 : m2 | 268435456;
                          n2 = 0;
                          N = o2;
                          return n2 | 0;
                        }
                        if ((n2 & 65472 | 0) == 17024) {
                          if (a[3440] | 0) {
                            m2 = c[160] | 0;
                            c[o2 + 368 >> 2] = n2 & 7;
                            c[o2 + 368 + 4 >> 2] = n2 >>> 3 & 7;
                            va(m2, 1693, o2 + 368 | 0) | 0;
                          }
                          k2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                          l2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                          n2 = c[718] | 0;
                          n2 = (k2 - l2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                          n2 = (k2 - l2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                          m2 = (~l2 >>> 31) + (k2 >>> 31) + (((k2 & 2147483647) + 1 + (~l2 & 2147483647) | 0) >>> 31) | 0;
                          n2 = (m2 & 2 | 0) == 0 ? n2 & -536870913 : n2 | 536870912;
                          c[718] = (((k2 & 2147483647) + 1 + (~l2 & 2147483647) | 0) >>> 31 | 0) == (m2 >>> 1 & 1 | 0) ? n2 & -268435457 : n2 | 268435456;
                          n2 = 0;
                          N = o2;
                          return n2 | 0;
                        }
                        if ((n2 & 65280 | 0) == 17664) {
                          if (a[3440] | 0) {
                            m2 = c[160] | 0;
                            c[o2 + 376 >> 2] = n2 >>> 4 & 8 | n2 & 7;
                            c[o2 + 376 + 4 >> 2] = n2 >>> 3 & 15;
                            va(m2, 1693, o2 + 376 | 0) | 0;
                          }
                          b2 = c[2784 + ((n2 >>> 4 & 8 | n2 & 7) << 2) >> 2] | 0;
                          if ((n2 >>> 4 & 8 | n2 & 7 | 0) == 15) {
                            if (b2 & 1 | 0) {
                              m2 = c[160] | 0;
                              c[o2 + 384 >> 2] = b2;
                              va(m2, 1028, o2 + 384 | 0) | 0;
                            }
                            d2 = b2 & -2;
                          } else d2 = b2;
                          b2 = c[2784 + ((n2 >>> 3 & 15) << 2) >> 2] | 0;
                          if ((n2 >>> 3 & 15 | 0) == 15) {
                            if (b2 & 1 | 0) {
                              n2 = c[160] | 0;
                              c[o2 + 392 >> 2] = b2;
                              va(n2, 1028, o2 + 392 | 0) | 0;
                            }
                            b2 = b2 & -2;
                          }
                          m2 = d2 - b2 | 0;
                          n2 = c[718] | 0;
                          n2 = (m2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                          n2 = (m2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                          m2 = ~b2;
                          l2 = ((d2 & 2147483647) + 1 + (m2 & 2147483647) | 0) >>> 31;
                          m2 = (m2 >>> 31) + (d2 >>> 31) + l2 | 0;
                          n2 = (m2 & 2 | 0) == 0 ? n2 & -536870913 : n2 | 536870912;
                          c[718] = (l2 | 0) == (m2 >>> 1 & 1 | 0) ? n2 & -268435457 : n2 | 268435456;
                          n2 = 0;
                          N = o2;
                          return n2 | 0;
                        }
                        if ((n2 & 65512 | 0) == 46688 & (a[3440] | 0) != 0) oa(1707, 9, 1, c[160] | 0) | 0;
                        b2 = n2 & 65472;
                        switch (b2 << 16 >> 16) {
                          case 17920: {
                            if (a[3440] | 0) {
                              m2 = c[160] | 0;
                              c[o2 + 400 >> 2] = n2 & 7;
                              c[o2 + 400 + 4 >> 2] = n2 >>> 3 & 7;
                              va(m2, 1717, o2 + 400 | 0) | 0;
                            }
                            c[2784 + ((n2 & 7) << 2) >> 2] = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2];
                            n2 = 0;
                            N = o2;
                            return n2 | 0;
                          }
                          case 16448: {
                            if (a[3440] | 0) {
                              m2 = c[160] | 0;
                              c[o2 + 408 >> 2] = n2 & 7;
                              c[o2 + 408 + 4 >> 2] = n2 >>> 3 & 7;
                              va(m2, 1730, o2 + 408 | 0) | 0;
                            }
                            m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] ^ c[2784 + ((n2 & 7) << 2) >> 2];
                            c[2784 + ((n2 & 7) << 2) >> 2] = m2;
                            n2 = c[718] | 0;
                            n2 = (m2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                            c[718] = (m2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                            n2 = 0;
                            N = o2;
                            return n2 | 0;
                          }
                          default: {
                            m: do
                              if (d2 << 16 >> 16 < 26624) {
                                switch (d2 << 16 >> 16) {
                                  case -14336:
                                    break;
                                  default:
                                    break m;
                                }
                                if (!(a[3440] | 0)) d2 = n2 & 1;
                                else {
                                  d2 = c[160] | 0;
                                  c[o2 + 416 >> 2] = n2 >>> 8 & 7;
                                  va(d2, 1744, o2 + 416 | 0) | 0;
                                  if (!(n2 & 1)) b2 = 0;
                                  else {
                                    c[o2 + 424 >> 2] = 0;
                                    va(d2, 1757, o2 + 424 | 0) | 0;
                                    b2 = 1;
                                  }
                                  if (n2 & 2) {
                                    if (b2 | 0) Na(44, d2) | 0;
                                    c[o2 + 1168 >> 2] = 1;
                                    va(d2, 1757, o2 + 1168 | 0) | 0;
                                    b2 = b2 + 1 | 0;
                                  }
                                  if (n2 & 4) {
                                    if (b2 | 0) Na(44, d2) | 0;
                                    c[o2 + 1176 >> 2] = 2;
                                    va(d2, 1757, o2 + 1176 | 0) | 0;
                                    b2 = b2 + 1 | 0;
                                  }
                                  if (n2 & 8) {
                                    if (b2 | 0) Na(44, d2) | 0;
                                    c[o2 + 1184 >> 2] = 3;
                                    va(d2, 1757, o2 + 1184 | 0) | 0;
                                    b2 = b2 + 1 | 0;
                                  }
                                  if (n2 & 16) {
                                    if (b2 | 0) Na(44, d2) | 0;
                                    c[o2 + 1192 >> 2] = 4;
                                    va(d2, 1757, o2 + 1192 | 0) | 0;
                                    b2 = b2 + 1 | 0;
                                  }
                                  if (n2 & 32) {
                                    if (b2 | 0) Na(44, d2) | 0;
                                    c[o2 + 1200 >> 2] = 5;
                                    va(d2, 1757, o2 + 1200 | 0) | 0;
                                    b2 = b2 + 1 | 0;
                                  }
                                  if (n2 & 64) {
                                    if (b2 | 0) Na(44, d2) | 0;
                                    c[o2 + 1208 >> 2] = 6;
                                    va(d2, 1757, o2 + 1208 | 0) | 0;
                                    b2 = b2 + 1 | 0;
                                  }
                                  if (n2 & 128 | 0) {
                                    if (b2 | 0) Na(44, d2) | 0;
                                    c[o2 + 1216 >> 2] = 7;
                                    va(d2, 1757, o2 + 1216 | 0) | 0;
                                  }
                                  oa(1761, 2, 1, d2) | 0;
                                  d2 = n2 & 1;
                                }
                                b2 = c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] | 0;
                                if (d2) {
                                  c[696] = A(1, b2 | 0) | 0;
                                  b2 = b2 + 4 | 0;
                                }
                                if (n2 & 2) {
                                  c[697] = A(1, b2 | 0) | 0;
                                  b2 = b2 + 4 | 0;
                                }
                                if (n2 & 4) {
                                  c[698] = A(1, b2 | 0) | 0;
                                  b2 = b2 + 4 | 0;
                                }
                                if (n2 & 8) {
                                  c[699] = A(1, b2 | 0) | 0;
                                  b2 = b2 + 4 | 0;
                                }
                                if (n2 & 16) {
                                  c[700] = A(1, b2 | 0) | 0;
                                  b2 = b2 + 4 | 0;
                                }
                                if (n2 & 32) {
                                  c[701] = A(1, b2 | 0) | 0;
                                  b2 = b2 + 4 | 0;
                                }
                                if (n2 & 64) {
                                  c[702] = A(1, b2 | 0) | 0;
                                  b2 = b2 + 4 | 0;
                                }
                                if (n2 & 128) {
                                  c[703] = A(1, b2 | 0) | 0;
                                  b2 = b2 + 4 | 0;
                                }
                                if (1 << (n2 >>> 8 & 7) & n2 | 0) {
                                  n2 = 0;
                                  N = o2;
                                  return n2 | 0;
                                }
                                c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] = b2;
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              } else {
                                switch (d2 << 16 >> 16) {
                                  case 26624:
                                    break;
                                  default:
                                    break m;
                                }
                                if (a[3440] | 0) {
                                  m2 = c[160] | 0;
                                  c[o2 + 432 >> 2] = n2 & 7;
                                  c[o2 + 432 + 4 >> 2] = n2 >>> 3 & 7;
                                  c[o2 + 432 + 8 >> 2] = n2 >>> 4 & 124;
                                  va(m2, 1764, o2 + 432 | 0) | 0;
                                }
                                c[2784 + ((n2 & 7) << 2) >> 2] = A(1, (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) + (n2 >>> 4 & 124) | 0) | 0;
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                            while (0);
                            if ((n2 & 65024 | 0) == 22528) {
                              if (a[3440] | 0) {
                                m2 = c[160] | 0;
                                c[o2 + 448 >> 2] = n2 & 7;
                                c[o2 + 448 + 4 >> 2] = n2 >>> 3 & 7;
                                c[o2 + 448 + 8 >> 2] = n2 >>> 6 & 7;
                                va(m2, 1785, o2 + 448 | 0) | 0;
                              }
                              c[2784 + ((n2 & 7) << 2) >> 2] = A(1, (c[2784 + ((n2 >>> 6 & 7) << 2) >> 2] | 0) + (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) | 0) | 0;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            n: do
                              if (d2 << 16 >> 16 < 18432) {
                                switch (d2 << 16 >> 16) {
                                  case -26624:
                                    break;
                                  default:
                                    break n;
                                }
                                if (a[3440] | 0) {
                                  m2 = c[160] | 0;
                                  c[o2 + 480 >> 2] = n2 >>> 8 & 7;
                                  c[o2 + 480 + 4 >> 2] = n2 << 2 & 1020;
                                  va(m2, 1824, o2 + 480 | 0) | 0;
                                }
                                c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] = A(1, (c[709] | 0) + (n2 << 2 & 1020) | 0) | 0;
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              } else {
                                if (d2 << 16 >> 16 >= 30720) {
                                  switch (d2 << 16 >> 16) {
                                    case 30720:
                                      break;
                                    default:
                                      break n;
                                  }
                                  if (a[3440] | 0) {
                                    m2 = c[160] | 0;
                                    c[o2 + 488 >> 2] = n2 & 7;
                                    c[o2 + 488 + 4 >> 2] = n2 >>> 3 & 7;
                                    c[o2 + 488 + 8 >> 2] = n2 >>> 6 & 31;
                                    va(m2, 1844, o2 + 488 | 0) | 0;
                                  }
                                  l2 = (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) + (n2 >>> 6 & 31) | 0;
                                  m2 = A(3, l2 & -2 | 0) | 0;
                                  c[2784 + ((n2 & 7) << 2) >> 2] = ((l2 & 1 | 0) == 0 ? m2 : m2 >>> 8) & 255;
                                  n2 = 0;
                                  N = o2;
                                  return n2 | 0;
                                }
                                switch (d2 << 16 >> 16) {
                                  case 18432:
                                    break;
                                  default:
                                    break n;
                                }
                                if (a[3440] | 0) {
                                  m2 = c[160] | 0;
                                  c[o2 + 464 >> 2] = n2 >>> 8 & 7;
                                  c[o2 + 464 + 4 >> 2] = n2 << 2 & 1020;
                                  va(m2, 1804, o2 + 464 | 0) | 0;
                                }
                                b2 = c[711] | 0;
                                if (b2 & 1 | 0) {
                                  m2 = c[160] | 0;
                                  c[o2 + 472 >> 2] = b2;
                                  va(m2, 1028, o2 + 472 | 0) | 0;
                                }
                                c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] = A(1, (b2 & -4) + (n2 << 2 & 1020) | 0) | 0;
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                            while (0);
                            if ((n2 & 65024 | 0) == 23552) {
                              if (a[3440] | 0) {
                                m2 = c[160] | 0;
                                c[o2 + 504 >> 2] = n2 & 7;
                                c[o2 + 504 + 4 >> 2] = n2 >>> 3 & 7;
                                c[o2 + 504 + 8 >> 2] = n2 >>> 6 & 7;
                                va(m2, 1866, o2 + 504 | 0) | 0;
                              }
                              l2 = (c[2784 + ((n2 >>> 6 & 7) << 2) >> 2] | 0) + (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) | 0;
                              m2 = A(3, l2 & -2 | 0) | 0;
                              c[2784 + ((n2 & 7) << 2) >> 2] = ((l2 & 1 | 0) == 0 ? m2 : m2 >>> 8) & 255;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            if ((n2 & 63488 | 0) == 34816) {
                              if (a[3440] | 0) {
                                m2 = c[160] | 0;
                                c[o2 + 520 >> 2] = n2 & 7;
                                c[o2 + 520 + 4 >> 2] = n2 >>> 3 & 7;
                                c[o2 + 520 + 8 >> 2] = n2 >>> 5 & 62;
                                va(m2, 1886, o2 + 520 | 0) | 0;
                              }
                              c[2784 + ((n2 & 7) << 2) >> 2] = (A(3, (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) + (n2 >>> 5 & 62) | 0) | 0) & 65535;
                              n2 = 0;
                              N = o2;
                              return n2 | 0;
                            }
                            switch ((n2 & 65024) << 16 >> 16) {
                              case 23040: {
                                if (a[3440] | 0) {
                                  m2 = c[160] | 0;
                                  c[o2 + 536 >> 2] = n2 & 7;
                                  c[o2 + 536 + 4 >> 2] = n2 >>> 3 & 7;
                                  c[o2 + 536 + 8 >> 2] = n2 >>> 6 & 7;
                                  va(m2, 1908, o2 + 536 | 0) | 0;
                                }
                                c[2784 + ((n2 & 7) << 2) >> 2] = (A(3, (c[2784 + ((n2 >>> 6 & 7) << 2) >> 2] | 0) + (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) | 0) | 0) & 65535;
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              case 22016: {
                                if (a[3440] | 0) {
                                  m2 = c[160] | 0;
                                  c[o2 + 552 >> 2] = n2 & 7;
                                  c[o2 + 552 + 4 >> 2] = n2 >>> 3 & 7;
                                  c[o2 + 552 + 8 >> 2] = n2 >>> 6 & 7;
                                  va(m2, 1928, o2 + 552 | 0) | 0;
                                }
                                l2 = (c[2784 + ((n2 >>> 6 & 7) << 2) >> 2] | 0) + (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) | 0;
                                m2 = A(3, l2 & -2 | 0) | 0;
                                m2 = (l2 & 1 | 0) == 0 ? m2 : m2 >>> 8;
                                c[2784 + ((n2 & 7) << 2) >> 2] = (m2 & 128 | 0) == 0 ? m2 & 255 : m2 | -256;
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              case 24064: {
                                if (a[3440] | 0) {
                                  m2 = c[160] | 0;
                                  c[o2 + 568 >> 2] = n2 & 7;
                                  c[o2 + 568 + 4 >> 2] = n2 >>> 3 & 7;
                                  c[o2 + 568 + 8 >> 2] = n2 >>> 6 & 7;
                                  va(m2, 1949, o2 + 568 | 0) | 0;
                                }
                                m2 = A(3, (c[2784 + ((n2 >>> 6 & 7) << 2) >> 2] | 0) + (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) | 0) | 0;
                                c[2784 + ((n2 & 7) << 2) >> 2] = (m2 & 32768 | 0) == 0 ? m2 & 65535 : m2 | -65536;
                                n2 = 0;
                                N = o2;
                                return n2 | 0;
                              }
                              default: {
                                if (!(n2 & 63488)) {
                                  if (a[3440] | 0) {
                                    m2 = c[160] | 0;
                                    c[o2 + 584 >> 2] = n2 & 7;
                                    c[o2 + 584 + 4 >> 2] = n2 >>> 3 & 7;
                                    c[o2 + 584 + 8 >> 2] = n2 >>> 6 & 31;
                                    va(m2, 1970, o2 + 584 | 0) | 0;
                                  }
                                  b2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                  if (!(n2 >>> 6 & 31)) d2 = c[718] | 0;
                                  else {
                                    d2 = c[718] | 0;
                                    d2 = (b2 & 1 << 32 - (n2 >>> 6 & 31) | 0) == 0 ? d2 & -536870913 : d2 | 536870912;
                                    c[718] = d2;
                                    b2 = b2 << (n2 >>> 6 & 31);
                                  }
                                  c[2784 + ((n2 & 7) << 2) >> 2] = b2;
                                  n2 = (b2 | 0) < 0 ? d2 | -2147483648 : d2 & 2147483647;
                                  c[718] = (b2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                                  n2 = 0;
                                  N = o2;
                                  return n2 | 0;
                                }
                                if ((n2 & 65472 | 0) == 16512) {
                                  if (a[3440] | 0) {
                                    m2 = c[160] | 0;
                                    c[o2 + 600 >> 2] = n2 & 7;
                                    c[o2 + 600 + 4 >> 2] = n2 >>> 3 & 7;
                                    va(m2, 1990, o2 + 600 | 0) | 0;
                                  }
                                  b2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                                  d2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] & 255;
                                  do
                                    if (!d2) {
                                      d2 = c[718] | 0;
                                      h2 = 357;
                                    } else {
                                      if (d2 >>> 0 < 32) {
                                        h2 = c[718] | 0;
                                        h2 = (1 << 32 - d2 & b2 | 0) == 0 ? h2 & -536870913 : h2 | 536870912;
                                        c[718] = h2;
                                        b2 = b2 << d2;
                                        d2 = h2;
                                        h2 = 357;
                                        break;
                                      }
                                      if ((d2 | 0) == 32) {
                                        m2 = c[718] | 0;
                                        b2 = (b2 & 1 | 0) == 0 ? m2 & -536870913 : m2 | 536870912;
                                      } else b2 = c[718] & -536870913;
                                      c[718] = b2;
                                      c[2784 + ((n2 & 7) << 2) >> 2] = 0;
                                      b2 = b2 & 1073741823;
                                      h2 = 360;
                                    }
                                  while (0);
                                  do
                                    if ((h2 | 0) == 357) {
                                      c[2784 + ((n2 & 7) << 2) >> 2] = b2;
                                      if ((b2 | 0) >= 0) if (!b2) {
                                        b2 = d2 & 2147483647;
                                        h2 = 360;
                                        break;
                                      } else {
                                        b2 = d2 & 1073741823;
                                        break;
                                      }
                                      else {
                                        b2 = d2 & 1073741823 | -2147483648;
                                        break;
                                      }
                                    }
                                  while (0);
                                  if ((h2 | 0) == 360) b2 = b2 | 1073741824;
                                  c[718] = b2;
                                  n2 = 0;
                                  N = o2;
                                  return n2 | 0;
                                }
                                if ((n2 & 63488 | 0) == 2048) {
                                  if (a[3440] | 0) {
                                    m2 = c[160] | 0;
                                    c[o2 + 608 >> 2] = n2 & 7;
                                    c[o2 + 608 + 4 >> 2] = n2 >>> 3 & 7;
                                    c[o2 + 608 + 8 >> 2] = n2 >>> 6 & 31;
                                    va(m2, 2004, o2 + 608 | 0) | 0;
                                  }
                                  b2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                  do
                                    if (n2 >>> 6 & 31) {
                                      d2 = c[718] | 0;
                                      d2 = (b2 & 1 << (n2 >>> 6 & 31) + -1 | 0) == 0 ? d2 & -536870913 : d2 | 536870912;
                                      c[718] = d2;
                                      c[2784 + ((n2 & 7) << 2) >> 2] = b2 >>> (n2 >>> 6 & 31);
                                      if ((b2 >>> (n2 >>> 6 & 31) | 0) >= 0) if (!(b2 >>> (n2 >>> 6 & 31))) {
                                        b2 = d2 & 1073741823;
                                        h2 = 370;
                                        break;
                                      } else {
                                        b2 = d2 & 1073741823;
                                        break;
                                      }
                                      else {
                                        b2 = d2 & 1073741823 | -2147483648;
                                        break;
                                      }
                                    } else {
                                      h2 = c[718] | 0;
                                      b2 = (b2 | 0) > -1 ? h2 & -536870913 : h2 | 536870912;
                                      c[718] = b2;
                                      c[2784 + ((n2 & 7) << 2) >> 2] = 0;
                                      b2 = b2 & 2147483647;
                                      h2 = 370;
                                    }
                                  while (0);
                                  if ((h2 | 0) == 370) b2 = b2 | 1073741824;
                                  c[718] = b2;
                                  n2 = 0;
                                  N = o2;
                                  return n2 | 0;
                                }
                                if ((n2 & 65472 | 0) == 16576) {
                                  if (a[3440] | 0) {
                                    m2 = c[160] | 0;
                                    c[o2 + 624 >> 2] = n2 & 7;
                                    c[o2 + 624 + 4 >> 2] = n2 >>> 3 & 7;
                                    va(m2, 2024, o2 + 624 | 0) | 0;
                                  }
                                  b2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                                  d2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] & 255;
                                  do
                                    if (!d2) {
                                      d2 = c[718] | 0;
                                      h2 = 383;
                                    } else {
                                      if (d2 >>> 0 < 32) {
                                        h2 = c[718] | 0;
                                        h2 = (1 << d2 + -1 & b2 | 0) == 0 ? h2 & -536870913 : h2 | 536870912;
                                        c[718] = h2;
                                        b2 = b2 >>> d2;
                                        d2 = h2;
                                        h2 = 383;
                                        break;
                                      }
                                      if ((d2 | 0) == 32) {
                                        m2 = c[718] | 0;
                                        b2 = (b2 | 0) > -1 ? m2 & -536870913 : m2 | 536870912;
                                      } else b2 = c[718] & -536870913;
                                      c[718] = b2;
                                      c[2784 + ((n2 & 7) << 2) >> 2] = 0;
                                      b2 = b2 & 1073741823;
                                      h2 = 386;
                                    }
                                  while (0);
                                  do
                                    if ((h2 | 0) == 383) {
                                      c[2784 + ((n2 & 7) << 2) >> 2] = b2;
                                      if ((b2 | 0) >= 0) if (!b2) {
                                        b2 = d2 & 2147483647;
                                        h2 = 386;
                                        break;
                                      } else {
                                        b2 = d2 & 1073741823;
                                        break;
                                      }
                                      else {
                                        b2 = d2 & 1073741823 | -2147483648;
                                        break;
                                      }
                                    }
                                  while (0);
                                  if ((h2 | 0) == 386) b2 = b2 | 1073741824;
                                  c[718] = b2;
                                  n2 = 0;
                                  N = o2;
                                  return n2 | 0;
                                }
                                if ((n2 & 63488 | 0) == 8192) {
                                  if (a[3440] | 0) {
                                    m2 = c[160] | 0;
                                    c[o2 + 632 >> 2] = n2 >>> 8 & 7;
                                    c[o2 + 632 + 4 >> 2] = n2 & 255;
                                    va(m2, 2038, o2 + 632 | 0) | 0;
                                  }
                                  c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] = n2 & 255;
                                  m2 = c[718] & 1073741823;
                                  c[718] = (n2 & 255 | 0) == 0 ? m2 | 1073741824 : m2;
                                  n2 = 0;
                                  N = o2;
                                  return n2 | 0;
                                }
                                if ((n2 & 65472 | 0) == 7168) {
                                  if (a[3440] | 0) {
                                    m2 = c[160] | 0;
                                    c[o2 + 640 >> 2] = n2 & 7;
                                    c[o2 + 640 + 4 >> 2] = n2 >>> 3 & 7;
                                    va(m2, 2056, o2 + 640 | 0) | 0;
                                  }
                                  m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                  c[2784 + ((n2 & 7) << 2) >> 2] = m2;
                                  n2 = c[718] | 0;
                                  n2 = (m2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                                  c[718] = ((m2 | 0) == 0 ? n2 | 1073741824 : n2 & -1879048193) & -805306369;
                                  n2 = 0;
                                  N = o2;
                                  return n2 | 0;
                                }
                                if ((n2 & 65280 | 0) == 17920) {
                                  if (a[3440] | 0) {
                                    m2 = c[160] | 0;
                                    c[o2 + 648 >> 2] = n2 >>> 4 & 8 | n2 & 7;
                                    c[o2 + 648 + 4 >> 2] = n2 >>> 3 & 15;
                                    va(m2, 2070, o2 + 648 | 0) | 0;
                                  }
                                  b2 = c[2784 + ((n2 >>> 3 & 15) << 2) >> 2] | 0;
                                  if ((n2 >>> 3 & 15 | 0) == 15) {
                                    if (b2 & 1 | 0) {
                                      m2 = c[160] | 0;
                                      c[o2 + 656 >> 2] = b2;
                                      va(m2, 1028, o2 + 656 | 0) | 0;
                                    }
                                    b2 = b2 & -2;
                                  }
                                  if ((n2 >>> 4 & 8 | n2 & 7 | 0) == 15) {
                                    c[711] = b2 + 2 & -2;
                                    n2 = 0;
                                    N = o2;
                                    return n2 | 0;
                                  } else {
                                    c[2784 + ((n2 >>> 4 & 8 | n2 & 7) << 2) >> 2] = b2;
                                    n2 = 0;
                                    N = o2;
                                    return n2 | 0;
                                  }
                                }
                                switch (((n2 & 65472) + -16960 | 0) >>> 6 & 67108863 | 0) {
                                  case 4: {
                                    if (a[3440] | 0) {
                                      m2 = c[160] | 0;
                                      c[o2 + 664 >> 2] = n2 & 7;
                                      c[o2 + 664 + 4 >> 2] = n2 >>> 3 & 7;
                                      va(m2, 2083, o2 + 664 | 0) | 0;
                                    }
                                    m2 = r(c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0, c[2784 + ((n2 & 7) << 2) >> 2] | 0) | 0;
                                    c[2784 + ((n2 & 7) << 2) >> 2] = m2;
                                    n2 = c[718] | 0;
                                    n2 = (m2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                                    c[718] = (m2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                                    n2 = 0;
                                    N = o2;
                                    return n2 | 0;
                                  }
                                  case 6: {
                                    if (a[3440] | 0) {
                                      m2 = c[160] | 0;
                                      c[o2 + 672 >> 2] = n2 & 7;
                                      c[o2 + 672 + 4 >> 2] = n2 >>> 3 & 7;
                                      va(m2, 2097, o2 + 672 | 0) | 0;
                                    }
                                    m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                    c[2784 + ((n2 & 7) << 2) >> 2] = ~m2;
                                    n2 = c[718] | 0;
                                    n2 = (m2 | 0) > -1 ? n2 | -2147483648 : n2 & 2147483647;
                                    c[718] = (m2 | 0) == -1 ? n2 | 1073741824 : n2 & -1073741825;
                                    n2 = 0;
                                    N = o2;
                                    return n2 | 0;
                                  }
                                  case 0: {
                                    if (a[3440] | 0) {
                                      m2 = c[160] | 0;
                                      c[o2 + 680 >> 2] = n2 & 7;
                                      c[o2 + 680 + 4 >> 2] = n2 >>> 3 & 7;
                                      va(m2, 2111, o2 + 680 | 0) | 0;
                                    }
                                    l2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                    c[2784 + ((n2 & 7) << 2) >> 2] = 0 - l2;
                                    n2 = c[718] | 0;
                                    n2 = (0 - l2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                                    n2 = (l2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                                    m2 = (((~l2 & 2147483647) + 1 | 0) >>> 31) + (~l2 >>> 31) | 0;
                                    n2 = (m2 & 2 | 0) == 0 ? n2 & -536870913 : n2 | 536870912;
                                    c[718] = (((~l2 & 2147483647) + 1 | 0) >>> 31 | 0) == (m2 >>> 1 | 0) ? n2 & -268435457 : n2 | 268435456;
                                    n2 = 0;
                                    N = o2;
                                    return n2 | 0;
                                  }
                                  case 3: {
                                    if (a[3440] | 0) {
                                      m2 = c[160] | 0;
                                      c[o2 + 688 >> 2] = n2 & 7;
                                      c[o2 + 688 + 4 >> 2] = n2 >>> 3 & 7;
                                      va(m2, 2125, o2 + 688 | 0) | 0;
                                    }
                                    m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | c[2784 + ((n2 & 7) << 2) >> 2];
                                    c[2784 + ((n2 & 7) << 2) >> 2] = m2;
                                    n2 = c[718] | 0;
                                    n2 = (m2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                                    c[718] = (m2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                                    n2 = 0;
                                    N = o2;
                                    return n2 | 0;
                                  }
                                  default:
                                    switch ((n2 & 65024) << 16 >> 16) {
                                      case -17408: {
                                        if (!(a[3440] | 0)) d2 = n2 & 1;
                                        else {
                                          d2 = c[160] | 0;
                                          oa(2139, 5, 1, d2) | 0;
                                          if (!(n2 & 1)) b2 = 0;
                                          else {
                                            c[o2 + 696 >> 2] = 0;
                                            va(d2, 1757, o2 + 696 | 0) | 0;
                                            b2 = 1;
                                          }
                                          if (n2 & 2) {
                                            if (b2 | 0) Na(44, d2) | 0;
                                            c[o2 + 1056 >> 2] = 1;
                                            va(d2, 1757, o2 + 1056 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 4) {
                                            if (b2 | 0) Na(44, d2) | 0;
                                            c[o2 + 1064 >> 2] = 2;
                                            va(d2, 1757, o2 + 1064 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 8) {
                                            if (b2 | 0) Na(44, d2) | 0;
                                            c[o2 + 1072 >> 2] = 3;
                                            va(d2, 1757, o2 + 1072 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 16) {
                                            if (b2 | 0) Na(44, d2) | 0;
                                            c[o2 + 1080 >> 2] = 4;
                                            va(d2, 1757, o2 + 1080 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 32) {
                                            if (b2 | 0) Na(44, d2) | 0;
                                            c[o2 + 1088 >> 2] = 5;
                                            va(d2, 1757, o2 + 1088 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 64) {
                                            if (b2 | 0) Na(44, d2) | 0;
                                            c[o2 + 1096 >> 2] = 6;
                                            va(d2, 1757, o2 + 1096 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 128) {
                                            if (b2 | 0) Na(44, d2) | 0;
                                            c[o2 + 1104 >> 2] = 7;
                                            va(d2, 1757, o2 + 1104 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 256 | 0) {
                                            if (b2 | 0) Na(44, d2) | 0;
                                            oa(2145, 2, 1, d2) | 0;
                                          }
                                          oa(1761, 2, 1, d2) | 0;
                                          d2 = n2 & 1;
                                        }
                                        b2 = c[709] | 0;
                                        if (d2) {
                                          c[696] = A(1, b2 | 0) | 0;
                                          b2 = b2 + 4 | 0;
                                        }
                                        if (n2 & 2) {
                                          c[697] = A(1, b2 | 0) | 0;
                                          b2 = b2 + 4 | 0;
                                        }
                                        if (n2 & 4) {
                                          c[698] = A(1, b2 | 0) | 0;
                                          b2 = b2 + 4 | 0;
                                        }
                                        if (n2 & 8) {
                                          c[699] = A(1, b2 | 0) | 0;
                                          b2 = b2 + 4 | 0;
                                        }
                                        if (n2 & 16) {
                                          c[700] = A(1, b2 | 0) | 0;
                                          b2 = b2 + 4 | 0;
                                        }
                                        if (n2 & 32) {
                                          c[701] = A(1, b2 | 0) | 0;
                                          b2 = b2 + 4 | 0;
                                        }
                                        if (n2 & 64) {
                                          c[702] = A(1, b2 | 0) | 0;
                                          b2 = b2 + 4 | 0;
                                        }
                                        if (n2 & 128) {
                                          c[703] = A(1, b2 | 0) | 0;
                                          b2 = b2 + 4 | 0;
                                        }
                                        if (n2 & 256) {
                                          d2 = A(1, b2 | 0) | 0;
                                          if (!(d2 & 1)) {
                                            n2 = c[160] | 0;
                                            c[o2 + 704 >> 2] = m2;
                                            c[o2 + 704 + 4 >> 2] = d2;
                                            va(n2, 2148, o2 + 704 | 0) | 0;
                                            d2 = d2 & -2;
                                          }
                                          c[711] = d2 + 2 & -2;
                                          b2 = b2 + 4 | 0;
                                        }
                                        c[709] = b2;
                                        n2 = 0;
                                        N = o2;
                                        return n2 | 0;
                                      }
                                      case -19456: {
                                        l2 = c[160] | 0;
                                        if (!(a[3440] | 0)) {
                                          b2 = n2 & 2;
                                          d2 = n2 & 4;
                                          e2 = n2 & 8;
                                          f2 = n2 & 16;
                                          g2 = n2 & 32;
                                          h2 = n2 & 64;
                                          i2 = n2 & 128;
                                          k2 = n2 & 256;
                                          j2 = n2 & 1;
                                        } else {
                                          oa(2202, 6, 1, l2) | 0;
                                          if (!(n2 & 1)) b2 = 0;
                                          else {
                                            c[o2 + 712 >> 2] = 0;
                                            va(l2, 1757, o2 + 712 | 0) | 0;
                                            b2 = 1;
                                          }
                                          if (n2 & 2) {
                                            if (b2 | 0) Na(44, l2) | 0;
                                            c[o2 + 1112 >> 2] = 1;
                                            va(l2, 1757, o2 + 1112 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 4) {
                                            if (b2 | 0) Na(44, l2) | 0;
                                            c[o2 + 1120 >> 2] = 2;
                                            va(l2, 1757, o2 + 1120 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 8) {
                                            if (b2 | 0) Na(44, l2) | 0;
                                            c[o2 + 1128 >> 2] = 3;
                                            va(l2, 1757, o2 + 1128 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 16) {
                                            if (b2 | 0) Na(44, l2) | 0;
                                            c[o2 + 1136 >> 2] = 4;
                                            va(l2, 1757, o2 + 1136 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 32) {
                                            if (b2 | 0) Na(44, l2) | 0;
                                            c[o2 + 1144 >> 2] = 5;
                                            va(l2, 1757, o2 + 1144 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 64) {
                                            if (b2 | 0) Na(44, l2) | 0;
                                            c[o2 + 1152 >> 2] = 6;
                                            va(l2, 1757, o2 + 1152 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 128) {
                                            if (b2 | 0) Na(44, l2) | 0;
                                            c[o2 + 1160 >> 2] = 7;
                                            va(l2, 1757, o2 + 1160 | 0) | 0;
                                            b2 = b2 + 1 | 0;
                                          }
                                          if (n2 & 256 | 0) {
                                            if (b2 | 0) Na(44, l2) | 0;
                                            oa(2209, 2, 1, l2) | 0;
                                          }
                                          oa(1761, 2, 1, l2) | 0;
                                          b2 = n2 & 2;
                                          d2 = n2 & 4;
                                          e2 = n2 & 8;
                                          f2 = n2 & 16;
                                          g2 = n2 & 32;
                                          h2 = n2 & 64;
                                          i2 = n2 & 128;
                                          k2 = n2 & 256;
                                          j2 = n2 & 1;
                                        }
                                        g2 = (c[709] | 0) - (j2 + (b2 >>> 1) + (d2 >>> 2) + (e2 >>> 3) + (f2 >>> 4) + (g2 >>> 5) + (h2 >>> 6) + (i2 >>> 7) + (k2 >>> 8) << 2) | 0;
                                        b2 = g2;
                                        e2 = 0;
                                        f2 = 1;
                                        while (1) {
                                          if (!(f2 & n2)) d2 = b2;
                                          else {
                                            d2 = c[2784 + (e2 << 2) >> 2] | 0;
                                            o: do
                                              if ((b2 & -268435456 | 0) == -536870912) {
                                                j2 = b2 + 536813552 | 0;
                                                switch (j2 >>> 2 | j2 << 30 | 0) {
                                                  case 0: {
                                                    j2 = c[714] | 0;
                                                    c[714] = d2 & 65543;
                                                    if ((d2 & 1 | 0) == 0 | (j2 & 1 | 0) != 0) break o;
                                                    c[716] = c[715];
                                                    break o;
                                                  }
                                                  case 1: {
                                                    c[715] = d2 & 16777215;
                                                    break o;
                                                  }
                                                  case 2: {
                                                    c[716] = d2 & 16777215;
                                                    break o;
                                                  }
                                                  case 3:
                                                    break o;
                                                  default:
                                                    break o;
                                                }
                                              } else B(2, b2 | 0, d2 | 0) | 0;
                                            while (0);
                                            d2 = b2 + 4 | 0;
                                          }
                                          e2 = e2 + 1 | 0;
                                          if ((e2 | 0) == 8) break;
                                          else {
                                            b2 = d2;
                                            f2 = f2 << 1 & 254;
                                          }
                                        }
                                        do
                                          if (k2 | 0) {
                                            b2 = c[710] | 0;
                                            p: do
                                              if ((d2 & -268435456 | 0) == -536870912) {
                                                n2 = d2 + 536813552 | 0;
                                                switch (n2 >>> 2 | n2 << 30 | 0) {
                                                  case 0: {
                                                    n2 = c[714] | 0;
                                                    c[714] = b2 & 65543;
                                                    if ((b2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) break p;
                                                    c[716] = c[715];
                                                    break p;
                                                  }
                                                  case 1: {
                                                    c[715] = b2 & 16777215;
                                                    break p;
                                                  }
                                                  case 2: {
                                                    c[716] = b2 & 16777215;
                                                    break p;
                                                  }
                                                  case 3:
                                                    break p;
                                                  default:
                                                    break p;
                                                }
                                              } else B(2, d2 | 0, b2 | 0) | 0;
                                            while (0);
                                            if (b2 & 1 | 0) break;
                                            c[o2 + 720 >> 2] = m2;
                                            c[o2 + 720 + 4 >> 2] = b2;
                                            va(l2, 2212, o2 + 720 | 0) | 0;
                                          }
                                        while (0);
                                        c[709] = g2;
                                        n2 = 0;
                                        N = o2;
                                        return n2 | 0;
                                      }
                                      default: {
                                        q: do
                                          if (b2 << 16 >> 16 < -17728) switch (b2 << 16 >> 16) {
                                            case -17920: {
                                              if (a[3440] | 0) {
                                                m2 = c[160] | 0;
                                                c[o2 + 728 >> 2] = n2 & 7;
                                                c[o2 + 728 + 4 >> 2] = n2 >>> 3 & 7;
                                                va(m2, 2267, o2 + 728 | 0) | 0;
                                              }
                                              c[2784 + ((n2 & 7) << 2) >> 2] = Za(c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) | 0;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            case -17856: {
                                              if (a[3440] | 0) {
                                                m2 = c[160] | 0;
                                                c[o2 + 736 >> 2] = n2 & 7;
                                                c[o2 + 736 + 4 >> 2] = n2 >>> 3 & 7;
                                                va(m2, 2280, o2 + 736 | 0) | 0;
                                              }
                                              m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                              c[2784 + ((n2 & 7) << 2) >> 2] = m2 << 8 & 65280 | m2 >>> 8 & 255 | m2 >>> 16 << 24 | m2 >>> 24 << 16;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            default:
                                              break q;
                                          }
                                          else {
                                            if (b2 << 16 >> 16 < 16768) {
                                              switch (b2 << 16 >> 16) {
                                                case -17728:
                                                  break;
                                                default:
                                                  break q;
                                              }
                                              if (a[3440] | 0) {
                                                m2 = c[160] | 0;
                                                c[o2 + 744 >> 2] = n2 & 7;
                                                c[o2 + 744 + 4 >> 2] = n2 >>> 3 & 7;
                                                va(m2, 2295, o2 + 744 | 0) | 0;
                                              }
                                              m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                              c[2784 + ((n2 & 7) << 2) >> 2] = (m2 & 128 | 0) == 0 ? m2 << 8 & 65280 | m2 >>> 8 & 255 : m2 << 8 & 65280 | m2 >>> 8 & 255 | -65536;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            switch (b2 << 16 >> 16) {
                                              case 16832:
                                                break;
                                              case 16768: {
                                                if (a[3440] | 0) {
                                                  m2 = c[160] | 0;
                                                  c[o2 + 760 >> 2] = n2 & 7;
                                                  c[o2 + 760 + 4 >> 2] = n2 >>> 3 & 7;
                                                  va(m2, 2324, o2 + 760 | 0) | 0;
                                                }
                                                d2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                                                e2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                                m2 = c[718] | 0;
                                                c[2784 + ((n2 & 7) << 2) >> 2] = d2 - e2 + -1 + (m2 >>> 29 & 1);
                                                b2 = (d2 - e2 + -1 + (m2 >>> 29 & 1) | 0) < 0 ? m2 | -2147483648 : m2 & 2147483647;
                                                b2 = (d2 - e2 + -1 + (m2 >>> 29 & 1) | 0) == 0 ? b2 | 1073741824 : b2 & -1073741825;
                                                c[718] = b2;
                                                if (!(b2 & 536870912)) {
                                                  m2 = (~e2 >>> 31) + (d2 >>> 31) + (((~e2 & 2147483647) + (d2 & 2147483647) | 0) >>> 31) | 0;
                                                  n2 = (m2 & 2 | 0) == 0 ? b2 & -536870913 : b2 | 536870912;
                                                  c[718] = (((~e2 & 2147483647) + (d2 & 2147483647) | 0) >>> 31 | 0) == (m2 >>> 1 & 1 | 0) ? n2 & -268435457 : n2 | 268435456;
                                                  n2 = 0;
                                                  N = o2;
                                                  return n2 | 0;
                                                } else {
                                                  m2 = (~e2 >>> 31) + (d2 >>> 31) + (((~e2 & 2147483647) + (d2 & 2147483647) + 1 | 0) >>> 31) | 0;
                                                  n2 = (m2 & 2 | 0) == 0 ? b2 & -536870913 : b2 | 536870912;
                                                  c[718] = (((~e2 & 2147483647) + (d2 & 2147483647) + 1 | 0) >>> 31 | 0) == (m2 >>> 1 & 1 | 0) ? n2 & -268435457 : n2 | 268435456;
                                                  n2 = 0;
                                                  N = o2;
                                                  return n2 | 0;
                                                }
                                              }
                                              default:
                                                break q;
                                            }
                                            if (a[3440] | 0) {
                                              m2 = c[160] | 0;
                                              c[o2 + 752 >> 2] = n2 & 7;
                                              c[o2 + 752 + 4 >> 2] = n2 >>> 3 & 7;
                                              va(m2, 2310, o2 + 752 | 0) | 0;
                                            }
                                            b2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                                            d2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                            do
                                              if (d2 & 255) if (!(d2 & 31)) {
                                                d2 = c[718] | 0;
                                                d2 = (b2 | 0) > -1 ? d2 & -536870913 : d2 | 536870912;
                                                c[718] = d2;
                                                break;
                                              } else {
                                                m2 = c[718] | 0;
                                                m2 = (1 << (d2 & 31) + -1 & b2 | 0) == 0 ? m2 & -536870913 : m2 | 536870912;
                                                c[718] = m2;
                                                b2 = b2 << 32 - (d2 & 31) | b2 >>> (d2 & 31);
                                                d2 = m2;
                                                break;
                                              }
                                              else d2 = c[718] | 0;
                                            while (0);
                                            c[2784 + ((n2 & 7) << 2) >> 2] = b2;
                                            n2 = (b2 | 0) < 0 ? d2 | -2147483648 : d2 & 2147483647;
                                            c[718] = (b2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                                            n2 = 0;
                                            N = o2;
                                            return n2 | 0;
                                          }
                                        while (0);
                                        if ((n2 & 65527 | 0) == 46672) {
                                          oa(2337, 23, 1, c[160] | 0) | 0;
                                          n2 = 1;
                                          N = o2;
                                          return n2 | 0;
                                        }
                                        r: do
                                          if (d2 << 16 >> 16 < 24576) {
                                            switch (d2 << 16 >> 16) {
                                              case -16384:
                                                break;
                                              default:
                                                break r;
                                            }
                                            if (a[3440] | 0) {
                                              d2 = c[160] | 0;
                                              c[o2 + 768 >> 2] = n2 >>> 8 & 7;
                                              va(d2, 2361, o2 + 768 | 0) | 0;
                                              if (!(n2 & 1)) b2 = 0;
                                              else {
                                                c[o2 + 776 >> 2] = 0;
                                                va(d2, 1757, o2 + 776 | 0) | 0;
                                                b2 = 1;
                                              }
                                              if (n2 & 2) {
                                                if (b2 | 0) Na(44, d2) | 0;
                                                c[o2 + 1e3 >> 2] = 1;
                                                va(d2, 1757, o2 + 1e3 | 0) | 0;
                                                b2 = b2 + 1 | 0;
                                              }
                                              if (n2 & 4) {
                                                if (b2 | 0) Na(44, d2) | 0;
                                                c[o2 + 1008 >> 2] = 2;
                                                va(d2, 1757, o2 + 1008 | 0) | 0;
                                                b2 = b2 + 1 | 0;
                                              }
                                              if (n2 & 8) {
                                                if (b2 | 0) Na(44, d2) | 0;
                                                c[o2 + 1016 >> 2] = 3;
                                                va(d2, 1757, o2 + 1016 | 0) | 0;
                                                b2 = b2 + 1 | 0;
                                              }
                                              if (n2 & 16) {
                                                if (b2 | 0) Na(44, d2) | 0;
                                                c[o2 + 1024 >> 2] = 4;
                                                va(d2, 1757, o2 + 1024 | 0) | 0;
                                                b2 = b2 + 1 | 0;
                                              }
                                              if (n2 & 32) {
                                                if (b2 | 0) Na(44, d2) | 0;
                                                c[o2 + 1032 >> 2] = 5;
                                                va(d2, 1757, o2 + 1032 | 0) | 0;
                                                b2 = b2 + 1 | 0;
                                              }
                                              if (n2 & 64) {
                                                if (b2 | 0) Na(44, d2) | 0;
                                                c[o2 + 1040 >> 2] = 6;
                                                va(d2, 1757, o2 + 1040 | 0) | 0;
                                                b2 = b2 + 1 | 0;
                                              }
                                              if (n2 & 128 | 0) {
                                                if (b2 | 0) Na(44, d2) | 0;
                                                c[o2 + 1048 >> 2] = 7;
                                                va(d2, 1757, o2 + 1048 | 0) | 0;
                                              }
                                              oa(1761, 2, 1, d2) | 0;
                                            }
                                            e2 = 1;
                                            f2 = 0;
                                            b2 = c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] | 0;
                                            while (1) {
                                              if (e2 & n2) {
                                                d2 = c[2784 + (f2 << 2) >> 2] | 0;
                                                s: do
                                                  if ((b2 & -268435456 | 0) == -536870912) {
                                                    m2 = b2 + 536813552 | 0;
                                                    switch (m2 >>> 2 | m2 << 30 | 0) {
                                                      case 0: {
                                                        m2 = c[714] | 0;
                                                        c[714] = d2 & 65543;
                                                        if ((d2 & 1 | 0) == 0 | (m2 & 1 | 0) != 0) break s;
                                                        c[716] = c[715];
                                                        break s;
                                                      }
                                                      case 1: {
                                                        c[715] = d2 & 16777215;
                                                        break s;
                                                      }
                                                      case 2: {
                                                        c[716] = d2 & 16777215;
                                                        break s;
                                                      }
                                                      case 3:
                                                        break s;
                                                      default:
                                                        break s;
                                                    }
                                                  } else B(2, b2 | 0, d2 | 0) | 0;
                                                while (0);
                                                b2 = b2 + 4 | 0;
                                              }
                                              f2 = f2 + 1 | 0;
                                              if ((f2 | 0) == 8) break;
                                              else e2 = e2 << 1 & 254;
                                            }
                                            c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] = b2;
                                            n2 = 0;
                                            N = o2;
                                            return n2 | 0;
                                          } else {
                                            switch (d2 << 16 >> 16) {
                                              case 24576:
                                                break;
                                              default:
                                                break r;
                                            }
                                            if (a[3440] | 0) {
                                              m2 = c[160] | 0;
                                              c[o2 + 784 >> 2] = n2 & 7;
                                              c[o2 + 784 + 4 >> 2] = n2 >>> 3 & 7;
                                              c[o2 + 784 + 8 >> 2] = n2 >>> 4 & 124;
                                              va(m2, 2374, o2 + 784 | 0) | 0;
                                            }
                                            d2 = (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) + (n2 >>> 4 & 124) | 0;
                                            b2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                                            if ((d2 & -268435456 | 0) != -536870912) {
                                              B(2, d2 | 0, b2 | 0) | 0;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            switch ((d2 + 536813552 | 0) >>> 2 | d2 + 536813552 << 30 | 0) {
                                              case 0: {
                                                n2 = c[714] | 0;
                                                c[714] = b2 & 65543;
                                                if ((b2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) {
                                                  n2 = 0;
                                                  N = o2;
                                                  return n2 | 0;
                                                }
                                                c[716] = c[715];
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                              case 1: {
                                                c[715] = b2 & 16777215;
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                              case 2: {
                                                c[716] = b2 & 16777215;
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                              case 3: {
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                              default: {
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                            }
                                          }
                                        while (0);
                                        if ((n2 & 65024 | 0) == 20480) {
                                          if (a[3440] | 0) {
                                            m2 = c[160] | 0;
                                            c[o2 + 800 >> 2] = n2 & 7;
                                            c[o2 + 800 + 4 >> 2] = n2 >>> 3 & 7;
                                            c[o2 + 800 + 8 >> 2] = n2 >>> 6 & 7;
                                            va(m2, 2395, o2 + 800 | 0) | 0;
                                          }
                                          d2 = (c[2784 + ((n2 >>> 6 & 7) << 2) >> 2] | 0) + (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) | 0;
                                          b2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                                          if ((d2 & -268435456 | 0) != -536870912) {
                                            B(2, d2 | 0, b2 | 0) | 0;
                                            n2 = 0;
                                            N = o2;
                                            return n2 | 0;
                                          }
                                          switch ((d2 + 536813552 | 0) >>> 2 | d2 + 536813552 << 30 | 0) {
                                            case 0: {
                                              n2 = c[714] | 0;
                                              c[714] = b2 & 65543;
                                              if ((b2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) {
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                              c[716] = c[715];
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            case 1: {
                                              c[715] = b2 & 16777215;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            case 2: {
                                              c[716] = b2 & 16777215;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            case 3: {
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            default: {
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                          }
                                        }
                                        t: do
                                          if (d2 << 16 >> 16 < 28672) {
                                            switch (d2 << 16 >> 16) {
                                              case -28672:
                                                break;
                                              default:
                                                break t;
                                            }
                                            if (a[3440] | 0) {
                                              m2 = c[160] | 0;
                                              c[o2 + 816 >> 2] = n2 >>> 8 & 7;
                                              c[o2 + 816 + 4 >> 2] = n2 << 2 & 1020;
                                              va(m2, 2414, o2 + 816 | 0) | 0;
                                            }
                                            d2 = (c[709] | 0) + (n2 << 2 & 1020) | 0;
                                            b2 = c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] | 0;
                                            if ((d2 & -268435456 | 0) != -536870912) {
                                              B(2, d2 | 0, b2 | 0) | 0;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            switch ((d2 + 536813552 | 0) >>> 2 | d2 + 536813552 << 30 | 0) {
                                              case 0: {
                                                n2 = c[714] | 0;
                                                c[714] = b2 & 65543;
                                                if ((b2 & 1 | 0) == 0 | (n2 & 1 | 0) != 0) {
                                                  n2 = 0;
                                                  N = o2;
                                                  return n2 | 0;
                                                }
                                                c[716] = c[715];
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                              case 1: {
                                                c[715] = b2 & 16777215;
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                              case 2: {
                                                c[716] = b2 & 16777215;
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                              case 3: {
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                              default: {
                                                n2 = 0;
                                                N = o2;
                                                return n2 | 0;
                                              }
                                            }
                                          } else {
                                            switch (d2 << 16 >> 16) {
                                              case 28672:
                                                break;
                                              default:
                                                break t;
                                            }
                                            if (a[3440] | 0) {
                                              m2 = c[160] | 0;
                                              c[o2 + 824 >> 2] = n2 & 7;
                                              c[o2 + 824 + 4 >> 2] = n2 >>> 3 & 7;
                                              c[o2 + 824 + 8 >> 2] = n2 >>> 6 & 31;
                                              va(m2, 2434, o2 + 824 | 0) | 0;
                                            }
                                            e2 = (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) + (n2 >>> 6 & 31) | 0;
                                            b2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                                            d2 = A(3, e2 & -2 | 0) | 0;
                                            if (!(e2 & 1)) b2 = d2 & 65280 | b2 & 255;
                                            else b2 = d2 & 255 | b2 << 8;
                                            B(5, e2 & -2 | 0, b2 & 65535 | 0) | 0;
                                            n2 = 0;
                                            N = o2;
                                            return n2 | 0;
                                          }
                                        while (0);
                                        if ((n2 & 65024 | 0) == 21504) {
                                          if (a[3440] | 0) {
                                            m2 = c[160] | 0;
                                            c[o2 + 840 >> 2] = n2 & 7;
                                            c[o2 + 840 + 4 >> 2] = n2 >>> 3 & 7;
                                            c[o2 + 840 + 8 >> 2] = n2 >>> 6 & 7;
                                            va(m2, 2456, o2 + 840 | 0) | 0;
                                          }
                                          e2 = (c[2784 + ((n2 >>> 6 & 7) << 2) >> 2] | 0) + (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) | 0;
                                          b2 = c[2784 + ((n2 & 7) << 2) >> 2] | 0;
                                          d2 = A(3, e2 & -2 | 0) | 0;
                                          if (!(e2 & 1)) b2 = d2 & 65280 | b2 & 255;
                                          else b2 = d2 & 255 | b2 << 8;
                                          B(5, e2 & -2 | 0, b2 & 65535 | 0) | 0;
                                          n2 = 0;
                                          N = o2;
                                          return n2 | 0;
                                        }
                                        if ((n2 & 63488 | 0) == 32768) {
                                          if (a[3440] | 0) {
                                            m2 = c[160] | 0;
                                            c[o2 + 856 >> 2] = n2 & 7;
                                            c[o2 + 856 + 4 >> 2] = n2 >>> 3 & 7;
                                            c[o2 + 856 + 8 >> 2] = n2 >>> 5 & 62;
                                            va(m2, 2476, o2 + 856 | 0) | 0;
                                          }
                                          B(5, (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) + (n2 >>> 5 & 62) | 0, c[2784 + ((n2 & 7) << 2) >> 2] & 65535 | 0) | 0;
                                          n2 = 0;
                                          N = o2;
                                          return n2 | 0;
                                        }
                                        u: do
                                          if ((n2 & 65024) << 16 >> 16 < 20992) {
                                            switch ((n2 & 65024) << 16 >> 16) {
                                              case 7680:
                                                break;
                                              default:
                                                break u;
                                            }
                                            if (a[3440] | 0) {
                                              m2 = c[160] | 0;
                                              c[o2 + 888 >> 2] = n2 & 7;
                                              c[o2 + 888 + 4 >> 2] = n2 >>> 3 & 7;
                                              c[o2 + 888 + 8 >> 2] = n2 >>> 6 & 7;
                                              va(m2, 2518, o2 + 888 | 0) | 0;
                                            }
                                            k2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                            c[2784 + ((n2 & 7) << 2) >> 2] = k2 - (n2 >>> 6 & 7);
                                            m2 = c[718] | 0;
                                            m2 = (k2 - (n2 >>> 6 & 7) | 0) < 0 ? m2 | -2147483648 : m2 & 2147483647;
                                            m2 = (k2 - (n2 >>> 6 & 7) | 0) == 0 ? m2 | 1073741824 : m2 & -1073741825;
                                            l2 = (k2 >>> 31) + 1 + ((-2147483648 - (n2 >>> 6 & 7) + (k2 & 2147483647) | 0) >>> 31) | 0;
                                            m2 = (l2 & 2 | 0) == 0 ? m2 & -536870913 : m2 | 536870912;
                                            c[718] = ((-2147483648 - (n2 >>> 6 & 7) + (k2 & 2147483647) | 0) >>> 31 | 0) == (l2 >>> 1 & 1 | 0) ? m2 & -268435457 : m2 | 268435456;
                                            n2 = 0;
                                            N = o2;
                                            return n2 | 0;
                                          } else {
                                            switch ((n2 & 65024) << 16 >> 16) {
                                              case 20992:
                                                break;
                                              default:
                                                break u;
                                            }
                                            if (a[3440] | 0) {
                                              m2 = c[160] | 0;
                                              c[o2 + 872 >> 2] = n2 & 7;
                                              c[o2 + 872 + 4 >> 2] = n2 >>> 3 & 7;
                                              c[o2 + 872 + 8 >> 2] = n2 >>> 6 & 7;
                                              va(m2, 2498, o2 + 872 | 0) | 0;
                                            }
                                            B(5, (c[2784 + ((n2 >>> 6 & 7) << 2) >> 2] | 0) + (c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0) | 0, c[2784 + ((n2 & 7) << 2) >> 2] & 65535 | 0) | 0;
                                            n2 = 0;
                                            N = o2;
                                            return n2 | 0;
                                          }
                                        while (0);
                                        if ((n2 & 63488 | 0) == 14336) {
                                          if (a[3440] | 0) {
                                            m2 = c[160] | 0;
                                            c[o2 + 904 >> 2] = n2 >>> 8 & 7;
                                            c[o2 + 904 + 4 >> 2] = n2 & 255;
                                            va(m2, 2538, o2 + 904 | 0) | 0;
                                          }
                                          k2 = c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] | 0;
                                          c[2784 + ((n2 >>> 8 & 7) << 2) >> 2] = k2 - (n2 & 255);
                                          m2 = c[718] | 0;
                                          m2 = (k2 - (n2 & 255) | 0) < 0 ? m2 | -2147483648 : m2 & 2147483647;
                                          m2 = (k2 - (n2 & 255) | 0) == 0 ? m2 | 1073741824 : m2 & -1073741825;
                                          l2 = (k2 >>> 31) + 1 + ((-2147483648 - (n2 & 255) + (k2 & 2147483647) | 0) >>> 31) | 0;
                                          m2 = (l2 & 2 | 0) == 0 ? m2 & -536870913 : m2 | 536870912;
                                          c[718] = ((-2147483648 - (n2 & 255) + (k2 & 2147483647) | 0) >>> 31 | 0) == (l2 >>> 1 & 1 | 0) ? m2 & -268435457 : m2 | 268435456;
                                          n2 = 0;
                                          N = o2;
                                          return n2 | 0;
                                        }
                                        if ((n2 & 65024 | 0) == 6656) {
                                          if (a[3440] | 0) {
                                            m2 = c[160] | 0;
                                            c[o2 + 912 >> 2] = n2 & 7;
                                            c[o2 + 912 + 4 >> 2] = n2 >>> 3 & 7;
                                            c[o2 + 912 + 8 >> 2] = n2 >>> 6 & 7;
                                            va(m2, 2556, o2 + 912 | 0) | 0;
                                          }
                                          k2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                          l2 = c[2784 + ((n2 >>> 6 & 7) << 2) >> 2] | 0;
                                          c[2784 + ((n2 & 7) << 2) >> 2] = k2 - l2;
                                          n2 = c[718] | 0;
                                          n2 = (k2 - l2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                                          n2 = (k2 - l2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                                          m2 = (~l2 >>> 31) + (k2 >>> 31) + (((k2 & 2147483647) + 1 + (~l2 & 2147483647) | 0) >>> 31) | 0;
                                          n2 = (m2 & 2 | 0) == 0 ? n2 & -536870913 : n2 | 536870912;
                                          c[718] = (((k2 & 2147483647) + 1 + (~l2 & 2147483647) | 0) >>> 31 | 0) == (m2 >>> 1 & 1 | 0) ? n2 & -268435457 : n2 | 268435456;
                                          n2 = 0;
                                          N = o2;
                                          return n2 | 0;
                                        }
                                        if ((n2 & 65408 | 0) == 45184) {
                                          if (a[3440] | 0) {
                                            m2 = c[160] | 0;
                                            c[o2 + 928 >> 2] = n2 << 2 & 508;
                                            va(m2, 2574, o2 + 928 | 0) | 0;
                                          }
                                          c[709] = (c[709] | 0) - (n2 << 2 & 508);
                                          n2 = 0;
                                          N = o2;
                                          return n2 | 0;
                                        }
                                        if ((n2 & 65280 | 0) == 57088) {
                                          if (a[3440] | 0) {
                                            m2 = c[160] | 0;
                                            c[o2 + 936 >> 2] = n2 & 255;
                                            va(m2, 2590, o2 + 936 | 0) | 0;
                                          }
                                          if ((n2 & 255 | 0) == 204) {
                                            c[696] = c[718];
                                            n2 = 0;
                                            N = o2;
                                            return n2 | 0;
                                          } else {
                                            m2 = c[160] | 0;
                                            c[o2 + 944 >> 2] = n2 & 255;
                                            va(m2, 2602, o2 + 944 | 0) | 0;
                                            n2 = 1;
                                            N = o2;
                                            return n2 | 0;
                                          }
                                        }
                                        v: do
                                          if (b2 << 16 >> 16 >= -19840) {
                                            if (b2 << 16 >> 16 < -19776) {
                                              switch (b2 << 16 >> 16) {
                                                case -19840:
                                                  break;
                                                default:
                                                  break v;
                                              }
                                              if (a[3440] | 0) {
                                                m2 = c[160] | 0;
                                                c[o2 + 984 >> 2] = n2 & 7;
                                                c[o2 + 984 + 4 >> 2] = n2 >>> 3 & 7;
                                                va(m2, 2671, o2 + 984 | 0) | 0;
                                              }
                                              c[2784 + ((n2 & 7) << 2) >> 2] = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] & 65535;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            if (b2 << 16 >> 16 < 16896) {
                                              switch (b2 << 16 >> 16) {
                                                case -19776:
                                                  break;
                                                default:
                                                  break v;
                                              }
                                              if (a[3440] | 0) {
                                                m2 = c[160] | 0;
                                                c[o2 + 976 >> 2] = n2 & 7;
                                                c[o2 + 976 + 4 >> 2] = n2 >>> 3 & 7;
                                                va(m2, 2657, o2 + 976 | 0) | 0;
                                              }
                                              c[2784 + ((n2 & 7) << 2) >> 2] = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] & 255;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            } else {
                                              switch (b2 << 16 >> 16) {
                                                case 16896:
                                                  break;
                                                default:
                                                  break v;
                                              }
                                              if (a[3440] | 0) {
                                                m2 = c[160] | 0;
                                                c[o2 + 968 >> 2] = n2 & 7;
                                                c[o2 + 968 + 4 >> 2] = n2 >>> 3 & 7;
                                                va(m2, 2644, o2 + 968 | 0) | 0;
                                              }
                                              m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] & c[2784 + ((n2 & 7) << 2) >> 2];
                                              n2 = c[718] | 0;
                                              n2 = (m2 | 0) < 0 ? n2 | -2147483648 : n2 & 2147483647;
                                              c[718] = (m2 | 0) == 0 ? n2 | 1073741824 : n2 & -1073741825;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                          } else switch (b2 << 16 >> 16) {
                                            case -19904: {
                                              if (a[3440] | 0) {
                                                m2 = c[160] | 0;
                                                c[o2 + 952 >> 2] = n2 & 7;
                                                c[o2 + 952 + 4 >> 2] = n2 >>> 3 & 7;
                                                va(m2, 2616, o2 + 952 | 0) | 0;
                                              }
                                              m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                              c[2784 + ((n2 & 7) << 2) >> 2] = (m2 & 128 | 0) == 0 ? m2 & 255 : m2 | -256;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            case -19968: {
                                              if (a[3440] | 0) {
                                                m2 = c[160] | 0;
                                                c[o2 + 960 >> 2] = n2 & 7;
                                                c[o2 + 960 + 4 >> 2] = n2 >>> 3 & 7;
                                                va(m2, 2630, o2 + 960 | 0) | 0;
                                              }
                                              m2 = c[2784 + ((n2 >>> 3 & 7) << 2) >> 2] | 0;
                                              c[2784 + ((n2 & 7) << 2) >> 2] = (m2 & 32768 | 0) == 0 ? m2 & 65535 : m2 | -65536;
                                              n2 = 0;
                                              N = o2;
                                              return n2 | 0;
                                            }
                                            default:
                                              break v;
                                          }
                                        while (0);
                                        m2 = c[160] | 0;
                                        c[o2 + 992 >> 2] = g2;
                                        c[o2 + 992 + 4 >> 2] = n2;
                                        va(m2, 2685, o2 + 992 | 0) | 0;
                                        n2 = 1;
                                        N = o2;
                                        return n2 | 0;
                                      }
                                    }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                return 0;
              }
              function ga(a2) {
                a2 = a2 | 0;
                var b2 = 0;
                b2 = N;
                N = N + 16 | 0;
                c[b2 >> 2] = la(c[a2 + 60 >> 2] | 0) | 0;
                a2 = ja(y(6, b2 | 0) | 0) | 0;
                N = b2;
                return a2 | 0;
              }
              function ha(a2, b2, d2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                d2 = d2 | 0;
                var e2 = 0, f2 = 0, g2 = 0, h2 = 0, i2 = 0, j2 = 0, k2 = 0;
                h2 = N;
                N = N + 32 | 0;
                g2 = c[a2 + 28 >> 2] | 0;
                c[h2 >> 2] = g2;
                g2 = (c[a2 + 20 >> 2] | 0) - g2 | 0;
                c[h2 + 4 >> 2] = g2;
                c[h2 + 8 >> 2] = b2;
                c[h2 + 12 >> 2] = d2;
                f2 = 2;
                b2 = g2 + d2 | 0;
                g2 = h2;
                while (1) {
                  if (!((z(c[a2 + 60 >> 2] | 0, g2 | 0, f2 | 0, h2 + 16 | 0) | 0) << 16 >> 16)) e2 = c[h2 + 16 >> 2] | 0;
                  else {
                    c[h2 + 16 >> 2] = -1;
                    e2 = -1;
                  }
                  if ((b2 | 0) == (e2 | 0)) {
                    b2 = 6;
                    break;
                  }
                  if ((e2 | 0) < 0) {
                    b2 = 8;
                    break;
                  }
                  k2 = c[g2 + 4 >> 2] | 0;
                  j2 = e2 >>> 0 > k2 >>> 0;
                  i2 = j2 ? g2 + 8 | 0 : g2;
                  k2 = e2 - (j2 ? k2 : 0) | 0;
                  c[i2 >> 2] = (c[i2 >> 2] | 0) + k2;
                  c[i2 + 4 >> 2] = (c[i2 + 4 >> 2] | 0) - k2;
                  f2 = f2 + (j2 << 31 >> 31) | 0;
                  b2 = b2 - e2 | 0;
                  g2 = i2;
                }
                if ((b2 | 0) == 6) {
                  k2 = c[a2 + 44 >> 2] | 0;
                  c[a2 + 16 >> 2] = k2 + (c[a2 + 48 >> 2] | 0);
                  c[a2 + 28 >> 2] = k2;
                  c[a2 + 20 >> 2] = k2;
                } else if ((b2 | 0) == 8) {
                  c[a2 + 16 >> 2] = 0;
                  c[a2 + 28 >> 2] = 0;
                  c[a2 + 20 >> 2] = 0;
                  c[a2 >> 2] = c[a2 >> 2] | 32;
                  if ((f2 | 0) == 2) d2 = 0;
                  else d2 = d2 - (c[g2 + 4 >> 2] | 0) | 0;
                }
                N = h2;
                return d2 | 0;
              }
              function ia(a2, b2, d2, e2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                var f2 = 0;
                f2 = N;
                N = N + 32 | 0;
                c[f2 + 8 >> 2] = c[a2 + 60 >> 2];
                c[f2 + 8 + 4 >> 2] = d2;
                c[f2 + 8 + 8 >> 2] = b2;
                c[f2 + 8 + 12 >> 2] = f2;
                c[f2 + 8 + 16 >> 2] = e2;
                if ((ja(x(140, f2 + 8 | 0) | 0) | 0) < 0) {
                  c[f2 >> 2] = -1;
                  c[f2 + 4 >> 2] = -1;
                  a2 = -1;
                  b2 = -1;
                } else {
                  a2 = c[f2 + 4 >> 2] | 0;
                  b2 = c[f2 >> 2] | 0;
                }
                u(a2 | 0);
                N = f2;
                return b2 | 0;
              }
              function ja(a2) {
                a2 = a2 | 0;
                if (a2 >>> 0 > 4294963200) {
                  c[(ka() | 0) >> 2] = 0 - a2;
                  a2 = -1;
                }
                return a2 | 0;
              }
              function ka() {
                return 2940;
              }
              function la(a2) {
                a2 = a2 | 0;
                return a2 | 0;
              }
              function ma(a2) {
                a2 = a2 | 0;
                return (a2 + -48 | 0) >>> 0 < 10 | 0;
              }
              function na() {
                return 644;
              }
              function oa(a2, b2, d2, e2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                var f2 = 0, g2 = 0;
                f2 = r(d2, b2) | 0;
                d2 = (b2 | 0) == 0 ? 0 : d2;
                if ((c[e2 + 76 >> 2] | 0) > -1) {
                  g2 = (qa(e2) | 0) == 0;
                  a2 = ta(a2, f2, e2) | 0;
                  if (!g2) pa(e2);
                } else a2 = ta(a2, f2, e2) | 0;
                if ((a2 | 0) != (f2 | 0)) d2 = (a2 >>> 0) / (b2 >>> 0) | 0;
                return d2 | 0;
              }
              function pa(a2) {
                a2 = a2 | 0;
                return;
              }
              function qa(a2) {
                a2 = a2 | 0;
                return 1;
              }
              function ra(b2, e2) {
                b2 = b2 | 0;
                e2 = e2 | 0;
                var f2 = 0, g2 = 0, h2 = 0, i2 = 0;
                i2 = N;
                N = N + 16 | 0;
                a[i2 >> 0] = e2;
                f2 = c[b2 + 16 >> 2] | 0;
                if (!f2) if (!(sa(b2) | 0)) {
                  g2 = c[b2 + 16 >> 2] | 0;
                  h2 = 4;
                } else f2 = -1;
                else {
                  g2 = f2;
                  h2 = 4;
                }
                do
                  if ((h2 | 0) == 4) {
                    f2 = c[b2 + 20 >> 2] | 0;
                    if (f2 >>> 0 < g2 >>> 0 ? (e2 & 255 | 0) != (a[b2 + 75 >> 0] | 0) : 0) {
                      c[b2 + 20 >> 2] = f2 + 1;
                      a[f2 >> 0] = e2;
                      f2 = e2 & 255;
                      break;
                    }
                    if ((S[c[b2 + 36 >> 2] & 1](b2, i2, 1) | 0) == 1) f2 = d[i2 >> 0] | 0;
                    else f2 = -1;
                  }
                while (0);
                N = i2;
                return f2 | 0;
              }
              function sa(b2) {
                b2 = b2 | 0;
                var d2 = 0;
                d2 = a[b2 + 74 >> 0] | 0;
                a[b2 + 74 >> 0] = d2 + 255 | d2;
                d2 = c[b2 >> 2] | 0;
                if (!(d2 & 8)) {
                  c[b2 + 8 >> 2] = 0;
                  c[b2 + 4 >> 2] = 0;
                  d2 = c[b2 + 44 >> 2] | 0;
                  c[b2 + 28 >> 2] = d2;
                  c[b2 + 20 >> 2] = d2;
                  c[b2 + 16 >> 2] = d2 + (c[b2 + 48 >> 2] | 0);
                  b2 = 0;
                } else {
                  c[b2 >> 2] = d2 | 32;
                  b2 = -1;
                }
                return b2 | 0;
              }
              function ta(b2, d2, e2) {
                b2 = b2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                var f2 = 0, g2 = 0, h2 = 0, i2 = 0;
                f2 = c[e2 + 16 >> 2] | 0;
                if (!f2) if (!(sa(e2) | 0)) {
                  g2 = c[e2 + 16 >> 2] | 0;
                  h2 = 5;
                } else f2 = 0;
                else {
                  g2 = f2;
                  h2 = 5;
                }
                a: do
                  if ((h2 | 0) == 5) {
                    f2 = c[e2 + 20 >> 2] | 0;
                    if ((g2 - f2 | 0) >>> 0 < d2 >>> 0) {
                      f2 = S[c[e2 + 36 >> 2] & 1](e2, b2, d2) | 0;
                      break;
                    }
                    b: do
                      if ((a[e2 + 75 >> 0] | 0) < 0 | (d2 | 0) == 0) {
                        i2 = 0;
                        g2 = b2;
                      } else {
                        h2 = d2;
                        while (1) {
                          g2 = h2 + -1 | 0;
                          if ((a[b2 + g2 >> 0] | 0) == 10) break;
                          if (!g2) {
                            i2 = 0;
                            g2 = b2;
                            break b;
                          } else h2 = g2;
                        }
                        f2 = S[c[e2 + 36 >> 2] & 1](e2, b2, h2) | 0;
                        if (f2 >>> 0 < h2 >>> 0) break a;
                        i2 = h2;
                        g2 = b2 + h2 | 0;
                        d2 = d2 - h2 | 0;
                        f2 = c[e2 + 20 >> 2] | 0;
                      }
                    while (0);
                    _a(f2 | 0, g2 | 0, d2 | 0) | 0;
                    c[e2 + 20 >> 2] = (c[e2 + 20 >> 2] | 0) + d2;
                    f2 = i2 + d2 | 0;
                  }
                while (0);
                return f2 | 0;
              }
              function ua(b2, d2, e2) {
                b2 = b2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                var f2 = 0, g2 = 0, h2 = 0;
                a: do
                  if ((e2 | 0) != 0 & (b2 & 3 | 0) != 0) {
                    f2 = e2;
                    while (1) {
                      if ((a[b2 >> 0] | 0) == (d2 & 255) << 24 >> 24) {
                        g2 = 6;
                        break a;
                      }
                      b2 = b2 + 1 | 0;
                      e2 = f2 + -1 | 0;
                      if ((e2 | 0) != 0 & (b2 & 3 | 0) != 0) f2 = e2;
                      else {
                        f2 = e2;
                        e2 = (e2 | 0) != 0;
                        g2 = 5;
                        break;
                      }
                    }
                  } else {
                    f2 = e2;
                    e2 = (e2 | 0) != 0;
                    g2 = 5;
                  }
                while (0);
                if ((g2 | 0) == 5) if (e2) g2 = 6;
                else g2 = 16;
                b: do
                  if ((g2 | 0) == 6) {
                    if ((a[b2 >> 0] | 0) == (d2 & 255) << 24 >> 24) if (!f2) {
                      g2 = 16;
                      break;
                    } else break;
                    e2 = r(d2 & 255, 16843009) | 0;
                    c: do
                      if (f2 >>> 0 > 3) while (1) {
                        h2 = c[b2 >> 2] ^ e2;
                        if ((h2 & -2139062144 ^ -2139062144) & h2 + -16843009 | 0) break c;
                        b2 = b2 + 4 | 0;
                        f2 = f2 + -4 | 0;
                        if (f2 >>> 0 <= 3) {
                          g2 = 11;
                          break;
                        }
                      }
                      else g2 = 11;
                    while (0);
                    if ((g2 | 0) == 11) {
                      if (!f2) {
                        g2 = 16;
                        break;
                      }
                    }
                    while (1) {
                      if ((a[b2 >> 0] | 0) == (d2 & 255) << 24 >> 24) break b;
                      f2 = f2 + -1 | 0;
                      if (!f2) {
                        g2 = 16;
                        break;
                      } else b2 = b2 + 1 | 0;
                    }
                  }
                while (0);
                if ((g2 | 0) == 16) b2 = 0;
                return b2 | 0;
              }
              function va(a2, b2, d2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                d2 = d2 | 0;
                var e2 = 0;
                e2 = N;
                N = N + 16 | 0;
                c[e2 >> 2] = d2;
                d2 = wa(a2, b2, e2) | 0;
                N = e2;
                return d2 | 0;
              }
              function wa(a2, b2, c2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                return za(a2, b2, c2, 1, 1) | 0;
              }
              function xa(b2, e2, f2, g2, h2, i2) {
                b2 = b2 | 0;
                e2 = +e2;
                f2 = f2 | 0;
                g2 = g2 | 0;
                h2 = h2 | 0;
                i2 = i2 | 0;
                var j2 = 0, k2 = 0, l2 = 0, m2 = 0, n2 = 0, o2 = 0, p2 = 0, q2 = 0, s2 = 0, t2 = 0, u2 = 0, w2 = 0, x2 = 0, y2 = 0, z2 = 0, A2 = 0, B2 = 0;
                B2 = N;
                N = N + 560 | 0;
                c[B2 + 536 >> 2] = 0;
                A2 = B2 + 540 + 12 | 0;
                La(e2) | 0;
                j2 = v() | 0;
                if ((j2 | 0) < 0) {
                  La(-e2) | 0;
                  e2 = -e2;
                  z2 = 1;
                  x2 = 2737;
                  j2 = v() | 0;
                } else {
                  z2 = (h2 & 2049 | 0) != 0 & 1;
                  x2 = (h2 & 2048 | 0) == 0 ? (h2 & 1 | 0) == 0 ? 2738 : 2743 : 2740;
                }
                do
                  if (true & (j2 & 2146435072 | 0) == 2146435072) {
                    j2 = z2 + 3 | 0;
                    Ha(b2, 32, f2, j2, h2 & -65537);
                    Ba(b2, x2, z2);
                    Ba(b2, e2 != e2 | false ? i2 & 32 | 0 ? 2764 : 2768 : i2 & 32 | 0 ? 2756 : 2760, 3);
                    Ha(b2, 32, f2, j2, h2 ^ 8192);
                  } else {
                    n2 = +Ma(e2, B2 + 536 | 0) * 2;
                    if (n2 != 0) c[B2 + 536 >> 2] = (c[B2 + 536 >> 2] | 0) + -1;
                    if ((i2 | 32 | 0) == 97) {
                      p2 = (i2 & 32 | 0) == 0 ? x2 : x2 + 9 | 0;
                      o2 = z2 | 2;
                      do
                        if (!(g2 >>> 0 > 11 | (12 - g2 | 0) == 0)) {
                          e2 = 8;
                          j2 = 12 - g2 | 0;
                          do {
                            j2 = j2 + -1 | 0;
                            e2 = e2 * 16;
                          } while ((j2 | 0) != 0);
                          if ((a[p2 >> 0] | 0) == 45) {
                            e2 = -(e2 + (-n2 - e2));
                            break;
                          } else {
                            e2 = n2 + e2 - e2;
                            break;
                          }
                        } else e2 = n2;
                      while (0);
                      k2 = c[B2 + 536 >> 2] | 0;
                      j2 = (k2 | 0) < 0 ? 0 - k2 | 0 : k2;
                      j2 = Ga(j2, ((j2 | 0) < 0) << 31 >> 31, A2) | 0;
                      if ((j2 | 0) == (A2 | 0)) {
                        a[B2 + 540 + 11 >> 0] = 48;
                        j2 = B2 + 540 + 11 | 0;
                      }
                      a[j2 + -1 >> 0] = (k2 >> 31 & 2) + 43;
                      m2 = j2 + -2 | 0;
                      a[m2 >> 0] = i2 + 15;
                      j2 = B2;
                      do {
                        z2 = ~~e2;
                        k2 = j2 + 1 | 0;
                        a[j2 >> 0] = i2 & 32 | d[480 + z2 >> 0];
                        e2 = (e2 - +(z2 | 0)) * 16;
                        if ((k2 - B2 | 0) == 1 ? !((h2 & 8 | 0) == 0 & ((g2 | 0) < 1 & e2 == 0)) : 0) {
                          a[k2 >> 0] = 46;
                          j2 = j2 + 2 | 0;
                        } else j2 = k2;
                      } while (e2 != 0);
                      l2 = j2;
                      if ((g2 | 0) != 0 ? (-2 - B2 + l2 | 0) < (g2 | 0) : 0) {
                        g2 = g2 + 2 + A2 - m2 | 0;
                        j2 = A2;
                        k2 = m2;
                      } else {
                        g2 = A2 - B2 - m2 + l2 | 0;
                        j2 = A2;
                        k2 = m2;
                      }
                      A2 = g2 + o2 | 0;
                      Ha(b2, 32, f2, A2, h2);
                      Ba(b2, p2, o2);
                      Ha(b2, 48, f2, A2, h2 ^ 65536);
                      Ba(b2, B2, l2 - B2 | 0);
                      j2 = j2 - k2 | 0;
                      Ha(b2, 48, g2 - (l2 - B2 + j2) | 0, 0, 0);
                      Ba(b2, m2, j2);
                      Ha(b2, 32, f2, A2, h2 ^ 8192);
                      j2 = A2;
                      break;
                    }
                    k2 = (g2 | 0) < 0 ? 6 : g2;
                    if (n2 != 0) {
                      j2 = (c[B2 + 536 >> 2] | 0) + -28 | 0;
                      c[B2 + 536 >> 2] = j2;
                      e2 = n2 * 268435456;
                    } else {
                      e2 = n2;
                      j2 = c[B2 + 536 >> 2] | 0;
                    }
                    y2 = (j2 | 0) < 0 ? B2 + 32 | 0 : B2 + 32 + 288 | 0;
                    g2 = y2;
                    do {
                      u2 = ~~e2 >>> 0;
                      c[g2 >> 2] = u2;
                      g2 = g2 + 4 | 0;
                      e2 = (e2 - +(u2 >>> 0)) * 1e9;
                    } while (e2 != 0);
                    if ((j2 | 0) > 0) {
                      o2 = y2;
                      while (1) {
                        m2 = (j2 | 0) < 29 ? j2 : 29;
                        j2 = g2 + -4 | 0;
                        if (j2 >>> 0 >= o2 >>> 0) {
                          l2 = 0;
                          do {
                            s2 = Ya(c[j2 >> 2] | 0, 0, m2 | 0) | 0;
                            s2 = Sa(s2 | 0, v() | 0, l2 | 0, 0) | 0;
                            t2 = v() | 0;
                            l2 = Wa(s2 | 0, t2 | 0, 1e9, 0) | 0;
                            u2 = Ra(l2 | 0, v() | 0, 1e9, 0) | 0;
                            u2 = Ta(s2 | 0, t2 | 0, u2 | 0, v() | 0) | 0;
                            v() | 0;
                            c[j2 >> 2] = u2;
                            j2 = j2 + -4 | 0;
                          } while (j2 >>> 0 >= o2 >>> 0);
                          if (l2) {
                            u2 = o2 + -4 | 0;
                            c[u2 >> 2] = l2;
                            l2 = u2;
                          } else l2 = o2;
                        } else l2 = o2;
                        a: do
                          if (g2 >>> 0 > l2 >>> 0) {
                            j2 = g2;
                            while (1) {
                              g2 = j2 + -4 | 0;
                              if (c[g2 >> 2] | 0) {
                                g2 = j2;
                                break a;
                              }
                              if (g2 >>> 0 > l2 >>> 0) j2 = g2;
                              else break;
                            }
                          }
                        while (0);
                        j2 = (c[B2 + 536 >> 2] | 0) - m2 | 0;
                        c[B2 + 536 >> 2] = j2;
                        if ((j2 | 0) > 0) o2 = l2;
                        else break;
                      }
                    } else l2 = y2;
                    if ((j2 | 0) < 0) {
                      do {
                        o2 = 0 - j2 | 0;
                        o2 = (o2 | 0) < 9 ? o2 : 9;
                        if (l2 >>> 0 < g2 >>> 0) {
                          m2 = 0;
                          j2 = l2;
                          do {
                            u2 = c[j2 >> 2] | 0;
                            c[j2 >> 2] = (u2 >>> o2) + m2;
                            m2 = r(u2 & (1 << o2) + -1, 1e9 >>> o2) | 0;
                            j2 = j2 + 4 | 0;
                          } while (j2 >>> 0 < g2 >>> 0);
                          j2 = (c[l2 >> 2] | 0) == 0 ? l2 + 4 | 0 : l2;
                          if (!m2) l2 = j2;
                          else {
                            c[g2 >> 2] = m2;
                            g2 = g2 + 4 | 0;
                            l2 = j2;
                          }
                        } else l2 = (c[l2 >> 2] | 0) == 0 ? l2 + 4 | 0 : l2;
                        j2 = (i2 | 32 | 0) == 102 ? y2 : l2;
                        g2 = (g2 - j2 >> 2 | 0) > (((k2 + 25 | 0) / 9 | 0) + 1 | 0) ? j2 + (((k2 + 25 | 0) / 9 | 0) + 1 << 2) | 0 : g2;
                        j2 = (c[B2 + 536 >> 2] | 0) + o2 | 0;
                        c[B2 + 536 >> 2] = j2;
                      } while ((j2 | 0) < 0);
                      j2 = l2;
                    } else j2 = l2;
                    if (j2 >>> 0 < g2 >>> 0) {
                      l2 = (y2 - j2 >> 2) * 9 | 0;
                      o2 = c[j2 >> 2] | 0;
                      if (o2 >>> 0 >= 10) {
                        m2 = 10;
                        do {
                          m2 = m2 * 10 | 0;
                          l2 = l2 + 1 | 0;
                        } while (o2 >>> 0 >= m2 >>> 0);
                      }
                    } else l2 = 0;
                    m2 = k2 - ((i2 | 32 | 0) == 102 ? 0 : l2) + (((k2 | 0) != 0 & (i2 | 32 | 0) == 103) << 31 >> 31) | 0;
                    if ((m2 | 0) < (((g2 - y2 >> 2) * 9 | 0) + -9 | 0)) {
                      p2 = y2 + 4 + (((m2 + 9216 | 0) / 9 | 0) + -1024 << 2) | 0;
                      m2 = m2 + 9216 - (((m2 + 9216 | 0) / 9 | 0) * 9 | 0) | 0;
                      if ((m2 | 0) < 8) {
                        o2 = 10;
                        while (1) {
                          o2 = o2 * 10 | 0;
                          if ((m2 | 0) < 7) m2 = m2 + 1 | 0;
                          else break;
                        }
                      } else o2 = 10;
                      s2 = c[p2 >> 2] | 0;
                      m2 = (s2 >>> 0) / (o2 >>> 0) | 0;
                      t2 = s2 - (r(m2, o2) | 0) | 0;
                      q2 = (p2 + 4 | 0) == (g2 | 0);
                      if (!(q2 & (t2 | 0) == 0)) {
                        e2 = (m2 & 1 | 0) == 0 ? 9007199254740992 : 9007199254740994;
                        u2 = o2 >>> 1;
                        n2 = t2 >>> 0 < u2 >>> 0 ? 0.5 : q2 & (t2 | 0) == (u2 | 0) ? 1 : 1.5;
                        if (z2) {
                          u2 = (a[x2 >> 0] | 0) == 45;
                          n2 = u2 ? -n2 : n2;
                          e2 = u2 ? -e2 : e2;
                        }
                        c[p2 >> 2] = s2 - t2;
                        if (e2 + n2 != e2) {
                          u2 = s2 - t2 + o2 | 0;
                          c[p2 >> 2] = u2;
                          if (u2 >>> 0 > 999999999) {
                            m2 = p2;
                            while (1) {
                              l2 = m2 + -4 | 0;
                              c[m2 >> 2] = 0;
                              if (l2 >>> 0 < j2 >>> 0) {
                                j2 = j2 + -4 | 0;
                                c[j2 >> 2] = 0;
                              }
                              u2 = (c[l2 >> 2] | 0) + 1 | 0;
                              c[l2 >> 2] = u2;
                              if (u2 >>> 0 > 999999999) m2 = l2;
                              else {
                                p2 = l2;
                                break;
                              }
                            }
                          }
                          l2 = (y2 - j2 >> 2) * 9 | 0;
                          o2 = c[j2 >> 2] | 0;
                          if (o2 >>> 0 < 10) m2 = p2;
                          else {
                            m2 = 10;
                            do {
                              m2 = m2 * 10 | 0;
                              l2 = l2 + 1 | 0;
                            } while (o2 >>> 0 >= m2 >>> 0);
                            m2 = p2;
                          }
                        } else m2 = p2;
                      } else m2 = p2;
                      t2 = m2 + 4 | 0;
                      g2 = g2 >>> 0 > t2 >>> 0 ? t2 : g2;
                      t2 = j2;
                    } else t2 = j2;
                    p2 = 0 - l2 | 0;
                    b: do
                      if (g2 >>> 0 > t2 >>> 0) while (1) {
                        j2 = g2 + -4 | 0;
                        if (c[j2 >> 2] | 0) {
                          u2 = g2;
                          s2 = 1;
                          break b;
                        }
                        if (j2 >>> 0 > t2 >>> 0) g2 = j2;
                        else {
                          u2 = j2;
                          s2 = 0;
                          break;
                        }
                      }
                      else {
                        u2 = g2;
                        s2 = 0;
                      }
                    while (0);
                    do
                      if ((i2 | 32 | 0) == 103) {
                        if ((l2 | 0) > -5 ? (k2 + (((k2 | 0) != 0 ^ 1) & 1) | 0) > (l2 | 0) : 0) {
                          m2 = i2 + -1 | 0;
                          k2 = k2 + (((k2 | 0) != 0 ^ 1) & 1) + -1 - l2 | 0;
                        } else {
                          m2 = i2 + -2 | 0;
                          k2 = k2 + (((k2 | 0) != 0 ^ 1) & 1) + -1 | 0;
                        }
                        if (!(h2 & 8)) {
                          if (s2 ? (w2 = c[u2 + -4 >> 2] | 0, (w2 | 0) != 0) : 0) if (!((w2 >>> 0) % 10 | 0)) {
                            j2 = 0;
                            g2 = 10;
                            do {
                              g2 = g2 * 10 | 0;
                              j2 = j2 + 1 | 0;
                            } while (!((w2 >>> 0) % (g2 >>> 0) | 0 | 0));
                          } else j2 = 0;
                          else j2 = 9;
                          g2 = ((u2 - y2 >> 2) * 9 | 0) + -9 | 0;
                          if ((m2 | 32 | 0) == 102) {
                            i2 = g2 - j2 | 0;
                            i2 = (i2 | 0) > 0 ? i2 : 0;
                            k2 = (k2 | 0) < (i2 | 0) ? k2 : i2;
                            break;
                          } else {
                            i2 = g2 + l2 - j2 | 0;
                            i2 = (i2 | 0) > 0 ? i2 : 0;
                            k2 = (k2 | 0) < (i2 | 0) ? k2 : i2;
                            break;
                          }
                        }
                      } else m2 = i2;
                    while (0);
                    q2 = (k2 | 0) != 0;
                    g2 = q2 ? 1 : h2 >>> 3 & 1;
                    o2 = (m2 | 32 | 0) == 102;
                    if (o2) {
                      p2 = 0;
                      j2 = (l2 | 0) > 0 ? l2 : 0;
                    } else {
                      j2 = (l2 | 0) < 0 ? p2 : l2;
                      j2 = Ga(j2, ((j2 | 0) < 0) << 31 >> 31, A2) | 0;
                      if ((A2 - j2 | 0) < 2) do {
                        j2 = j2 + -1 | 0;
                        a[j2 >> 0] = 48;
                      } while ((A2 - j2 | 0) < 2);
                      a[j2 + -1 >> 0] = (l2 >> 31 & 2) + 43;
                      j2 = j2 + -2 | 0;
                      a[j2 >> 0] = m2;
                      p2 = j2;
                      j2 = A2 - j2 | 0;
                    }
                    j2 = z2 + 1 + k2 + g2 + j2 | 0;
                    Ha(b2, 32, f2, j2, h2);
                    Ba(b2, x2, z2);
                    Ha(b2, 48, f2, j2, h2 ^ 65536);
                    if (o2) {
                      m2 = t2 >>> 0 > y2 >>> 0 ? y2 : t2;
                      l2 = m2;
                      do {
                        g2 = Ga(c[l2 >> 2] | 0, 0, B2 + 9 | 0) | 0;
                        if ((l2 | 0) == (m2 | 0)) {
                          if ((g2 | 0) == (B2 + 9 | 0)) {
                            a[B2 + 8 >> 0] = 48;
                            g2 = B2 + 8 | 0;
                          }
                        } else if (g2 >>> 0 > B2 >>> 0) {
                          $a(B2 | 0, 48, g2 - B2 | 0) | 0;
                          do
                            g2 = g2 + -1 | 0;
                          while (g2 >>> 0 > B2 >>> 0);
                        }
                        Ba(b2, g2, B2 + 9 - g2 | 0);
                        l2 = l2 + 4 | 0;
                      } while (l2 >>> 0 <= y2 >>> 0);
                      if (!((h2 & 8 | 0) == 0 & (q2 ^ 1))) Ba(b2, 2772, 1);
                      if (l2 >>> 0 < u2 >>> 0 & (k2 | 0) > 0) while (1) {
                        g2 = Ga(c[l2 >> 2] | 0, 0, B2 + 9 | 0) | 0;
                        if (g2 >>> 0 > B2 >>> 0) {
                          $a(B2 | 0, 48, g2 - B2 | 0) | 0;
                          do
                            g2 = g2 + -1 | 0;
                          while (g2 >>> 0 > B2 >>> 0);
                        }
                        Ba(b2, g2, (k2 | 0) < 9 ? k2 : 9);
                        l2 = l2 + 4 | 0;
                        g2 = k2 + -9 | 0;
                        if (!(l2 >>> 0 < u2 >>> 0 & (k2 | 0) > 9)) {
                          k2 = g2;
                          break;
                        } else k2 = g2;
                      }
                      Ha(b2, 48, k2 + 9 | 0, 9, 0);
                    } else {
                      o2 = s2 ? u2 : t2 + 4 | 0;
                      if (t2 >>> 0 < o2 >>> 0 & (k2 | 0) > -1) {
                        m2 = t2;
                        do {
                          g2 = Ga(c[m2 >> 2] | 0, 0, B2 + 9 | 0) | 0;
                          if ((g2 | 0) == (B2 + 9 | 0)) {
                            a[B2 + 8 >> 0] = 48;
                            g2 = B2 + 8 | 0;
                          }
                          do
                            if ((m2 | 0) == (t2 | 0)) {
                              l2 = g2 + 1 | 0;
                              Ba(b2, g2, 1);
                              if ((h2 & 8 | 0) == 0 & (k2 | 0) < 1) {
                                g2 = l2;
                                break;
                              }
                              Ba(b2, 2772, 1);
                              g2 = l2;
                            } else {
                              if (g2 >>> 0 <= B2 >>> 0) break;
                              $a(B2 | 0, 48, g2 + (0 - B2) | 0) | 0;
                              do
                                g2 = g2 + -1 | 0;
                              while (g2 >>> 0 > B2 >>> 0);
                            }
                          while (0);
                          z2 = B2 + 9 - g2 | 0;
                          Ba(b2, g2, (k2 | 0) > (z2 | 0) ? z2 : k2);
                          k2 = k2 - z2 | 0;
                          m2 = m2 + 4 | 0;
                        } while (m2 >>> 0 < o2 >>> 0 & (k2 | 0) > -1);
                      }
                      Ha(b2, 48, k2 + 18 | 0, 18, 0);
                      Ba(b2, p2, A2 - p2 | 0);
                    }
                    Ha(b2, 32, f2, j2, h2 ^ 8192);
                  }
                while (0);
                N = B2;
                return ((j2 | 0) < (f2 | 0) ? f2 : j2) | 0;
              }
              function ya(a2, b2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                var d2 = 0, e2 = 0;
                e2 = (c[b2 >> 2] | 0) + (8 - 1) & ~(8 - 1);
                d2 = +g[e2 >> 3];
                c[b2 >> 2] = e2 + 8;
                g[a2 >> 3] = d2;
                return;
              }
              function za(b2, d2, e2, f2, g2) {
                b2 = b2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                f2 = f2 | 0;
                g2 = g2 | 0;
                var h2 = 0, i2 = 0, j2 = 0, k2 = 0;
                k2 = N;
                N = N + 224 | 0;
                h2 = k2 + 160 | 0;
                i2 = h2 + 40 | 0;
                do {
                  c[h2 >> 2] = 0;
                  h2 = h2 + 4 | 0;
                } while ((h2 | 0) < (i2 | 0));
                c[k2 + 208 >> 2] = c[e2 >> 2];
                if ((Aa(0, d2, k2 + 208 | 0, k2 + 80 | 0, k2 + 160 | 0, f2, g2) | 0) < 0) e2 = -1;
                else {
                  if ((c[b2 + 76 >> 2] | 0) > -1) j2 = qa(b2) | 0;
                  else j2 = 0;
                  i2 = c[b2 >> 2] | 0;
                  if ((a[b2 + 74 >> 0] | 0) < 1) c[b2 >> 2] = i2 & -33;
                  if (!(c[b2 + 48 >> 2] | 0)) {
                    h2 = c[b2 + 44 >> 2] | 0;
                    c[b2 + 44 >> 2] = k2;
                    c[b2 + 28 >> 2] = k2;
                    c[b2 + 20 >> 2] = k2;
                    c[b2 + 48 >> 2] = 80;
                    c[b2 + 16 >> 2] = k2 + 80;
                    e2 = Aa(b2, d2, k2 + 208 | 0, k2 + 80 | 0, k2 + 160 | 0, f2, g2) | 0;
                    if (h2) {
                      S[c[b2 + 36 >> 2] & 1](b2, 0, 0) | 0;
                      e2 = (c[b2 + 20 >> 2] | 0) == 0 ? -1 : e2;
                      c[b2 + 44 >> 2] = h2;
                      c[b2 + 48 >> 2] = 0;
                      c[b2 + 16 >> 2] = 0;
                      c[b2 + 28 >> 2] = 0;
                      c[b2 + 20 >> 2] = 0;
                    }
                  } else e2 = Aa(b2, d2, k2 + 208 | 0, k2 + 80 | 0, k2 + 160 | 0, f2, g2) | 0;
                  h2 = c[b2 >> 2] | 0;
                  c[b2 >> 2] = h2 | i2 & 32;
                  if (j2 | 0) pa(b2);
                  e2 = (h2 & 32 | 0) == 0 ? e2 : -1;
                }
                N = k2;
                return e2 | 0;
              }
              function Aa(d2, e2, f2, h2, i2, j2, k2) {
                d2 = d2 | 0;
                e2 = e2 | 0;
                f2 = f2 | 0;
                h2 = h2 | 0;
                i2 = i2 | 0;
                j2 = j2 | 0;
                k2 = k2 | 0;
                var l2 = 0, m2 = 0, n2 = 0, o2 = 0, p2 = 0, q2 = 0, r2 = 0, s2 = 0, t2 = 0, u2 = 0, w2 = 0, x2 = 0, y2 = 0, z2 = 0, A2 = 0, B2 = 0;
                A2 = N;
                N = N + 64 | 0;
                c[A2 + 56 >> 2] = e2;
                x2 = A2 + 40 | 0;
                l2 = 0;
                e2 = 0;
                n2 = 0;
                a: while (1) {
                  do {
                    do
                      if ((e2 | 0) > -1) if ((l2 | 0) > (2147483647 - e2 | 0)) {
                        c[(ka() | 0) >> 2] = 75;
                        e2 = -1;
                        break;
                      } else {
                        e2 = l2 + e2 | 0;
                        break;
                      }
                    while (0);
                    r2 = c[A2 + 56 >> 2] | 0;
                    l2 = a[r2 >> 0] | 0;
                    if (!(l2 << 24 >> 24)) {
                      w2 = 92;
                      break a;
                    }
                    m2 = r2;
                    b: while (1) {
                      switch (l2 << 24 >> 24) {
                        case 37: {
                          w2 = 10;
                          break b;
                        }
                        case 0: {
                          l2 = m2;
                          break b;
                        }
                        default: {
                        }
                      }
                      u2 = m2 + 1 | 0;
                      c[A2 + 56 >> 2] = u2;
                      l2 = a[u2 >> 0] | 0;
                      m2 = u2;
                    }
                    c: do
                      if ((w2 | 0) == 10) {
                        w2 = 0;
                        l2 = m2;
                        do {
                          if ((a[m2 + 1 >> 0] | 0) != 37) break c;
                          l2 = l2 + 1 | 0;
                          m2 = m2 + 2 | 0;
                          c[A2 + 56 >> 2] = m2;
                        } while ((a[m2 >> 0] | 0) == 37);
                      }
                    while (0);
                    l2 = l2 - r2 | 0;
                    if (d2 | 0) Ba(d2, r2, l2);
                  } while ((l2 | 0) != 0);
                  u2 = (ma(a[(c[A2 + 56 >> 2] | 0) + 1 >> 0] | 0) | 0) == 0;
                  m2 = c[A2 + 56 >> 2] | 0;
                  if (!u2 ? (a[m2 + 2 >> 0] | 0) == 36 : 0) {
                    s2 = (a[m2 + 1 >> 0] | 0) + -48 | 0;
                    p2 = 1;
                    l2 = 3;
                  } else {
                    s2 = -1;
                    p2 = n2;
                    l2 = 1;
                  }
                  l2 = m2 + l2 | 0;
                  c[A2 + 56 >> 2] = l2;
                  m2 = a[l2 >> 0] | 0;
                  if (((m2 << 24 >> 24) + -32 | 0) >>> 0 > 31 | (1 << (m2 << 24 >> 24) + -32 & 75913 | 0) == 0) o2 = 0;
                  else {
                    n2 = 0;
                    o2 = (m2 << 24 >> 24) + -32 | 0;
                    do {
                      n2 = 1 << o2 | n2;
                      l2 = l2 + 1 | 0;
                      c[A2 + 56 >> 2] = l2;
                      m2 = a[l2 >> 0] | 0;
                      o2 = (m2 << 24 >> 24) + -32 | 0;
                    } while (!(o2 >>> 0 > 31 | (1 << o2 & 75913 | 0) == 0));
                    o2 = n2;
                  }
                  if (m2 << 24 >> 24 == 42) {
                    if ((ma(a[l2 + 1 >> 0] | 0) | 0) != 0 ? (z2 = c[A2 + 56 >> 2] | 0, (a[z2 + 2 >> 0] | 0) == 36) : 0) {
                      c[i2 + ((a[z2 + 1 >> 0] | 0) + -48 << 2) >> 2] = 10;
                      l2 = c[h2 + ((a[z2 + 1 >> 0] | 0) + -48 << 3) >> 2] | 0;
                      n2 = 1;
                      m2 = z2 + 3 | 0;
                    } else {
                      if (p2 | 0) {
                        e2 = -1;
                        break;
                      }
                      if (d2 | 0) {
                        u2 = (c[f2 >> 2] | 0) + (4 - 1) & ~(4 - 1);
                        l2 = c[u2 >> 2] | 0;
                        c[f2 >> 2] = u2 + 4;
                      } else l2 = 0;
                      n2 = 0;
                      m2 = (c[A2 + 56 >> 2] | 0) + 1 | 0;
                    }
                    c[A2 + 56 >> 2] = m2;
                    q2 = (l2 | 0) < 0;
                    t2 = q2 ? 0 - l2 | 0 : l2;
                    q2 = q2 ? o2 | 8192 : o2;
                    u2 = n2;
                  } else {
                    l2 = Ca(A2 + 56 | 0) | 0;
                    if ((l2 | 0) < 0) {
                      e2 = -1;
                      break;
                    }
                    t2 = l2;
                    q2 = o2;
                    u2 = p2;
                    m2 = c[A2 + 56 >> 2] | 0;
                  }
                  do
                    if ((a[m2 >> 0] | 0) == 46) {
                      l2 = m2 + 1 | 0;
                      if ((a[l2 >> 0] | 0) != 42) {
                        c[A2 + 56 >> 2] = l2;
                        l2 = Ca(A2 + 56 | 0) | 0;
                        m2 = c[A2 + 56 >> 2] | 0;
                        break;
                      }
                      if (ma(a[m2 + 2 >> 0] | 0) | 0 ? (y2 = c[A2 + 56 >> 2] | 0, (a[y2 + 3 >> 0] | 0) == 36) : 0) {
                        c[i2 + ((a[y2 + 2 >> 0] | 0) + -48 << 2) >> 2] = 10;
                        l2 = c[h2 + ((a[y2 + 2 >> 0] | 0) + -48 << 3) >> 2] | 0;
                        c[A2 + 56 >> 2] = y2 + 4;
                        m2 = y2 + 4 | 0;
                        break;
                      }
                      if (u2 | 0) {
                        e2 = -1;
                        break a;
                      }
                      if (d2 | 0) {
                        p2 = (c[f2 >> 2] | 0) + (4 - 1) & ~(4 - 1);
                        l2 = c[p2 >> 2] | 0;
                        c[f2 >> 2] = p2 + 4;
                      } else l2 = 0;
                      m2 = (c[A2 + 56 >> 2] | 0) + 2 | 0;
                      c[A2 + 56 >> 2] = m2;
                    } else l2 = -1;
                  while (0);
                  p2 = 0;
                  while (1) {
                    if (((a[m2 >> 0] | 0) + -65 | 0) >>> 0 > 57) {
                      e2 = -1;
                      break a;
                    }
                    n2 = m2;
                    m2 = m2 + 1 | 0;
                    c[A2 + 56 >> 2] = m2;
                    n2 = a[(a[n2 >> 0] | 0) + -65 + (16 + (p2 * 58 | 0)) >> 0] | 0;
                    if (((n2 & 255) + -1 | 0) >>> 0 >= 8) break;
                    else p2 = n2 & 255;
                  }
                  if (!(n2 << 24 >> 24)) {
                    e2 = -1;
                    break;
                  }
                  o2 = (s2 | 0) > -1;
                  do
                    if (n2 << 24 >> 24 == 19) if (o2) {
                      e2 = -1;
                      break a;
                    } else w2 = 54;
                    else {
                      if (o2) {
                        c[i2 + (s2 << 2) >> 2] = n2 & 255;
                        s2 = h2 + (s2 << 3) | 0;
                        w2 = c[s2 + 4 >> 2] | 0;
                        c[A2 + 40 >> 2] = c[s2 >> 2];
                        c[A2 + 40 + 4 >> 2] = w2;
                        w2 = 54;
                        break;
                      }
                      if (!d2) {
                        e2 = 0;
                        break a;
                      }
                      Da(A2 + 40 | 0, n2 & 255, f2, k2);
                      m2 = c[A2 + 56 >> 2] | 0;
                      w2 = 55;
                    }
                  while (0);
                  if ((w2 | 0) == 54) {
                    w2 = 0;
                    if (d2 | 0) w2 = 55;
                    else l2 = 0;
                  }
                  d: do
                    if ((w2 | 0) == 55) {
                      w2 = 0;
                      m2 = a[m2 + -1 >> 0] | 0;
                      m2 = (p2 | 0) != 0 & (m2 & 15 | 0) == 3 ? m2 & -33 : m2;
                      n2 = q2 & -65537;
                      s2 = (q2 & 8192 | 0) == 0 ? q2 : n2;
                      e: do
                        switch (m2 | 0) {
                          case 110:
                            switch ((p2 & 255) << 24 >> 24) {
                              case 0: {
                                c[c[A2 + 40 >> 2] >> 2] = e2;
                                l2 = 0;
                                break d;
                              }
                              case 1: {
                                c[c[A2 + 40 >> 2] >> 2] = e2;
                                l2 = 0;
                                break d;
                              }
                              case 2: {
                                l2 = c[A2 + 40 >> 2] | 0;
                                c[l2 >> 2] = e2;
                                c[l2 + 4 >> 2] = ((e2 | 0) < 0) << 31 >> 31;
                                l2 = 0;
                                break d;
                              }
                              case 3: {
                                b[c[A2 + 40 >> 2] >> 1] = e2;
                                l2 = 0;
                                break d;
                              }
                              case 4: {
                                a[c[A2 + 40 >> 2] >> 0] = e2;
                                l2 = 0;
                                break d;
                              }
                              case 6: {
                                c[c[A2 + 40 >> 2] >> 2] = e2;
                                l2 = 0;
                                break d;
                              }
                              case 7: {
                                l2 = c[A2 + 40 >> 2] | 0;
                                c[l2 >> 2] = e2;
                                c[l2 + 4 >> 2] = ((e2 | 0) < 0) << 31 >> 31;
                                l2 = 0;
                                break d;
                              }
                              default: {
                                l2 = 0;
                                break d;
                              }
                            }
                          case 112: {
                            m2 = 120;
                            l2 = l2 >>> 0 > 8 ? l2 : 8;
                            n2 = s2 | 8;
                            w2 = 67;
                            break;
                          }
                          case 88:
                          case 120: {
                            n2 = s2;
                            w2 = 67;
                            break;
                          }
                          case 111: {
                            n2 = Fa(c[A2 + 40 >> 2] | 0, c[A2 + 40 + 4 >> 2] | 0, A2 + 40 | 0) | 0;
                            q2 = n2;
                            o2 = 0;
                            p2 = 2720;
                            l2 = (s2 & 8 | 0) == 0 | (l2 | 0) > (x2 - n2 | 0) ? l2 : x2 - n2 + 1 | 0;
                            n2 = s2;
                            w2 = 73;
                            break;
                          }
                          case 105:
                          case 100: {
                            m2 = c[A2 + 40 >> 2] | 0;
                            n2 = c[A2 + 40 + 4 >> 2] | 0;
                            if ((n2 | 0) < 0) {
                              m2 = Ta(0, 0, m2 | 0, n2 | 0) | 0;
                              n2 = v() | 0;
                              c[A2 + 40 >> 2] = m2;
                              c[A2 + 40 + 4 >> 2] = n2;
                              o2 = 1;
                              p2 = 2720;
                              w2 = 72;
                              break e;
                            } else {
                              o2 = (s2 & 2049 | 0) != 0 & 1;
                              p2 = (s2 & 2048 | 0) == 0 ? (s2 & 1 | 0) == 0 ? 2720 : 2722 : 2721;
                              w2 = 72;
                              break e;
                            }
                          }
                          case 117: {
                            o2 = 0;
                            p2 = 2720;
                            m2 = c[A2 + 40 >> 2] | 0;
                            n2 = c[A2 + 40 + 4 >> 2] | 0;
                            w2 = 72;
                            break;
                          }
                          case 99: {
                            a[A2 + 39 >> 0] = c[A2 + 40 >> 2];
                            r2 = A2 + 39 | 0;
                            o2 = 0;
                            p2 = 2720;
                            q2 = 1;
                            m2 = n2;
                            l2 = x2;
                            break;
                          }
                          case 115: {
                            B2 = c[A2 + 40 >> 2] | 0;
                            B2 = (B2 | 0) == 0 ? 2730 : B2;
                            s2 = ua(B2, 0, l2) | 0;
                            r2 = B2;
                            o2 = 0;
                            p2 = 2720;
                            q2 = (s2 | 0) == 0 ? l2 : s2 - B2 | 0;
                            m2 = n2;
                            l2 = (s2 | 0) == 0 ? B2 + l2 | 0 : s2;
                            break;
                          }
                          case 67: {
                            c[A2 + 48 >> 2] = c[A2 + 40 >> 2];
                            c[A2 + 48 + 4 >> 2] = 0;
                            c[A2 + 40 >> 2] = A2 + 48;
                            o2 = -1;
                            w2 = 79;
                            break;
                          }
                          case 83: {
                            if (!l2) {
                              Ha(d2, 32, t2, 0, s2);
                              l2 = 0;
                              w2 = 89;
                            } else {
                              o2 = l2;
                              w2 = 79;
                            }
                            break;
                          }
                          case 65:
                          case 71:
                          case 70:
                          case 69:
                          case 97:
                          case 103:
                          case 102:
                          case 101: {
                            l2 = R[j2 & 1](d2, +g[A2 + 40 >> 3], t2, l2, s2, m2) | 0;
                            break d;
                          }
                          default: {
                            o2 = 0;
                            p2 = 2720;
                            q2 = l2;
                            m2 = s2;
                            l2 = x2;
                          }
                        }
                      while (0);
                      f: do
                        if ((w2 | 0) == 67) {
                          q2 = Ea(c[A2 + 40 >> 2] | 0, c[A2 + 40 + 4 >> 2] | 0, A2 + 40 | 0, m2 & 32) | 0;
                          p2 = (n2 & 8 | 0) == 0 | ((c[A2 + 40 >> 2] | 0) == 0 ? (c[A2 + 40 + 4 >> 2] | 0) == 0 : 0);
                          o2 = p2 ? 0 : 2;
                          p2 = p2 ? 2720 : 2720 + (m2 >>> 4) | 0;
                          w2 = 73;
                        } else if ((w2 | 0) == 72) {
                          q2 = Ga(m2, n2, A2 + 40 | 0) | 0;
                          n2 = s2;
                          w2 = 73;
                        } else if ((w2 | 0) == 79) {
                          w2 = 0;
                          n2 = c[A2 + 40 >> 2] | 0;
                          l2 = 0;
                          while (1) {
                            m2 = c[n2 >> 2] | 0;
                            if (!m2) break;
                            m2 = Ia(A2 + 60 | 0, m2) | 0;
                            if ((m2 | 0) < 0 | m2 >>> 0 > (o2 - l2 | 0) >>> 0) {
                              w2 = 83;
                              break;
                            }
                            l2 = m2 + l2 | 0;
                            if (o2 >>> 0 > l2 >>> 0) n2 = n2 + 4 | 0;
                            else break;
                          }
                          if ((w2 | 0) == 83) {
                            w2 = 0;
                            if ((m2 | 0) < 0) {
                              e2 = -1;
                              break a;
                            }
                          }
                          Ha(d2, 32, t2, l2, s2);
                          if (!l2) {
                            l2 = 0;
                            w2 = 89;
                          } else {
                            n2 = c[A2 + 40 >> 2] | 0;
                            o2 = 0;
                            while (1) {
                              m2 = c[n2 >> 2] | 0;
                              if (!m2) {
                                w2 = 89;
                                break f;
                              }
                              m2 = Ia(A2 + 60 | 0, m2) | 0;
                              o2 = m2 + o2 | 0;
                              if ((o2 | 0) > (l2 | 0)) {
                                w2 = 89;
                                break f;
                              }
                              Ba(d2, A2 + 60 | 0, m2);
                              if (o2 >>> 0 >= l2 >>> 0) {
                                w2 = 89;
                                break;
                              } else n2 = n2 + 4 | 0;
                            }
                          }
                        }
                      while (0);
                      if ((w2 | 0) == 73) {
                        w2 = 0;
                        m2 = c[A2 + 40 >> 2] | 0 ? 1 : (c[A2 + 40 + 4 >> 2] | 0) != 0;
                        B2 = (l2 | 0) != 0 | m2;
                        m2 = x2 - q2 + ((m2 ^ 1) & 1) | 0;
                        r2 = B2 ? q2 : A2 + 40 | 0;
                        q2 = B2 ? (l2 | 0) > (m2 | 0) ? l2 : m2 : 0;
                        m2 = (l2 | 0) > -1 ? n2 & -65537 : n2;
                        l2 = x2;
                      } else if ((w2 | 0) == 89) {
                        w2 = 0;
                        Ha(d2, 32, t2, l2, s2 ^ 8192);
                        l2 = (t2 | 0) > (l2 | 0) ? t2 : l2;
                        break;
                      }
                      s2 = l2 - r2 | 0;
                      q2 = (q2 | 0) < (s2 | 0) ? s2 : q2;
                      B2 = q2 + o2 | 0;
                      l2 = (t2 | 0) < (B2 | 0) ? B2 : t2;
                      Ha(d2, 32, l2, B2, m2);
                      Ba(d2, p2, o2);
                      Ha(d2, 48, l2, B2, m2 ^ 65536);
                      Ha(d2, 48, q2, s2, 0);
                      Ba(d2, r2, s2);
                      Ha(d2, 32, l2, B2, m2 ^ 8192);
                    }
                  while (0);
                  n2 = u2;
                }
                g: do
                  if ((w2 | 0) == 92) {
                    if (!d2) if (!n2) e2 = 0;
                    else {
                      e2 = 1;
                      while (1) {
                        l2 = c[i2 + (e2 << 2) >> 2] | 0;
                        if (!l2) break;
                        Da(h2 + (e2 << 3) | 0, l2, f2, k2);
                        e2 = e2 + 1 | 0;
                        if (e2 >>> 0 >= 10) {
                          e2 = 1;
                          break g;
                        }
                      }
                      while (1) {
                        if (c[i2 + (e2 << 2) >> 2] | 0) {
                          e2 = -1;
                          break g;
                        }
                        e2 = e2 + 1 | 0;
                        if (e2 >>> 0 >= 10) {
                          e2 = 1;
                          break;
                        }
                      }
                    }
                  }
                while (0);
                N = A2;
                return e2 | 0;
              }
              function Ba(a2, b2, d2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                d2 = d2 | 0;
                if (!(c[a2 >> 2] & 32)) ta(b2, d2, a2) | 0;
                return;
              }
              function Ca(b2) {
                b2 = b2 | 0;
                var d2 = 0, e2 = 0;
                if (!(ma(a[c[b2 >> 2] >> 0] | 0) | 0)) d2 = 0;
                else {
                  d2 = 0;
                  do {
                    e2 = c[b2 >> 2] | 0;
                    d2 = (d2 * 10 | 0) + -48 + (a[e2 >> 0] | 0) | 0;
                    c[b2 >> 2] = e2 + 1;
                  } while ((ma(a[e2 + 1 >> 0] | 0) | 0) != 0);
                }
                return d2 | 0;
              }
              function Da(a2, b2, d2, e2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                var f2 = 0, h2 = 0;
                a: do
                  if (b2 >>> 0 <= 20) do
                    switch (b2 | 0) {
                      case 9: {
                        b2 = (c[d2 >> 2] | 0) + (4 - 1) & ~(4 - 1);
                        e2 = c[b2 >> 2] | 0;
                        c[d2 >> 2] = b2 + 4;
                        c[a2 >> 2] = e2;
                        break a;
                      }
                      case 10: {
                        b2 = (c[d2 >> 2] | 0) + (4 - 1) & ~(4 - 1);
                        e2 = c[b2 >> 2] | 0;
                        c[d2 >> 2] = b2 + 4;
                        c[a2 >> 2] = e2;
                        c[a2 + 4 >> 2] = ((e2 | 0) < 0) << 31 >> 31;
                        break a;
                      }
                      case 11: {
                        b2 = (c[d2 >> 2] | 0) + (4 - 1) & ~(4 - 1);
                        e2 = c[b2 >> 2] | 0;
                        c[d2 >> 2] = b2 + 4;
                        c[a2 >> 2] = e2;
                        c[a2 + 4 >> 2] = 0;
                        break a;
                      }
                      case 12: {
                        f2 = (c[d2 >> 2] | 0) + (8 - 1) & ~(8 - 1);
                        b2 = c[f2 >> 2] | 0;
                        e2 = c[f2 + 4 >> 2] | 0;
                        c[d2 >> 2] = f2 + 8;
                        c[a2 >> 2] = b2;
                        c[a2 + 4 >> 2] = e2;
                        break a;
                      }
                      case 13: {
                        e2 = (c[d2 >> 2] | 0) + (4 - 1) & ~(4 - 1);
                        f2 = c[e2 >> 2] | 0;
                        c[d2 >> 2] = e2 + 4;
                        c[a2 >> 2] = (f2 & 65535) << 16 >> 16;
                        c[a2 + 4 >> 2] = (((f2 & 65535) << 16 >> 16 | 0) < 0) << 31 >> 31;
                        break a;
                      }
                      case 14: {
                        e2 = (c[d2 >> 2] | 0) + (4 - 1) & ~(4 - 1);
                        f2 = c[e2 >> 2] | 0;
                        c[d2 >> 2] = e2 + 4;
                        c[a2 >> 2] = f2 & 65535;
                        c[a2 + 4 >> 2] = 0;
                        break a;
                      }
                      case 15: {
                        e2 = (c[d2 >> 2] | 0) + (4 - 1) & ~(4 - 1);
                        f2 = c[e2 >> 2] | 0;
                        c[d2 >> 2] = e2 + 4;
                        c[a2 >> 2] = (f2 & 255) << 24 >> 24;
                        c[a2 + 4 >> 2] = (((f2 & 255) << 24 >> 24 | 0) < 0) << 31 >> 31;
                        break a;
                      }
                      case 16: {
                        e2 = (c[d2 >> 2] | 0) + (4 - 1) & ~(4 - 1);
                        f2 = c[e2 >> 2] | 0;
                        c[d2 >> 2] = e2 + 4;
                        c[a2 >> 2] = f2 & 255;
                        c[a2 + 4 >> 2] = 0;
                        break a;
                      }
                      case 17: {
                        f2 = (c[d2 >> 2] | 0) + (8 - 1) & ~(8 - 1);
                        h2 = +g[f2 >> 3];
                        c[d2 >> 2] = f2 + 8;
                        g[a2 >> 3] = h2;
                        break a;
                      }
                      case 18: {
                        U[e2 & 1](a2, d2);
                        break a;
                      }
                      default:
                        break a;
                    }
                  while (0);
                while (0);
                return;
              }
              function Ea(b2, c2, e2, f2) {
                b2 = b2 | 0;
                c2 = c2 | 0;
                e2 = e2 | 0;
                f2 = f2 | 0;
                if (!((b2 | 0) == 0 & (c2 | 0) == 0)) do {
                  e2 = e2 + -1 | 0;
                  a[e2 >> 0] = d[480 + (b2 & 15) >> 0] | 0 | f2;
                  b2 = Xa(b2 | 0, c2 | 0, 4) | 0;
                  c2 = v() | 0;
                } while (!((b2 | 0) == 0 & (c2 | 0) == 0));
                return e2 | 0;
              }
              function Fa(b2, c2, d2) {
                b2 = b2 | 0;
                c2 = c2 | 0;
                d2 = d2 | 0;
                if (!((b2 | 0) == 0 & (c2 | 0) == 0)) do {
                  d2 = d2 + -1 | 0;
                  a[d2 >> 0] = b2 & 7 | 48;
                  b2 = Xa(b2 | 0, c2 | 0, 3) | 0;
                  c2 = v() | 0;
                } while (!((b2 | 0) == 0 & (c2 | 0) == 0));
                return d2 | 0;
              }
              function Ga(b2, c2, d2) {
                b2 = b2 | 0;
                c2 = c2 | 0;
                d2 = d2 | 0;
                var e2 = 0, f2 = 0, g2 = 0;
                if (c2 >>> 0 > 0 | (c2 | 0) == 0 & b2 >>> 0 > 4294967295) {
                  do {
                    e2 = b2;
                    b2 = Wa(b2 | 0, c2 | 0, 10, 0) | 0;
                    f2 = c2;
                    c2 = v() | 0;
                    g2 = Ra(b2 | 0, c2 | 0, 10, 0) | 0;
                    g2 = Ta(e2 | 0, f2 | 0, g2 | 0, v() | 0) | 0;
                    v() | 0;
                    d2 = d2 + -1 | 0;
                    a[d2 >> 0] = g2 & 255 | 48;
                  } while (f2 >>> 0 > 9 | (f2 | 0) == 9 & e2 >>> 0 > 4294967295);
                  c2 = b2;
                } else c2 = b2;
                if (c2) do {
                  g2 = c2;
                  c2 = (c2 >>> 0) / 10 | 0;
                  d2 = d2 + -1 | 0;
                  a[d2 >> 0] = g2 - (c2 * 10 | 0) | 48;
                } while (g2 >>> 0 >= 10);
                return d2 | 0;
              }
              function Ha(a2, b2, c2, d2, e2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                var f2 = 0;
                f2 = N;
                N = N + 256 | 0;
                if ((c2 | 0) > (d2 | 0) & (e2 & 73728 | 0) == 0) {
                  $a(f2 | 0, b2 << 24 >> 24 | 0, ((c2 - d2 | 0) >>> 0 < 256 ? c2 - d2 | 0 : 256) | 0) | 0;
                  if ((c2 - d2 | 0) >>> 0 > 255) {
                    b2 = c2 - d2 | 0;
                    do {
                      Ba(a2, f2, 256);
                      b2 = b2 + -256 | 0;
                    } while (b2 >>> 0 > 255);
                    b2 = c2 - d2 & 255;
                  } else b2 = c2 - d2 | 0;
                  Ba(a2, f2, b2);
                }
                N = f2;
                return;
              }
              function Ia(a2, b2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                if (!a2) a2 = 0;
                else a2 = Ja(a2, b2, 0) | 0;
                return a2 | 0;
              }
              function Ja(b2, d2, e2) {
                b2 = b2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                do
                  if (b2) {
                    if (d2 >>> 0 < 128) {
                      a[b2 >> 0] = d2;
                      b2 = 1;
                      break;
                    }
                    if (!(c[c[(Ka() | 0) + 188 >> 2] >> 2] | 0)) if ((d2 & -128 | 0) == 57216) {
                      a[b2 >> 0] = d2;
                      b2 = 1;
                      break;
                    } else {
                      c[(ka() | 0) >> 2] = 84;
                      b2 = -1;
                      break;
                    }
                    if (d2 >>> 0 < 2048) {
                      a[b2 >> 0] = d2 >>> 6 | 192;
                      a[b2 + 1 >> 0] = d2 & 63 | 128;
                      b2 = 2;
                      break;
                    }
                    if (d2 >>> 0 < 55296 | (d2 & -8192 | 0) == 57344) {
                      a[b2 >> 0] = d2 >>> 12 | 224;
                      a[b2 + 1 >> 0] = d2 >>> 6 & 63 | 128;
                      a[b2 + 2 >> 0] = d2 & 63 | 128;
                      b2 = 3;
                      break;
                    }
                    if ((d2 + -65536 | 0) >>> 0 < 1048576) {
                      a[b2 >> 0] = d2 >>> 18 | 240;
                      a[b2 + 1 >> 0] = d2 >>> 12 & 63 | 128;
                      a[b2 + 2 >> 0] = d2 >>> 6 & 63 | 128;
                      a[b2 + 3 >> 0] = d2 & 63 | 128;
                      b2 = 4;
                      break;
                    } else {
                      c[(ka() | 0) >> 2] = 84;
                      b2 = -1;
                      break;
                    }
                  } else b2 = 1;
                while (0);
                return b2 | 0;
              }
              function Ka() {
                return na() | 0;
              }
              function La(a2) {
                a2 = +a2;
                var b2 = 0;
                g[h >> 3] = a2;
                b2 = c[h >> 2] | 0;
                u(c[h + 4 >> 2] | 0);
                return b2 | 0;
              }
              function Ma(a2, b2) {
                a2 = +a2;
                b2 = b2 | 0;
                var d2 = 0, e2 = 0, f2 = 0;
                g[h >> 3] = a2;
                d2 = c[h >> 2] | 0;
                e2 = c[h + 4 >> 2] | 0;
                f2 = Xa(d2 | 0, e2 | 0, 52) | 0;
                v() | 0;
                switch (f2 & 2047) {
                  case 0: {
                    if (a2 != 0) {
                      a2 = +Ma(a2 * 18446744073709552e3, b2);
                      d2 = (c[b2 >> 2] | 0) + -64 | 0;
                    } else d2 = 0;
                    c[b2 >> 2] = d2;
                    break;
                  }
                  case 2047:
                    break;
                  default: {
                    c[b2 >> 2] = (f2 & 2047) + -1022;
                    c[h >> 2] = d2;
                    c[h + 4 >> 2] = e2 & -2146435073 | 1071644672;
                    a2 = +g[h >> 3];
                  }
                }
                return +a2;
              }
              function Na(b2, d2) {
                b2 = b2 | 0;
                d2 = d2 | 0;
                var e2 = 0, f2 = 0, g2 = 0;
                if ((c[d2 + 76 >> 2] | 0) >= 0 ? (qa(d2) | 0) != 0 : 0) {
                  if ((b2 & 255 | 0) != (a[d2 + 75 >> 0] | 0) ? (f2 = c[d2 + 20 >> 2] | 0, f2 >>> 0 < (c[d2 + 16 >> 2] | 0) >>> 0) : 0) {
                    c[d2 + 20 >> 2] = f2 + 1;
                    a[f2 >> 0] = b2;
                    b2 = b2 & 255;
                  } else b2 = ra(d2, b2) | 0;
                  pa(d2);
                } else g2 = 3;
                do
                  if ((g2 | 0) == 3) {
                    if ((b2 & 255 | 0) != (a[d2 + 75 >> 0] | 0) ? (e2 = c[d2 + 20 >> 2] | 0, e2 >>> 0 < (c[d2 + 16 >> 2] | 0) >>> 0) : 0) {
                      c[d2 + 20 >> 2] = e2 + 1;
                      a[e2 >> 0] = b2;
                      b2 = b2 & 255;
                      break;
                    }
                    b2 = ra(d2, b2) | 0;
                  }
                while (0);
                return b2 | 0;
              }
              function Oa(a2) {
                a2 = a2 | 0;
                var b2 = 0, d2 = 0, e2 = 0, f2 = 0, g2 = 0, h2 = 0, i2 = 0, j2 = 0, k2 = 0, l2 = 0, m2 = 0, n2 = 0, o2 = 0, p2 = 0, q2 = 0, r2 = 0, s2 = 0, t2 = 0, u2 = 0, v2 = 0;
                v2 = N;
                N = N + 16 | 0;
                do
                  if (a2 >>> 0 < 245) {
                    m2 = a2 >>> 0 < 11 ? 16 : a2 + 11 & -8;
                    k2 = c[736] | 0;
                    if (k2 >>> (m2 >>> 3) & 3 | 0) {
                      a2 = 2984 + ((k2 >>> (m2 >>> 3) & 1 ^ 1) + (m2 >>> 3) << 1 << 2) | 0;
                      b2 = c[a2 + 8 >> 2] | 0;
                      d2 = c[b2 + 8 >> 2] | 0;
                      if ((d2 | 0) == (a2 | 0)) c[736] = k2 & ~(1 << (k2 >>> (m2 >>> 3) & 1 ^ 1) + (m2 >>> 3));
                      else {
                        c[d2 + 12 >> 2] = a2;
                        c[a2 + 8 >> 2] = d2;
                      }
                      u2 = (k2 >>> (m2 >>> 3) & 1 ^ 1) + (m2 >>> 3) << 3;
                      c[b2 + 4 >> 2] = u2 | 3;
                      c[b2 + u2 + 4 >> 2] = c[b2 + u2 + 4 >> 2] | 1;
                      u2 = b2 + 8 | 0;
                      N = v2;
                      return u2 | 0;
                    }
                    l2 = c[738] | 0;
                    if (m2 >>> 0 > l2 >>> 0) {
                      if (k2 >>> (m2 >>> 3) | 0) {
                        a2 = k2 >>> (m2 >>> 3) << (m2 >>> 3) & (2 << (m2 >>> 3) | 0 - (2 << (m2 >>> 3)));
                        f2 = ((a2 & 0 - a2) + -1 | 0) >>> (((a2 & 0 - a2) + -1 | 0) >>> 12 & 16);
                        e2 = f2 >>> (f2 >>> 5 & 8) >>> (f2 >>> (f2 >>> 5 & 8) >>> 2 & 4);
                        e2 = (f2 >>> 5 & 8 | ((a2 & 0 - a2) + -1 | 0) >>> 12 & 16 | f2 >>> (f2 >>> 5 & 8) >>> 2 & 4 | e2 >>> 1 & 2 | e2 >>> (e2 >>> 1 & 2) >>> 1 & 1) + (e2 >>> (e2 >>> 1 & 2) >>> (e2 >>> (e2 >>> 1 & 2) >>> 1 & 1)) | 0;
                        f2 = c[2984 + (e2 << 1 << 2) + 8 >> 2] | 0;
                        a2 = c[f2 + 8 >> 2] | 0;
                        if ((a2 | 0) == (2984 + (e2 << 1 << 2) | 0)) {
                          c[736] = k2 & ~(1 << e2);
                          a2 = k2 & ~(1 << e2);
                        } else {
                          c[a2 + 12 >> 2] = 2984 + (e2 << 1 << 2);
                          c[2984 + (e2 << 1 << 2) + 8 >> 2] = a2;
                          a2 = k2;
                        }
                        c[f2 + 4 >> 2] = m2 | 3;
                        c[f2 + m2 + 4 >> 2] = (e2 << 3) - m2 | 1;
                        c[f2 + (e2 << 3) >> 2] = (e2 << 3) - m2;
                        if (l2 | 0) {
                          d2 = c[741] | 0;
                          if (!(a2 & 1 << (l2 >>> 3))) {
                            c[736] = a2 | 1 << (l2 >>> 3);
                            a2 = 2984 + (l2 >>> 3 << 1 << 2) | 0;
                            b2 = 2984 + (l2 >>> 3 << 1 << 2) + 8 | 0;
                          } else {
                            a2 = c[2984 + (l2 >>> 3 << 1 << 2) + 8 >> 2] | 0;
                            b2 = 2984 + (l2 >>> 3 << 1 << 2) + 8 | 0;
                          }
                          c[b2 >> 2] = d2;
                          c[a2 + 12 >> 2] = d2;
                          c[d2 + 8 >> 2] = a2;
                          c[d2 + 12 >> 2] = 2984 + (l2 >>> 3 << 1 << 2);
                        }
                        c[738] = (e2 << 3) - m2;
                        c[741] = f2 + m2;
                        u2 = f2 + 8 | 0;
                        N = v2;
                        return u2 | 0;
                      }
                      g2 = c[737] | 0;
                      if (g2) {
                        b2 = ((g2 & 0 - g2) + -1 | 0) >>> (((g2 & 0 - g2) + -1 | 0) >>> 12 & 16);
                        j2 = b2 >>> (b2 >>> 5 & 8) >>> (b2 >>> (b2 >>> 5 & 8) >>> 2 & 4);
                        j2 = c[3248 + ((b2 >>> 5 & 8 | ((g2 & 0 - g2) + -1 | 0) >>> 12 & 16 | b2 >>> (b2 >>> 5 & 8) >>> 2 & 4 | j2 >>> 1 & 2 | j2 >>> (j2 >>> 1 & 2) >>> 1 & 1) + (j2 >>> (j2 >>> 1 & 2) >>> (j2 >>> (j2 >>> 1 & 2) >>> 1 & 1)) << 2) >> 2] | 0;
                        b2 = j2;
                        i2 = j2;
                        j2 = (c[j2 + 4 >> 2] & -8) - m2 | 0;
                        while (1) {
                          a2 = c[b2 + 16 >> 2] | 0;
                          if (!a2) {
                            a2 = c[b2 + 20 >> 2] | 0;
                            if (!a2) break;
                          }
                          h2 = (c[a2 + 4 >> 2] & -8) - m2 | 0;
                          f2 = h2 >>> 0 < j2 >>> 0;
                          b2 = a2;
                          i2 = f2 ? a2 : i2;
                          j2 = f2 ? h2 : j2;
                        }
                        h2 = i2 + m2 | 0;
                        if (h2 >>> 0 > i2 >>> 0) {
                          f2 = c[i2 + 24 >> 2] | 0;
                          a2 = c[i2 + 12 >> 2] | 0;
                          do
                            if ((a2 | 0) == (i2 | 0)) {
                              b2 = i2 + 20 | 0;
                              a2 = c[b2 >> 2] | 0;
                              if (!a2) {
                                b2 = i2 + 16 | 0;
                                a2 = c[b2 >> 2] | 0;
                                if (!a2) {
                                  b2 = 0;
                                  break;
                                }
                              }
                              while (1) {
                                e2 = a2 + 20 | 0;
                                d2 = c[e2 >> 2] | 0;
                                if (!d2) {
                                  e2 = a2 + 16 | 0;
                                  d2 = c[e2 >> 2] | 0;
                                  if (!d2) break;
                                  else {
                                    a2 = d2;
                                    b2 = e2;
                                  }
                                } else {
                                  a2 = d2;
                                  b2 = e2;
                                }
                              }
                              c[b2 >> 2] = 0;
                              b2 = a2;
                            } else {
                              b2 = c[i2 + 8 >> 2] | 0;
                              c[b2 + 12 >> 2] = a2;
                              c[a2 + 8 >> 2] = b2;
                              b2 = a2;
                            }
                          while (0);
                          do
                            if (f2 | 0) {
                              a2 = c[i2 + 28 >> 2] | 0;
                              if ((i2 | 0) == (c[3248 + (a2 << 2) >> 2] | 0)) {
                                c[3248 + (a2 << 2) >> 2] = b2;
                                if (!b2) {
                                  c[737] = g2 & ~(1 << a2);
                                  break;
                                }
                              } else {
                                c[((c[f2 + 16 >> 2] | 0) == (i2 | 0) ? f2 + 16 | 0 : f2 + 20 | 0) >> 2] = b2;
                                if (!b2) break;
                              }
                              c[b2 + 24 >> 2] = f2;
                              a2 = c[i2 + 16 >> 2] | 0;
                              if (a2 | 0) {
                                c[b2 + 16 >> 2] = a2;
                                c[a2 + 24 >> 2] = b2;
                              }
                              a2 = c[i2 + 20 >> 2] | 0;
                              if (a2 | 0) {
                                c[b2 + 20 >> 2] = a2;
                                c[a2 + 24 >> 2] = b2;
                              }
                            }
                          while (0);
                          if (j2 >>> 0 < 16) {
                            u2 = j2 + m2 | 0;
                            c[i2 + 4 >> 2] = u2 | 3;
                            u2 = i2 + u2 + 4 | 0;
                            c[u2 >> 2] = c[u2 >> 2] | 1;
                          } else {
                            c[i2 + 4 >> 2] = m2 | 3;
                            c[h2 + 4 >> 2] = j2 | 1;
                            c[h2 + j2 >> 2] = j2;
                            if (l2 | 0) {
                              d2 = c[741] | 0;
                              if (!(1 << (l2 >>> 3) & k2)) {
                                c[736] = 1 << (l2 >>> 3) | k2;
                                a2 = 2984 + (l2 >>> 3 << 1 << 2) | 0;
                                b2 = 2984 + (l2 >>> 3 << 1 << 2) + 8 | 0;
                              } else {
                                a2 = c[2984 + (l2 >>> 3 << 1 << 2) + 8 >> 2] | 0;
                                b2 = 2984 + (l2 >>> 3 << 1 << 2) + 8 | 0;
                              }
                              c[b2 >> 2] = d2;
                              c[a2 + 12 >> 2] = d2;
                              c[d2 + 8 >> 2] = a2;
                              c[d2 + 12 >> 2] = 2984 + (l2 >>> 3 << 1 << 2);
                            }
                            c[738] = j2;
                            c[741] = h2;
                          }
                          u2 = i2 + 8 | 0;
                          N = v2;
                          return u2 | 0;
                        }
                      }
                    }
                  } else if (a2 >>> 0 <= 4294967231) {
                    m2 = a2 + 11 & -8;
                    e2 = c[737] | 0;
                    if (e2) {
                      if ((a2 + 11 | 0) >>> 8) if (m2 >>> 0 > 16777215) i2 = 31;
                      else {
                        i2 = (a2 + 11 | 0) >>> 8 << ((((a2 + 11 | 0) >>> 8) + 1048320 | 0) >>> 16 & 8);
                        i2 = 14 - ((i2 + 520192 | 0) >>> 16 & 4 | (((a2 + 11 | 0) >>> 8) + 1048320 | 0) >>> 16 & 8 | ((i2 << ((i2 + 520192 | 0) >>> 16 & 4)) + 245760 | 0) >>> 16 & 2) + (i2 << ((i2 + 520192 | 0) >>> 16 & 4) << (((i2 << ((i2 + 520192 | 0) >>> 16 & 4)) + 245760 | 0) >>> 16 & 2) >>> 15) | 0;
                        i2 = m2 >>> (i2 + 7 | 0) & 1 | i2 << 1;
                      }
                      else i2 = 0;
                      a2 = c[3248 + (i2 << 2) >> 2] | 0;
                      a: do
                        if (!a2) {
                          d2 = 0;
                          a2 = 0;
                          b2 = 0 - m2 | 0;
                          p2 = 61;
                        } else {
                          g2 = 0;
                          b2 = 0 - m2 | 0;
                          h2 = m2 << ((i2 | 0) == 31 ? 0 : 25 - (i2 >>> 1) | 0);
                          d2 = 0;
                          while (1) {
                            f2 = (c[a2 + 4 >> 2] & -8) - m2 | 0;
                            if (f2 >>> 0 < b2 >>> 0) if (!f2) {
                              f2 = a2;
                              b2 = 0;
                              d2 = a2;
                              p2 = 65;
                              break a;
                            } else {
                              g2 = a2;
                              b2 = f2;
                            }
                            p2 = c[a2 + 20 >> 2] | 0;
                            a2 = c[a2 + 16 + (h2 >>> 31 << 2) >> 2] | 0;
                            d2 = (p2 | 0) == 0 | (p2 | 0) == (a2 | 0) ? d2 : p2;
                            if (!a2) {
                              a2 = g2;
                              p2 = 61;
                              break;
                            } else h2 = h2 << 1;
                          }
                        }
                      while (0);
                      if ((p2 | 0) == 61) {
                        if ((d2 | 0) == 0 & (a2 | 0) == 0) {
                          a2 = 2 << i2;
                          if (!((a2 | 0 - a2) & e2)) break;
                          k2 = ((a2 | 0 - a2) & e2 & 0 - ((a2 | 0 - a2) & e2)) + -1 | 0;
                          l2 = k2 >>> (k2 >>> 12 & 16) >>> (k2 >>> (k2 >>> 12 & 16) >>> 5 & 8);
                          d2 = l2 >>> (l2 >>> 2 & 4) >>> (l2 >>> (l2 >>> 2 & 4) >>> 1 & 2);
                          a2 = 0;
                          d2 = c[3248 + ((k2 >>> (k2 >>> 12 & 16) >>> 5 & 8 | k2 >>> 12 & 16 | l2 >>> 2 & 4 | l2 >>> (l2 >>> 2 & 4) >>> 1 & 2 | d2 >>> 1 & 1) + (d2 >>> (d2 >>> 1 & 1)) << 2) >> 2] | 0;
                        }
                        if (!d2) {
                          i2 = a2;
                          h2 = b2;
                        } else {
                          f2 = a2;
                          p2 = 65;
                        }
                      }
                      if ((p2 | 0) == 65) while (1) {
                        l2 = (c[d2 + 4 >> 2] & -8) - m2 | 0;
                        a2 = l2 >>> 0 < b2 >>> 0;
                        b2 = a2 ? l2 : b2;
                        f2 = a2 ? d2 : f2;
                        a2 = c[d2 + 16 >> 2] | 0;
                        if (!a2) a2 = c[d2 + 20 >> 2] | 0;
                        if (!a2) {
                          i2 = f2;
                          h2 = b2;
                          break;
                        } else d2 = a2;
                      }
                      if (((i2 | 0) != 0 ? h2 >>> 0 < ((c[738] | 0) - m2 | 0) >>> 0 : 0) ? (j2 = i2 + m2 | 0, j2 >>> 0 > i2 >>> 0) : 0) {
                        g2 = c[i2 + 24 >> 2] | 0;
                        a2 = c[i2 + 12 >> 2] | 0;
                        do
                          if ((a2 | 0) == (i2 | 0)) {
                            b2 = i2 + 20 | 0;
                            a2 = c[b2 >> 2] | 0;
                            if (!a2) {
                              b2 = i2 + 16 | 0;
                              a2 = c[b2 >> 2] | 0;
                              if (!a2) {
                                a2 = 0;
                                break;
                              }
                            }
                            while (1) {
                              f2 = a2 + 20 | 0;
                              d2 = c[f2 >> 2] | 0;
                              if (!d2) {
                                f2 = a2 + 16 | 0;
                                d2 = c[f2 >> 2] | 0;
                                if (!d2) break;
                                else {
                                  a2 = d2;
                                  b2 = f2;
                                }
                              } else {
                                a2 = d2;
                                b2 = f2;
                              }
                            }
                            c[b2 >> 2] = 0;
                          } else {
                            u2 = c[i2 + 8 >> 2] | 0;
                            c[u2 + 12 >> 2] = a2;
                            c[a2 + 8 >> 2] = u2;
                          }
                        while (0);
                        do
                          if (g2) {
                            b2 = c[i2 + 28 >> 2] | 0;
                            if ((i2 | 0) == (c[3248 + (b2 << 2) >> 2] | 0)) {
                              c[3248 + (b2 << 2) >> 2] = a2;
                              if (!a2) {
                                c[737] = e2 & ~(1 << b2);
                                e2 = e2 & ~(1 << b2);
                                break;
                              }
                            } else {
                              c[((c[g2 + 16 >> 2] | 0) == (i2 | 0) ? g2 + 16 | 0 : g2 + 20 | 0) >> 2] = a2;
                              if (!a2) break;
                            }
                            c[a2 + 24 >> 2] = g2;
                            b2 = c[i2 + 16 >> 2] | 0;
                            if (b2 | 0) {
                              c[a2 + 16 >> 2] = b2;
                              c[b2 + 24 >> 2] = a2;
                            }
                            b2 = c[i2 + 20 >> 2] | 0;
                            if (b2) {
                              c[a2 + 20 >> 2] = b2;
                              c[b2 + 24 >> 2] = a2;
                            }
                          }
                        while (0);
                        b: do
                          if (h2 >>> 0 < 16) {
                            u2 = h2 + m2 | 0;
                            c[i2 + 4 >> 2] = u2 | 3;
                            u2 = i2 + u2 + 4 | 0;
                            c[u2 >> 2] = c[u2 >> 2] | 1;
                          } else {
                            c[i2 + 4 >> 2] = m2 | 3;
                            c[j2 + 4 >> 2] = h2 | 1;
                            c[j2 + h2 >> 2] = h2;
                            d2 = h2 >>> 3;
                            if (h2 >>> 0 < 256) {
                              a2 = c[736] | 0;
                              if (!(a2 & 1 << d2)) {
                                c[736] = a2 | 1 << d2;
                                a2 = 2984 + (d2 << 1 << 2) | 0;
                                b2 = 2984 + (d2 << 1 << 2) + 8 | 0;
                              } else {
                                a2 = c[2984 + (d2 << 1 << 2) + 8 >> 2] | 0;
                                b2 = 2984 + (d2 << 1 << 2) + 8 | 0;
                              }
                              c[b2 >> 2] = j2;
                              c[a2 + 12 >> 2] = j2;
                              c[j2 + 8 >> 2] = a2;
                              c[j2 + 12 >> 2] = 2984 + (d2 << 1 << 2);
                              break;
                            }
                            a2 = h2 >>> 8;
                            if (a2) if (h2 >>> 0 > 16777215) d2 = 31;
                            else {
                              d2 = a2 << ((a2 + 1048320 | 0) >>> 16 & 8) << (((a2 << ((a2 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4);
                              d2 = 14 - (((a2 << ((a2 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4 | (a2 + 1048320 | 0) >>> 16 & 8 | (d2 + 245760 | 0) >>> 16 & 2) + (d2 << ((d2 + 245760 | 0) >>> 16 & 2) >>> 15) | 0;
                              d2 = h2 >>> (d2 + 7 | 0) & 1 | d2 << 1;
                            }
                            else d2 = 0;
                            a2 = 3248 + (d2 << 2) | 0;
                            c[j2 + 28 >> 2] = d2;
                            c[j2 + 16 + 4 >> 2] = 0;
                            c[j2 + 16 >> 2] = 0;
                            b2 = 1 << d2;
                            if (!(e2 & b2)) {
                              c[737] = e2 | b2;
                              c[a2 >> 2] = j2;
                              c[j2 + 24 >> 2] = a2;
                              c[j2 + 12 >> 2] = j2;
                              c[j2 + 8 >> 2] = j2;
                              break;
                            }
                            a2 = c[a2 >> 2] | 0;
                            c: do
                              if ((c[a2 + 4 >> 2] & -8 | 0) != (h2 | 0)) {
                                e2 = h2 << ((d2 | 0) == 31 ? 0 : 25 - (d2 >>> 1) | 0);
                                while (1) {
                                  d2 = a2 + 16 + (e2 >>> 31 << 2) | 0;
                                  b2 = c[d2 >> 2] | 0;
                                  if (!b2) break;
                                  if ((c[b2 + 4 >> 2] & -8 | 0) == (h2 | 0)) {
                                    a2 = b2;
                                    break c;
                                  } else {
                                    e2 = e2 << 1;
                                    a2 = b2;
                                  }
                                }
                                c[d2 >> 2] = j2;
                                c[j2 + 24 >> 2] = a2;
                                c[j2 + 12 >> 2] = j2;
                                c[j2 + 8 >> 2] = j2;
                                break b;
                              }
                            while (0);
                            t2 = a2 + 8 | 0;
                            u2 = c[t2 >> 2] | 0;
                            c[u2 + 12 >> 2] = j2;
                            c[t2 >> 2] = j2;
                            c[j2 + 8 >> 2] = u2;
                            c[j2 + 12 >> 2] = a2;
                            c[j2 + 24 >> 2] = 0;
                          }
                        while (0);
                        u2 = i2 + 8 | 0;
                        N = v2;
                        return u2 | 0;
                      }
                    }
                  } else m2 = -1;
                while (0);
                d2 = c[738] | 0;
                if (d2 >>> 0 >= m2 >>> 0) {
                  a2 = d2 - m2 | 0;
                  b2 = c[741] | 0;
                  if (a2 >>> 0 > 15) {
                    u2 = b2 + m2 | 0;
                    c[741] = u2;
                    c[738] = a2;
                    c[u2 + 4 >> 2] = a2 | 1;
                    c[b2 + d2 >> 2] = a2;
                    c[b2 + 4 >> 2] = m2 | 3;
                  } else {
                    c[738] = 0;
                    c[741] = 0;
                    c[b2 + 4 >> 2] = d2 | 3;
                    c[b2 + d2 + 4 >> 2] = c[b2 + d2 + 4 >> 2] | 1;
                  }
                  u2 = b2 + 8 | 0;
                  N = v2;
                  return u2 | 0;
                }
                f2 = c[739] | 0;
                if (f2 >>> 0 > m2 >>> 0) {
                  s2 = f2 - m2 | 0;
                  c[739] = s2;
                  u2 = c[742] | 0;
                  t2 = u2 + m2 | 0;
                  c[742] = t2;
                  c[t2 + 4 >> 2] = s2 | 1;
                  c[u2 + 4 >> 2] = m2 | 3;
                  u2 = u2 + 8 | 0;
                  N = v2;
                  return u2 | 0;
                }
                if (!(c[854] | 0)) {
                  c[856] = 4096;
                  c[855] = 4096;
                  c[857] = -1;
                  c[858] = -1;
                  c[859] = 0;
                  c[847] = 0;
                  c[854] = v2 & -16 ^ 1431655768;
                  a2 = 4096;
                } else a2 = c[856] | 0;
                g2 = m2 + 48 | 0;
                h2 = m2 + 47 | 0;
                j2 = a2 + h2 | 0;
                i2 = 0 - a2 | 0;
                if ((j2 & i2) >>> 0 <= m2 >>> 0) {
                  u2 = 0;
                  N = v2;
                  return u2 | 0;
                }
                a2 = c[846] | 0;
                if (a2 | 0 ? (l2 = c[844] | 0, (l2 + (j2 & i2) | 0) >>> 0 <= l2 >>> 0 ? 1 : (l2 + (j2 & i2) | 0) >>> 0 > a2 >>> 0) : 0) {
                  u2 = 0;
                  N = v2;
                  return u2 | 0;
                }
                d: do
                  if (!(c[847] & 4)) {
                    d2 = c[742] | 0;
                    e: do
                      if (d2) {
                        b2 = 3392;
                        while (1) {
                          l2 = c[b2 >> 2] | 0;
                          if (l2 >>> 0 <= d2 >>> 0 ? (l2 + (c[b2 + 4 >> 2] | 0) | 0) >>> 0 > d2 >>> 0 : 0) break;
                          a2 = c[b2 + 8 >> 2] | 0;
                          if (!a2) {
                            p2 = 128;
                            break e;
                          } else b2 = a2;
                        }
                        if ((j2 - f2 & i2) >>> 0 < 2147483647) {
                          a2 = ab(j2 - f2 & i2 | 0) | 0;
                          if ((a2 | 0) == ((c[b2 >> 2] | 0) + (c[b2 + 4 >> 2] | 0) | 0)) if ((a2 | 0) == (-1 | 0)) a2 = j2 - f2 & i2;
                          else {
                            h2 = j2 - f2 & i2;
                            f2 = a2;
                            p2 = 145;
                            break d;
                          }
                          else {
                            e2 = a2;
                            d2 = j2 - f2 & i2;
                            p2 = 136;
                          }
                        } else a2 = 0;
                      } else p2 = 128;
                    while (0);
                    do
                      if ((p2 | 0) == 128) {
                        b2 = ab(0) | 0;
                        if ((b2 | 0) != (-1 | 0) ? (o2 = c[855] | 0, o2 = ((o2 + -1 & b2 | 0) == 0 ? 0 : (o2 + -1 + b2 & 0 - o2) - b2 | 0) + (j2 & i2) | 0, n2 = c[844] | 0, o2 >>> 0 > m2 >>> 0 & o2 >>> 0 < 2147483647) : 0) {
                          l2 = c[846] | 0;
                          if (l2 | 0 ? (o2 + n2 | 0) >>> 0 <= n2 >>> 0 | (o2 + n2 | 0) >>> 0 > l2 >>> 0 : 0) {
                            a2 = 0;
                            break;
                          }
                          a2 = ab(o2 | 0) | 0;
                          if ((a2 | 0) == (b2 | 0)) {
                            h2 = o2;
                            f2 = b2;
                            p2 = 145;
                            break d;
                          } else {
                            e2 = a2;
                            d2 = o2;
                            p2 = 136;
                          }
                        } else a2 = 0;
                      }
                    while (0);
                    do
                      if ((p2 | 0) == 136) {
                        b2 = 0 - d2 | 0;
                        if (!(g2 >>> 0 > d2 >>> 0 & (d2 >>> 0 < 2147483647 & (e2 | 0) != (-1 | 0)))) if ((e2 | 0) == (-1 | 0)) {
                          a2 = 0;
                          break;
                        } else {
                          h2 = d2;
                          f2 = e2;
                          p2 = 145;
                          break d;
                        }
                        a2 = c[856] | 0;
                        a2 = h2 - d2 + a2 & 0 - a2;
                        if (a2 >>> 0 >= 2147483647) {
                          h2 = d2;
                          f2 = e2;
                          p2 = 145;
                          break d;
                        }
                        if ((ab(a2 | 0) | 0) == (-1 | 0)) {
                          ab(b2 | 0) | 0;
                          a2 = 0;
                          break;
                        } else {
                          h2 = a2 + d2 | 0;
                          f2 = e2;
                          p2 = 145;
                          break d;
                        }
                      }
                    while (0);
                    c[847] = c[847] | 4;
                    p2 = 143;
                  } else {
                    a2 = 0;
                    p2 = 143;
                  }
                while (0);
                if (((p2 | 0) == 143 ? (j2 & i2) >>> 0 < 2147483647 : 0) ? (s2 = ab(j2 & i2 | 0) | 0, q2 = ab(0) | 0, r2 = (q2 - s2 | 0) >>> 0 > (m2 + 40 | 0) >>> 0, !((s2 | 0) == (-1 | 0) | r2 ^ 1 | s2 >>> 0 < q2 >>> 0 & ((s2 | 0) != (-1 | 0) & (q2 | 0) != (-1 | 0)) ^ 1)) : 0) {
                  h2 = r2 ? q2 - s2 | 0 : a2;
                  f2 = s2;
                  p2 = 145;
                }
                if ((p2 | 0) == 145) {
                  a2 = (c[844] | 0) + h2 | 0;
                  c[844] = a2;
                  if (a2 >>> 0 > (c[845] | 0) >>> 0) c[845] = a2;
                  j2 = c[742] | 0;
                  f: do
                    if (j2) {
                      a2 = 3392;
                      while (1) {
                        b2 = c[a2 >> 2] | 0;
                        d2 = c[a2 + 4 >> 2] | 0;
                        if ((f2 | 0) == (b2 + d2 | 0)) {
                          p2 = 154;
                          break;
                        }
                        e2 = c[a2 + 8 >> 2] | 0;
                        if (!e2) break;
                        else a2 = e2;
                      }
                      if (((p2 | 0) == 154 ? (t2 = a2 + 4 | 0, (c[a2 + 12 >> 2] & 8 | 0) == 0) : 0) ? f2 >>> 0 > j2 >>> 0 & b2 >>> 0 <= j2 >>> 0 : 0) {
                        c[t2 >> 2] = d2 + h2;
                        u2 = (c[739] | 0) + h2 | 0;
                        t2 = (j2 + 8 & 7 | 0) == 0 ? 0 : 0 - (j2 + 8) & 7;
                        c[742] = j2 + t2;
                        c[739] = u2 - t2;
                        c[j2 + t2 + 4 >> 2] = u2 - t2 | 1;
                        c[j2 + u2 + 4 >> 2] = 40;
                        c[743] = c[858];
                        break;
                      }
                      if (f2 >>> 0 < (c[740] | 0) >>> 0) c[740] = f2;
                      d2 = f2 + h2 | 0;
                      a2 = 3392;
                      while (1) {
                        if ((c[a2 >> 2] | 0) == (d2 | 0)) {
                          p2 = 162;
                          break;
                        }
                        b2 = c[a2 + 8 >> 2] | 0;
                        if (!b2) break;
                        else a2 = b2;
                      }
                      if ((p2 | 0) == 162 ? (c[a2 + 12 >> 2] & 8 | 0) == 0 : 0) {
                        c[a2 >> 2] = f2;
                        l2 = a2 + 4 | 0;
                        c[l2 >> 2] = (c[l2 >> 2] | 0) + h2;
                        l2 = f2 + 8 | 0;
                        l2 = f2 + ((l2 & 7 | 0) == 0 ? 0 : 0 - l2 & 7) | 0;
                        a2 = d2 + ((d2 + 8 & 7 | 0) == 0 ? 0 : 0 - (d2 + 8) & 7) | 0;
                        k2 = l2 + m2 | 0;
                        i2 = a2 - l2 - m2 | 0;
                        c[l2 + 4 >> 2] = m2 | 3;
                        g: do
                          if ((j2 | 0) == (a2 | 0)) {
                            u2 = (c[739] | 0) + i2 | 0;
                            c[739] = u2;
                            c[742] = k2;
                            c[k2 + 4 >> 2] = u2 | 1;
                          } else {
                            if ((c[741] | 0) == (a2 | 0)) {
                              u2 = (c[738] | 0) + i2 | 0;
                              c[738] = u2;
                              c[741] = k2;
                              c[k2 + 4 >> 2] = u2 | 1;
                              c[k2 + u2 >> 2] = u2;
                              break;
                            }
                            h2 = c[a2 + 4 >> 2] | 0;
                            if ((h2 & 3 | 0) == 1) {
                              h: do
                                if (h2 >>> 0 < 256) {
                                  b2 = c[a2 + 8 >> 2] | 0;
                                  d2 = c[a2 + 12 >> 2] | 0;
                                  if ((d2 | 0) == (b2 | 0)) {
                                    c[736] = c[736] & ~(1 << (h2 >>> 3));
                                    break;
                                  } else {
                                    c[b2 + 12 >> 2] = d2;
                                    c[d2 + 8 >> 2] = b2;
                                    break;
                                  }
                                } else {
                                  g2 = c[a2 + 24 >> 2] | 0;
                                  b2 = c[a2 + 12 >> 2] | 0;
                                  do
                                    if ((b2 | 0) == (a2 | 0)) {
                                      b2 = c[a2 + 16 + 4 >> 2] | 0;
                                      if (!b2) {
                                        b2 = c[a2 + 16 >> 2] | 0;
                                        if (!b2) {
                                          b2 = 0;
                                          break;
                                        } else d2 = a2 + 16 | 0;
                                      } else d2 = a2 + 16 + 4 | 0;
                                      while (1) {
                                        f2 = b2 + 20 | 0;
                                        e2 = c[f2 >> 2] | 0;
                                        if (!e2) {
                                          f2 = b2 + 16 | 0;
                                          e2 = c[f2 >> 2] | 0;
                                          if (!e2) break;
                                          else {
                                            b2 = e2;
                                            d2 = f2;
                                          }
                                        } else {
                                          b2 = e2;
                                          d2 = f2;
                                        }
                                      }
                                      c[d2 >> 2] = 0;
                                    } else {
                                      u2 = c[a2 + 8 >> 2] | 0;
                                      c[u2 + 12 >> 2] = b2;
                                      c[b2 + 8 >> 2] = u2;
                                    }
                                  while (0);
                                  if (!g2) break;
                                  d2 = c[a2 + 28 >> 2] | 0;
                                  do
                                    if ((c[3248 + (d2 << 2) >> 2] | 0) != (a2 | 0)) {
                                      c[((c[g2 + 16 >> 2] | 0) == (a2 | 0) ? g2 + 16 | 0 : g2 + 20 | 0) >> 2] = b2;
                                      if (!b2) break h;
                                    } else {
                                      c[3248 + (d2 << 2) >> 2] = b2;
                                      if (b2 | 0) break;
                                      c[737] = c[737] & ~(1 << d2);
                                      break h;
                                    }
                                  while (0);
                                  c[b2 + 24 >> 2] = g2;
                                  d2 = c[a2 + 16 >> 2] | 0;
                                  if (d2 | 0) {
                                    c[b2 + 16 >> 2] = d2;
                                    c[d2 + 24 >> 2] = b2;
                                  }
                                  d2 = c[a2 + 16 + 4 >> 2] | 0;
                                  if (!d2) break;
                                  c[b2 + 20 >> 2] = d2;
                                  c[d2 + 24 >> 2] = b2;
                                }
                              while (0);
                              a2 = a2 + (h2 & -8) | 0;
                              f2 = (h2 & -8) + i2 | 0;
                            } else f2 = i2;
                            d2 = a2 + 4 | 0;
                            c[d2 >> 2] = c[d2 >> 2] & -2;
                            c[k2 + 4 >> 2] = f2 | 1;
                            c[k2 + f2 >> 2] = f2;
                            d2 = f2 >>> 3;
                            if (f2 >>> 0 < 256) {
                              a2 = c[736] | 0;
                              if (!(a2 & 1 << d2)) {
                                c[736] = a2 | 1 << d2;
                                a2 = 2984 + (d2 << 1 << 2) | 0;
                                b2 = 2984 + (d2 << 1 << 2) + 8 | 0;
                              } else {
                                a2 = c[2984 + (d2 << 1 << 2) + 8 >> 2] | 0;
                                b2 = 2984 + (d2 << 1 << 2) + 8 | 0;
                              }
                              c[b2 >> 2] = k2;
                              c[a2 + 12 >> 2] = k2;
                              c[k2 + 8 >> 2] = a2;
                              c[k2 + 12 >> 2] = 2984 + (d2 << 1 << 2);
                              break;
                            }
                            a2 = f2 >>> 8;
                            do
                              if (!a2) e2 = 0;
                              else {
                                if (f2 >>> 0 > 16777215) {
                                  e2 = 31;
                                  break;
                                }
                                e2 = a2 << ((a2 + 1048320 | 0) >>> 16 & 8) << (((a2 << ((a2 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4);
                                e2 = 14 - (((a2 << ((a2 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4 | (a2 + 1048320 | 0) >>> 16 & 8 | (e2 + 245760 | 0) >>> 16 & 2) + (e2 << ((e2 + 245760 | 0) >>> 16 & 2) >>> 15) | 0;
                                e2 = f2 >>> (e2 + 7 | 0) & 1 | e2 << 1;
                              }
                            while (0);
                            a2 = 3248 + (e2 << 2) | 0;
                            c[k2 + 28 >> 2] = e2;
                            c[k2 + 16 + 4 >> 2] = 0;
                            c[k2 + 16 >> 2] = 0;
                            b2 = c[737] | 0;
                            d2 = 1 << e2;
                            if (!(b2 & d2)) {
                              c[737] = b2 | d2;
                              c[a2 >> 2] = k2;
                              c[k2 + 24 >> 2] = a2;
                              c[k2 + 12 >> 2] = k2;
                              c[k2 + 8 >> 2] = k2;
                              break;
                            }
                            a2 = c[a2 >> 2] | 0;
                            i: do
                              if ((c[a2 + 4 >> 2] & -8 | 0) != (f2 | 0)) {
                                e2 = f2 << ((e2 | 0) == 31 ? 0 : 25 - (e2 >>> 1) | 0);
                                while (1) {
                                  d2 = a2 + 16 + (e2 >>> 31 << 2) | 0;
                                  b2 = c[d2 >> 2] | 0;
                                  if (!b2) break;
                                  if ((c[b2 + 4 >> 2] & -8 | 0) == (f2 | 0)) {
                                    a2 = b2;
                                    break i;
                                  } else {
                                    e2 = e2 << 1;
                                    a2 = b2;
                                  }
                                }
                                c[d2 >> 2] = k2;
                                c[k2 + 24 >> 2] = a2;
                                c[k2 + 12 >> 2] = k2;
                                c[k2 + 8 >> 2] = k2;
                                break g;
                              }
                            while (0);
                            t2 = a2 + 8 | 0;
                            u2 = c[t2 >> 2] | 0;
                            c[u2 + 12 >> 2] = k2;
                            c[t2 >> 2] = k2;
                            c[k2 + 8 >> 2] = u2;
                            c[k2 + 12 >> 2] = a2;
                            c[k2 + 24 >> 2] = 0;
                          }
                        while (0);
                        u2 = l2 + 8 | 0;
                        N = v2;
                        return u2 | 0;
                      }
                      a2 = 3392;
                      while (1) {
                        b2 = c[a2 >> 2] | 0;
                        if (b2 >>> 0 <= j2 >>> 0 ? (u2 = b2 + (c[a2 + 4 >> 2] | 0) | 0, u2 >>> 0 > j2 >>> 0) : 0) break;
                        a2 = c[a2 + 8 >> 2] | 0;
                      }
                      g2 = u2 + -47 + ((u2 + -47 + 8 & 7 | 0) == 0 ? 0 : 0 - (u2 + -47 + 8) & 7) | 0;
                      g2 = g2 >>> 0 < (j2 + 16 | 0) >>> 0 ? j2 : g2;
                      a2 = h2 + -40 | 0;
                      s2 = f2 + 8 | 0;
                      s2 = (s2 & 7 | 0) == 0 ? 0 : 0 - s2 & 7;
                      t2 = f2 + s2 | 0;
                      c[742] = t2;
                      c[739] = a2 - s2;
                      c[t2 + 4 >> 2] = a2 - s2 | 1;
                      c[f2 + a2 + 4 >> 2] = 40;
                      c[743] = c[858];
                      c[g2 + 4 >> 2] = 27;
                      c[g2 + 8 >> 2] = c[848];
                      c[g2 + 8 + 4 >> 2] = c[849];
                      c[g2 + 8 + 8 >> 2] = c[850];
                      c[g2 + 8 + 12 >> 2] = c[851];
                      c[848] = f2;
                      c[849] = h2;
                      c[851] = 0;
                      c[850] = g2 + 8;
                      a2 = g2 + 24 | 0;
                      do {
                        t2 = a2;
                        a2 = a2 + 4 | 0;
                        c[a2 >> 2] = 7;
                      } while ((t2 + 8 | 0) >>> 0 < u2 >>> 0);
                      if ((g2 | 0) != (j2 | 0)) {
                        c[g2 + 4 >> 2] = c[g2 + 4 >> 2] & -2;
                        c[j2 + 4 >> 2] = g2 - j2 | 1;
                        c[g2 >> 2] = g2 - j2;
                        if ((g2 - j2 | 0) >>> 0 < 256) {
                          d2 = 2984 + ((g2 - j2 | 0) >>> 3 << 1 << 2) | 0;
                          a2 = c[736] | 0;
                          if (!(a2 & 1 << ((g2 - j2 | 0) >>> 3))) {
                            c[736] = a2 | 1 << ((g2 - j2 | 0) >>> 3);
                            a2 = d2;
                            b2 = d2 + 8 | 0;
                          } else {
                            a2 = c[d2 + 8 >> 2] | 0;
                            b2 = d2 + 8 | 0;
                          }
                          c[b2 >> 2] = j2;
                          c[a2 + 12 >> 2] = j2;
                          c[j2 + 8 >> 2] = a2;
                          c[j2 + 12 >> 2] = d2;
                          break;
                        }
                        if ((g2 - j2 | 0) >>> 8) if ((g2 - j2 | 0) >>> 0 > 16777215) e2 = 31;
                        else {
                          e2 = (g2 - j2 | 0) >>> 8 << ((((g2 - j2 | 0) >>> 8) + 1048320 | 0) >>> 16 & 8);
                          e2 = 14 - ((e2 + 520192 | 0) >>> 16 & 4 | (((g2 - j2 | 0) >>> 8) + 1048320 | 0) >>> 16 & 8 | ((e2 << ((e2 + 520192 | 0) >>> 16 & 4)) + 245760 | 0) >>> 16 & 2) + (e2 << ((e2 + 520192 | 0) >>> 16 & 4) << (((e2 << ((e2 + 520192 | 0) >>> 16 & 4)) + 245760 | 0) >>> 16 & 2) >>> 15) | 0;
                          e2 = (g2 - j2 | 0) >>> (e2 + 7 | 0) & 1 | e2 << 1;
                        }
                        else e2 = 0;
                        a2 = 3248 + (e2 << 2) | 0;
                        c[j2 + 28 >> 2] = e2;
                        c[j2 + 20 >> 2] = 0;
                        c[j2 + 16 >> 2] = 0;
                        b2 = c[737] | 0;
                        d2 = 1 << e2;
                        if (!(b2 & d2)) {
                          c[737] = b2 | d2;
                          c[a2 >> 2] = j2;
                          c[j2 + 24 >> 2] = a2;
                          c[j2 + 12 >> 2] = j2;
                          c[j2 + 8 >> 2] = j2;
                          break;
                        }
                        a2 = c[a2 >> 2] | 0;
                        j: do
                          if ((c[a2 + 4 >> 2] & -8 | 0) != (g2 - j2 | 0)) {
                            e2 = g2 - j2 << ((e2 | 0) == 31 ? 0 : 25 - (e2 >>> 1) | 0);
                            while (1) {
                              d2 = a2 + 16 + (e2 >>> 31 << 2) | 0;
                              b2 = c[d2 >> 2] | 0;
                              if (!b2) break;
                              if ((c[b2 + 4 >> 2] & -8 | 0) == (g2 - j2 | 0)) {
                                a2 = b2;
                                break j;
                              } else {
                                e2 = e2 << 1;
                                a2 = b2;
                              }
                            }
                            c[d2 >> 2] = j2;
                            c[j2 + 24 >> 2] = a2;
                            c[j2 + 12 >> 2] = j2;
                            c[j2 + 8 >> 2] = j2;
                            break f;
                          }
                        while (0);
                        t2 = a2 + 8 | 0;
                        u2 = c[t2 >> 2] | 0;
                        c[u2 + 12 >> 2] = j2;
                        c[t2 >> 2] = j2;
                        c[j2 + 8 >> 2] = u2;
                        c[j2 + 12 >> 2] = a2;
                        c[j2 + 24 >> 2] = 0;
                      }
                    } else {
                      u2 = c[740] | 0;
                      if ((u2 | 0) == 0 | f2 >>> 0 < u2 >>> 0) c[740] = f2;
                      c[848] = f2;
                      c[849] = h2;
                      c[851] = 0;
                      c[745] = c[854];
                      c[744] = -1;
                      c[749] = 2984;
                      c[748] = 2984;
                      c[751] = 2992;
                      c[750] = 2992;
                      c[753] = 3e3;
                      c[752] = 3e3;
                      c[755] = 3008;
                      c[754] = 3008;
                      c[757] = 3016;
                      c[756] = 3016;
                      c[759] = 3024;
                      c[758] = 3024;
                      c[761] = 3032;
                      c[760] = 3032;
                      c[763] = 3040;
                      c[762] = 3040;
                      c[765] = 3048;
                      c[764] = 3048;
                      c[767] = 3056;
                      c[766] = 3056;
                      c[769] = 3064;
                      c[768] = 3064;
                      c[771] = 3072;
                      c[770] = 3072;
                      c[773] = 3080;
                      c[772] = 3080;
                      c[775] = 3088;
                      c[774] = 3088;
                      c[777] = 3096;
                      c[776] = 3096;
                      c[779] = 3104;
                      c[778] = 3104;
                      c[781] = 3112;
                      c[780] = 3112;
                      c[783] = 3120;
                      c[782] = 3120;
                      c[785] = 3128;
                      c[784] = 3128;
                      c[787] = 3136;
                      c[786] = 3136;
                      c[789] = 3144;
                      c[788] = 3144;
                      c[791] = 3152;
                      c[790] = 3152;
                      c[793] = 3160;
                      c[792] = 3160;
                      c[795] = 3168;
                      c[794] = 3168;
                      c[797] = 3176;
                      c[796] = 3176;
                      c[799] = 3184;
                      c[798] = 3184;
                      c[801] = 3192;
                      c[800] = 3192;
                      c[803] = 3200;
                      c[802] = 3200;
                      c[805] = 3208;
                      c[804] = 3208;
                      c[807] = 3216;
                      c[806] = 3216;
                      c[809] = 3224;
                      c[808] = 3224;
                      c[811] = 3232;
                      c[810] = 3232;
                      u2 = h2 + -40 | 0;
                      s2 = f2 + 8 | 0;
                      s2 = (s2 & 7 | 0) == 0 ? 0 : 0 - s2 & 7;
                      t2 = f2 + s2 | 0;
                      c[742] = t2;
                      c[739] = u2 - s2;
                      c[t2 + 4 >> 2] = u2 - s2 | 1;
                      c[f2 + u2 + 4 >> 2] = 40;
                      c[743] = c[858];
                    }
                  while (0);
                  a2 = c[739] | 0;
                  if (a2 >>> 0 > m2 >>> 0) {
                    s2 = a2 - m2 | 0;
                    c[739] = s2;
                    u2 = c[742] | 0;
                    t2 = u2 + m2 | 0;
                    c[742] = t2;
                    c[t2 + 4 >> 2] = s2 | 1;
                    c[u2 + 4 >> 2] = m2 | 3;
                    u2 = u2 + 8 | 0;
                    N = v2;
                    return u2 | 0;
                  }
                }
                c[(ka() | 0) >> 2] = 12;
                u2 = 0;
                N = v2;
                return u2 | 0;
              }
              function Pa(a2) {
                a2 = a2 | 0;
                var b2 = 0, d2 = 0, e2 = 0, f2 = 0, g2 = 0, h2 = 0, i2 = 0, j2 = 0;
                if (!a2) return;
                b2 = c[740] | 0;
                d2 = c[a2 + -4 >> 2] | 0;
                j2 = a2 + -8 + (d2 & -8) | 0;
                do
                  if (!(d2 & 1)) {
                    e2 = c[a2 + -8 >> 2] | 0;
                    if (!(d2 & 3)) return;
                    h2 = a2 + -8 + (0 - e2) | 0;
                    g2 = e2 + (d2 & -8) | 0;
                    if (h2 >>> 0 < b2 >>> 0) return;
                    if ((c[741] | 0) == (h2 | 0)) {
                      b2 = c[j2 + 4 >> 2] | 0;
                      if ((b2 & 3 | 0) != 3) {
                        i2 = h2;
                        b2 = g2;
                        break;
                      }
                      c[738] = g2;
                      c[j2 + 4 >> 2] = b2 & -2;
                      c[h2 + 4 >> 2] = g2 | 1;
                      c[h2 + g2 >> 2] = g2;
                      return;
                    }
                    if (e2 >>> 0 < 256) {
                      b2 = c[h2 + 8 >> 2] | 0;
                      a2 = c[h2 + 12 >> 2] | 0;
                      if ((a2 | 0) == (b2 | 0)) {
                        c[736] = c[736] & ~(1 << (e2 >>> 3));
                        i2 = h2;
                        b2 = g2;
                        break;
                      } else {
                        c[b2 + 12 >> 2] = a2;
                        c[a2 + 8 >> 2] = b2;
                        i2 = h2;
                        b2 = g2;
                        break;
                      }
                    }
                    f2 = c[h2 + 24 >> 2] | 0;
                    b2 = c[h2 + 12 >> 2] | 0;
                    do
                      if ((b2 | 0) == (h2 | 0)) {
                        b2 = c[h2 + 16 + 4 >> 2] | 0;
                        if (!b2) {
                          b2 = c[h2 + 16 >> 2] | 0;
                          if (!b2) {
                            b2 = 0;
                            break;
                          } else a2 = h2 + 16 | 0;
                        } else a2 = h2 + 16 + 4 | 0;
                        while (1) {
                          e2 = b2 + 20 | 0;
                          d2 = c[e2 >> 2] | 0;
                          if (!d2) {
                            e2 = b2 + 16 | 0;
                            d2 = c[e2 >> 2] | 0;
                            if (!d2) break;
                            else {
                              b2 = d2;
                              a2 = e2;
                            }
                          } else {
                            b2 = d2;
                            a2 = e2;
                          }
                        }
                        c[a2 >> 2] = 0;
                      } else {
                        i2 = c[h2 + 8 >> 2] | 0;
                        c[i2 + 12 >> 2] = b2;
                        c[b2 + 8 >> 2] = i2;
                      }
                    while (0);
                    if (f2) {
                      a2 = c[h2 + 28 >> 2] | 0;
                      if ((c[3248 + (a2 << 2) >> 2] | 0) == (h2 | 0)) {
                        c[3248 + (a2 << 2) >> 2] = b2;
                        if (!b2) {
                          c[737] = c[737] & ~(1 << a2);
                          i2 = h2;
                          b2 = g2;
                          break;
                        }
                      } else {
                        c[((c[f2 + 16 >> 2] | 0) == (h2 | 0) ? f2 + 16 | 0 : f2 + 20 | 0) >> 2] = b2;
                        if (!b2) {
                          i2 = h2;
                          b2 = g2;
                          break;
                        }
                      }
                      c[b2 + 24 >> 2] = f2;
                      a2 = c[h2 + 16 >> 2] | 0;
                      if (a2 | 0) {
                        c[b2 + 16 >> 2] = a2;
                        c[a2 + 24 >> 2] = b2;
                      }
                      a2 = c[h2 + 16 + 4 >> 2] | 0;
                      if (a2) {
                        c[b2 + 20 >> 2] = a2;
                        c[a2 + 24 >> 2] = b2;
                        i2 = h2;
                        b2 = g2;
                      } else {
                        i2 = h2;
                        b2 = g2;
                      }
                    } else {
                      i2 = h2;
                      b2 = g2;
                    }
                  } else {
                    i2 = a2 + -8 | 0;
                    b2 = d2 & -8;
                    h2 = a2 + -8 | 0;
                  }
                while (0);
                if (h2 >>> 0 >= j2 >>> 0) return;
                d2 = c[j2 + 4 >> 2] | 0;
                if (!(d2 & 1)) return;
                if (!(d2 & 2)) {
                  if ((c[742] | 0) == (j2 | 0)) {
                    j2 = (c[739] | 0) + b2 | 0;
                    c[739] = j2;
                    c[742] = i2;
                    c[i2 + 4 >> 2] = j2 | 1;
                    if ((i2 | 0) != (c[741] | 0)) return;
                    c[741] = 0;
                    c[738] = 0;
                    return;
                  }
                  if ((c[741] | 0) == (j2 | 0)) {
                    j2 = (c[738] | 0) + b2 | 0;
                    c[738] = j2;
                    c[741] = h2;
                    c[i2 + 4 >> 2] = j2 | 1;
                    c[h2 + j2 >> 2] = j2;
                    return;
                  }
                  f2 = (d2 & -8) + b2 | 0;
                  do
                    if (d2 >>> 0 < 256) {
                      a2 = c[j2 + 8 >> 2] | 0;
                      b2 = c[j2 + 12 >> 2] | 0;
                      if ((b2 | 0) == (a2 | 0)) {
                        c[736] = c[736] & ~(1 << (d2 >>> 3));
                        break;
                      } else {
                        c[a2 + 12 >> 2] = b2;
                        c[b2 + 8 >> 2] = a2;
                        break;
                      }
                    } else {
                      g2 = c[j2 + 24 >> 2] | 0;
                      b2 = c[j2 + 12 >> 2] | 0;
                      do
                        if ((b2 | 0) == (j2 | 0)) {
                          b2 = c[j2 + 16 + 4 >> 2] | 0;
                          if (!b2) {
                            b2 = c[j2 + 16 >> 2] | 0;
                            if (!b2) {
                              a2 = 0;
                              break;
                            } else a2 = j2 + 16 | 0;
                          } else a2 = j2 + 16 + 4 | 0;
                          while (1) {
                            e2 = b2 + 20 | 0;
                            d2 = c[e2 >> 2] | 0;
                            if (!d2) {
                              e2 = b2 + 16 | 0;
                              d2 = c[e2 >> 2] | 0;
                              if (!d2) break;
                              else {
                                b2 = d2;
                                a2 = e2;
                              }
                            } else {
                              b2 = d2;
                              a2 = e2;
                            }
                          }
                          c[a2 >> 2] = 0;
                          a2 = b2;
                        } else {
                          a2 = c[j2 + 8 >> 2] | 0;
                          c[a2 + 12 >> 2] = b2;
                          c[b2 + 8 >> 2] = a2;
                          a2 = b2;
                        }
                      while (0);
                      if (g2 | 0) {
                        b2 = c[j2 + 28 >> 2] | 0;
                        if ((c[3248 + (b2 << 2) >> 2] | 0) == (j2 | 0)) {
                          c[3248 + (b2 << 2) >> 2] = a2;
                          if (!a2) {
                            c[737] = c[737] & ~(1 << b2);
                            break;
                          }
                        } else {
                          c[((c[g2 + 16 >> 2] | 0) == (j2 | 0) ? g2 + 16 | 0 : g2 + 20 | 0) >> 2] = a2;
                          if (!a2) break;
                        }
                        c[a2 + 24 >> 2] = g2;
                        b2 = c[j2 + 16 >> 2] | 0;
                        if (b2 | 0) {
                          c[a2 + 16 >> 2] = b2;
                          c[b2 + 24 >> 2] = a2;
                        }
                        b2 = c[j2 + 16 + 4 >> 2] | 0;
                        if (b2 | 0) {
                          c[a2 + 20 >> 2] = b2;
                          c[b2 + 24 >> 2] = a2;
                        }
                      }
                    }
                  while (0);
                  c[i2 + 4 >> 2] = f2 | 1;
                  c[h2 + f2 >> 2] = f2;
                  if ((i2 | 0) == (c[741] | 0)) {
                    c[738] = f2;
                    return;
                  }
                } else {
                  c[j2 + 4 >> 2] = d2 & -2;
                  c[i2 + 4 >> 2] = b2 | 1;
                  c[h2 + b2 >> 2] = b2;
                  f2 = b2;
                }
                d2 = f2 >>> 3;
                if (f2 >>> 0 < 256) {
                  b2 = c[736] | 0;
                  if (!(b2 & 1 << d2)) {
                    c[736] = b2 | 1 << d2;
                    b2 = 2984 + (d2 << 1 << 2) | 0;
                    a2 = 2984 + (d2 << 1 << 2) + 8 | 0;
                  } else {
                    b2 = c[2984 + (d2 << 1 << 2) + 8 >> 2] | 0;
                    a2 = 2984 + (d2 << 1 << 2) + 8 | 0;
                  }
                  c[a2 >> 2] = i2;
                  c[b2 + 12 >> 2] = i2;
                  c[i2 + 8 >> 2] = b2;
                  c[i2 + 12 >> 2] = 2984 + (d2 << 1 << 2);
                  return;
                }
                b2 = f2 >>> 8;
                if (b2) if (f2 >>> 0 > 16777215) e2 = 31;
                else {
                  e2 = b2 << ((b2 + 1048320 | 0) >>> 16 & 8) << (((b2 << ((b2 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4);
                  e2 = 14 - (((b2 << ((b2 + 1048320 | 0) >>> 16 & 8)) + 520192 | 0) >>> 16 & 4 | (b2 + 1048320 | 0) >>> 16 & 8 | (e2 + 245760 | 0) >>> 16 & 2) + (e2 << ((e2 + 245760 | 0) >>> 16 & 2) >>> 15) | 0;
                  e2 = f2 >>> (e2 + 7 | 0) & 1 | e2 << 1;
                }
                else e2 = 0;
                b2 = 3248 + (e2 << 2) | 0;
                c[i2 + 28 >> 2] = e2;
                c[i2 + 20 >> 2] = 0;
                c[i2 + 16 >> 2] = 0;
                a2 = c[737] | 0;
                d2 = 1 << e2;
                a: do
                  if (!(a2 & d2)) {
                    c[737] = a2 | d2;
                    c[b2 >> 2] = i2;
                    c[i2 + 24 >> 2] = b2;
                    c[i2 + 12 >> 2] = i2;
                    c[i2 + 8 >> 2] = i2;
                  } else {
                    b2 = c[b2 >> 2] | 0;
                    b: do
                      if ((c[b2 + 4 >> 2] & -8 | 0) != (f2 | 0)) {
                        e2 = f2 << ((e2 | 0) == 31 ? 0 : 25 - (e2 >>> 1) | 0);
                        while (1) {
                          d2 = b2 + 16 + (e2 >>> 31 << 2) | 0;
                          a2 = c[d2 >> 2] | 0;
                          if (!a2) break;
                          if ((c[a2 + 4 >> 2] & -8 | 0) == (f2 | 0)) {
                            b2 = a2;
                            break b;
                          } else {
                            e2 = e2 << 1;
                            b2 = a2;
                          }
                        }
                        c[d2 >> 2] = i2;
                        c[i2 + 24 >> 2] = b2;
                        c[i2 + 12 >> 2] = i2;
                        c[i2 + 8 >> 2] = i2;
                        break a;
                      }
                    while (0);
                    h2 = b2 + 8 | 0;
                    j2 = c[h2 >> 2] | 0;
                    c[j2 + 12 >> 2] = i2;
                    c[h2 >> 2] = i2;
                    c[i2 + 8 >> 2] = j2;
                    c[i2 + 12 >> 2] = b2;
                    c[i2 + 24 >> 2] = 0;
                  }
                while (0);
                j2 = (c[744] | 0) + -1 | 0;
                c[744] = j2;
                if (j2 | 0) return;
                b2 = 3400;
                while (1) {
                  b2 = c[b2 >> 2] | 0;
                  if (!b2) break;
                  else b2 = b2 + 8 | 0;
                }
                c[744] = -1;
                return;
              }
              function Qa(a2, b2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                var c2 = 0, d2 = 0, e2 = 0;
                c2 = r(b2 & 65535, a2 & 65535) | 0;
                e2 = (c2 >>> 16) + (r(b2 & 65535, a2 >>> 16) | 0) | 0;
                d2 = r(b2 >>> 16, a2 & 65535) | 0;
                return (u((e2 >>> 16) + (r(b2 >>> 16, a2 >>> 16) | 0) + (((e2 & 65535) + d2 | 0) >>> 16) | 0), e2 + d2 << 16 | c2 & 65535 | 0) | 0;
              }
              function Ra(a2, b2, c2, d2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                d2 = d2 | 0;
                var e2 = 0, f2 = 0;
                e2 = Qa(a2, c2) | 0;
                f2 = v() | 0;
                return (u((r(b2, c2) | 0) + (r(d2, a2) | 0) + f2 | f2 & 0 | 0), e2 | 0 | 0) | 0;
              }
              function Sa(a2, b2, c2, d2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                d2 = d2 | 0;
                return (u(b2 + d2 + (a2 + c2 >>> 0 >>> 0 < a2 >>> 0 | 0) >>> 0 | 0), a2 + c2 >>> 0 | 0) | 0;
              }
              function Ta(a2, b2, c2, d2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                d2 = d2 | 0;
                d2 = b2 - d2 - (c2 >>> 0 > a2 >>> 0 | 0) >>> 0;
                return (u(d2 | 0), a2 - c2 >>> 0 | 0) | 0;
              }
              function Ua(a2) {
                a2 = a2 | 0;
                return (a2 ? 31 - (s(a2 ^ a2 - 1) | 0) | 0 : 32) | 0;
              }
              function Va(a2, b2, d2, e2, f2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                f2 = f2 | 0;
                var g2 = 0, h2 = 0, i2 = 0, j2 = 0, k2 = 0, l2 = 0, m2 = 0, n2 = 0, o2 = 0, p2 = 0;
                if (!b2) if (!e2) {
                  if (f2 | 0) {
                    c[f2 >> 2] = (a2 >>> 0) % (d2 >>> 0);
                    c[f2 + 4 >> 2] = 0;
                  }
                  e2 = 0;
                  f2 = (a2 >>> 0) / (d2 >>> 0) >>> 0;
                  return (u(e2 | 0), f2) | 0;
                } else {
                  if (!f2) {
                    e2 = 0;
                    f2 = 0;
                    return (u(e2 | 0), f2) | 0;
                  }
                  c[f2 >> 2] = a2 | 0;
                  c[f2 + 4 >> 2] = b2 & 0;
                  e2 = 0;
                  f2 = 0;
                  return (u(e2 | 0), f2) | 0;
                }
                do
                  if (d2) {
                    if (e2 | 0) {
                      h2 = (s(e2 | 0) | 0) - (s(b2 | 0) | 0) | 0;
                      if (h2 >>> 0 <= 31) {
                        n2 = h2 + 1 | 0;
                        i2 = a2 >>> ((h2 + 1 | 0) >>> 0) & h2 - 31 >> 31 | b2 << 31 - h2;
                        m2 = b2 >>> ((h2 + 1 | 0) >>> 0) & h2 - 31 >> 31;
                        g2 = 0;
                        h2 = a2 << 31 - h2;
                        break;
                      }
                      if (!f2) {
                        e2 = 0;
                        f2 = 0;
                        return (u(e2 | 0), f2) | 0;
                      }
                      c[f2 >> 2] = a2 | 0;
                      c[f2 + 4 >> 2] = b2 | b2 & 0;
                      e2 = 0;
                      f2 = 0;
                      return (u(e2 | 0), f2) | 0;
                    }
                    if (d2 - 1 & d2 | 0) {
                      h2 = (s(d2 | 0) | 0) + 33 - (s(b2 | 0) | 0) | 0;
                      n2 = h2;
                      i2 = 32 - h2 - 1 >> 31 & b2 >>> ((h2 - 32 | 0) >>> 0) | (b2 << 32 - h2 | a2 >>> (h2 >>> 0)) & h2 - 32 >> 31;
                      m2 = h2 - 32 >> 31 & b2 >>> (h2 >>> 0);
                      g2 = a2 << 64 - h2 & 32 - h2 >> 31;
                      h2 = (b2 << 64 - h2 | a2 >>> ((h2 - 32 | 0) >>> 0)) & 32 - h2 >> 31 | a2 << 32 - h2 & h2 - 33 >> 31;
                      break;
                    }
                    if (f2 | 0) {
                      c[f2 >> 2] = d2 - 1 & a2;
                      c[f2 + 4 >> 2] = 0;
                    }
                    if ((d2 | 0) == 1) {
                      e2 = b2 | b2 & 0;
                      f2 = a2 | 0 | 0;
                      return (u(e2 | 0), f2) | 0;
                    } else {
                      f2 = Ua(d2 | 0) | 0;
                      e2 = b2 >>> (f2 >>> 0) | 0;
                      f2 = b2 << 32 - f2 | a2 >>> (f2 >>> 0) | 0;
                      return (u(e2 | 0), f2) | 0;
                    }
                  } else {
                    if (!e2) {
                      if (f2 | 0) {
                        c[f2 >> 2] = (b2 >>> 0) % (d2 >>> 0);
                        c[f2 + 4 >> 2] = 0;
                      }
                      e2 = 0;
                      f2 = (b2 >>> 0) / (d2 >>> 0) >>> 0;
                      return (u(e2 | 0), f2) | 0;
                    }
                    if (!a2) {
                      if (f2 | 0) {
                        c[f2 >> 2] = 0;
                        c[f2 + 4 >> 2] = (b2 >>> 0) % (e2 >>> 0);
                      }
                      d2 = 0;
                      f2 = (b2 >>> 0) / (e2 >>> 0) >>> 0;
                      return (u(d2 | 0), f2) | 0;
                    }
                    if (!(e2 - 1 & e2)) {
                      if (f2 | 0) {
                        c[f2 >> 2] = a2 | 0;
                        c[f2 + 4 >> 2] = e2 - 1 & b2 | b2 & 0;
                      }
                      d2 = 0;
                      f2 = b2 >>> ((Ua(e2 | 0) | 0) >>> 0);
                      return (u(d2 | 0), f2) | 0;
                    }
                    h2 = (s(e2 | 0) | 0) - (s(b2 | 0) | 0) | 0;
                    if (h2 >>> 0 <= 30) {
                      n2 = h2 + 1 | 0;
                      i2 = b2 << 31 - h2 | a2 >>> ((h2 + 1 | 0) >>> 0);
                      m2 = b2 >>> ((h2 + 1 | 0) >>> 0);
                      g2 = 0;
                      h2 = a2 << 31 - h2;
                      break;
                    }
                    if (!f2) {
                      e2 = 0;
                      f2 = 0;
                      return (u(e2 | 0), f2) | 0;
                    }
                    c[f2 >> 2] = a2 | 0;
                    c[f2 + 4 >> 2] = b2 | b2 & 0;
                    e2 = 0;
                    f2 = 0;
                    return (u(e2 | 0), f2) | 0;
                  }
                while (0);
                if (!n2) {
                  j2 = h2;
                  b2 = m2;
                  a2 = 0;
                  h2 = 0;
                } else {
                  k2 = Sa(d2 | 0 | 0, e2 | e2 & 0 | 0, -1, -1) | 0;
                  l2 = v() | 0;
                  j2 = h2;
                  b2 = m2;
                  a2 = n2;
                  h2 = 0;
                  do {
                    p2 = j2;
                    j2 = g2 >>> 31 | j2 << 1;
                    g2 = h2 | g2 << 1;
                    p2 = i2 << 1 | p2 >>> 31 | 0;
                    o2 = i2 >>> 31 | b2 << 1 | 0;
                    Ta(k2 | 0, l2 | 0, p2 | 0, o2 | 0) | 0;
                    n2 = v() | 0;
                    m2 = n2 >> 31 | ((n2 | 0) < 0 ? -1 : 0) << 1;
                    h2 = m2 & 1;
                    i2 = Ta(p2 | 0, o2 | 0, m2 & (d2 | 0) | 0, (((n2 | 0) < 0 ? -1 : 0) >> 31 | ((n2 | 0) < 0 ? -1 : 0) << 1) & (e2 | e2 & 0) | 0) | 0;
                    b2 = v() | 0;
                    a2 = a2 - 1 | 0;
                  } while ((a2 | 0) != 0);
                  a2 = 0;
                }
                if (f2 | 0) {
                  c[f2 >> 2] = i2;
                  c[f2 + 4 >> 2] = b2;
                }
                o2 = (g2 | 0) >>> 31 | j2 << 1 | (0 << 1 | g2 >>> 31) & 0 | a2;
                p2 = (g2 << 1 | 0 >>> 31) & -2 | h2;
                return (u(o2 | 0), p2) | 0;
              }
              function Wa(a2, b2, c2, d2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                d2 = d2 | 0;
                return Va(a2, b2, c2, d2, 0) | 0;
              }
              function Xa(a2, b2, c2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                if ((c2 | 0) < 32) {
                  u(b2 >>> c2 | 0);
                  return a2 >>> c2 | (b2 & (1 << c2) - 1) << 32 - c2;
                }
                u(0);
                return b2 >>> c2 - 32 | 0;
              }
              function Ya(a2, b2, c2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                if ((c2 | 0) < 32) {
                  u(b2 << c2 | (a2 & (1 << c2) - 1 << 32 - c2) >>> 32 - c2 | 0);
                  return a2 << c2;
                }
                u(a2 << c2 - 32 | 0);
                return 0;
              }
              function Za(a2) {
                a2 = a2 | 0;
                return (a2 & 255) << 24 | (a2 >> 8 & 255) << 16 | (a2 >> 16 & 255) << 8 | a2 >>> 24 | 0;
              }
              function _a(b2, d2, e2) {
                b2 = b2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                var f2 = 0, g2 = 0, h2 = 0;
                if ((e2 | 0) >= 8192) {
                  D(b2 | 0, d2 | 0, e2 | 0) | 0;
                  return b2 | 0;
                }
                h2 = b2 | 0;
                g2 = b2 + e2 | 0;
                if ((b2 & 3) == (d2 & 3)) {
                  while (b2 & 3) {
                    if (!e2) return h2 | 0;
                    a[b2 >> 0] = a[d2 >> 0] | 0;
                    b2 = b2 + 1 | 0;
                    d2 = d2 + 1 | 0;
                    e2 = e2 - 1 | 0;
                  }
                  e2 = g2 & -4 | 0;
                  f2 = e2 - 64 | 0;
                  while ((b2 | 0) <= (f2 | 0)) {
                    c[b2 >> 2] = c[d2 >> 2];
                    c[b2 + 4 >> 2] = c[d2 + 4 >> 2];
                    c[b2 + 8 >> 2] = c[d2 + 8 >> 2];
                    c[b2 + 12 >> 2] = c[d2 + 12 >> 2];
                    c[b2 + 16 >> 2] = c[d2 + 16 >> 2];
                    c[b2 + 20 >> 2] = c[d2 + 20 >> 2];
                    c[b2 + 24 >> 2] = c[d2 + 24 >> 2];
                    c[b2 + 28 >> 2] = c[d2 + 28 >> 2];
                    c[b2 + 32 >> 2] = c[d2 + 32 >> 2];
                    c[b2 + 36 >> 2] = c[d2 + 36 >> 2];
                    c[b2 + 40 >> 2] = c[d2 + 40 >> 2];
                    c[b2 + 44 >> 2] = c[d2 + 44 >> 2];
                    c[b2 + 48 >> 2] = c[d2 + 48 >> 2];
                    c[b2 + 52 >> 2] = c[d2 + 52 >> 2];
                    c[b2 + 56 >> 2] = c[d2 + 56 >> 2];
                    c[b2 + 60 >> 2] = c[d2 + 60 >> 2];
                    b2 = b2 + 64 | 0;
                    d2 = d2 + 64 | 0;
                  }
                  while ((b2 | 0) < (e2 | 0)) {
                    c[b2 >> 2] = c[d2 >> 2];
                    b2 = b2 + 4 | 0;
                    d2 = d2 + 4 | 0;
                  }
                } else {
                  e2 = g2 - 4 | 0;
                  while ((b2 | 0) < (e2 | 0)) {
                    a[b2 >> 0] = a[d2 >> 0] | 0;
                    a[b2 + 1 >> 0] = a[d2 + 1 >> 0] | 0;
                    a[b2 + 2 >> 0] = a[d2 + 2 >> 0] | 0;
                    a[b2 + 3 >> 0] = a[d2 + 3 >> 0] | 0;
                    b2 = b2 + 4 | 0;
                    d2 = d2 + 4 | 0;
                  }
                }
                while ((b2 | 0) < (g2 | 0)) {
                  a[b2 >> 0] = a[d2 >> 0] | 0;
                  b2 = b2 + 1 | 0;
                  d2 = d2 + 1 | 0;
                }
                return h2 | 0;
              }
              function $a(b2, d2, e2) {
                b2 = b2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                var f2 = 0, g2 = 0;
                f2 = b2 + e2 | 0;
                d2 = d2 & 255;
                if ((e2 | 0) >= 67) {
                  while (b2 & 3) {
                    a[b2 >> 0] = d2;
                    b2 = b2 + 1 | 0;
                  }
                  g2 = d2 | d2 << 8 | d2 << 16 | d2 << 24;
                  while ((b2 | 0) <= ((f2 & -4) - 64 | 0)) {
                    c[b2 >> 2] = g2;
                    c[b2 + 4 >> 2] = g2;
                    c[b2 + 8 >> 2] = g2;
                    c[b2 + 12 >> 2] = g2;
                    c[b2 + 16 >> 2] = g2;
                    c[b2 + 20 >> 2] = g2;
                    c[b2 + 24 >> 2] = g2;
                    c[b2 + 28 >> 2] = g2;
                    c[b2 + 32 >> 2] = g2;
                    c[b2 + 36 >> 2] = g2;
                    c[b2 + 40 >> 2] = g2;
                    c[b2 + 44 >> 2] = g2;
                    c[b2 + 48 >> 2] = g2;
                    c[b2 + 52 >> 2] = g2;
                    c[b2 + 56 >> 2] = g2;
                    c[b2 + 60 >> 2] = g2;
                    b2 = b2 + 64 | 0;
                  }
                  while ((b2 | 0) < (f2 & -4 | 0)) {
                    c[b2 >> 2] = g2;
                    b2 = b2 + 4 | 0;
                  }
                }
                while ((b2 | 0) < (f2 | 0)) {
                  a[b2 >> 0] = d2;
                  b2 = b2 + 1 | 0;
                }
                return f2 - e2 | 0;
              }
              function ab(a2) {
                a2 = a2 | 0;
                var b2 = 0, d2 = 0;
                d2 = C() | 0;
                b2 = c[i >> 2] | 0;
                if ((a2 | 0) > 0 & (b2 + a2 | 0) < (b2 | 0) | (b2 + a2 | 0) < 0) {
                  H(b2 + a2 | 0) | 0;
                  w(12);
                  return -1;
                }
                if ((b2 + a2 | 0) > (d2 | 0)) {
                  if (!(E(b2 + a2 | 0) | 0)) {
                    w(12);
                    return -1;
                  }
                }
                c[i >> 2] = b2 + a2;
                return b2 | 0;
              }
              function bb(a2, b2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                return Q[a2 & 1](b2 | 0) | 0;
              }
              function cb(a2, b2, c2, d2, e2, f2, g2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = +c2;
                d2 = d2 | 0;
                e2 = e2 | 0;
                f2 = f2 | 0;
                g2 = g2 | 0;
                return R[a2 & 1](b2 | 0, +c2, d2 | 0, e2 | 0, f2 | 0, g2 | 0) | 0;
              }
              function db(a2, b2, c2, d2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                d2 = d2 | 0;
                return S[a2 & 1](b2 | 0, c2 | 0, d2 | 0) | 0;
              }
              function eb(a2, b2, c2, d2, e2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                return T[a2 & 1](b2 | 0, c2 | 0, d2 | 0, e2 | 0) | 0;
              }
              function fb(a2, b2, c2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                U[a2 & 1](b2 | 0, c2 | 0);
              }
              function gb(a2) {
                a2 = a2 | 0;
                t(0);
                return 0;
              }
              function hb(a2, b2, c2, d2, e2, f2) {
                a2 = a2 | 0;
                b2 = +b2;
                c2 = c2 | 0;
                d2 = d2 | 0;
                e2 = e2 | 0;
                f2 = f2 | 0;
                t(1);
                return 0;
              }
              function ib(a2, b2, c2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                t(2);
                return 0;
              }
              function jb(a2, b2, c2, d2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                c2 = c2 | 0;
                d2 = d2 | 0;
                t(3);
                return 0;
              }
              function kb(a2, b2) {
                a2 = a2 | 0;
                b2 = b2 | 0;
                t(4);
              }
              var Q = [gb, ga];
              var R = [hb, xa];
              var S = [ib, ha];
              var T = [jb, ia];
              var U = [kb, ya];
              return { ___errno_location: ka, ___muldi3: Ra, ___udivdi3: Wa, _abort_run: aa, _bitshift64Lshr: Xa, _bitshift64Shl: Ya, _enable_debug: ba, _free: Pa, _i64Add: Sa, _i64Subtract: Ta, _llvm_bswap_i32: Za, _malloc: Oa, _memcpy: _a, _memset: $a, _ping: _, _read_register: ca, _reset: ea, _run: $, _sbrk: ab, _set_stop_address: Z, _write_register: da, dynCall_ii: bb, dynCall_iidiiii: cb, dynCall_iiii: db, dynCall_iiiii: eb, dynCall_vii: fb, establishStackSpace: Y, stackAlloc: V, stackRestore: X, stackSave: W };
            })(asmGlobalArg, asmLibraryArg, buffer)
          );
          var ___errno_location = Module2["___errno_location"] = asm["___errno_location"];
          var ___muldi3 = Module2["___muldi3"] = asm["___muldi3"];
          var ___udivdi3 = Module2["___udivdi3"] = asm["___udivdi3"];
          var _abort_run = Module2["_abort_run"] = asm["_abort_run"];
          var _bitshift64Lshr = Module2["_bitshift64Lshr"] = asm["_bitshift64Lshr"];
          var _bitshift64Shl = Module2["_bitshift64Shl"] = asm["_bitshift64Shl"];
          var _enable_debug = Module2["_enable_debug"] = asm["_enable_debug"];
          var _free = Module2["_free"] = asm["_free"];
          var _i64Add = Module2["_i64Add"] = asm["_i64Add"];
          var _i64Subtract = Module2["_i64Subtract"] = asm["_i64Subtract"];
          var _llvm_bswap_i32 = Module2["_llvm_bswap_i32"] = asm["_llvm_bswap_i32"];
          var _malloc = Module2["_malloc"] = asm["_malloc"];
          var _memcpy = Module2["_memcpy"] = asm["_memcpy"];
          var _memset = Module2["_memset"] = asm["_memset"];
          var _ping = Module2["_ping"] = asm["_ping"];
          var _read_register = Module2["_read_register"] = asm["_read_register"];
          var _reset = Module2["_reset"] = asm["_reset"];
          var _run = Module2["_run"] = asm["_run"];
          var _sbrk = Module2["_sbrk"] = asm["_sbrk"];
          var _set_stop_address = Module2["_set_stop_address"] = asm["_set_stop_address"];
          var _write_register = Module2["_write_register"] = asm["_write_register"];
          var establishStackSpace = Module2["establishStackSpace"] = asm["establishStackSpace"];
          var stackAlloc = Module2["stackAlloc"] = asm["stackAlloc"];
          var stackRestore = Module2["stackRestore"] = asm["stackRestore"];
          var stackSave = Module2["stackSave"] = asm["stackSave"];
          var dynCall_ii = Module2["dynCall_ii"] = asm["dynCall_ii"];
          var dynCall_iidiiii = Module2["dynCall_iidiiii"] = asm["dynCall_iidiiii"];
          var dynCall_iiii = Module2["dynCall_iiii"] = asm["dynCall_iiii"];
          var dynCall_iiiii = Module2["dynCall_iiiii"] = asm["dynCall_iiiii"];
          var dynCall_vii = Module2["dynCall_vii"] = asm["dynCall_vii"];
          Module2["asm"] = asm;
          Module2["ccall"] = ccall;
          if (memoryInitializer) {
            if (!isDataURI(memoryInitializer)) {
              memoryInitializer = locateFile(memoryInitializer);
            }
            if (ENVIRONMENT_IS_NODE || ENVIRONMENT_IS_SHELL) {
              var data = readBinary(memoryInitializer);
              HEAPU8.set(data, GLOBAL_BASE);
            } else {
              addRunDependency("memory initializer");
              var applyMemoryInitializer = function(data2) {
                if (data2.byteLength) data2 = new Uint8Array(data2);
                HEAPU8.set(data2, GLOBAL_BASE);
                if (Module2["memoryInitializerRequest"]) delete Module2["memoryInitializerRequest"].response;
                removeRunDependency("memory initializer");
              };
              var doBrowserLoad = function() {
                readAsync(memoryInitializer, applyMemoryInitializer, function() {
                  throw "could not load memory initializer " + memoryInitializer;
                });
              };
              var memoryInitializerBytes = tryParseAsDataURI(memoryInitializer);
              if (memoryInitializerBytes) {
                applyMemoryInitializer(memoryInitializerBytes.buffer);
              } else if (Module2["memoryInitializerRequest"]) {
                var useRequest = function() {
                  var request = Module2["memoryInitializerRequest"];
                  var response = request.response;
                  if (request.status !== 200 && request.status !== 0) {
                    var data2 = tryParseAsDataURI(Module2["memoryInitializerRequestURL"]);
                    if (data2) {
                      response = data2.buffer;
                    } else {
                      console.warn("a problem seems to have happened with Module.memoryInitializerRequest, status: " + request.status + ", retrying " + memoryInitializer);
                      doBrowserLoad();
                      return;
                    }
                  }
                  applyMemoryInitializer(response);
                };
                if (Module2["memoryInitializerRequest"].response) {
                  setTimeout(useRequest, 0);
                } else {
                  Module2["memoryInitializerRequest"].addEventListener("load", useRequest);
                }
              } else {
                doBrowserLoad();
              }
            }
          }
          var calledRun;
          Module2["then"] = function(func) {
            if (calledRun) {
              func(Module2);
            } else {
              var old = Module2["onRuntimeInitialized"];
              Module2["onRuntimeInitialized"] = function() {
                if (old) old();
                func(Module2);
              };
            }
            return Module2;
          };
          function ExitStatus(status) {
            this.name = "ExitStatus";
            this.message = "Program terminated with exit(" + status + ")";
            this.status = status;
          }
          dependenciesFulfilled = function runCaller() {
            if (!calledRun) run();
            if (!calledRun) dependenciesFulfilled = runCaller;
          };
          function run(args) {
            args = args || arguments_;
            if (runDependencies > 0) {
              return;
            }
            preRun();
            if (runDependencies > 0) return;
            function doRun() {
              if (calledRun) return;
              calledRun = true;
              if (ABORT) return;
              initRuntime();
              preMain();
              if (Module2["onRuntimeInitialized"]) Module2["onRuntimeInitialized"]();
              postRun();
            }
            if (Module2["setStatus"]) {
              Module2["setStatus"]("Running...");
              setTimeout(function() {
                setTimeout(function() {
                  Module2["setStatus"]("");
                }, 1);
                doRun();
              }, 1);
            } else {
              doRun();
            }
          }
          Module2["run"] = run;
          function exit(status, implicit) {
            if (implicit && noExitRuntime && status === 0) {
              return;
            }
            if (noExitRuntime) {
            } else {
              ABORT = true;
              EXITSTATUS = status;
              exitRuntime();
              if (Module2["onExit"]) Module2["onExit"](status);
            }
            quit_(status, new ExitStatus(status));
          }
          function abort(what) {
            if (Module2["onAbort"]) {
              Module2["onAbort"](what);
            }
            what += "";
            out(what);
            err(what);
            ABORT = true;
            EXITSTATUS = 1;
            throw "abort(" + what + "). Build with -s ASSERTIONS=1 for more info.";
          }
          Module2["abort"] = abort;
          if (Module2["preInit"]) {
            if (typeof Module2["preInit"] == "function") Module2["preInit"] = [Module2["preInit"]];
            while (Module2["preInit"].length > 0) {
              Module2["preInit"].pop()();
            }
          }
          noExitRuntime = true;
          run();
          return Module2;
        });
      })();
      if (typeof exports === "object" && typeof module === "object")
        module.exports = Module;
      else if (typeof define === "function" && define["amd"])
        define([], function() {
          return Module;
        });
      else if (typeof exports === "object")
        exports["Module"] = Module;
      module.exports = Module;
    }
  });

  // node_modules/thumbulator.ts/lib/Thumbulator.js
  var require_Thumbulator = __commonJS({
    "node_modules/thumbulator.ts/lib/Thumbulator.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es62(), __toCommonJS(tslib_es6_exports2));
      var nativeThumbulator = require_thumbulator();
      var Thumbulator = (function() {
        function Thumbulator2(bus, options) {
          if (options === void 0) {
            options = {};
          }
          this._module = null;
          this._options = null;
          this._options = tslib_1.__assign({ stopAddress: 0 }, options);
          this._module = nativeThumbulator(this._getApi(bus, this._options));
          this.enableDebug(false);
        }
        Thumbulator2.prototype.init = function() {
          return tslib_1.__awaiter(this, void 0, void 0, function() {
            return tslib_1.__generator(this, function(_a) {
              this._module._set_stop_address(this._options.stopAddress);
              return [2];
            });
          });
        };
        Thumbulator2.prototype.ping = function() {
          return this._module.ccall("ping", "string", [], []);
        };
        Thumbulator2.prototype.run = function(cycles) {
          return this._module._run(cycles);
        };
        Thumbulator2.prototype.abort = function() {
          this._module._abort_run();
        };
        Thumbulator2.prototype.enableDebug = function(enable) {
          this._module._enable_debug(enable ? 1 : 0);
        };
        Thumbulator2.prototype.reset = function() {
          this._module._reset();
        };
        Thumbulator2.prototype.readRegister = function(register) {
          if (register < 0 || register > 15) {
            throw new Error("illegal thumb register " + register);
          }
          return this._module._read_register(register);
        };
        Thumbulator2.prototype.writeRegister = function(register, value) {
          if (register < 0 || register > 15) {
            throw new Error("illegal thumb register " + register);
          }
          this._module._write_register(register, value);
        };
        Thumbulator2.prototype._getApi = function(bus, options) {
          var printer = options.printer || (function(data) {
            return console.log("thumbulator: " + data);
          });
          return {
            print: printer,
            printErr: printer,
            trapOnInstructionFetch: options.trapOnInstructionFetch || (function() {
              return 0;
            }),
            trapOnBx32: options.trapOnBx32 || (function() {
              return 3;
            }),
            busRead16: bus.read16,
            busRead32: bus.read32 || (function(address) {
              return bus.read16(address) & 65535 | bus.read16(address + 2) << 16;
            }),
            busWrite16: bus.write16,
            busWrite32: bus.write32 || (function(address, value) {
              return bus.write16(address, value & 65535), bus.write16(address + 2, value >>> 16);
            })
          };
        };
        return Thumbulator2;
      })();
      exports.default = Thumbulator;
    }
  });

  // node_modules/6502.ts/lib/tools/hex.js
  var require_hex = __commonJS({
    "node_modules/6502.ts/lib/tools/hex.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.decode = exports.encode = void 0;
      function encodeWithPrefix(value, width, signed = true, prefix = "") {
        if (!signed && value < 0) {
          return encodeWithPrefix(value >>> 16, width && width > 8 ? width - 4 : 4, false, prefix) + encodeWithPrefix(value & 65535, 4);
        }
        let result = Math.abs(value).toString(16).toUpperCase();
        if (typeof width !== "undefined") {
          while (result.length < width) {
            result = "0" + result;
          }
        }
        return (value < 0 ? "-" : "") + prefix + result;
      }
      function encode(value, width, signed = true) {
        return encodeWithPrefix(value, width, signed, "$");
      }
      exports.encode = encode;
      function decode(value) {
        const sign = value.match(/^-/) ? -1 : 1;
        let stripped = value.replace(/^-/, "").toUpperCase();
        if (stripped.match(/^0X[0-9A-F]+$/)) {
          stripped = stripped.replace(/^0x/, "");
        } else if (stripped.match(/^\$[0-9A-F]+$/)) {
          stripped = stripped.replace(/^\$/, "");
        } else {
          throw new TypeError("invalid hex number " + value);
        }
        return sign * parseInt(stripped, 16);
      }
      exports.decode = decode;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/harmony/Soc.js
  var require_Soc = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/harmony/Soc.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var thumbulator_ts_1 = tslib_1.__importDefault(require_Thumbulator());
      var microevent_ts_1 = require_lib();
      var hex_1 = require_hex();
      function hostIsLittleEndian() {
        const buffer8 = new Uint8Array([1, 2, 3, 4]), buffer32 = new Uint32Array(buffer8.buffer);
        return buffer32[0] === 67305985;
      }
      var Soc = class {
        constructor(blx32Handler = () => 3) {
          this.trap = new microevent_ts_1.Event();
          this._thumbulatorBus = {
            read16: (address) => {
              if (address & 1) {
                this._triggerTrap(`unaligned 16 bit ARM read from ${(0, hex_1.encode)(address, 8, false)}`);
                return 0;
              }
              const region = address >>> 28, addr = address & 268435455;
              switch (region) {
                case 0:
                  if (addr < 32768) {
                    return this.getRom16(addr);
                  }
                  break;
                case 4:
                  if (addr < 8192) {
                    return this.getRam16(addr);
                  }
                  break;
                case 14:
                  switch (addr) {
                    case 2080768:
                      return this._armMamcr;
                  }
                  break;
                default:
              }
              this._triggerTrap(`invalid 16 bit ARM read from ${(0, hex_1.encode)(address, 8, false)}`);
            },
            read32: (address) => {
              if (address & 3) {
                this._triggerTrap(`unaligned 32 bit ARM read from ${(0, hex_1.encode)(address, 8, false)}`);
                return 0;
              }
              const region = address >>> 28, addr = address & 268435455;
              switch (region) {
                case 0:
                  if (addr < 32768) {
                    return this.getRom32(addr);
                  }
                  break;
                case 4:
                  if (addr < 8192) {
                    return this.getRam32(addr);
                  }
                  break;
                case 14:
                  switch (addr) {
                    case 32772:
                    case 32776:
                      return 0;
                  }
                  break;
                default:
              }
              this._triggerTrap(`invalid 32 bit ARM read from ${(0, hex_1.encode)(address, 8, false)}`);
            },
            write16: (address, value) => {
              if (address & 1) {
                this._triggerTrap(`unaligned 16 bit ARM write: ${(0, hex_1.encode)(value, 4)} -> ${(0, hex_1.encode)(address, 8, false)}`);
                return;
              }
              const region = address >>> 28, addr = address & 268435455;
              switch (region) {
                case 4:
                  if (addr < 8192) {
                    this.setRam16(addr, value & 65535);
                    return;
                  }
                  break;
                case 14:
                  switch (addr) {
                    case 2080768:
                      this._armMamcr = value;
                      return;
                  }
                  break;
              }
              this._triggerTrap(`invalid 16 bit ARM write: ${(0, hex_1.encode)(value, 4)} -> ${(0, hex_1.encode)(address, 8, false)}`);
            },
            write32: (address, value) => {
              if (address & 3) {
                this._triggerTrap(`unaligned 32 bit ARM write: ${(0, hex_1.encode)(value, 8, false)} -> ${(0, hex_1.encode)(address, 8, false)}`);
                return;
              }
              const region = address >>> 28, addr = address & 268435455;
              switch (region) {
                case 4:
                  if (addr < 8192) {
                    this.setRam32(addr, value);
                    return;
                  }
                case 14:
                  switch (addr) {
                    case 32772:
                    case 32776:
                      return;
                  }
                  break;
              }
              this._triggerTrap(`invalid 32 bit ARM write: ${(0, hex_1.encode)(value, 8, false)} -> ${(0, hex_1.encode)(address, 8, false)}`);
            }
          };
          this._romBuffer = new ArrayBuffer(32768);
          this._ramBuffer = new ArrayBuffer(8192);
          this._armMamcr = 0;
          this._thumbulator = null;
          if (hostIsLittleEndian()) {
            this.getRom16 = (address) => this._rom16[address >>> 1];
            this.getRom32 = (address) => this._rom32[address >>> 2];
            this.getRam16 = (address) => this._ram16[address >>> 1];
            this.getRam32 = (address) => this._ram32[address >>> 2];
            this.setRam16 = (address, value) => this._ram16[address >>> 1] = value;
            this.setRam32 = (address, value) => this._ram32[address >>> 2] = value;
          } else {
            this.getRom16 = (address) => this._rom8[address] | this._rom8[address + 1] << 8;
            this.getRom32 = (address) => this._rom8[address] | this._rom8[address + 1] << 8 | this._rom8[address + 2] << 16 | this._rom8[address + 3] << 24;
            this.getRam16 = (address) => this._ram8[address] | this._ram8[address + 1] << 8;
            this.getRam32 = (address) => this._ram8[address] | this._ram8[address + 1] << 8 | this._ram8[address + 2] << 16 | this._ram8[address + 3] << 24;
            this.setRam16 = (address, value) => {
              this._ram8[address] = value & 255;
              this._ram8[address + 1] = value >>> 8 & 255;
            };
            this.setRam32 = (address, value) => {
              this._ram8[address] = value & 255;
              this._ram8[address + 1] = value >>> 8 & 255;
              this._ram8[address + 2] = value >>> 16 & 255;
              this._ram8[address + 3] = value >>> 24 & 255;
            };
          }
          this._rom8 = new Uint8Array(this._romBuffer);
          this._rom16 = new Uint16Array(this._romBuffer);
          this._rom32 = new Uint32Array(this._romBuffer);
          this._ram8 = new Uint8Array(this._ramBuffer);
          this._ram16 = new Uint16Array(this._ramBuffer);
          this._ram32 = new Uint32Array(this._ramBuffer);
          this._thumbulator = new thumbulator_ts_1.default(this._thumbulatorBus, {
            stopAddress: 32772,
            trapOnBx32: blx32Handler
          });
          this.reset();
        }
        init() {
          return this._thumbulator.init();
        }
        reset() {
        }
        getRom() {
          return this._rom8;
        }
        getRam() {
          return this._ram8;
        }
        run(entry) {
          this._thumbulator.reset();
          this._thumbulator.enableDebug(false);
          for (let i = 0; i <= 12; i++) {
            this._thumbulator.writeRegister(i, 0);
          }
          this._thumbulator.writeRegister(13, 1073749940);
          this._thumbulator.writeRegister(14, 32772 + 1);
          this._thumbulator.writeRegister(15, entry);
          this._armMamcr = 0;
          const trap = this._thumbulator.run(5e5);
          if (trap !== 20 && trap !== 10) {
            this._triggerTrap(`ARM execution trapped: ${trap}`);
          }
        }
        getThumbulator() {
          return this._thumbulator;
        }
        _triggerTrap(message) {
          this._thumbulator.abort();
          this.trap.dispatch(message);
        }
      };
      exports.default = Soc;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeDPCPlus.js
  var require_CartridgeDPCPlus = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeDPCPlus.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var Soc_1 = tslib_1.__importDefault(require_Soc());
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeDPCPlus = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._banks = new Array(6);
          this._fetchers = new Array(8);
          this._fractionalFetchers = new Array(8);
          this._musicFetchers = new Array(3);
          this._parameters = new Uint8Array(8);
          this._parameterIndex = 0;
          this._rng = 0;
          this._clockAccumulator = 0;
          this._lastCpuTime = 0;
          this._fastFetch = false;
          this._ldaPending = false;
          this._cpuTimeProvider = null;
          this._soc = new Soc_1.default();
          if (buffer.length < 28 * 1024 || buffer.length > 32768) {
            throw new Error(`not a DPC+ image: invalid lenght ${buffer.length}`);
          }
          this._rom = this._soc.getRom();
          for (let i = 0; i < 6; i++) {
            this._banks[i] = new Uint8Array(this._rom.buffer, 3072 + i * 4096, 4096);
          }
          this._ram = this._soc.getRam();
          this._imageRam = new Uint8Array(this._ram.buffer, 3072, 4096);
          const offset = 32768 - buffer.length;
          for (let i = 0; i < buffer.length; i++) {
            this._rom[offset + i] = buffer[i];
          }
          for (let i = 0; i < 8; i++) {
            this._fetchers[i] = new Fetcher();
            this._fractionalFetchers[i] = new FractionalFetcher();
          }
          for (let i = 0; i < 3; i++) {
            this._musicFetchers[i] = new MusicFetcher();
          }
          this._soc.trap.addHandler((message) => this.triggerTrap(2, message));
          this.reset();
        }
        static matchesBuffer(buffer) {
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, ["DPC+".split("").map((x) => x.charCodeAt(0))]);
          return signatureCounts[0] === 2;
        }
        init() {
          return this._soc.init();
        }
        reset() {
          this._soc.reset();
          this._currentBank = this._banks[5];
          for (let i = 0; i < 768; i++) {
            this._soc.setRam32(i << 2, this._soc.getRom32(i << 2));
          }
          for (let i = 6912; i < 8192; i++) {
            this._soc.setRam32(768 + i - 6912 << 2, this._soc.getRom32(i << 2));
          }
          this._currentBank = this._banks[5];
          for (let i = 0; i < 8; i++) {
            this._parameters[i] = 0;
          }
          for (let i = 0; i < 8; i++) {
            this._fetchers[i].reset();
            this._fractionalFetchers[i].reset();
          }
          for (let i = 0; i < 3; i++) {
            this._musicFetchers[i].reset();
          }
          this._parameterIndex = 0;
          this._fastFetch = this._ldaPending = false;
          this._rng = 725831748;
          this._lastCpuTime = 0;
          this._clockAccumulator = 0;
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_dpc_plus;
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        setCpuTimeProvider(provider) {
          this._cpuTimeProvider = provider;
          return this;
        }
        read(address) {
          return this._access(address, this._bus.getLastDataBusValue());
        }
        peek(address) {
          return this._currentBank[address & 4095];
        }
        write(address, value) {
          this._access(address, value);
        }
        triggerTrap(reason, message) {
          super.triggerTrap(reason, message);
        }
        _access(address, value) {
          address &= 4095;
          const readResult = this._currentBank[address];
          if (this._fastFetch && this._ldaPending && address > 127 && address < 4086 && readResult < 40) {
            address = readResult;
          }
          this._ldaPending = false;
          if (address < 40) {
            const idx = address & 7, fetcher = this._fetchers[idx], fractionalFetcher = this._fractionalFetchers[idx];
            let result = 0;
            switch (address >>> 3 & 7) {
              case 0:
                switch (idx) {
                  case 0:
                    this._advanceRng();
                    return this._rng & 255;
                  case 1:
                    this._rewindRng();
                    return this._rng & 255;
                  case 2:
                    return this._rng >>> 8 & 255;
                  case 3:
                    return this._rng >>> 16 & 255;
                  case 4:
                    return this._rng >>> 24 & 255;
                  case 5: {
                    this._clockMusicFetchers();
                    let acc = 0;
                    for (let i = 0; i < 3; i++) {
                      acc += this._imageRam[(this._musicFetchers[i].waveform << 5) + this._musicFetchers[i].waveformSample()];
                    }
                    return acc & 255;
                  }
                }
                return 0;
              case 1:
                result = this._imageRam[fetcher.pointer];
                fetcher.increment();
                return result;
              case 2:
                result = this._imageRam[fetcher.pointer] & fetcher.mask();
                fetcher.increment();
                return result;
              case 3:
                result = this._imageRam[fractionalFetcher.pointer >>> 8];
                fractionalFetcher.increment();
                return result;
              case 4:
                return idx < 4 ? fetcher.mask() : 0;
              default:
                return 0;
            }
          } else if (address < 128) {
            const idx = address & 7, fetcher = this._fetchers[idx], fractionalFetcher = this._fractionalFetchers[idx];
            switch (address - 40 >>> 3 & 15) {
              case 0:
                fractionalFetcher.setPointerLo(value);
                break;
              case 1:
                fractionalFetcher.setPointerHi(value);
                break;
              case 2:
                fractionalFetcher.setFraction(value);
                break;
              case 3:
                fetcher.top = value;
                break;
              case 4:
                fetcher.bottom = value;
                break;
              case 5:
                fetcher.setPointerLo(value);
                break;
              case 6:
                switch (idx) {
                  case 0:
                    this._fastFetch = value === 0;
                    break;
                  case 1:
                    if (this._parameterIndex < 8) {
                      this._parameters[this._parameterIndex++] = value;
                    }
                    break;
                  case 2:
                    this._dispatchFunction(value);
                    break;
                  case 5:
                  case 6:
                  case 7:
                    this._musicFetchers[idx - 5].waveform = value & 127;
                    break;
                }
                break;
              case 7:
                fetcher.decrement();
                this._imageRam[fetcher.pointer] = value;
                break;
              case 8:
                fetcher.setPointerHi(value);
                break;
              case 9:
                switch (idx) {
                  case 0:
                    this._rng = 725831748;
                    break;
                  case 1:
                    this._rng = this._rng & 4294967040 | value;
                    break;
                  case 2:
                    this._rng = this._rng & 4294902015 | value << 8;
                    break;
                  case 3:
                    this._rng = this._rng & 4278255615 | value << 16;
                    break;
                  case 4:
                    this._rng = this._rng & 16777215 | value << 24;
                    break;
                  case 5:
                  case 6:
                  case 7:
                    this._musicFetchers[idx - 5].frequency = this._soc.getRam32(8192 - 1024 + (value << 2));
                    break;
                }
                break;
              case 10:
                this._imageRam[fetcher.pointer] = value;
                fetcher.increment();
                break;
              default:
                break;
            }
          } else if (address > 4085 && address < 4092) {
            this._currentBank = this._banks[address - 4086];
          }
          if (this._fastFetch && address > 127 && address < 4086) {
            this._ldaPending = readResult === 169;
          }
          return readResult;
        }
        _clockMusicFetchers() {
          const cpuTime = this._cpuTimeProvider();
          this._clockAccumulator += (cpuTime - this._lastCpuTime) * 2e4;
          this._lastCpuTime = cpuTime;
          const clocks = Math.floor(this._clockAccumulator);
          this._clockAccumulator -= clocks;
          if (clocks === 0) {
            return;
          }
          for (let i = 0; i < 3; i++) {
            this._musicFetchers[i].increment(clocks);
          }
        }
        _dispatchFunction(index) {
          const romBase = this._parameters[0] + (this._parameters[1] << 8);
          switch (index) {
            case 0:
              this._parameterIndex = 0;
              break;
            case 1:
              for (let i = 0; i < this._parameters[3]; i++) {
                this._ram[3072 + (this._fetchers[this._parameters[2] & 7].pointer + i & 4095)] = this._rom[3072 + (romBase + i) % 29696];
              }
              this._parameterIndex = 0;
              break;
            case 2:
              for (let i = 0; i < this._parameters[3]; i++) {
                this._ram[3072 + (this._fetchers[this._parameters[2] & 7].pointer + i & 4095)] = this._parameters[0];
              }
              this._parameterIndex = 0;
              break;
            case 254:
            case 255:
              this._soc.run(3083);
              break;
          }
        }
        _advanceRng() {
          this._rng = (this._rng & 1 << 10 ? 279816990 : 0) ^ (this._rng >>> 11 | this._rng << 21);
        }
        _rewindRng() {
          this._rng = this._rng & 1 << 31 ? (279816990 ^ this._rng) << 11 | (279816990 ^ this._rng) >>> 21 : this._rng << 11 | this._rng >>> 21;
        }
      };
      exports.default = CartridgeDPCPlus;
      var Fetcher = class {
        constructor() {
          this.pointer = 0;
          this.top = 0;
          this.bottom = 0;
        }
        contructor() {
          this.reset();
        }
        reset() {
          this.pointer = this.top = this.bottom = 0;
        }
        setPointerHi(value) {
          this.pointer = this.pointer & 255 | (value & 15) << 8;
        }
        setPointerLo(value) {
          this.pointer = this.pointer & 3840 | value & 255;
        }
        increment() {
          this.pointer = this.pointer + 1 & 4095;
        }
        decrement() {
          this.pointer = this.pointer + 4095 & 4095;
        }
        mask() {
          return (this.top - (this.pointer & 255) & 255) > (this.top - this.bottom & 255) ? 255 : 0;
        }
      };
      var FractionalFetcher = class {
        constructor() {
          this.pointer = 0;
          this.fraction = 0;
        }
        contructor() {
          this.reset();
        }
        reset() {
          this.pointer = this.fraction = 0;
        }
        setPointerHi(value) {
          this.pointer = this.pointer & 65535 | (value & 15) << 16;
        }
        setPointerLo(value) {
          this.pointer = this.pointer & 983295 | (value & 255) << 8;
        }
        setFraction(value) {
          this.fraction = value;
          this.pointer &= 1048320;
        }
        increment() {
          this.pointer = this.pointer + this.fraction & 1048575;
        }
      };
      var MusicFetcher = class {
        constructor() {
          this.frequency = ~0;
          this.counter = ~0;
          this.waveform = 0;
          this.reset();
        }
        reset() {
          this.frequency = 0;
          this.waveform = 0;
          this.counter = 0;
        }
        increment(clocks) {
          this.counter = this.counter + clocks * this.frequency | 0;
        }
        waveformSample() {
          return this.counter >>> 27;
        }
      };
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeCDF.js
  var require_CartridgeCDF = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeCDF.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var Soc_1 = tslib_1.__importDefault(require_Soc());
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var CartridgeCDF = class _CartridgeCDF extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._handleBxCDF0 = (address) => {
            const thumbulator = this._soc.getThumbulator(), r2 = thumbulator.readRegister(2), r3 = thumbulator.readRegister(3);
            switch (address) {
              case 1762:
                this._musicStreams[r2 % 3].frequency = r3;
                return 0;
              case 1766:
                this._musicStreams[r2 % 3].counter = 0;
                return 0;
              case 1770:
                thumbulator.writeRegister(2, this._musicStreams[r2 % 3].counter);
                return 0;
              case 1774:
                this._musicStreams[r2 % 3].waveformSize = r3;
                return 0;
            }
            return 3;
          };
          this._handleBxCDF1 = (address) => {
            const thumbulator = this._soc.getThumbulator(), r2 = thumbulator.readRegister(2), r3 = thumbulator.readRegister(3);
            switch (address) {
              case 1874:
                this._musicStreams[r2 % 3].frequency = r3;
                return 0;
              case 1878:
                this._musicStreams[r2 % 3].counter = 0;
                return 0;
              case 1882:
                thumbulator.writeRegister(2, this._musicStreams[r2 % 3].counter);
                return 0;
              case 1886:
                this._musicStreams[r2 % 3].waveformSize = r3;
                return 0;
            }
            return 3;
          };
          this._banks = new Array(7);
          this._currentBank = null;
          this._rom = null;
          this._ram = null;
          this._displayRam = null;
          this._musicStreams = new Array(3);
          this._clockAccumulator = 0;
          this._lastCpuTime = 0;
          this._soc = null;
          this._fastFetch = false;
          this._digitalAudio = false;
          this._fastJumpCountdown = 0;
          this._fastFetchPending = false;
          this._jmpOperandAddress = 0;
          this._ldaOperandAddress = 0;
          this._datastreamBase = 0;
          this._datastreamIncrementBase = 0;
          this._waveformBase = 0;
          this._jumpstream = 0;
          this._jumpstreamMask = 0;
          this._amplitudeStream = 0;
          this._bus = null;
          this._cpuTimeProvider = null;
          const version = _CartridgeCDF.getVersion(buffer);
          switch (version) {
            case 0:
              this._jumpstreamMask = 255;
              this._amplitudeStream = 34;
              this._datastreamBase = 1760;
              this._datastreamIncrementBase = 1896;
              this._waveformBase = 2032;
              break;
            case 1:
              this._jumpstreamMask = 255;
              this._amplitudeStream = 34;
              this._datastreamBase = 160;
              this._datastreamIncrementBase = 296;
              this._waveformBase = 432;
              break;
            case 2:
              this._jumpstreamMask = 254;
              this._amplitudeStream = 35;
              this._datastreamBase = 152;
              this._datastreamIncrementBase = 292;
              this._waveformBase = 432;
              break;
            default:
              throw new Error("not a CDF image: missing signature");
          }
          if (buffer.length !== 32768) {
            throw new Error(`not a CDF image: invalid lenght ${buffer.length}`);
          }
          this._soc = new Soc_1.default(version === 0 ? this._handleBxCDF0 : this._handleBxCDF1);
          this._soc.trap.addHandler((message) => this.triggerTrap(2, message));
          this._rom = this._soc.getRom();
          for (let i = 0; i < 32768; i++) {
            this._rom[i] = buffer[i];
          }
          for (let i = 0; i < 7; i++) {
            this._banks[i] = new Uint8Array(this._rom.buffer, 4096 * (i + 1), 4096);
          }
          this._ram = this._soc.getRam();
          this._displayRam = new Uint8Array(this._soc.getRam().buffer, 2048, 4096);
          for (let i = 0; i < 3; i++) {
            this._musicStreams[i] = new MusicStream();
          }
          this.reset();
        }
        static getVersion(buffer) {
          const sig = "CDF".split("").map((x) => x.charCodeAt(0)), startAddress = cartridgeUtil.searchForSignature(buffer, [...sig, -1, ...sig, -1, ...sig]);
          if (startAddress < 0) {
            return 3;
          }
          switch (buffer[startAddress + 3]) {
            case 0:
              return 0;
            case 1:
              return 1;
            case "J".charCodeAt(0):
              return 2;
            default:
              return 3;
          }
        }
        static matchesBuffer(buffer) {
          return _CartridgeCDF.getVersion(buffer) !== 3;
        }
        init() {
          return this._soc.init();
        }
        reset() {
          for (let i = 0; i < 512; i++) {
            this._soc.setRam32(i << 2, this._soc.getRom32(i << 2));
          }
          this._fastFetch = false;
          this._digitalAudio = false;
          this._fastJumpCountdown = 0;
          this._fastFetchPending = false;
          this._jmpOperandAddress = 0;
          this._ldaOperandAddress = 0;
          this._currentBank = this._banks[6];
          for (let i = 0; i < 3; i++) {
            this._musicStreams[i].reset();
          }
          this._lastCpuTime = 0;
          this._clockAccumulator = 0;
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_cdf;
        }
        setBus(bus) {
          this._bus = bus;
          return this;
        }
        setCpuTimeProvider(provider) {
          this._cpuTimeProvider = provider;
          return this;
        }
        read(address) {
          return this._access(address, this._bus.getLastDataBusValue());
        }
        peek(address) {
          return this._currentBank[address & 4095];
        }
        write(address, value) {
          this._access(address, value);
        }
        _access(address, value) {
          address &= 4095;
          const romValue = this._currentBank[address];
          if (this._fastJumpCountdown-- > 0 && address === this._jmpOperandAddress) {
            this._jmpOperandAddress++;
            return this._datastreamReadWithIncrement(this._jumpstream, 256);
          }
          if (this._fastFetch && romValue === 76 && (this._currentBank[address + 1 & 4095] & this._jumpstreamMask) === 0 && this._currentBank[address + 2 & 4095] === 0) {
            this._fastJumpCountdown = 2;
            this._jmpOperandAddress = address + 1 & 4095;
            this._jumpstream = 33 + this._currentBank[address + 1 & 4095];
            return romValue;
          }
          this._fastJumpCountdown = 0;
          if (this._fastFetch && this._fastFetchPending && this._ldaOperandAddress === address && romValue <= this._amplitudeStream) {
            this._fastFetchPending = false;
            if (romValue === this._amplitudeStream) {
              this._clockMusicStreams();
              if (this._digitalAudio) {
                const counter = this._musicStreams[0].counter, sampleAddress = this._soc.getRam32(this._waveformBase) + (counter >>> 21);
                let sample = 0;
                if (sampleAddress < 32768) {
                  sample = this._rom[sampleAddress];
                }
                if (sampleAddress > 1073741824 && sampleAddress < 1073750016) {
                  sample = this._ram[sampleAddress - 1073741824];
                }
                if ((counter & 1048576) === 0) {
                  sample >>>= 4;
                }
                return sample & 15;
              } else {
                let acc = 0;
                for (let i = 0; i < 3; i++) {
                  acc += this._displayRam[this._getWaveform(i) + (this._musicStreams[i].counter >>> this._musicStreams[i].waveformSize) & 4095];
                }
                return acc;
              }
            }
            return this._datastreamRead(romValue);
          }
          this._fastFetchPending = false;
          if (address >= 4080) {
            switch (address) {
              case 4080:
                this._datastreamWriteWithIncrement(32, value, 256);
                break;
              case 4081: {
                let pointer = this._getDatastreamPointer(32);
                pointer <<= 8;
                pointer &= 4026531840;
                pointer |= value << 20;
                this._setDatastreamPointer(32, pointer);
                break;
              }
              case 4082:
                this._fastFetch = (value & 15) === 0;
                this._digitalAudio = (value & 240) === 0;
                break;
              case 4083:
                switch (value) {
                  case 254:
                  case 255:
                    this._soc.run(2059);
                    break;
                }
                break;
            }
            if (address > 4084 && address < 4092) {
              this._currentBank = this._banks[address - 4085];
            }
          }
          if (this._fastFetch && romValue === 169) {
            this._fastFetchPending = true;
            this._ldaOperandAddress = address + 1 & 4095;
          }
          return romValue;
        }
        _clockMusicStreams() {
          const cpuTime = this._cpuTimeProvider();
          this._clockAccumulator += (cpuTime - this._lastCpuTime) * 2e4;
          this._lastCpuTime = cpuTime;
          const clocks = Math.floor(this._clockAccumulator);
          this._clockAccumulator -= clocks;
          if (clocks === 0) {
            return;
          }
          for (let i = 0; i < 3; i++) {
            this._musicStreams[i].increment(clocks);
          }
        }
        _getDatastreamPointer(stream) {
          return this._soc.getRam32(this._datastreamBase + 4 * stream);
        }
        _setDatastreamPointer(stream, value) {
          this._soc.setRam32(this._datastreamBase + 4 * stream, value);
        }
        _getDatastreamIncrement(stream) {
          return this._soc.getRam32(this._datastreamIncrementBase + 4 * stream);
        }
        _datastreamRead(stream) {
          const pointer = this._getDatastreamPointer(stream), value = this._displayRam[pointer >>> 20];
          this._setDatastreamPointer(stream, pointer + (this._getDatastreamIncrement(stream) << 12) | 0);
          return value;
        }
        _datastreamReadWithIncrement(stream, increment) {
          const pointer = this._getDatastreamPointer(stream), value = this._displayRam[pointer >>> 20];
          this._setDatastreamPointer(stream, pointer + (increment << 12) | 0);
          return value;
        }
        _datastreamWriteWithIncrement(stream, value, increment) {
          const pointer = this._getDatastreamPointer(stream);
          this._displayRam[pointer >>> 20] = value;
          this._setDatastreamPointer(stream, pointer + (increment << 12) | 0);
        }
        _getWaveform(index) {
          const value = this._soc.getRam32(this._waveformBase + 4 * index);
          return value - 1073741824 - 2048 & 4095;
        }
      };
      exports.default = CartridgeCDF;
      var MusicStream = class {
        constructor() {
          this.counter = 0;
          this.frequency = 0;
          this.waveformSize = 27;
        }
        reset() {
          this.counter = this.frequency = 0;
          this.waveformSize = 27;
        }
        increment(clocks) {
          this.counter = this.counter + clocks * this.frequency | 0;
        }
      };
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/Cartridge0840.js
  var require_Cartridge0840 = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/Cartridge0840.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var cartridgeUtil = tslib_1.__importStar(require_util());
      var Cartridge8040 = class extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._bank = null;
          this._bank0 = new Uint8Array(4096);
          this._bank1 = new Uint8Array(4096);
          this._bus = null;
          if (buffer.length !== 8192) {
            throw new Error(`buffer is not an 8k cartridge image: wrong length ${buffer.length}`);
          }
          for (let i = 0; i < 4096; i++) {
            this._bank0[i] = buffer[i];
            this._bank1[i] = buffer[4096 + i];
          }
          this.reset();
        }
        static matchesBuffer(buffer) {
          const signatureCounts = cartridgeUtil.searchForSignatures(buffer, [
            [173, 0, 8],
            [173, 64, 8],
            [44, 0, 8],
            [12, 0, 8, 76],
            [12, 255, 15, 76]
          ]);
          for (const count of signatureCounts) {
            if (count >= 2) {
              return true;
            }
          }
          return false;
        }
        reset() {
          this._bank = this._bank0;
        }
        read(address) {
          return this.peek(address);
        }
        peek(address) {
          address &= 4095;
          return this._bank[address];
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_econobanking;
        }
        setBus(bus) {
          this._bus = bus;
          this._bus.event.read.addHandler(this._onBusAccess, this);
          this._bus.event.write.addHandler(this._onBusAccess, this);
          return this;
        }
        _onBusAccess(accessType, self2) {
          const address = self2._bus.getLastAddresBusValue() & 6208;
          switch (address) {
            case 2048:
              self2._bank = self2._bank0;
              break;
            case 2112:
              self2._bank = self2._bank1;
              break;
          }
        }
      };
      exports.default = Cartridge8040;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgePP.js
  var require_CartridgePP = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgePP.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var AbstractCartridge_1 = tslib_1.__importDefault(require_AbstractCartridge());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var CartridgePP = class _CartridgePP extends AbstractCartridge_1.default {
        constructor(buffer) {
          super();
          this._banks = new Array(8);
          this._segments = new Array(4);
          this._ram = new Uint8Array(64);
          this._bankSwitchPending = false;
          this._pendingBank = 0;
          this._accessCounter = 0;
          this._previousAddressBusValue = 0;
          if (buffer.length !== 8192 && buffer.length !== 8195) {
            throw new Error(`buffer is not a PP cartridge image; wrong length ${buffer.length} bytes`);
          }
          for (let i = 0; i < 8; i++) {
            this._banks[i] = new Uint8Array(1024);
            for (let j = 0; j < 1024; j++) {
              this._banks[i][j] = buffer[i * 1024 + j];
            }
          }
          this.reset();
        }
        getType() {
          return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_pp;
        }
        reset() {
          this._switchLayout(0);
          this._bankSwitchPending = false;
        }
        randomize(rng) {
          for (let i = 0; i < 64; i++) {
            this._ram[i] = rng.int(255);
          }
        }
        setBus(bus) {
          this._bus = bus;
          bus.event.read.addHandler(_CartridgePP._onBusAccess, this);
          bus.event.write.addHandler(_CartridgePP._onBusAccess, this);
          return this;
        }
        read(address) {
          address &= 4095;
          this._access(address, this._bus.getLastDataBusValue());
          if (address < 64) {
            return this._ram[address];
          }
          if (address < 128) {
            return this._bus.getLastDataBusValue();
          }
          return this._segments[address >>> 10][address & 1023];
        }
        write(address, value) {
          this._access(address & 4095, value);
        }
        peek(address) {
          address &= 4095;
          if (address < 64) {
            return this._ram[address];
          }
          if (address < 128) {
            return this._bus.getLastDataBusValue();
          }
          return this._segments[address >>> 10][address & 1023];
        }
        static _onBusAccess(accessType, self2) {
          let address = self2._bus.getLastAddresBusValue();
          if (self2._bankSwitchPending && address !== self2._previousAddressBusValue && --self2._accessCounter === 0) {
            self2._switchLayout(self2._pendingBank);
            self2._bankSwitchPending = false;
          }
          if (address & 4096) {
            return;
          }
          address &= 255;
          if (address >= 48 && address <= 63) {
            self2._pendingBank = address & 15;
            self2._accessCounter = 3;
            self2._bankSwitchPending = true;
          }
        }
        _access(address, value) {
          if (address >= 64 && address < 128) {
            this._ram[address - 64] = value;
          }
        }
        _switchLayout(index) {
          switch (index) {
            case 0:
            case 8:
              return this._configureSegments(0, 0, 1, 2);
            case 1:
            case 9:
              return this._configureSegments(0, 1, 3, 2);
            case 2:
            case 10:
              return this._configureSegments(4, 5, 6, 7);
            case 3:
            case 11:
              return this._configureSegments(7, 4, 3, 2);
            case 4:
            case 12:
              return this._configureSegments(0, 0, 6, 7);
            case 5:
            case 13:
              return this._configureSegments(0, 1, 7, 6);
            case 6:
            case 14:
              return this._configureSegments(3, 2, 4, 5);
            case 7:
            case 15:
              return this._configureSegments(6, 0, 5, 1);
            default:
              throw new Error("illegal layout index");
          }
        }
        _configureSegments(zero, one, two, three) {
          this._segments[0] = this._banks[zero];
          this._segments[1] = this._banks[one];
          this._segments[2] = this._banks[two];
          this._segments[3] = this._banks[three];
        }
      };
      exports.default = CartridgePP;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeDetector.js
  var require_CartridgeDetector = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeDetector.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var CartridgeF8_1 = tslib_1.__importDefault(require_CartridgeF8());
      var CartridgeE0_1 = tslib_1.__importDefault(require_CartridgeE0());
      var Cartridge3F_1 = tslib_1.__importDefault(require_Cartridge3F());
      var Cartridge3E_1 = tslib_1.__importDefault(require_Cartridge3E());
      var CartridgeFE_1 = tslib_1.__importDefault(require_CartridgeFE());
      var CartridgeUA_1 = tslib_1.__importDefault(require_CartridgeUA());
      var CartridgeE7_1 = tslib_1.__importDefault(require_CartridgeE7());
      var CartridgeFA2_1 = tslib_1.__importDefault(require_CartridgeFA2());
      var CartridgeEF_1 = tslib_1.__importDefault(require_CartridgeEF());
      var CartridgeDPCPlus_1 = tslib_1.__importDefault(require_CartridgeDPCPlus());
      var CartridgeCDF_1 = tslib_1.__importDefault(require_CartridgeCDF());
      var Cartridge0840_1 = tslib_1.__importDefault(require_Cartridge0840());
      var CartridgeCV_1 = tslib_1.__importDefault(require_CartridgeCV());
      var CartridgeDetector = class {
        detectCartridgeType(buffer) {
          if (buffer.length % 8448 === 0) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_supercharger;
          }
          if (buffer.length < 2048) {
            return CartridgeInfo_1.default.CartridgeType.vanilla_2k;
          }
          if (buffer.length >= 10240 && buffer.length <= 10496) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_DPC;
          }
          switch (buffer.length) {
            case 2048:
              return this._detect2k(buffer);
            case 4096:
              return CartridgeInfo_1.default.CartridgeType.vanilla_4k;
            case 8192:
              return this._detect8k(buffer);
            case 8195:
              return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_pp;
            case 12288:
              return CartridgeInfo_1.default.CartridgeType.bankswitch_12k_FA;
            case 16384:
              return this._detect16k(buffer);
            case 28672:
              return CartridgeInfo_1.default.CartridgeType.bankswitch_FA2;
            case 29696:
              return this._detect29k(buffer);
            case 32768:
              return this._detect32k(buffer);
            case 65536:
              return this._detect64k(buffer);
            default:
              return CartridgeInfo_1.default.CartridgeType.unknown;
          }
        }
        _detect2k(buffer) {
          if (CartridgeCV_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_2k_cv;
          }
          return CartridgeInfo_1.default.CartridgeType.vanilla_2k;
        }
        _detect8k(buffer) {
          const f8Matches = CartridgeF8_1.default.matchesBuffer(buffer);
          if (CartridgeE0_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_E0;
          }
          if (Cartridge3F_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_3F;
          }
          if (CartridgeUA_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_UA;
          }
          if (!f8Matches && CartridgeFE_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_FE;
          }
          if (Cartridge0840_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_econobanking;
          }
          return CartridgeInfo_1.default.CartridgeType.bankswitch_8k_F8;
        }
        _detect16k(buffer) {
          if (CartridgeE7_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_16k_E7;
          }
          return CartridgeInfo_1.default.CartridgeType.bankswitch_16k_F6;
        }
        _detect29k(buffer) {
          if (CartridgeFA2_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_FA2;
          }
          return CartridgeInfo_1.default.CartridgeType.bankswitch_dpc_plus;
        }
        _detect32k(buffer) {
          if (Cartridge3E_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_3E;
          }
          if (CartridgeDPCPlus_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_dpc_plus;
          }
          if (CartridgeCDF_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_cdf;
          }
          return CartridgeInfo_1.default.CartridgeType.bankswitch_32k_F4;
        }
        _detect64k(buffer) {
          if (CartridgeEF_1.default.matchesBuffer(buffer)) {
            return CartridgeInfo_1.default.CartridgeType.bankswitch_64k_EF;
          }
          return CartridgeInfo_1.default.CartridgeType.bankswitch_64k_F0;
        }
      };
      exports.default = CartridgeDetector;
    }
  });

  // node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeFactory.js
  var require_CartridgeFactory = __commonJS({
    "node_modules/6502.ts/lib/machine/stella/cartridge/CartridgeFactory.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
      var Cartridge2k_1 = tslib_1.__importDefault(require_Cartridge2k());
      var Cartridge4k_1 = tslib_1.__importDefault(require_Cartridge4k());
      var CartridgeCV_1 = tslib_1.__importDefault(require_CartridgeCV());
      var CartridgeF8_1 = tslib_1.__importDefault(require_CartridgeF8());
      var CartridgeF6_1 = tslib_1.__importDefault(require_CartridgeF6());
      var CartridgeE0_1 = tslib_1.__importDefault(require_CartridgeE0());
      var CartridgeFE_1 = tslib_1.__importDefault(require_CartridgeFE());
      var Cartridge3F_1 = tslib_1.__importDefault(require_Cartridge3F());
      var Cartridge3E_1 = tslib_1.__importDefault(require_Cartridge3E());
      var CartridgeUA_1 = tslib_1.__importDefault(require_CartridgeUA());
      var CartridgeFA_1 = tslib_1.__importDefault(require_CartridgeFA());
      var CartridgeE7_1 = tslib_1.__importDefault(require_CartridgeE7());
      var CartridgeF0_1 = tslib_1.__importDefault(require_CartridgeF0());
      var CartridgeEF_1 = tslib_1.__importDefault(require_CartridgeEF());
      var CartridgeF4_1 = tslib_1.__importDefault(require_CartridgeF4());
      var CartridgeFA2_1 = tslib_1.__importDefault(require_CartridgeFA2());
      var CartridgeSupercharger_1 = tslib_1.__importDefault(require_CartridgeSupercharger());
      var CartridgeDPC_1 = tslib_1.__importDefault(require_CartridgeDPC());
      var CartridgeDPCPlus_1 = tslib_1.__importDefault(require_CartridgeDPCPlus());
      var CartridgeCDF_1 = tslib_1.__importDefault(require_CartridgeCDF());
      var Cartridge0840_1 = tslib_1.__importDefault(require_Cartridge0840());
      var CartridgePP_1 = tslib_1.__importDefault(require_CartridgePP());
      var CartridgeInfo_1 = tslib_1.__importDefault(require_CartridgeInfo());
      var CartridgeDetector_1 = tslib_1.__importDefault(require_CartridgeDetector());
      var CartridgeFactory = class {
        createCartridge(buffer, cartridgeType) {
          return tslib_1.__awaiter(this, void 0, void 0, function* () {
            const cartridge = this._createCartridge(buffer, cartridgeType);
            yield cartridge.init();
            return cartridge;
          });
        }
        _createCartridge(buffer, cartridgeType) {
          if (typeof cartridgeType === "undefined") {
            const detector = new CartridgeDetector_1.default();
            cartridgeType = detector.detectCartridgeType(buffer);
          }
          switch (cartridgeType) {
            case CartridgeInfo_1.default.CartridgeType.vanilla_2k:
              return new Cartridge2k_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.vanilla_4k:
              return new Cartridge4k_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_2k_cv:
              return new CartridgeCV_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_8k_F8:
              return new CartridgeF8_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_8k_E0:
              return new CartridgeE0_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_8k_3F:
              return new Cartridge3F_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_8k_FE:
              return new CartridgeFE_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_8k_UA:
              return new CartridgeUA_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_8k_DPC:
              return new CartridgeDPC_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_8k_econobanking:
              return new Cartridge0840_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_8k_pp:
              return new CartridgePP_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_12k_FA:
              return new CartridgeFA_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_16k_F6:
              return new CartridgeF6_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_16k_E7:
              return new CartridgeE7_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_FA2:
              return new CartridgeFA2_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_32k_F4:
              return new CartridgeF4_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_64k_F0:
              return new CartridgeF0_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_64k_EF:
              return new CartridgeEF_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_3E:
              return new Cartridge3E_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_supercharger:
              return new CartridgeSupercharger_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_dpc_plus:
              return new CartridgeDPCPlus_1.default(buffer);
            case CartridgeInfo_1.default.CartridgeType.bankswitch_cdf:
              return new CartridgeCDF_1.default(buffer);
            default:
              throw new Error(`invalid or unsupported cartridge image`);
          }
        }
      };
      exports.default = CartridgeFactory;
    }
  });

  // node_modules/6502.ts/lib/video/surface/ArrayBufferSurface.js
  var require_ArrayBufferSurface = __commonJS({
    "node_modules/6502.ts/lib/video/surface/ArrayBufferSurface.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.default = void 0;
      var ArrayBufferSurface = class _ArrayBufferSurface {
        constructor() {
          this._height = 0;
          this._width = 0;
          this._buffer = null;
        }
        static createFromArrayBuffer(width, height, buffer) {
          return new _ArrayBufferSurface().replaceUnderlyingBuffer(width, height, buffer);
        }
        replaceUnderlyingBuffer(width, height, buffer) {
          if (width * height * 4 !== buffer.byteLength) {
            throw new Error("surface size mismatch");
          }
          this._width = width;
          this._height = height;
          this._underlyingBuffer = buffer;
          this._buffer = new Uint32Array(this._underlyingBuffer);
          return this;
        }
        getUnderlyingBuffer() {
          return this._underlyingBuffer;
        }
        resetUnderlyingBuffer() {
          this._width = this._height = 0;
          this._underlyingBuffer = this._buffer = null;
          return this;
        }
        getWidth() {
          return this._width;
        }
        getHeight() {
          return this._height;
        }
        getBuffer() {
          return this._buffer;
        }
        getByteOrder() {
          return 0;
        }
        fill(value) {
          for (let i = 0; i < this._buffer.length; i++) {
            this._buffer[i] = value;
          }
          return this;
        }
      };
      exports.default = ArrayBufferSurface;
    }
  });

  // entry.js
  var entry_exports = {};
  __export(entry_exports, {
    AudioOutputBuffer: () => import_AudioOutputBuffer.default,
    Board: () => import_Board.default,
    CartridgeFactory: () => import_CartridgeFactory.default,
    Config: () => import_Config.default,
    Surface: () => import_ArrayBufferSurface.default
  });
  var import_Board = __toESM(require_Board());
  var import_Config = __toESM(require_Config());
  var import_CartridgeFactory = __toESM(require_CartridgeFactory());
  var import_ArrayBufferSurface = __toESM(require_ArrayBufferSurface());
  var import_AudioOutputBuffer = __toESM(require_AudioOutputBuffer());
  return __toCommonJS(entry_exports);
})();
/*! Bundled license information:

tslib/tslib.es6.js:
  (*! *****************************************************************************
  Copyright (c) Microsoft Corporation.
  
  Permission to use, copy, modify, and/or distribute this software for any
  purpose with or without fee is hereby granted.
  
  THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
  REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
  AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
  INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
  LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
  OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
  PERFORMANCE OF THIS SOFTWARE.
  ***************************************************************************** *)
*/
