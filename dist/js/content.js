/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/webextension-polyfill/dist/browser-polyfill.js":
/*!*********************************************************************!*\
  !*** ./node_modules/webextension-polyfill/dist/browser-polyfill.js ***!
  \*********************************************************************/
/***/ (function(module, exports) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;(function (global, factory) {
  if (true) {
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [module], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
		__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
		(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
		__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else // removed by dead control flow
{ var mod; }
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function (module) {
  /* webextension-polyfill - v0.12.0 - Tue May 14 2024 18:01:29 */
  /* -*- Mode: indent-tabs-mode: nil; js-indent-level: 2 -*- */
  /* vim: set sts=2 sw=2 et tw=80: */
  /* This Source Code Form is subject to the terms of the Mozilla Public
   * License, v. 2.0. If a copy of the MPL was not distributed with this
   * file, You can obtain one at http://mozilla.org/MPL/2.0/. */
  "use strict";

  if (!(globalThis.chrome && globalThis.chrome.runtime && globalThis.chrome.runtime.id)) {
    throw new Error("This script should only be loaded in a browser extension.");
  }
  if (!(globalThis.browser && globalThis.browser.runtime && globalThis.browser.runtime.id)) {
    const CHROME_SEND_MESSAGE_CALLBACK_NO_RESPONSE_MESSAGE = "The message port closed before a response was received.";

    // Wrapping the bulk of this polyfill in a one-time-use function is a minor
    // optimization for Firefox. Since Spidermonkey does not fully parse the
    // contents of a function until the first time it's called, and since it will
    // never actually need to be called, this allows the polyfill to be included
    // in Firefox nearly for free.
    const wrapAPIs = extensionAPIs => {
      // NOTE: apiMetadata is associated to the content of the api-metadata.json file
      // at build time by replacing the following "include" with the content of the
      // JSON file.
      const apiMetadata = {
        "alarms": {
          "clear": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "clearAll": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "get": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "getAll": {
            "minArgs": 0,
            "maxArgs": 0
          }
        },
        "bookmarks": {
          "create": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "get": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getChildren": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getRecent": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getSubTree": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getTree": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "move": {
            "minArgs": 2,
            "maxArgs": 2
          },
          "remove": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removeTree": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "search": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "update": {
            "minArgs": 2,
            "maxArgs": 2
          }
        },
        "browserAction": {
          "disable": {
            "minArgs": 0,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          },
          "enable": {
            "minArgs": 0,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          },
          "getBadgeBackgroundColor": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getBadgeText": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getPopup": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getTitle": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "openPopup": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "setBadgeBackgroundColor": {
            "minArgs": 1,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          },
          "setBadgeText": {
            "minArgs": 1,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          },
          "setIcon": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "setPopup": {
            "minArgs": 1,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          },
          "setTitle": {
            "minArgs": 1,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          }
        },
        "browsingData": {
          "remove": {
            "minArgs": 2,
            "maxArgs": 2
          },
          "removeCache": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removeCookies": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removeDownloads": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removeFormData": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removeHistory": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removeLocalStorage": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removePasswords": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removePluginData": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "settings": {
            "minArgs": 0,
            "maxArgs": 0
          }
        },
        "commands": {
          "getAll": {
            "minArgs": 0,
            "maxArgs": 0
          }
        },
        "contextMenus": {
          "remove": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removeAll": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "update": {
            "minArgs": 2,
            "maxArgs": 2
          }
        },
        "cookies": {
          "get": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getAll": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getAllCookieStores": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "remove": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "set": {
            "minArgs": 1,
            "maxArgs": 1
          }
        },
        "devtools": {
          "inspectedWindow": {
            "eval": {
              "minArgs": 1,
              "maxArgs": 2,
              "singleCallbackArg": false
            }
          },
          "panels": {
            "create": {
              "minArgs": 3,
              "maxArgs": 3,
              "singleCallbackArg": true
            },
            "elements": {
              "createSidebarPane": {
                "minArgs": 1,
                "maxArgs": 1
              }
            }
          }
        },
        "downloads": {
          "cancel": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "download": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "erase": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getFileIcon": {
            "minArgs": 1,
            "maxArgs": 2
          },
          "open": {
            "minArgs": 1,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          },
          "pause": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removeFile": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "resume": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "search": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "show": {
            "minArgs": 1,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          }
        },
        "extension": {
          "isAllowedFileSchemeAccess": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "isAllowedIncognitoAccess": {
            "minArgs": 0,
            "maxArgs": 0
          }
        },
        "history": {
          "addUrl": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "deleteAll": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "deleteRange": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "deleteUrl": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getVisits": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "search": {
            "minArgs": 1,
            "maxArgs": 1
          }
        },
        "i18n": {
          "detectLanguage": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getAcceptLanguages": {
            "minArgs": 0,
            "maxArgs": 0
          }
        },
        "identity": {
          "launchWebAuthFlow": {
            "minArgs": 1,
            "maxArgs": 1
          }
        },
        "idle": {
          "queryState": {
            "minArgs": 1,
            "maxArgs": 1
          }
        },
        "management": {
          "get": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getAll": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "getSelf": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "setEnabled": {
            "minArgs": 2,
            "maxArgs": 2
          },
          "uninstallSelf": {
            "minArgs": 0,
            "maxArgs": 1
          }
        },
        "notifications": {
          "clear": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "create": {
            "minArgs": 1,
            "maxArgs": 2
          },
          "getAll": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "getPermissionLevel": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "update": {
            "minArgs": 2,
            "maxArgs": 2
          }
        },
        "pageAction": {
          "getPopup": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getTitle": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "hide": {
            "minArgs": 1,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          },
          "setIcon": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "setPopup": {
            "minArgs": 1,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          },
          "setTitle": {
            "minArgs": 1,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          },
          "show": {
            "minArgs": 1,
            "maxArgs": 1,
            "fallbackToNoCallback": true
          }
        },
        "permissions": {
          "contains": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getAll": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "remove": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "request": {
            "minArgs": 1,
            "maxArgs": 1
          }
        },
        "runtime": {
          "getBackgroundPage": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "getPlatformInfo": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "openOptionsPage": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "requestUpdateCheck": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "sendMessage": {
            "minArgs": 1,
            "maxArgs": 3
          },
          "sendNativeMessage": {
            "minArgs": 2,
            "maxArgs": 2
          },
          "setUninstallURL": {
            "minArgs": 1,
            "maxArgs": 1
          }
        },
        "sessions": {
          "getDevices": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "getRecentlyClosed": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "restore": {
            "minArgs": 0,
            "maxArgs": 1
          }
        },
        "storage": {
          "local": {
            "clear": {
              "minArgs": 0,
              "maxArgs": 0
            },
            "get": {
              "minArgs": 0,
              "maxArgs": 1
            },
            "getBytesInUse": {
              "minArgs": 0,
              "maxArgs": 1
            },
            "remove": {
              "minArgs": 1,
              "maxArgs": 1
            },
            "set": {
              "minArgs": 1,
              "maxArgs": 1
            }
          },
          "managed": {
            "get": {
              "minArgs": 0,
              "maxArgs": 1
            },
            "getBytesInUse": {
              "minArgs": 0,
              "maxArgs": 1
            }
          },
          "sync": {
            "clear": {
              "minArgs": 0,
              "maxArgs": 0
            },
            "get": {
              "minArgs": 0,
              "maxArgs": 1
            },
            "getBytesInUse": {
              "minArgs": 0,
              "maxArgs": 1
            },
            "remove": {
              "minArgs": 1,
              "maxArgs": 1
            },
            "set": {
              "minArgs": 1,
              "maxArgs": 1
            }
          }
        },
        "tabs": {
          "captureVisibleTab": {
            "minArgs": 0,
            "maxArgs": 2
          },
          "create": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "detectLanguage": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "discard": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "duplicate": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "executeScript": {
            "minArgs": 1,
            "maxArgs": 2
          },
          "get": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getCurrent": {
            "minArgs": 0,
            "maxArgs": 0
          },
          "getZoom": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "getZoomSettings": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "goBack": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "goForward": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "highlight": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "insertCSS": {
            "minArgs": 1,
            "maxArgs": 2
          },
          "move": {
            "minArgs": 2,
            "maxArgs": 2
          },
          "query": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "reload": {
            "minArgs": 0,
            "maxArgs": 2
          },
          "remove": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "removeCSS": {
            "minArgs": 1,
            "maxArgs": 2
          },
          "sendMessage": {
            "minArgs": 2,
            "maxArgs": 3
          },
          "setZoom": {
            "minArgs": 1,
            "maxArgs": 2
          },
          "setZoomSettings": {
            "minArgs": 1,
            "maxArgs": 2
          },
          "update": {
            "minArgs": 1,
            "maxArgs": 2
          }
        },
        "topSites": {
          "get": {
            "minArgs": 0,
            "maxArgs": 0
          }
        },
        "webNavigation": {
          "getAllFrames": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "getFrame": {
            "minArgs": 1,
            "maxArgs": 1
          }
        },
        "webRequest": {
          "handlerBehaviorChanged": {
            "minArgs": 0,
            "maxArgs": 0
          }
        },
        "windows": {
          "create": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "get": {
            "minArgs": 1,
            "maxArgs": 2
          },
          "getAll": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "getCurrent": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "getLastFocused": {
            "minArgs": 0,
            "maxArgs": 1
          },
          "remove": {
            "minArgs": 1,
            "maxArgs": 1
          },
          "update": {
            "minArgs": 2,
            "maxArgs": 2
          }
        }
      };
      if (Object.keys(apiMetadata).length === 0) {
        throw new Error("api-metadata.json has not been included in browser-polyfill");
      }

      /**
       * A WeakMap subclass which creates and stores a value for any key which does
       * not exist when accessed, but behaves exactly as an ordinary WeakMap
       * otherwise.
       *
       * @param {function} createItem
       *        A function which will be called in order to create the value for any
       *        key which does not exist, the first time it is accessed. The
       *        function receives, as its only argument, the key being created.
       */
      class DefaultWeakMap extends WeakMap {
        constructor(createItem, items = undefined) {
          super(items);
          this.createItem = createItem;
        }
        get(key) {
          if (!this.has(key)) {
            this.set(key, this.createItem(key));
          }
          return super.get(key);
        }
      }

      /**
       * Returns true if the given object is an object with a `then` method, and can
       * therefore be assumed to behave as a Promise.
       *
       * @param {*} value The value to test.
       * @returns {boolean} True if the value is thenable.
       */
      const isThenable = value => {
        return value && typeof value === "object" && typeof value.then === "function";
      };

      /**
       * Creates and returns a function which, when called, will resolve or reject
       * the given promise based on how it is called:
       *
       * - If, when called, `chrome.runtime.lastError` contains a non-null object,
       *   the promise is rejected with that value.
       * - If the function is called with exactly one argument, the promise is
       *   resolved to that value.
       * - Otherwise, the promise is resolved to an array containing all of the
       *   function's arguments.
       *
       * @param {object} promise
       *        An object containing the resolution and rejection functions of a
       *        promise.
       * @param {function} promise.resolve
       *        The promise's resolution function.
       * @param {function} promise.reject
       *        The promise's rejection function.
       * @param {object} metadata
       *        Metadata about the wrapped method which has created the callback.
       * @param {boolean} metadata.singleCallbackArg
       *        Whether or not the promise is resolved with only the first
       *        argument of the callback, alternatively an array of all the
       *        callback arguments is resolved. By default, if the callback
       *        function is invoked with only a single argument, that will be
       *        resolved to the promise, while all arguments will be resolved as
       *        an array if multiple are given.
       *
       * @returns {function}
       *        The generated callback function.
       */
      const makeCallback = (promise, metadata) => {
        return (...callbackArgs) => {
          if (extensionAPIs.runtime.lastError) {
            promise.reject(new Error(extensionAPIs.runtime.lastError.message));
          } else if (metadata.singleCallbackArg || callbackArgs.length <= 1 && metadata.singleCallbackArg !== false) {
            promise.resolve(callbackArgs[0]);
          } else {
            promise.resolve(callbackArgs);
          }
        };
      };
      const pluralizeArguments = numArgs => numArgs == 1 ? "argument" : "arguments";

      /**
       * Creates a wrapper function for a method with the given name and metadata.
       *
       * @param {string} name
       *        The name of the method which is being wrapped.
       * @param {object} metadata
       *        Metadata about the method being wrapped.
       * @param {integer} metadata.minArgs
       *        The minimum number of arguments which must be passed to the
       *        function. If called with fewer than this number of arguments, the
       *        wrapper will raise an exception.
       * @param {integer} metadata.maxArgs
       *        The maximum number of arguments which may be passed to the
       *        function. If called with more than this number of arguments, the
       *        wrapper will raise an exception.
       * @param {boolean} metadata.singleCallbackArg
       *        Whether or not the promise is resolved with only the first
       *        argument of the callback, alternatively an array of all the
       *        callback arguments is resolved. By default, if the callback
       *        function is invoked with only a single argument, that will be
       *        resolved to the promise, while all arguments will be resolved as
       *        an array if multiple are given.
       *
       * @returns {function(object, ...*)}
       *       The generated wrapper function.
       */
      const wrapAsyncFunction = (name, metadata) => {
        return function asyncFunctionWrapper(target, ...args) {
          if (args.length < metadata.minArgs) {
            throw new Error(`Expected at least ${metadata.minArgs} ${pluralizeArguments(metadata.minArgs)} for ${name}(), got ${args.length}`);
          }
          if (args.length > metadata.maxArgs) {
            throw new Error(`Expected at most ${metadata.maxArgs} ${pluralizeArguments(metadata.maxArgs)} for ${name}(), got ${args.length}`);
          }
          return new Promise((resolve, reject) => {
            if (metadata.fallbackToNoCallback) {
              // This API method has currently no callback on Chrome, but it return a promise on Firefox,
              // and so the polyfill will try to call it with a callback first, and it will fallback
              // to not passing the callback if the first call fails.
              try {
                target[name](...args, makeCallback({
                  resolve,
                  reject
                }, metadata));
              } catch (cbError) {
                console.warn(`${name} API method doesn't seem to support the callback parameter, ` + "falling back to call it without a callback: ", cbError);
                target[name](...args);

                // Update the API method metadata, so that the next API calls will not try to
                // use the unsupported callback anymore.
                metadata.fallbackToNoCallback = false;
                metadata.noCallback = true;
                resolve();
              }
            } else if (metadata.noCallback) {
              target[name](...args);
              resolve();
            } else {
              target[name](...args, makeCallback({
                resolve,
                reject
              }, metadata));
            }
          });
        };
      };

      /**
       * Wraps an existing method of the target object, so that calls to it are
       * intercepted by the given wrapper function. The wrapper function receives,
       * as its first argument, the original `target` object, followed by each of
       * the arguments passed to the original method.
       *
       * @param {object} target
       *        The original target object that the wrapped method belongs to.
       * @param {function} method
       *        The method being wrapped. This is used as the target of the Proxy
       *        object which is created to wrap the method.
       * @param {function} wrapper
       *        The wrapper function which is called in place of a direct invocation
       *        of the wrapped method.
       *
       * @returns {Proxy<function>}
       *        A Proxy object for the given method, which invokes the given wrapper
       *        method in its place.
       */
      const wrapMethod = (target, method, wrapper) => {
        return new Proxy(method, {
          apply(targetMethod, thisObj, args) {
            return wrapper.call(thisObj, target, ...args);
          }
        });
      };
      let hasOwnProperty = Function.call.bind(Object.prototype.hasOwnProperty);

      /**
       * Wraps an object in a Proxy which intercepts and wraps certain methods
       * based on the given `wrappers` and `metadata` objects.
       *
       * @param {object} target
       *        The target object to wrap.
       *
       * @param {object} [wrappers = {}]
       *        An object tree containing wrapper functions for special cases. Any
       *        function present in this object tree is called in place of the
       *        method in the same location in the `target` object tree. These
       *        wrapper methods are invoked as described in {@see wrapMethod}.
       *
       * @param {object} [metadata = {}]
       *        An object tree containing metadata used to automatically generate
       *        Promise-based wrapper functions for asynchronous. Any function in
       *        the `target` object tree which has a corresponding metadata object
       *        in the same location in the `metadata` tree is replaced with an
       *        automatically-generated wrapper function, as described in
       *        {@see wrapAsyncFunction}
       *
       * @returns {Proxy<object>}
       */
      const wrapObject = (target, wrappers = {}, metadata = {}) => {
        let cache = Object.create(null);
        let handlers = {
          has(proxyTarget, prop) {
            return prop in target || prop in cache;
          },
          get(proxyTarget, prop, receiver) {
            if (prop in cache) {
              return cache[prop];
            }
            if (!(prop in target)) {
              return undefined;
            }
            let value = target[prop];
            if (typeof value === "function") {
              // This is a method on the underlying object. Check if we need to do
              // any wrapping.

              if (typeof wrappers[prop] === "function") {
                // We have a special-case wrapper for this method.
                value = wrapMethod(target, target[prop], wrappers[prop]);
              } else if (hasOwnProperty(metadata, prop)) {
                // This is an async method that we have metadata for. Create a
                // Promise wrapper for it.
                let wrapper = wrapAsyncFunction(prop, metadata[prop]);
                value = wrapMethod(target, target[prop], wrapper);
              } else {
                // This is a method that we don't know or care about. Return the
                // original method, bound to the underlying object.
                value = value.bind(target);
              }
            } else if (typeof value === "object" && value !== null && (hasOwnProperty(wrappers, prop) || hasOwnProperty(metadata, prop))) {
              // This is an object that we need to do some wrapping for the children
              // of. Create a sub-object wrapper for it with the appropriate child
              // metadata.
              value = wrapObject(value, wrappers[prop], metadata[prop]);
            } else if (hasOwnProperty(metadata, "*")) {
              // Wrap all properties in * namespace.
              value = wrapObject(value, wrappers[prop], metadata["*"]);
            } else {
              // We don't need to do any wrapping for this property,
              // so just forward all access to the underlying object.
              Object.defineProperty(cache, prop, {
                configurable: true,
                enumerable: true,
                get() {
                  return target[prop];
                },
                set(value) {
                  target[prop] = value;
                }
              });
              return value;
            }
            cache[prop] = value;
            return value;
          },
          set(proxyTarget, prop, value, receiver) {
            if (prop in cache) {
              cache[prop] = value;
            } else {
              target[prop] = value;
            }
            return true;
          },
          defineProperty(proxyTarget, prop, desc) {
            return Reflect.defineProperty(cache, prop, desc);
          },
          deleteProperty(proxyTarget, prop) {
            return Reflect.deleteProperty(cache, prop);
          }
        };

        // Per contract of the Proxy API, the "get" proxy handler must return the
        // original value of the target if that value is declared read-only and
        // non-configurable. For this reason, we create an object with the
        // prototype set to `target` instead of using `target` directly.
        // Otherwise we cannot return a custom object for APIs that
        // are declared read-only and non-configurable, such as `chrome.devtools`.
        //
        // The proxy handlers themselves will still use the original `target`
        // instead of the `proxyTarget`, so that the methods and properties are
        // dereferenced via the original targets.
        let proxyTarget = Object.create(target);
        return new Proxy(proxyTarget, handlers);
      };

      /**
       * Creates a set of wrapper functions for an event object, which handles
       * wrapping of listener functions that those messages are passed.
       *
       * A single wrapper is created for each listener function, and stored in a
       * map. Subsequent calls to `addListener`, `hasListener`, or `removeListener`
       * retrieve the original wrapper, so that  attempts to remove a
       * previously-added listener work as expected.
       *
       * @param {DefaultWeakMap<function, function>} wrapperMap
       *        A DefaultWeakMap object which will create the appropriate wrapper
       *        for a given listener function when one does not exist, and retrieve
       *        an existing one when it does.
       *
       * @returns {object}
       */
      const wrapEvent = wrapperMap => ({
        addListener(target, listener, ...args) {
          target.addListener(wrapperMap.get(listener), ...args);
        },
        hasListener(target, listener) {
          return target.hasListener(wrapperMap.get(listener));
        },
        removeListener(target, listener) {
          target.removeListener(wrapperMap.get(listener));
        }
      });
      const onRequestFinishedWrappers = new DefaultWeakMap(listener => {
        if (typeof listener !== "function") {
          return listener;
        }

        /**
         * Wraps an onRequestFinished listener function so that it will return a
         * `getContent()` property which returns a `Promise` rather than using a
         * callback API.
         *
         * @param {object} req
         *        The HAR entry object representing the network request.
         */
        return function onRequestFinished(req) {
          const wrappedReq = wrapObject(req, {} /* wrappers */, {
            getContent: {
              minArgs: 0,
              maxArgs: 0
            }
          });
          listener(wrappedReq);
        };
      });
      const onMessageWrappers = new DefaultWeakMap(listener => {
        if (typeof listener !== "function") {
          return listener;
        }

        /**
         * Wraps a message listener function so that it may send responses based on
         * its return value, rather than by returning a sentinel value and calling a
         * callback. If the listener function returns a Promise, the response is
         * sent when the promise either resolves or rejects.
         *
         * @param {*} message
         *        The message sent by the other end of the channel.
         * @param {object} sender
         *        Details about the sender of the message.
         * @param {function(*)} sendResponse
         *        A callback which, when called with an arbitrary argument, sends
         *        that value as a response.
         * @returns {boolean}
         *        True if the wrapped listener returned a Promise, which will later
         *        yield a response. False otherwise.
         */
        return function onMessage(message, sender, sendResponse) {
          let didCallSendResponse = false;
          let wrappedSendResponse;
          let sendResponsePromise = new Promise(resolve => {
            wrappedSendResponse = function (response) {
              didCallSendResponse = true;
              resolve(response);
            };
          });
          let result;
          try {
            result = listener(message, sender, wrappedSendResponse);
          } catch (err) {
            result = Promise.reject(err);
          }
          const isResultThenable = result !== true && isThenable(result);

          // If the listener didn't returned true or a Promise, or called
          // wrappedSendResponse synchronously, we can exit earlier
          // because there will be no response sent from this listener.
          if (result !== true && !isResultThenable && !didCallSendResponse) {
            return false;
          }

          // A small helper to send the message if the promise resolves
          // and an error if the promise rejects (a wrapped sendMessage has
          // to translate the message into a resolved promise or a rejected
          // promise).
          const sendPromisedResult = promise => {
            promise.then(msg => {
              // send the message value.
              sendResponse(msg);
            }, error => {
              // Send a JSON representation of the error if the rejected value
              // is an instance of error, or the object itself otherwise.
              let message;
              if (error && (error instanceof Error || typeof error.message === "string")) {
                message = error.message;
              } else {
                message = "An unexpected error occurred";
              }
              sendResponse({
                __mozWebExtensionPolyfillReject__: true,
                message
              });
            }).catch(err => {
              // Print an error on the console if unable to send the response.
              console.error("Failed to send onMessage rejected reply", err);
            });
          };

          // If the listener returned a Promise, send the resolved value as a
          // result, otherwise wait the promise related to the wrappedSendResponse
          // callback to resolve and send it as a response.
          if (isResultThenable) {
            sendPromisedResult(result);
          } else {
            sendPromisedResult(sendResponsePromise);
          }

          // Let Chrome know that the listener is replying.
          return true;
        };
      });
      const wrappedSendMessageCallback = ({
        reject,
        resolve
      }, reply) => {
        if (extensionAPIs.runtime.lastError) {
          // Detect when none of the listeners replied to the sendMessage call and resolve
          // the promise to undefined as in Firefox.
          // See https://github.com/mozilla/webextension-polyfill/issues/130
          if (extensionAPIs.runtime.lastError.message === CHROME_SEND_MESSAGE_CALLBACK_NO_RESPONSE_MESSAGE) {
            resolve();
          } else {
            reject(new Error(extensionAPIs.runtime.lastError.message));
          }
        } else if (reply && reply.__mozWebExtensionPolyfillReject__) {
          // Convert back the JSON representation of the error into
          // an Error instance.
          reject(new Error(reply.message));
        } else {
          resolve(reply);
        }
      };
      const wrappedSendMessage = (name, metadata, apiNamespaceObj, ...args) => {
        if (args.length < metadata.minArgs) {
          throw new Error(`Expected at least ${metadata.minArgs} ${pluralizeArguments(metadata.minArgs)} for ${name}(), got ${args.length}`);
        }
        if (args.length > metadata.maxArgs) {
          throw new Error(`Expected at most ${metadata.maxArgs} ${pluralizeArguments(metadata.maxArgs)} for ${name}(), got ${args.length}`);
        }
        return new Promise((resolve, reject) => {
          const wrappedCb = wrappedSendMessageCallback.bind(null, {
            resolve,
            reject
          });
          args.push(wrappedCb);
          apiNamespaceObj.sendMessage(...args);
        });
      };
      const staticWrappers = {
        devtools: {
          network: {
            onRequestFinished: wrapEvent(onRequestFinishedWrappers)
          }
        },
        runtime: {
          onMessage: wrapEvent(onMessageWrappers),
          onMessageExternal: wrapEvent(onMessageWrappers),
          sendMessage: wrappedSendMessage.bind(null, "sendMessage", {
            minArgs: 1,
            maxArgs: 3
          })
        },
        tabs: {
          sendMessage: wrappedSendMessage.bind(null, "sendMessage", {
            minArgs: 2,
            maxArgs: 3
          })
        }
      };
      const settingMetadata = {
        clear: {
          minArgs: 1,
          maxArgs: 1
        },
        get: {
          minArgs: 1,
          maxArgs: 1
        },
        set: {
          minArgs: 1,
          maxArgs: 1
        }
      };
      apiMetadata.privacy = {
        network: {
          "*": settingMetadata
        },
        services: {
          "*": settingMetadata
        },
        websites: {
          "*": settingMetadata
        }
      };
      return wrapObject(extensionAPIs, staticWrappers, apiMetadata);
    };

    // The build process adds a UMD wrapper around this file, which makes the
    // `module` variable available.
    module.exports = wrapAPIs(chrome);
  } else {
    module.exports = globalThis.browser;
  }
});
//# sourceMappingURL=browser-polyfill.js.map


/***/ }),

/***/ "./src/ts/API.ts":
/*!***********************!*\
  !*** ./src/ts/API.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   API: () => (/* binding */ API)
/* harmony export */ });
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Config */ "./src/ts/Config.ts");
/* harmony import */ var _CrawlInterval__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./CrawlInterval */ "./src/ts/CrawlInterval.ts");
/* harmony import */ var _FanboxVerification__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./FanboxVerification */ "./src/ts/FanboxVerification.ts");



class API {
    // 组装 url 的查询参数。当该参数有值时，将其添加到 url 里
    static assembleURL(baseURL, args) {
        const temp = new URL(baseURL);
        for (const [key, value] of Object.entries(args)) {
            value && temp.searchParams.append(key, value.toString());
        }
        return temp.toString();
    }
    /** 发送 GET 请求；遇到 Fanbox PoP 验证时完成验证后重试一次 */
    static async request(url) {
        let response = await this.fetch(url);
        const redirect = await _FanboxVerification__WEBPACK_IMPORTED_MODULE_2__.fanboxVerification.getRedirect(response, url);
        if (redirect !== undefined && _FanboxVerification__WEBPACK_IMPORTED_MODULE_2__.fanboxVerification.canVerify()) {
            if (redirect !== null) {
                _CrawlInterval__WEBPACK_IMPORTED_MODULE_1__.crawlInterval.addTime();
                if (await _FanboxVerification__WEBPACK_IMPORTED_MODULE_2__.fanboxVerification.verify(redirect)) {
                    await _CrawlInterval__WEBPACK_IMPORTED_MODULE_1__.crawlInterval.wait();
                    response = await this.fetch(url);
                    if (response.ok) {
                        _FanboxVerification__WEBPACK_IMPORTED_MODULE_2__.fanboxVerification.verified();
                    }
                    else if ((await _FanboxVerification__WEBPACK_IMPORTED_MODULE_2__.fanboxVerification.getRedirect(response, url)) !== undefined) {
                        _FanboxVerification__WEBPACK_IMPORTED_MODULE_2__.fanboxVerification.failed(url);
                    }
                }
                else {
                    _FanboxVerification__WEBPACK_IMPORTED_MODULE_2__.fanboxVerification.failed(url);
                }
            }
            else {
                _FanboxVerification__WEBPACK_IMPORTED_MODULE_2__.fanboxVerification.failed(url);
            }
        }
        if (!response.ok) {
            throw {
                status: response.status,
                statusText: response.statusText,
                message: `HTTP error: ${response.status} ${response.statusText}`,
            };
        }
        try {
            const data = await response.json();
            const cloned = API.cloneData(data);
            _FanboxVerification__WEBPACK_IMPORTED_MODULE_2__.fanboxVerification.requestSucceeded(url);
            return cloned;
        }
        catch (error) {
            throw this.fetchError(error);
        }
    }
    /** 发送包含登录状态的请求 */
    static async fetch(url) {
        try {
            return await fetch(url, {
                method: 'get',
                mode: 'cors',
                credentials: 'include',
            });
        }
        catch (error) {
            throw this.fetchError(error);
        }
    }
    /** 保持网络异常和 JSON 解析异常原有的错误格式 */
    static fetchError(error) {
        const message = error && typeof error === 'object' && 'message' in error
            ? String(error.message)
            : String(error);
        return {
            message: `Fetch failed: ${message}`,
            error,
        };
    }
    error = {
        message: 'Fetch failed: Failed to fetch',
        error: {
            message: 'Failed to fetch',
            stack: `TypeError: Failed to fetch\n
              at chrome-extension://mfkglccbgcbnbkdgekepcgnhobeopoji/js/content.js:112:13\n
              ...更多栈信息`,
        },
    };
    /**把接口返回的 json 数据复制为内容脚本自己的对象，然后返回。
     *
     * Firefox 里内容脚本的 fetch 返回的 Response.json() 数据被 XrayWrapper 包装，属于页面的隔离环境。
     * 读取这种数据是正常的，但修改它（例如给投稿数据写入 commentList）会抛出异常：
     * Not allowed to define cross-origin object as property on [Object] or [Array] XrayWrapper
     * 所以这里统一做一次深拷贝，让后续代码只操作内容脚本自己的对象。
     * 其他浏览器（如 Chrome）里 fetch 返回的就是内容脚本自己的对象，不需要拷贝 */
    static cloneData(data) {
        if (!_Config__WEBPACK_IMPORTED_MODULE_0__.Config.isFirefox) {
            return data;
        }
        return JSON.parse(JSON.stringify(data));
    }
    static getCreatorId(url) {
        const split = url.split('/');
        // 首先获取以 @ 开头的用户名
        for (const str of split) {
            if (str.startsWith('@')) {
                return str.split('@')[1];
            }
        }
        // 获取自定义的用户名
        for (const str of split) {
            // hostname
            if (str.endsWith('.fanbox.cc')) {
                return str.split('.')[0];
            }
        }
        throw new Error('GetCreatorId error!');
    }
    // 用 creatorId（用户名） 获取 userId
    static async getUserId(creatorId) {
        const baseURL = `https://api.fanbox.cc/creator.get?creatorId=${creatorId}`;
        const res = (await this.request(baseURL));
        return res.body.user.userId;
    }
    /** 获取自己所有的赞助方案，但是不包含背景图片、开始日期等属于自己的附加数据 */
    static async getAllSupportingPlan() {
        const url = `https://api.fanbox.cc/plan.listSupporting`;
        return this.request(url);
    }
    /** 获取自己对某个创作者的赞助计划详情，包含背景图片、开始日期等自己的数据，这是创建粉丝卡的必要数据 */
    static async getSupportingPlanForOneCreator(creatorId) {
        const url = `https://api.fanbox.cc/legacy/support/creator?creatorId=${creatorId}`;
        return this.request(url);
    }
    /**获取赞助的用户的文章列表 */
    static async getPostListSupporting(limit = 10, maxPublishedDatetime = '', maxId = '') {
        const baseURL = 'https://api.fanbox.cc/post.listSupporting';
        const url = this.assembleURL(baseURL, {
            limit,
            maxPublishedDatetime,
            maxId,
        });
        return this.request(url);
    }
    static async getPostListByUser(creatorId, limit = 10, maxPublishedDatetime = '', maxId = '') {
        const baseURL = `https://api.fanbox.cc/post.listCreator?creatorId=${creatorId}`;
        const url = this.assembleURL(baseURL, {
            limit,
            maxPublishedDatetime,
            maxId,
            withPinned: 'true',
        });
        return this.request(url);
    }
    static async getTagPostListByUser(userId, tag) {
        const url = `https://api.fanbox.cc/post.listTagged?tag=${tag}&userId=${userId}`;
        return this.request(url);
    }
    static async getPost(postId) {
        const url = `https://api.fanbox.cc/post.info?postId=${postId}`;
        return this.request(url);
    }
    /** 获取投稿的评论列表。offset 用于分页，limit 是单次获取的数量 */
    static async getPostComments(postId, offset = 0, limit = 50) {
        const url = `https://api.fanbox.cc/post.getComments?postId=${postId}&offset=${offset}&limit=${limit}`;
        return this.request(url);
    }
}



/***/ }),

/***/ "./src/ts/BG.ts":
/*!**********************!*\
  !*** ./src/ts/BG.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bg: () => (/* binding */ bg)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _utils_IndexedDB__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils/IndexedDB */ "./src/ts/utils/IndexedDB.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");




class BG {
    constructor() {
        this.IDB = new _utils_IndexedDB__WEBPACK_IMPORTED_MODULE_2__.IndexedDB();
        this.initDB();
        this.bindEvents();
    }
    list = [];
    bgModeflagClassName = 'xzBG';
    bgLayerClassName = 'xzBGLayer';
    bgUrl = '';
    IDB;
    DBName = 'PFDBG';
    DBVer = 1;
    storeName = 'bg';
    keyName = 'bg';
    async initDB() {
        // 如果用户没有启用“背景图片”，就不会创建数据库
        // 因为大部分用户都不会启用此功能，所以没必要创建数据库
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.bgDisplay) {
            await this.IDB.open(this.DBName, this.DBVer, this.onUpdate);
            this.restore();
        }
    }
    // 在数据库升级事件里创建表
    onUpdate = (db) => {
        if (!db.objectStoreNames.contains(this.storeName)) {
            db.createObjectStore(this.storeName, {
                keyPath: 'key',
            });
        }
    };
    createBGLayer(wrap) {
        const div = document.createElement('div');
        div.classList.add(this.bgLayerClassName);
        const el = wrap.insertAdjacentElement('afterbegin', div);
        return el;
    }
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.selectBG, () => {
            this.selectBG();
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.clearBG, () => {
            this.clearBG();
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingChange, (ev) => {
            const data = ev.detail.data;
            if (data.name === 'bgDisplay') {
                this.setBGAll();
                if (data.value) {
                    this.initDB();
                }
            }
            if (data.name === 'bgOpacity') {
                this.setBGAll();
            }
            if (data.name === 'bgPositionY') {
                this.setBGAll();
            }
        });
    }
    async restore() {
        const data = (await this.IDB.get(this.storeName, this.keyName));
        if (!data || !data.file) {
            return;
        }
        this.bgUrl = URL.createObjectURL(data.file);
        this.preload();
    }
    async selectBG() {
        const file = (await _utils_Utils__WEBPACK_IMPORTED_MODULE_1__.Utils.selectFile('.jpg,.jpeg,.png,.bmp,.webp'))[0];
        this.bgUrl = URL.createObjectURL(file);
        this.preload();
        for (const o of this.list) {
            this.setBG(o);
        }
        const data = {
            key: this.keyName,
            file: file,
        };
        const test = await this.IDB.get(this.storeName, this.keyName);
        this.IDB[test ? 'put' : 'add'](this.storeName, data);
    }
    clearBG() {
        this.IDB.clear(this.storeName);
        this.bgUrl = '';
        for (const o of this.list) {
            o.bg.style.backgroundImage = 'none';
            this.setDisplay(o);
        }
    }
    // 预加载背景图片
    preload() {
        // 由于浏览器的工作原理，背景图片在未被显示之前是不会加载的，在显示时才会进行加载。这会导致背景层显示之后出现短暂的空白（因为在加载图片）。为了避免空白，需要预加载图片
        const img = new Image();
        img.src = this.bgUrl;
        img.style.display = 'none';
        document.body.append(img);
    }
    async setBG(o) {
        this.setPositionY(o);
        this.setOpacity(o);
        this.setBGURL(o);
        this.setDisplay(o);
    }
    async setBGAll() {
        for (const o of this.list) {
            this.setPositionY(o);
            this.setOpacity(o);
            this.setBGURL(o);
            this.setDisplay(o);
        }
    }
    setBGURL(o) {
        o.bg.style.backgroundImage = `url(${this.bgUrl})`;
    }
    setDisplay(o) {
        o.bg.style.display = _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.bgDisplay ? 'block' : 'none';
        if (!this.bgUrl) {
            o.wrap.classList.remove(this.bgModeflagClassName);
        }
        else {
            o.wrap.classList[_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.bgDisplay ? 'add' : 'remove'](this.bgModeflagClassName);
        }
    }
    setOpacity(o) {
        o.bg.style.opacity = (o.opacity || _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.bgOpacity / 100).toString();
    }
    setPositionY(o) {
        o.bg.style.backgroundPositionY = _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.bgPositionY;
    }
    // 其他模块可以调用这个方法，为一个元素添加背景层
    // 如果传入一个真值的不透明度，会始终使用传入的不透明度，忽略用户用户设置的不透明度
    useBG(wrap, opacity) {
        if (this.bgUrl) {
            this.readySet(wrap, opacity);
        }
        else {
            let timer = window.setInterval(() => {
                if (this.bgUrl) {
                    window.clearInterval(timer);
                    this.readySet(wrap);
                }
            }, 300);
        }
    }
    readySet(wrap, opacity) {
        const o = {
            wrap,
            bg: this.createBGLayer(wrap),
            opacity,
        };
        this.list.push(o);
        this.setBG(o);
    }
}
const bg = new BG();



/***/ }),

/***/ "./src/ts/BoldKeywords.ts":
/*!********************************!*\
  !*** ./src/ts/BoldKeywords.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BoldKeywords: () => (/* binding */ BoldKeywords)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");


class BoldKeywords {
    constructor(wrap) {
        this.wrap = wrap;
        this.bindEvent();
        this.setClassName();
    }
    wrap;
    className = 'showBlobKeywords';
    bindEvent() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingChange, (ev) => {
            const data = ev.detail.data;
            if (data.name === 'boldKeywords') {
                this.setClassName();
            }
        });
    }
    setClassName() {
        this.wrap.classList[_setting_Settings__WEBPACK_IMPORTED_MODULE_1__.settings.boldKeywords ? 'add' : 'remove'](this.className);
    }
}



/***/ }),

/***/ "./src/ts/CenterPanel.ts":
/*!*******************************!*\
  !*** ./src/ts/CenterPanel.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _OpenCenterPanel__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./OpenCenterPanel */ "./src/ts/OpenCenterPanel.ts");
/* harmony import */ var _BG__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BG */ "./src/ts/BG.ts");
/* harmony import */ var _BoldKeywords__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BoldKeywords */ "./src/ts/BoldKeywords.ts");
/* harmony import */ var _States__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./States */ "./src/ts/States.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Config */ "./src/ts/Config.ts");
/* harmony import */ var _Theme__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Theme */ "./src/ts/Theme.ts");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_9__);










// 中间面板
class CenterPanel {
    constructor() {
        this.addCenterPanel();
        _Theme__WEBPACK_IMPORTED_MODULE_8__.theme.register(this.centerPanel);
        _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.register(this.centerPanel);
        _BG__WEBPACK_IMPORTED_MODULE_3__.bg.useBG(this.centerPanel);
        new _BoldKeywords__WEBPACK_IMPORTED_MODULE_4__.BoldKeywords(this.centerPanel);
        this.allLangFlag = _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.langTypes.map((type) => 'lang_' + type);
        this.setLangFlag();
        this.bindEvents();
    }
    centerPanel = document.createElement('div'); // 中间面板
    // 添加中间面板
    addCenterPanel() {
        const centerPanelHTML = `
      <div class="centerWrap ${'lang_' + _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.type}">

      <div class="centerWrap_head">
      <div class="centerWrap_title blue">
      ${_Config__WEBPACK_IMPORTED_MODULE_7__.Config.appName}
      <div class="btns">
      <a class="has_tip centerWrap_top_btn" data-xztip="_github" href="https://github.com/xuejianxianzun/PixivFanboxDownloader" target="_blank">
      <svg class="icon" aria-hidden="true">
        <use xlink:href="#icon-github"></use>
      </svg>
      </a>
      
      <button class="textButton has_tip centerWrap_top_btn centerWrap_close" data-xztip="_隐藏下载面板" data-xztitle="_隐藏下载面板">
      <svg class="icon" aria-hidden="true">
        <use xlink:href="#icon-guanbi"></use>
      </svg>
      </button>

      </div>
      </div>

      </div>

      <div class="centerWrap_con beautify_scrollbar">
      <slot data-name="form"></slot>

      <div class="help_bar gray"> 
      <button class="textButton gray" id="showDownTip" type="button" data-xztext="_常见问题"></button>
      <button class="textButton gray" id="showRecentUpdates" type="button" data-xztext="_最近更新"></button>
      <a class="gray" href="https://discord.gg/u4wVMy7xJM" target="_blank">Discord</a>
      <button class="textButton gray" id="xzPixivDownloader" type="button" data-xztext="_pixivDownloader"></button>
      <button class="textButton gray" id="showPatronTip" type="button" data-xztext="_赞助我"></button>
      </div>
      
      </div>

      </div>
      `;
        document.body.insertAdjacentHTML('beforebegin', centerPanelHTML);
        this.centerPanel = document.querySelector('.centerWrap');
        // 在移动端上为 body 和中间面板添加 mobile 标记。
        // 面板的移动端样式以 .mobile 为限定，不会影响 PC 端界面
        if (_Config__WEBPACK_IMPORTED_MODULE_7__.Config.mobile) {
            document.body.classList.add('mobile');
            this.centerPanel.classList.add('mobile');
        }
    }
    allLangFlag = [];
    setLangFlag() {
        this.allLangFlag.forEach((flag) => {
            this.centerPanel.classList.remove(flag);
        });
        this.centerPanel.classList.add('lang_' + _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.type);
    }
    // 绑定中间面板上的事件
    bindEvents() {
        // 监听点击扩展图标的消息，开关中间面板
        webextension_polyfill__WEBPACK_IMPORTED_MODULE_9___default().runtime.onMessage.addListener((msg) => {
            if (msg.msg === 'click_icon') {
                this.toggle();
            }
        });
        // 使用快捷键 Alt + x 切换中间面板显示隐藏
        window.addEventListener('keydown', (ev) => {
            if (ev.altKey && ev.code === 'KeyX') {
                this.toggle();
            }
        }, false);
        // 关闭按钮
        document
            .querySelector('.centerWrap_close')
            .addEventListener('click', () => {
            _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('closeCenterPanel');
        });
        // 开始抓取作品时，隐藏
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.crawlStart, () => {
            _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('closeCenterPanel');
        });
        // 抓取完作品详细数据时，显示
        for (const ev of [_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.crawlFinish, _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.resume]) {
            window.addEventListener(ev, () => {
                if (!_States__WEBPACK_IMPORTED_MODULE_5__.states.quickCrawl) {
                    this.show();
                }
            });
        }
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.openCenterPanel, () => {
            this.show();
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.closeCenterPanel, () => {
            this.close();
        });
        // 显示常见问题
        this.centerPanel
            .querySelector('#showDownTip')
            .addEventListener('click', () => {
            let msg = _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_常见问题说明') + _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_账户可能被封禁的警告');
            if (_Config__WEBPACK_IMPORTED_MODULE_7__.Config.mobile) {
                msg += _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_移动端浏览器可能不会建立文件夹的说明');
            }
            _MsgBox__WEBPACK_IMPORTED_MODULE_6__.msgBox.show(msg, {
                title: _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_常见问题'),
            });
        });
        this.centerPanel
            .querySelector('#showPatronTip')
            .addEventListener('click', () => _MsgBox__WEBPACK_IMPORTED_MODULE_6__.msgBox.show(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_赞助方式提示'), {
            title: _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_赞助我'),
        }));
        this.centerPanel
            .querySelector('#xzPixivDownloader')
            .addEventListener('click', () => _MsgBox__WEBPACK_IMPORTED_MODULE_6__.msgBox.show(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_pixivDownloader的说明'), {
            title: 'Powerful Pixiv Downloader',
        }));
        this.centerPanel
            .querySelector('#showRecentUpdates')
            .addEventListener('click', () => _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('showRecentUpdates'));
        this.centerPanel.addEventListener('click', (e) => {
            const ev = e || window.event;
            ev.stopPropagation();
        });
        document.addEventListener('click', () => {
            if (getComputedStyle(this.centerPanel)['display'] !== 'none') {
                _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('closeCenterPanel');
            }
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.langChange, () => {
            this.setLangFlag();
        });
    }
    // 显示中间区域
    show() {
        this.centerPanel.style.display = 'block';
        _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('centerPanelOpened');
    }
    // 隐藏中间区域
    close() {
        this.centerPanel.style.display = 'none';
        _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('centerPanelClosed');
    }
    toggle() {
        const nowDisplay = this.centerPanel.style.display;
        nowDisplay === 'block' ? this.close() : this.show();
        if (nowDisplay === 'block') {
            _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('closeCenterPanel');
        }
        else {
            _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('openCenterPanel');
        }
    }
}
new CenterPanel();


/***/ }),

/***/ "./src/ts/CheckUnsupportBrowser.ts":
/*!*****************************************!*\
  !*** ./src/ts/CheckUnsupportBrowser.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Log */ "./src/ts/Log.ts");



// 某些国产套壳浏览器不能正常使用本程序。如果检测到该浏览器，则显示提示
// 相关文档： notes/一些国产套壳浏览器使用本程序的情况.md
class CheckUnsupportBrowser {
    constructor() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingInitialized, () => {
            this.check();
        });
    }
    rules = {
        // "Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.66 Safari/537.36 SE 2.X MetaSr 1.0"
        Sougou: function () {
            return navigator.userAgent.includes(' SE ');
        },
        // "Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.25 Safari/537.36 Core/1.70.3872.400 QQBrowser/10.8.4455.400"
        QQ: function () {
            return navigator.userAgent.includes('QQBrowser');
        },
        // "Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/69.0.3947.100 Safari/537.36 2345Explorer/10.21.0.21486"
        '2345': function () {
            return navigator.userAgent.includes('2345Explorer');
        },
        All: function () {
            // 如果这个浏览器的 Chrome 内核的版本号较低，也会显示提示
            // 为什么设置为 88：
            // 1. 下载器使用的 Manifest V2 需要的内核版本最低为 79
            // 2. Cent 浏览器的内核版本是 86，但它即使使用 V2，仍然会在转换 GIF 时出现问题，所以需要提高版本号
            // 3. 未来升级到 Manifest V3 需要的内核版本最低为 88
            const minChromeVer = 88;
            const test = navigator.userAgent.match(/Chrome\/(\d*)/);
            if (test && test[1]) {
                const ver = Number.parseInt(test[1]);
                if (ver < minChromeVer) {
                    return true;
                }
            }
            return false;
        },
    };
    check() {
        for (const func of Object.values(this.rules)) {
            if (func()) {
                const msg = _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_不支持的浏览器');
                _Log__WEBPACK_IMPORTED_MODULE_2__.log.error(msg);
                // msgBox.error(msg)
                return;
            }
        }
        if (navigator.userAgent.includes('YaBrowser')) {
            _Log__WEBPACK_IMPORTED_MODULE_2__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_yandex浏览器的警告'));
        }
    }
}
new CheckUnsupportBrowser();


/***/ }),

/***/ "./src/ts/Colors.ts":
/*!**************************!*\
  !*** ./src/ts/Colors.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Colors: () => (/* binding */ Colors)
/* harmony export */ });
var Colors;
(function (Colors) {
    // 通用颜色
    Colors["white"] = "#fff";
    Colors["black"] = "#000";
    Colors["red"] = "#f00";
    Colors["theme"] = "#0ea8ef";
    // 带有语义的字体颜色
    Colors["textSuccess"] = "#00BD17";
    Colors["textWarning"] = "#d27e00";
    Colors["textError"] = "#f00";
    // 背景颜色
    // 稍暗，适合在颜色区域的面积较大时使用
    Colors["bgBlue"] = "#0ea8ef";
    Colors["bgGreen"] = "#14ad27";
    Colors["bgYellow"] = "#e49d00";
    Colors["bgRed"] = "#f33939";
    // 带有语义的背景颜色
    // 稍亮，适合在小区域使用
    Colors["bgBrightBlue"] = "#29b3f3";
    Colors["bgSuccess"] = "#00BD17";
    Colors["bgWarning"] = "#e49d00";
    Colors["bgError"] = "#f00";
})(Colors || (Colors = {}));



/***/ }),

/***/ "./src/ts/Config.ts":
/*!**************************!*\
  !*** ./src/ts/Config.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Config: () => (/* binding */ Config)
/* harmony export */ });
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_0__);

// 储存一些配置
// 用户不可以修改这里的配置
class Config {
    /**使用输出面板显示内容时，如果文件数量大于这个值，就不再显示内容，而是保存到 txt 文件 */
    static outputMax = 5000;
    /**同时下载的文件数量的最大值 */
    static downloadThreadMax = 3;
    /**下载某个文件时，允许的累计失败次数。达到此上限后，跳过该文件 */
    static retryMax = 3;
    /**程序名 */
    static appName = 'Pixiv Fanbox Downloader';
    /**下载器设置在 localStorage 里储存时的 name */
    static settingStoreName = 'fanboxSetting';
    /**文件类型。fanbox 允许直接上传在投稿里的文件类型只有这些。现在没有 bmp 格式了，不过以前文章里上传的文件还会保留，所以这里也不要删除 */
    static fileType = {
        image: ['jpg', 'jpeg', 'png', 'gif', 'bmp'],
        music: ['wav', 'mp3', 'flac'],
        video: ['mp4', 'mov', 'avi'],
        compressed: ['zip'],
        ps: ['psd', 'clip'],
        other: ['txt', 'pdf'],
    };
    /**默认的命名规则 */
    static defaultNameRule = '{user}/{date}-{title}/{index}';
    static defaultNameRuleForNonImages = '{user}/{date}-{title}/{name}';
    /**浏览器是否处于移动端模式 */
    static mobile = navigator.userAgent.includes('Mobile');
    /**检测 Firefox 浏览器 */
    static isFirefox = navigator.userAgent.includes('Firefox');
    /** Firefox Android 上不支持 downloads API（调用 downloads.download 等方法会抛出 "Not implemented" 错误），此时需要使用 a 标签来下载文件 */
    static downloadsAPIDisabled = this.isFirefox && this.mobile;
    /** 下载下载器动态生成的文件（如保存的正文文件、HTML 文件等）时，Firefox 里无法在后台使用前台生成的 blob URL。
     * 所以发送消息时需要携带 Blob 对象，由后台脚本生成 blob URL 来下载 */
    static sendBlob = this.isFirefox;
    /** 在 Chrome 的隐私窗口里下载下载器动态生成的文件时，需要把 blob 对象转换为 dataURL 发送给后台。
     * 不能直接传递 blob，因为隐私窗口里前台传递给后台的数据会被 Chrome 做 JSON 序列化处理，
     * 而 Blob 无法被序列化，后台接收到的 blob 会变成空对象，无法使用。
     * 前台生成的 blob URL 也无法使用，因为后台脚本（spanning 模式）与隐私窗口位于不同的环境里。
     * dataURL 是纯字符串，在所有情况下都可以传递。由于转换为 dataURL 有额外的性能消耗，
     * 所以只有在其他方式都不可用时才使用它
     */
    static sendDataURL = !this.isFirefox &&
        // 这个检测只在页面（content script）里有效；在后台脚本里 browser.extension
        // 可能不存在（例如 Chrome MV3 的 Service Worker），此时为 undefined，不影响使用
        (webextension_polyfill__WEBPACK_IMPORTED_MODULE_0___default().extension)?.inIncognitoContext;
    /** 是否运行在无痕（隐私）窗口里。
     * 这个检测只在页面（content script）里有效；在后台脚本里 browser.extension
     * 可能不存在（例如 Chrome MV3 的 Service Worker），此时为 false。
     * 无痕窗口里浏览器可能无法下载 fanbox 的付费资源，所以下载失败时会用它给出提示 */
    static incognito = (webextension_polyfill__WEBPACK_IMPORTED_MODULE_0___default().extension)?.inIncognitoContext === true;
    static whatIsNewFlagDefault = 'xuejian&saber';
}



/***/ }),

/***/ "./src/ts/CrawlInterval.ts":
/*!*********************************!*\
  !*** ./src/ts/CrawlInterval.ts ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   crawlInterval: () => (/* binding */ crawlInterval)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Log */ "./src/ts/Log.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");




class CrawlInterval {
    constructor() {
        this.bindEvents();
    }
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.crawlStart, () => {
            // 在开始抓取时，如果应用了间隔时间，则显示一条日志提醒
            if (_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.crawlInterval > 0) {
                const msg = _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_抓取间隔') +
                    `: ${_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.crawlInterval} ` +
                    _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_秒');
                _Log__WEBPACK_IMPORTED_MODULE_2__.log.warning(msg, 'crawlInterval');
            }
        });
    }
    /**指示下一次抓取在什么时候进行 */
    nextCrawlTime = 0;
    async wait() {
        if (this.nextCrawlTime > 0) {
            const now = Date.now();
            if (now < this.nextCrawlTime) {
                const waitTime = this.nextCrawlTime - now;
                await new Promise((resolve) => setTimeout(resolve, waitTime));
            }
        }
        return true;
    }
    resetNextCrawlTime() {
        this.nextCrawlTime = 0;
    }
    /**设置下一次抓取的时间。
     *
     * timeSpan 参数的默认值是 short，即增加用户设定的时间。
     *
     * 可选设置为 long，增加 6 分钟，在发生 429 错误，需要等待一段时间时使用 */
    addTime(timeSpan = 'short') {
        const now = Date.now();
        if (timeSpan === 'short') {
            // 对 settings.crawlInterval 进行随机，生成它的 0.8 倍至 1.2 倍之间的数字
            const randomFactor = 0.8 + Math.random() * 0.4;
            const interval = _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.crawlInterval * 1000 * randomFactor;
            this.nextCrawlTime = now + interval;
        }
        else {
            // 增加 300 - 360 秒之间的随机时间
            const add_time = Math.floor(Math.random() * (360000 - 300000 + 1)) + 300000;
            this.nextCrawlTime = now + add_time;
            _Log__WEBPACK_IMPORTED_MODULE_2__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_下载器会等待几分钟然后再继续抓取'));
        }
    }
}
const crawlInterval = new CrawlInterval();



/***/ }),

/***/ "./src/ts/EVT.ts":
/*!***********************!*\
  !*** ./src/ts/EVT.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EVT: () => (/* binding */ EVT)
/* harmony export */ });
// 管理自定义事件
class EVENT {
    bindOnceFlagList = [];
    // 只绑定某个事件一次，用于防止事件重复绑定
    // 通过 flag 确认是否是同一个事件
    // 可以执行多次，不会自动解绑
    bindOnce(flag, targetEvt, evtFun) {
        const query = this.bindOnceFlagList.includes(flag);
        if (!query) {
            this.bindOnceFlagList.push(flag);
            window.addEventListener(targetEvt, function (ev) {
                evtFun(ev);
            });
        }
    }
    list = {
        crawlStart: 'crawlStart',
        crawlFinish: 'crawlFinish',
        crawlEmpty: 'crawlEmpty',
        crawlError: 'crawlError',
        addResult: 'addResult',
        downloadStart: 'downloadStart',
        downloadPause: 'downloadPause',
        downloadStop: 'downloadStop',
        download: 'download',
        downloadSuccess: 'downloadSuccess',
        downloadError: 'downloadError',
        downloadComplete: 'downloadComplete',
        pageSwitch: 'pageSwitch',
        pageTypeChange: 'pageTypeChange',
        resetOption: 'resetOption',
        convertChange: 'convertChange',
        previewFileName: 'previewFileName',
        output: 'output',
        hideCenterPanel: 'hideCenterPanel',
        showCenterPanel: 'showCenterPanel',
        clearMultiple: 'clearMultiple',
        clearUgoira: 'clearUgoira',
        deleteWork: 'deleteWork',
        worksUpdate: 'worksUpdate',
        settingChange: 'settingChange',
        clickRightIcon: 'clickRightIcon',
        convertError: 'convertError',
        skipDownload: 'skipDownload',
        resetSettings: 'resetSettings',
        exportSettings: 'exportSettings',
        importSettings: 'importSettings',
        settingInitialized: 'settingInitialized',
        resetSettingsEnd: 'resetSettingsEnd',
        pageSwitchedTypeChange: 'pageSwitchedTypeChange',
        pageSwitchedTypeNotChange: 'pageSwitchedTypeNotChange',
        openCenterPanel: 'openCenterPanel',
        closeCenterPanel: 'closeCenterPanel',
        centerPanelOpened: 'centerPanelOpened',
        centerPanelClosed: 'centerPanelClosed',
        showMsg: 'showMsg',
        langChange: 'langChange',
        selectBG: 'selectBG',
        clearBG: 'clearBG',
        wrongSetting: 'wrongSetting',
        clearLog: 'clearLog',
        quickCrawl: 'quickCrawl',
        importDownloadRecord: 'importDownloadRecord',
        exportDownloadRecord: 'exportDownloadRecord',
        clearDownloadRecord: 'clearDownloadRecord',
        resume: 'resume',
        clearSavedCrawl: 'clearSavedCrawl',
        totalDownloadHistory: 'totalDownloadHistory',
        /**当获取到页面的主题颜色时触发 */
        getPageTheme: 'getPageTheme',
        /** 显示最近更新 */
        showRecentUpdates: 'showRecentUpdates',
    };
    fire(type, data = '') {
        const event = new CustomEvent(type, {
            detail: { data: data },
        });
        window.dispatchEvent(event);
    }
}
const EVT = new EVENT();



/***/ }),

/***/ "./src/ts/FanboxVerification.ts":
/*!**************************************!*\
  !*** ./src/ts/FanboxVerification.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   fanboxVerification: () => (/* binding */ fanboxVerification)
/* harmony export */ });
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Log */ "./src/ts/Log.ts");




/** 在内容脚本中协调 Fanbox 官方验证 */
class FanboxVerification {
    /** 当前页面正在进行的验证 */
    pending = null;
    /** 本次抓取中自动验证失败的请求 */
    failedRequest = null;
    /** 开始新抓取时重置失败状态 */
    constructor() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.crawlStart, () => {
            this.failedRequest = null;
        });
    }
    /** 读取 Fanbox PoP 验证错误；非此错误返回 undefined，缺少验证地址返回 null */
    async getRedirect(response, requestUrl) {
        if (response.status !== 403) {
            return undefined;
        }
        try {
            if (new URL(requestUrl).origin !== 'https://api.fanbox.cc') {
                return undefined;
            }
            const data = await response.json();
            if (!data || typeof data !== 'object') {
                return undefined;
            }
            const error = data;
            if (error.error !== 'pop_signature_required') {
                return undefined;
            }
            if (!error.body || typeof error.body !== 'object') {
                return null;
            }
            const body = error.body;
            return typeof body.redirectTo === 'string' && body.redirectTo
                ? body.redirectTo
                : null;
        }
        catch {
            return undefined;
        }
    }
    /** 验证失败后，本次抓取不再反复打开验证页面 */
    canVerify() {
        return this.failedRequest === null;
    }
    /** 请求后台在同一浏览器会话中打开官方验证页面 */
    async verify(redirectTo) {
        if (this.pending) {
            return this.pending;
        }
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_正在自动完成Fanbox验证'));
        const pending = this.sendVerificationRequest(redirectTo);
        this.pending = pending;
        try {
            return await pending;
        }
        finally {
            if (this.pending === pending) {
                this.pending = null;
            }
        }
    }
    /** 限制后台响应时间，避免消息丢失时一直等待 */
    async sendVerificationRequest(redirectTo) {
        let timer = 0;
        try {
            const result = await Promise.race([
                webextension_polyfill__WEBPACK_IMPORTED_MODULE_0___default().runtime.sendMessage({
                    msg: 'verify_fanbox_pop',
                    redirectTo,
                }),
                new Promise((resolve) => {
                    timer = window.setTimeout(() => resolve(false), 35000);
                }),
            ]);
            return result === true;
        }
        catch {
            return false;
        }
        finally {
            window.clearTimeout(timer);
        }
    }
    /** 自动验证后请求成功 */
    verified() {
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.success(_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_Fanbox验证完成'));
    }
    /** 自动验证失败时提示用户，并避免重复打开标签页 */
    failed(requestUrl) {
        if (this.failedRequest !== null) {
            return;
        }
        this.failedRequest = requestUrl;
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_Fanbox自动验证未完成'));
    }
    /** 用户手动完成验证后，允许后续请求再次自动验证 */
    requestSucceeded(requestUrl) {
        if (this.failedRequest === requestUrl) {
            this.failedRequest = null;
        }
    }
}
/** 当前页面的验证管理器 */
const fanboxVerification = new FanboxVerification();



/***/ }),

/***/ "./src/ts/FileName.ts":
/*!****************************!*\
  !*** ./src/ts/FileName.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   fileName: () => (/* binding */ fileName)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Store__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Store */ "./src/ts/Store.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _utils_DateFormat__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils/DateFormat */ "./src/ts/utils/DateFormat.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Config */ "./src/ts/Config.ts");







class FileName {
    constructor() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.previewFileName, () => {
            this.previewFileName();
        });
    }
    /** 生成 {index} 标记的值 */
    createIndex(data) {
        let index = data.index.toString();
        // 处理在前面填充 0 的情况
        return _setting_Settings__WEBPACK_IMPORTED_MODULE_5__.settings.zeroPadding
            ? index.padStart(_setting_Settings__WEBPACK_IMPORTED_MODULE_5__.settings.zeroPaddingLength, '0')
            : index;
    }
    /** 生成 {PVA} 标记的值 */
    getPVA(postId) {
        const { P, V, A } = _Store__WEBPACK_IMPORTED_MODULE_1__.store.getPva(postId);
        const array = [];
        P && array.push(`${P}P`);
        V && array.push(`${V}V`);
        A && array.push(`${A}A`);
        if (array.length === 0) {
            return '';
        }
        // 根据下载器的语言，生成不同的 PVA 字符串
        // 依据文档：docs/资源标记习惯的中英差异.md
        if (_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.type === 'zh-cn' || _Lang__WEBPACK_IMPORTED_MODULE_2__.lang.type === 'zh-tw' || _Lang__WEBPACK_IMPORTED_MODULE_2__.lang.type === 'ja') {
            // 中文、日文里，返回值如 【15P1V1A】
            const str = `【${array.join('')}】`;
            return str;
        }
        else {
            // 在其他语言里使用英语圈的习惯，返回值如 [15P+1V+1A]
            const str = `[${array.join('+')}]`;
            return str;
        }
    }
    getNameRule(data) {
        if (_Config__WEBPACK_IMPORTED_MODULE_6__.Config.fileType.image.includes(data.ext.toLowerCase())) {
            return _setting_Settings__WEBPACK_IMPORTED_MODULE_5__.settings.userSetName || _Config__WEBPACK_IMPORTED_MODULE_6__.Config.defaultNameRule;
        }
        else {
            return _setting_Settings__WEBPACK_IMPORTED_MODULE_5__.settings.nameruleForNonImages || _Config__WEBPACK_IMPORTED_MODULE_6__.Config.defaultNameRuleForNonImages;
        }
    }
    // 生成文件名，传入参数为图片信息
    getFileName(data) {
        let result = this.getNameRule(data);
        // 配置所有命名标记
        const cfg = {
            '{postid}': {
                value: data.postId,
                safe: true,
            },
            '{post_id}': {
                value: data.postId,
                safe: true,
            },
            '{title}': {
                value: data.title,
                safe: false,
            },
            '{name}': {
                value: data.name,
                safe: false,
            },
            '{ext}': {
                value: data.ext,
                safe: false,
            },
            '{index}': {
                value: this.createIndex(data),
                safe: false,
            },
            '{tags}': {
                value: data.tags,
                safe: false,
            },
            '{date}': {
                value: _utils_DateFormat__WEBPACK_IMPORTED_MODULE_3__.DateFormat.format(data.date, _setting_Settings__WEBPACK_IMPORTED_MODULE_5__.settings.dateFormat),
                safe: false,
            },
            '{task_date}': {
                value: _utils_DateFormat__WEBPACK_IMPORTED_MODULE_3__.DateFormat.format(_Store__WEBPACK_IMPORTED_MODULE_1__.store.date, _setting_Settings__WEBPACK_IMPORTED_MODULE_5__.settings.dateFormat),
                prefix: '',
                safe: false,
            },
            '{fee}': {
                value: data.fee,
                safe: true,
            },
            '{user}': {
                value: data.user,
                safe: false,
            },
            // {create_id} 是历史遗留，已经被 {creator_id} 取代。
            // 为了保持兼容性，继续保留它
            '{create_id}': {
                value: data.createID,
                safe: true,
            },
            '{creator_id}': {
                value: data.createID,
                safe: true,
            },
            '{uid}': {
                value: data.uid,
                safe: true,
            },
            '{user_id}': {
                value: data.uid,
                safe: true,
            },
            '{PVA}': {
                value: this.getPVA(data.postId),
                safe: true,
            },
        };
        // 替换命名规则里的特殊字符
        result = _utils_Utils__WEBPACK_IMPORTED_MODULE_4__.Utils.replaceUnsafeStr(result);
        // 上一步会把斜线 / 替换成全角的斜线 ／，这里再替换回来，否则就不能建立文件夹了
        result = result.replace(/／/g, '/');
        // 把命名规则的标记替换成实际值
        for (const [key, val] of Object.entries(cfg)) {
            if (result.includes(key)) {
                // 处理空值，避免出现 undefined、null、'' 等情况。对于数字 0 则会正常转换为字符串 '0'
                let once = val.value === '' || val.value === null || val.value === undefined
                    ? ''
                    : String(val.value);
                // 有些标记可能是空字符串，移除它们前面的多余的分割符号
                if (once === '') {
                    result = this.removeEmptyTag(result, key);
                }
                if (!val.safe) {
                    once = _utils_Utils__WEBPACK_IMPORTED_MODULE_4__.Utils.replaceUnsafeStr(once);
                }
                result = result.replace(new RegExp(key, 'g'), once);
            }
        }
        // 处理空值，连续的 '//'。 有时候两个斜线中间的字段是空值，最后就变成两个斜线挨在一起了
        result = result.replace(/undefined/g, '').replace(/\/{2,9}/, '/');
        // 对每一层路径进行处理
        let tempArr = result.split('/');
        tempArr.forEach((str, index, arr) => {
            // 替换路径首尾的空格
            // 把每层路径头尾的 . 变成全角的．因为 Chrome 不允许头尾使用 .
            arr[index] = str.trim().replace(/^\./g, '．').replace(/\.$/g, '．');
        });
        result = tempArr.join('/');
        // 去掉头尾的 /
        if (result.startsWith('/')) {
            result = result.replace('/', '');
        }
        if (result.endsWith('/')) {
            result = result.substr(0, result.length - 1);
        }
        // 添加后缀名
        result += '.' + data.ext;
        return result;
    }
    /** 如果某个标记的值是空字符串，则检查它前面是否有分割字符，有的话就把它和分隔符一起去掉。返回修改后的 rule */
    // 例如：如果 {tags} 是空字符串，那么 `-{tags}` 会留下一个横线 `-`
    // 这里的处理是为了去掉横线。除了 `-` 还检测了其他一些常用的分割字符
    // 但如果用户在前面添加了自定义文字，是无法去掉自定义文字的，例如 `tags:{tags}` 会留下 `tags:`
    removeEmptyTag(rule, tag) {
        const symbols = ['-', '_', ' ', ',', '&', '#'];
        for (const symbol of symbols) {
            rule = rule.replaceAll(symbol + tag, '');
        }
        return rule;
    }
    // 预览文件名
    previewFileName() {
        if (_Store__WEBPACK_IMPORTED_MODULE_1__.store.result.length === 0) {
            return alert(_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_没有数据可供使用'));
        }
        // 使用数组储存和拼接字符串，提高性能
        const resultArr = [];
        let result = '';
        const length = _Store__WEBPACK_IMPORTED_MODULE_1__.store.result.length;
        if (length < _Config__WEBPACK_IMPORTED_MODULE_6__.Config.outputMax) {
            for (let i = 0; i < length; i++) {
                const data = _Store__WEBPACK_IMPORTED_MODULE_1__.store.result[i];
                // 为生成的文件名添加颜色
                const fullName = this.getFileName(data);
                const part = fullName.split('/');
                const length = part.length;
                for (let i = 0; i < length; i++) {
                    const str = part[i];
                    if (i < length - 1) {
                        // 如果不是最后一项，说明是文件夹名，添加颜色
                        part[i] = `<span class="color666">${str}</span>`;
                    }
                    else {
                        // 最后一项，是文件名，添加颜色
                        part[i] = `<span class="color000">${str}</span>`;
                    }
                }
                const fullNameHtml = part.join('/');
                // 保存本条结果
                const nowResult = `<p class="result">${fullNameHtml}</p>`;
                resultArr.push(nowResult);
            }
            // 拼接所有结果
            result = resultArr.join('');
        }
        else {
            // 不生成 html 标签，只生成纯文本，保存为 txt 文件
            for (let i = 0; i < length; i++) {
                const data = _Store__WEBPACK_IMPORTED_MODULE_1__.store.result[i];
                const fullName = this.getFileName(data);
                resultArr.push(fullName);
            }
            result = resultArr.join('\n');
        }
        _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('output', {
            content: result,
            title: '_预览文件名',
        });
    }
}
const fileName = new FileName();



/***/ }),

/***/ "./src/ts/Filter.ts":
/*!**************************!*\
  !*** ./src/ts/Filter.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   filter: () => (/* binding */ filter)
/* harmony export */ });
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Log */ "./src/ts/Log.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Config */ "./src/ts/Config.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");






// 审查每个文件的数据，决定是否要下载它
class Filter {
    constructor() {
        this.bindEvents();
    }
    // 对启用了的过滤选项显示提示
    showTip() {
        this.getFeeType();
        this.getFeeRange();
        this.getIdRange();
        this.getPostDate();
        this.getTitleMustText();
        this.getTitleCannotText();
        this.getFileNameIncludes();
        this.getFileNameExcludes();
    }
    getFeeType() {
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.free && _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.pay) {
            return;
        }
        let msg = '';
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.free) {
            msg = `${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_费用类型')}: ${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_免费投稿')}`;
        }
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.pay) {
            msg = `${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_费用类型')}: ${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_付费投稿')}`;
        }
        _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(msg);
    }
    getFeeRange() {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.feeSwitch) {
            return;
        }
        const msg = `${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_价格范围')}: ${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_最小值')} ${_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fee}¥`;
        _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(msg);
    }
    // 提示 id 范围设置
    getIdRange() {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.idRangeSwitch) {
            return;
        }
        _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(`id ${_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.idRange} ${_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.idRangeInput}`);
    }
    // 提示投稿时间设置
    getPostDate() {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.postDate) {
            return;
        }
        if (isNaN(_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.postDateStart) || isNaN(_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.postDateStart)) {
            const msg = _Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_日期时间格式错误');
            this.showWarning(msg);
        }
        else {
            const start = new Date(_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.postDateStart).toLocaleString();
            const end = new Date(_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.postDateEnd).toLocaleString();
            _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(`${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_时间范围')}: ${start} - ${end}`);
        }
    }
    getTitleMustText() {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.titleMustTextSwitch) {
            return;
        }
        const msg = `${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_投稿标题必须含有文字')}: ${_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.titleMustText.toString()}`;
        _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(msg);
    }
    getTitleCannotText() {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.titleCannotTextSwitch) {
            return;
        }
        const msg = `${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_投稿标题不能含有文字')}: ${_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.titleCannotText.toString()}`;
        _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(msg);
    }
    getFileNameIncludes() {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameIncludeSwitch ||
            _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameInclude.length === 0) {
            return;
        }
        const msg = `${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_文件名中必须含有文字')}: ${_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameInclude.toString()}`;
        _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(msg);
    }
    getFileNameExcludes() {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameExcludeSwitch ||
            _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameExclude.length === 0) {
            return;
        }
        const msg = `${_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_文件名中不能含有文字')}: ${_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameExclude.toString()}`;
        _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(msg);
    }
    /**生成文章的 URL */
    createPostURL(option) {
        if (option.creatorId && option.id) {
            return `<a href="https://www.fanbox.cc/@${option.creatorId}/posts/${option.id}" target="_blank">${option.title}</a>`;
        }
        return option.title;
    }
    // 检查投稿是否符合过滤器的要求
    // 想要检查哪些数据就传递哪些数据，不需要传递 FilterOption 的所有选项
    check(option) {
        if (!this.checkFileType(option.ext)) {
            return false;
        }
        if (!this.checkfeeType(option.fee)) {
            _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_跳过文章因为', this.createPostURL(option)) +
                _Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_费用类型'));
            return false;
        }
        if (!this.checkfeeRange(option.fee)) {
            _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_跳过文章因为', this.createPostURL(option)) +
                _Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_价格范围'));
            return false;
        }
        if (!this.checkIdRange(option.id)) {
            _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_跳过文章因为', this.createPostURL(option)) +
                _Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_id范围'));
            return false;
        }
        if (!this.checkPostDate(option.date)) {
            _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_跳过文章因为', this.createPostURL(option)) +
                _Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_投稿时间'));
            return false;
        }
        if (!this.checkTitltMustText(option.title)) {
            _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_跳过文章因为', this.createPostURL(option)) +
                _Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_投稿标题必须含有文字'));
            return false;
        }
        if (!this.checkTitltCannotText(option.title)) {
            _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_跳过文章因为', this.createPostURL(option)) +
                _Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_投稿标题不能含有文字'));
            return false;
        }
        if (!this.checkFileNameInclude(option.name)) {
            _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_跳过文章因为', `${option.name}.${option.ext}`) +
                _Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_文件名中必须含有文字') +
                ': ' +
                _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameInclude.join(','));
            return false;
        }
        if (!this.checkFileNameExclude(option.name)) {
            _Log__WEBPACK_IMPORTED_MODULE_0__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_跳过文章因为', `${option.name}.${option.ext}`) +
                _Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_文件名中不能含有文字') +
                ': ' +
                _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameExclude.join(','));
            return false;
        }
        return true;
    }
    checkFileType(ext) {
        // 如果没有传递 ext，则保留这个文件
        if (!ext) {
            return true;
        }
        // 检查 ext 存在于哪种类型里，然后检查这个类型是否被选中
        for (const [key, value] of Object.entries(_Config__WEBPACK_IMPORTED_MODULE_2__.Config.fileType)) {
            if (value.includes(ext)) {
                return _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings[key];
            }
        }
        // 如果这个 ext 不存在任何规定的类型里，则把它当作 other 类型，决定是否保留
        return _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.other;
    }
    checkfeeType(fee) {
        if (fee === undefined) {
            return true;
        }
        if (fee > 0) {
            return _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.pay;
        }
        else {
            return _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.free;
        }
    }
    checkfeeRange(fee) {
        if (fee === undefined || !_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.feeSwitch) {
            return true;
        }
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.feeRange === '>=') {
            return fee >= _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fee;
        }
        else if (_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.feeRange === '<=') {
            return fee <= _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fee;
        }
        else {
            return fee === _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fee;
        }
    }
    checkIdRange(id) {
        if (id === undefined || !_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.idRangeSwitch) {
            return true;
        }
        const nowId = parseInt(id.toString());
        const setId = _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.idRangeInput;
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.idRange === '>') {
            return nowId > setId;
        }
        else {
            return nowId < setId;
        }
    }
    checkPostDate(date) {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.postDate ||
            date === undefined ||
            !_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.postDateStart ||
            !_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.postDateEnd) {
            return true;
        }
        const nowDate = new Date(date);
        return (nowDate.getTime() >= _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.postDateStart &&
            nowDate.getTime() <= _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.postDateEnd);
    }
    checkTitltMustText(title) {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.titleMustTextSwitch ||
            !title ||
            _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.titleMustText.length === 0) {
            return true;
        }
        title = title.toLowerCase();
        const match = _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.titleMustText.filter((str) => title.includes(str.toLowerCase()));
        if (match.length === 0) {
            return false;
        }
        return true;
    }
    checkTitltCannotText(title) {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.titleCannotTextSwitch ||
            !title ||
            _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.titleCannotText.length === 0) {
            return true;
        }
        title = title.toLowerCase();
        const match = _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.titleCannotText.filter((str) => title.includes(str.toLowerCase()));
        if (match.length > 0) {
            return false;
        }
        return true;
    }
    checkFileNameInclude(name) {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameIncludeSwitch ||
            _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameInclude.length === 0 ||
            !name) {
            return true;
        }
        const find = _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameInclude.some((str) => name.toLowerCase().includes(str.toLowerCase()));
        return find;
    }
    checkFileNameExclude(name) {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameExcludeSwitch ||
            _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameExclude.length === 0 ||
            !name) {
            return true;
        }
        const find = _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.fileNameExclude.some((str) => name.toLowerCase().includes(str.toLowerCase()));
        return !find;
    }
    // 如果设置项的值不合法，则显示提示
    showWarning(msg) {
        _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('wrongSetting');
        _MsgBox__WEBPACK_IMPORTED_MODULE_4__.msgBox.error(msg);
    }
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.crawlStart, () => {
            this.showTip();
        });
    }
}
const filter = new Filter();



/***/ }),

/***/ "./src/ts/InitHomePage.ts":
/*!********************************!*\
  !*** ./src/ts/InitHomePage.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitHomePage: () => (/* binding */ InitHomePage)
/* harmony export */ });
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Colors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Colors */ "./src/ts/Colors.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _InitPageBase__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./InitPageBase */ "./src/ts/InitPageBase.ts");
/* harmony import */ var _API__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./API */ "./src/ts/API.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Log */ "./src/ts/Log.ts");
/* harmony import */ var _PageType__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./PageType */ "./src/ts/PageType.ts");
/* harmony import */ var _download_SaveFanCard__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./download/SaveFanCard */ "./src/ts/download/SaveFanCard.ts");









class InitHomePage extends _InitPageBase__WEBPACK_IMPORTED_MODULE_3__.InitPageBase {
    constructor() {
        super();
        this.init();
    }
    crawlFlag = 'supporting';
    // 添加中间按钮
    addCrawlBtns() {
        if (_PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.type === _PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.list.Home ||
            _PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.type === _PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.list.Supporting) {
            _Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.addBtn('crawlBtns', _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.bgBlue, '_抓取赞助的所有用户的投稿').addEventListener('click', () => {
                this.crawlFlag = 'supporting';
                this.readyCrawl();
            });
        }
        if (_PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.type === _PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.list.Home ||
            _PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.type === _PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.list.Following) {
            _Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.addBtn('crawlBtns', _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.bgBlue, '_抓取关注的所有用户的投稿').addEventListener('click', () => {
                const confirm = window.confirm(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_抓取关注的所有用户的投稿的提示'));
                if (!confirm) {
                    return;
                }
                this.crawlFlag = 'following';
                this.readyCrawl();
            });
        }
        if (_PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.type === _PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.list.Home ||
            _PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.type === _PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.list.Supporting) {
            _Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.addBtn('crawlBtns', _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.bgGreen, '_保存所有粉丝卡').addEventListener('click', () => {
                _download_SaveFanCard__WEBPACK_IMPORTED_MODULE_8__.saveFanCard.save('all');
            });
        }
        if (_PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.type === _PageType__WEBPACK_IMPORTED_MODULE_7__.pageType.list.Home) {
            _Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.addBtn('crawlBtns', _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.bgGreen, '_清空已保存的抓取结果').addEventListener('click', () => {
                _EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.fire('clearSavedCrawl');
            });
        }
    }
    nextStep() {
        switch (this.crawlFlag) {
            case 'supporting':
                return this.getSupportingPostList();
            case 'following':
                return this.getFollowingPostList();
        }
    }
    /**获取赞助的所有用户的所有投稿 */
    async getSupportingPostList() {
        _Log__WEBPACK_IMPORTED_MODULE_6__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_抓取赞助的所有用户的投稿'));
        let data;
        if (this.nextUrl) {
            data = (await _API__WEBPACK_IMPORTED_MODULE_4__.API.request(this.nextUrl));
        }
        else {
            data = await _API__WEBPACK_IMPORTED_MODULE_4__.API.getPostListSupporting(300);
        }
        // 如果没有赞助任何创作者, 那么这里获取到的是空数据
        // {"body":{"items":[],"nextUrl":null}}
        if (data.body.items.length === 0 && data.body.nextUrl === null) {
            _Log__WEBPACK_IMPORTED_MODULE_6__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_没有赞助的用户'));
            return this.FetchPostListFinished();
        }
        this.afterFetchPostListOld(data);
    }
    /**获取关注的所有用户的所有投稿 */
    async getFollowingPostList() {
        _Log__WEBPACK_IMPORTED_MODULE_6__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_抓取关注的所有用户的投稿'));
        // 获取关注的用户列表
        const url = 'https://api.fanbox.cc/creator.listFollowing';
        const json = await _API__WEBPACK_IMPORTED_MODULE_4__.API.request(url);
        if (json?.body?.creators.length > 0) {
            const userList = json.body.creators.map((item) => {
                return {
                    creatorId: item.creatorId,
                    name: item.user.name,
                };
            });
            _Log__WEBPACK_IMPORTED_MODULE_6__.log.success(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_正在关注的创作者') + ':');
            // 获取每个作者的文章列表分页网址
            for (const user of userList) {
                _Log__WEBPACK_IMPORTED_MODULE_6__.log.log(user.name);
                await this.getPostListURLs(user.creatorId);
            }
            // console.log(this.postListURLs)
            // 获取文章列表
            _Log__WEBPACK_IMPORTED_MODULE_6__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_开始获取投稿列表'));
            this.FetchPostList();
        }
        else {
            _Log__WEBPACK_IMPORTED_MODULE_6__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_没有找到关注的用户'));
            return this.FetchPostListFinished();
        }
    }
}



/***/ }),

/***/ "./src/ts/InitPage.ts":
/*!****************************!*\
  !*** ./src/ts/InitPage.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _PageType__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./PageType */ "./src/ts/PageType.ts");
/* harmony import */ var _InitHomePage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./InitHomePage */ "./src/ts/InitHomePage.ts");
/* harmony import */ var _InitPostListPage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./InitPostListPage */ "./src/ts/InitPostListPage.ts");
/* harmony import */ var _InitTagPage__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./InitTagPage */ "./src/ts/InitTagPage.ts");
/* harmony import */ var _InitPostPage__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./InitPostPage */ "./src/ts/InitPostPage.ts");
// 初始化页面，初始化抓取流程






class InitPage {
    constructor() {
        this.initPage();
        // 页面类型变化时，初始化抓取流程
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.pageSwitchedTypeChange, () => {
            setTimeout(() => {
                this.initPage();
            }, 0);
        });
    }
    initPage() {
        switch (_PageType__WEBPACK_IMPORTED_MODULE_1__.pageType.type) {
            case _PageType__WEBPACK_IMPORTED_MODULE_1__.pageType.list.Home:
            case _PageType__WEBPACK_IMPORTED_MODULE_1__.pageType.list.Supporting:
            case _PageType__WEBPACK_IMPORTED_MODULE_1__.pageType.list.Following:
                return new _InitHomePage__WEBPACK_IMPORTED_MODULE_2__.InitHomePage();
            case _PageType__WEBPACK_IMPORTED_MODULE_1__.pageType.list.UserHome:
            case _PageType__WEBPACK_IMPORTED_MODULE_1__.pageType.list.UserPostList:
                return new _InitPostListPage__WEBPACK_IMPORTED_MODULE_3__.InitPostListPage();
            case _PageType__WEBPACK_IMPORTED_MODULE_1__.pageType.list.Post:
                return new _InitPostPage__WEBPACK_IMPORTED_MODULE_5__.InitPostPage();
            case _PageType__WEBPACK_IMPORTED_MODULE_1__.pageType.list.Tags:
                return new _InitTagPage__WEBPACK_IMPORTED_MODULE_4__.InitTagPage();
            default:
                return;
        }
    }
}
new InitPage();


/***/ }),

/***/ "./src/ts/InitPageBase.ts":
/*!********************************!*\
  !*** ./src/ts/InitPageBase.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitPageBase: () => (/* binding */ InitPageBase)
/* harmony export */ });
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _Filter__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Filter */ "./src/ts/Filter.ts");
/* harmony import */ var _Store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Store */ "./src/ts/Store.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Log */ "./src/ts/Log.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _SaveData__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./SaveData */ "./src/ts/SaveData.ts");
/* harmony import */ var _API__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./API */ "./src/ts/API.ts");
/* harmony import */ var _States__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./States */ "./src/ts/States.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _Toast__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Toast */ "./src/ts/Toast.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./CrawlInterval */ "./src/ts/CrawlInterval.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");
// 初始化抓取页面的流程














class InitPageBase {
    init() {
        this.addCrawlBtns();
        this.addAnyElement();
        this.initAny();
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.list.pageSwitchedTypeChange, () => {
            this.destroy();
        });
        _EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.bindOnce('crawlCompleteTime', _EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.list.crawlFinish, () => {
            _States__WEBPACK_IMPORTED_MODULE_8__.states.crawlCompleteTime = new Date().getTime();
        });
        _EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.bindOnce('downloadCompleteTime', _EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.list.downloadComplete, () => {
            _States__WEBPACK_IMPORTED_MODULE_8__.states.downloadCompleteTime = new Date().getTime();
        });
    }
    // 各个子类私有的初始化内容
    initAny() { }
    // 销毁初始化页面时添加的元素和事件，恢复设置项等
    destroy() {
        _Tools__WEBPACK_IMPORTED_MODULE_1__.Tools.clearSlot('crawlBtns');
    }
    // 添加中间按钮
    addCrawlBtns() { }
    // 添加其他元素（如果有）
    addAnyElement() { }
    crawlNumber = 0; // 要抓取的个数/页数
    nextUrl = null;
    /**并发请求数量 */
    getPostDataThreadMax = 1;
    getPostDataThreadNum = 0;
    getPostDatafinished = 0;
    postListURLs = [];
    confirmRecrawl() {
        if (_Store__WEBPACK_IMPORTED_MODULE_3__.store.result.length > 0) {
            // 如果已经有抓取结果，则检查这些抓取结果是否已被下载过
            // 如果没有被下载过，则显示提醒
            if (_States__WEBPACK_IMPORTED_MODULE_8__.states.crawlCompleteTime > _States__WEBPACK_IMPORTED_MODULE_8__.states.downloadCompleteTime) {
                const _confirm = window.confirm(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_已有抓取结果时进行提醒'));
                return _confirm;
            }
        }
        return true;
    }
    // 准备抓取，进行抓取之前的一些检查工作。必要时可以在子类中改写
    async readyCrawl() {
        if (_States__WEBPACK_IMPORTED_MODULE_8__.states.busy) {
            window.alert(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_当前任务尚未完成2'));
            return;
        }
        if (!this.confirmRecrawl()) {
            return;
        }
        _EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.fire('clearLog');
        _Log__WEBPACK_IMPORTED_MODULE_4__.log.success(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_开始抓取'));
        _Toast__WEBPACK_IMPORTED_MODULE_10__.toast.show(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_开始抓取'));
        _MsgBox__WEBPACK_IMPORTED_MODULE_9__.msgBox.resetOnce('tipLinktext');
        _EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.fire('crawlStart');
        this.getPostDataThreadNum = 0;
        this.getPostDatafinished = 0;
        this.nextUrl = null;
        this.postListURLs = [];
        // 进入第一个抓取方法
        this.nextStep();
    }
    // 当可以开始抓取时，进入下一个流程。默认情况下，开始获取文章列表。如有不同，由子类自行修改
    nextStep() {
        this.FetchPostList();
    }
    /**获取一个作者的文章列表分页网址 */
    // 获取分页数据，然后构造出每次请求该作者 300 篇文章的 URL
    async getPostListURLs(creatorId) {
        const paginateData = await _API__WEBPACK_IMPORTED_MODULE_7__.API.request(`https://api.fanbox.cc/post.paginateCreator?creatorId=${creatorId}`);
        // console.log(paginateData.body)
        if (paginateData?.body?.pageUrls?.length > 0) {
            // 分页数据里的 URL 格式如下：
            // https://api.fanbox.cc/post.listCreator?creatorId=usotukiya&maxPublishedDatetime=2024-08-04%2020%3A41%3A47&maxId=8345112&limit=10
            // 每次可以获取 10 个文章的数据，但是 limit 的最大值是 300，可以一次获取 300 篇文章的数据
            // 所以下面每隔 30 个网址保存一次，并把 limit 改成 300
            let index = 0;
            const total = paginateData.body.pageUrls.length;
            while (index < total) {
                const url = paginateData.body.pageUrls[index];
                this.postListURLs.push(url.replace('limit=10', 'limit=300'));
                index = index + 30;
            }
            // this.postListURLs.forEach(url => console.log(url))
        }
    }
    /**获取文章列表数据。如果传入了 URL，则是为了重试抓取该 URL */
    async FetchPostList(url) {
        await _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.wait();
        if (url === undefined) {
            url = this.postListURLs.shift();
            if (url === undefined) {
                _Log__WEBPACK_IMPORTED_MODULE_4__.log.error(`Error in crawling: internal error \n FetchPostList url is undefined\n End Crawling`);
                return this.FetchPostListFinished();
            }
        }
        try {
            const data = (await _API__WEBPACK_IMPORTED_MODULE_7__.API.request(url));
            _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.addTime();
            this.afterFetchPostList(data);
        }
        catch (error) {
            console.log(error);
            if (error.message) {
                _Log__WEBPACK_IMPORTED_MODULE_4__.log.error(error.message);
            }
            _Log__WEBPACK_IMPORTED_MODULE_4__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_请求失败下载器会重试这个请求'));
            _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.addTime('long');
            this.FetchPostList(url);
        }
    }
    async FetchPostListOld(url) {
        await _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.wait();
        if (url === undefined) {
            url = this.postListURLs.shift();
            if (url === undefined) {
                _Log__WEBPACK_IMPORTED_MODULE_4__.log.error(`Error in crawling: internal error \n FetchPostList url is undefined\n End Crawling`);
                return this.FetchPostListFinished();
            }
        }
        try {
            const data = (await _API__WEBPACK_IMPORTED_MODULE_7__.API.request(url));
            _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.addTime();
            this.afterFetchPostListOld(data);
        }
        catch (error) {
            console.log(error);
            if (error.message) {
                _Log__WEBPACK_IMPORTED_MODULE_4__.log.error(error.message);
            }
            _Log__WEBPACK_IMPORTED_MODULE_4__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_请求失败下载器会重试这个请求'));
            _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.addTime('long');
            this.FetchPostListOld(url);
        }
    }
    /**保存符合过滤条件的文章的 ID，之后会抓取这些文章的详细数据 */
    afterFetchPostList(data) {
        const useData = data.body.posts || data.body || [];
        if (useData.length === 0) {
            return this.noResult();
        }
        for (const item of useData) {
            if (item.body === null) {
                continue;
            }
            // 对投稿进行检查，决定是否保留它
            const id = item.id;
            const creatorId = item.creatorId;
            const fee = item.feeRequired;
            const date = item.publishedDatetime;
            const title = item.title;
            const check = _Filter__WEBPACK_IMPORTED_MODULE_2__.filter.check({ id, creatorId, fee, date, title });
            if (check) {
                _Store__WEBPACK_IMPORTED_MODULE_3__.store.postIdList.push(id);
            }
        }
        if (this.postListURLs.length > 0) {
            this.FetchPostList();
        }
        else {
            this.FetchPostListFinished();
        }
    }
    afterFetchPostListOld(data) {
        if (data.body.items.length === 0) {
            return this.noResult();
        }
        const items = data.body.items;
        this.nextUrl = data.body.nextUrl;
        for (const item of items) {
            if (item.body === null) {
                continue;
            }
            // 针对投稿进行检查，决定是否保留它
            const id = item.id;
            const creatorId = item.creatorId;
            const fee = item.feeRequired;
            const date = item.publishedDatetime;
            const title = item.title;
            const check = _Filter__WEBPACK_IMPORTED_MODULE_2__.filter.check({ id, creatorId, fee, date, title });
            if (check) {
                _Store__WEBPACK_IMPORTED_MODULE_3__.store.postIdList.push(id);
            }
        }
        if (this.nextUrl) {
            this.FetchPostListOld(this.nextUrl);
        }
        else {
            this.FetchPostListFinished();
        }
    }
    /**获取了要抓取的文章的 ID 列表之后，开始抓取每个文章的详细数据 */
    FetchPostListFinished() {
        _Log__WEBPACK_IMPORTED_MODULE_4__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_列表页抓取完成'));
        if (_Store__WEBPACK_IMPORTED_MODULE_3__.store.postIdList.length === 0) {
            return this.noResult();
        }
        _Log__WEBPACK_IMPORTED_MODULE_4__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_当前有x个投稿', _Store__WEBPACK_IMPORTED_MODULE_3__.store.postIdList.length.toString()));
        _Log__WEBPACK_IMPORTED_MODULE_4__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_开始获取投稿信息'));
        for (let i = 0; i < this.getPostDataThreadMax; i++) {
            const postId = _Store__WEBPACK_IMPORTED_MODULE_3__.store.postIdList.shift();
            if (postId) {
                this.getPostDataThreadNum++;
                this.fetchPost(postId);
            }
            else {
                break;
            }
        }
    }
    async fetchPost(postId) {
        await _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.wait();
        try {
            const data = await _API__WEBPACK_IMPORTED_MODULE_7__.API.getPost(postId);
            _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.addTime();
            // 把评论合并进投稿数据里，从 afterFetchPost 的角度看，相当于 post.info 自带评论
            await this.fetchAllComments(data.body.post || data.body);
            this.afterFetchPost(data);
        }
        catch (error) {
            console.log(error);
            if (error.message) {
                _Log__WEBPACK_IMPORTED_MODULE_4__.log.error(error.message);
            }
            _Log__WEBPACK_IMPORTED_MODULE_4__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_请求失败下载器会重试这个请求'));
            _Log__WEBPACK_IMPORTED_MODULE_4__.log.error(`Failed Post: ${postId}`);
            _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.addTime('long');
            this.fetchPost(postId);
        }
    }
    afterFetchPost(data) {
        _SaveData__WEBPACK_IMPORTED_MODULE_6__.saveData.receive(data.body.post || data.body);
        _Log__WEBPACK_IMPORTED_MODULE_4__.log.log(`${_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_待处理')} ${_Store__WEBPACK_IMPORTED_MODULE_3__.store.postIdList.length}`, 'showFetchPostProgress');
        // 当抓取完一个文章之后，如果还有等待抓取的文章就继续抓取
        // 否则当前抓取线程结束。等待所有抓取线程完成之后，文章数据就全部获取了
        const postId = _Store__WEBPACK_IMPORTED_MODULE_3__.store.postIdList.shift();
        if (postId) {
            this.fetchPost(postId);
        }
        else {
            this.getPostDatafinished++;
            if (this.getPostDatafinished == this.getPostDataThreadNum) {
                this.crawlFinished();
            }
        }
    }
    // 抓取完毕
    crawlFinished() {
        if (_Store__WEBPACK_IMPORTED_MODULE_3__.store.skipDueToFee > 0) {
            _Log__WEBPACK_IMPORTED_MODULE_4__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_因为价格限制而跳过的投稿数量') + _Store__WEBPACK_IMPORTED_MODULE_3__.store.skipDueToFee);
        }
        if (_Store__WEBPACK_IMPORTED_MODULE_3__.store.result.length === 0) {
            return this.noResult();
        }
        // 把抓取结果按照 postid 升序排列
        _Store__WEBPACK_IMPORTED_MODULE_3__.store.result.sort(_utils_Utils__WEBPACK_IMPORTED_MODULE_11__.Utils.sortByProperty('postId', 'asc'));
        _Store__WEBPACK_IMPORTED_MODULE_3__.store.date = new Date();
        _Log__WEBPACK_IMPORTED_MODULE_4__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_抓取文件数量', _Store__WEBPACK_IMPORTED_MODULE_3__.store.result.length.toString()));
        _Log__WEBPACK_IMPORTED_MODULE_4__.log.success(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_抓取完毕'));
        _Log__WEBPACK_IMPORTED_MODULE_4__.log.log('');
        _EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.fire('crawlFinish');
        // console.log(store.result)
    }
    // 获取投稿的全部评论，把结果合并到 post 的 commentList 里
    // FANBOX 的 post.info 不再返回评论，需要调用评论接口 post.getComments，使用 offset 分页
    async fetchAllComments(post) {
        // 未开启保存评论时不做任何事
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_13__.settings.saveComment) {
            return;
        }
        // commentCount 为 0 的投稿没有评论，不需要请求
        if (post.commentCount === 0) {
            return;
        }
        const limit = 50;
        let items = [];
        let nextUrl = null;
        try {
            await _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.wait();
            const data = await _API__WEBPACK_IMPORTED_MODULE_7__.API.getPostComments(post.id, 0, limit);
            _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.addTime();
            items = data.body.commentList.items;
            nextUrl = data.body.commentList.nextUrl;
        }
        catch (error) {
            console.log(error);
            return;
        }
        // 翻页获取剩余评论：优先跟随 nextUrl，否则按 offset 递增
        // 当一页返回不足 limit 条时，说明没有更多评论了
        // 最多获取 20 页（1000 条评论），防止异常情况导致无限请求
        let page = 1;
        let hasMore = items.length >= limit;
        while (page < 20 && (nextUrl || hasMore)) {
            try {
                page++;
                await _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.wait();
                let list;
                if (nextUrl) {
                    const data = await _API__WEBPACK_IMPORTED_MODULE_7__.API.request(nextUrl);
                    list = data.body.commentList;
                }
                else {
                    const data = await _API__WEBPACK_IMPORTED_MODULE_7__.API.getPostComments(post.id, items.length, limit);
                    list = data.body.commentList;
                }
                _CrawlInterval__WEBPACK_IMPORTED_MODULE_12__.crawlInterval.addTime();
                items = items.concat(list.items);
                nextUrl = list.nextUrl;
                hasMore = list.items.length >= limit;
            }
            catch (error) {
                // 评论分页请求失败时停止获取更多评论，避免无限重试
                console.log(error);
                break;
            }
        }
        // 去重，防止分页返回重复数据
        const seen = new Set();
        items = items.filter((comment) => {
            if (!comment || !comment.id || seen.has(comment.id)) {
                return false;
            }
            seen.add(comment.id);
            return true;
        });
        // 把结果写入 post.commentList，供保存流程使用
        // post 来自 API 返回的数据。Firefox 里 fetch 得到的数据属于页面的隔离环境（Xray），
        // 直接给它添加属性会抛出异常，所以 API.request 已经把它拷贝成内容脚本自己的对象了
        post.commentList = { items, nextUrl: null };
    }
    // 抓取结果为 0 时输出提示
    noResult() {
        _EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.fire('crawlFinish');
        _EVT__WEBPACK_IMPORTED_MODULE_5__.EVT.fire('crawlEmpty');
        _Log__WEBPACK_IMPORTED_MODULE_4__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_抓取结果为零'));
        _Log__WEBPACK_IMPORTED_MODULE_4__.log.log('');
        _MsgBox__WEBPACK_IMPORTED_MODULE_9__.msgBox.error(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_抓取结果为零'));
    }
}



/***/ }),

/***/ "./src/ts/InitPostListPage.ts":
/*!************************************!*\
  !*** ./src/ts/InitPostListPage.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitPostListPage: () => (/* binding */ InitPostListPage)
/* harmony export */ });
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Colors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Colors */ "./src/ts/Colors.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _InitPageBase__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./InitPageBase */ "./src/ts/InitPageBase.ts");
/* harmony import */ var _API__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./API */ "./src/ts/API.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Log */ "./src/ts/Log.ts");
/* harmony import */ var _download_SaveFanCard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./download/SaveFanCard */ "./src/ts/download/SaveFanCard.ts");







class InitPostListPage extends _InitPageBase__WEBPACK_IMPORTED_MODULE_3__.InitPageBase {
    constructor() {
        super();
        this.init();
    }
    // 添加中间按钮
    addCrawlBtns() {
        _Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.addBtn('crawlBtns', _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.bgBlue, '_抓取该用户的投稿').addEventListener('click', () => {
            this.readyCrawl();
        });
        // 添加保存粉丝卡的按钮
        _Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.addBtn('crawlBtns', _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.bgGreen, '_保存该用户的粉丝卡').addEventListener('click', () => {
            _download_SaveFanCard__WEBPACK_IMPORTED_MODULE_6__.saveFanCard.save('current');
        });
        // 虽然可以判断是否赞助了这个用户：
        // 查找以 `/creators/supporting/` 开头的 a 标签，就是页面右侧的“正在赞助”按钮上的链接，点击会进入粉丝卡页面
        // const findA = document.querySelector('a[href^="/creators/supporting/"]')
        // 但这个按钮一开始是未关注状态，需要等 Fanbox 的一些请求完成后才会变成“正在赞助”状态，懒得检测了
    }
    async nextStep() {
        _Log__WEBPACK_IMPORTED_MODULE_5__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_抓取该用户的投稿'));
        this.postListURLs = [];
        const creatorId = _API__WEBPACK_IMPORTED_MODULE_4__.API.getCreatorId(location.href);
        await this.getPostListURLs(creatorId);
        if (this.postListURLs.length === 0) {
            _Log__WEBPACK_IMPORTED_MODULE_5__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_没有找到投稿列表的提示'));
            return this.FetchPostListFinished();
        }
        _Log__WEBPACK_IMPORTED_MODULE_5__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_开始获取投稿列表'));
        this.FetchPostList();
    }
}



/***/ }),

/***/ "./src/ts/InitPostPage.ts":
/*!********************************!*\
  !*** ./src/ts/InitPostPage.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitPostPage: () => (/* binding */ InitPostPage)
/* harmony export */ });
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Colors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Colors */ "./src/ts/Colors.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _InitPageBase__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./InitPageBase */ "./src/ts/InitPageBase.ts");
/* harmony import */ var _API__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./API */ "./src/ts/API.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _States__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./States */ "./src/ts/States.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Log */ "./src/ts/Log.ts");
/* harmony import */ var _CrawlInterval__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./CrawlInterval */ "./src/ts/CrawlInterval.ts");










class InitPostPage extends _InitPageBase__WEBPACK_IMPORTED_MODULE_3__.InitPageBase {
    constructor() {
        super();
        this.init();
    }
    // 添加中间按钮
    addCrawlBtns() {
        _Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.addBtn('crawlBtns', _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.bgBlue, '_抓取这篇投稿').addEventListener('click', () => {
            this.readyCrawl();
        });
    }
    initAny() {
        _EVT__WEBPACK_IMPORTED_MODULE_6__.EVT.bindOnce('quickCrawl', _EVT__WEBPACK_IMPORTED_MODULE_6__.EVT.list.quickCrawl, () => {
            if (!_States__WEBPACK_IMPORTED_MODULE_7__.states.busy) {
                this.readyCrawl();
            }
        });
    }
    destroy() {
        _Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.clearSlot('crawlBtns');
    }
    nextStep() {
        this.getPostDataThreadNum = 1;
        this.fetchPost();
    }
    async fetchPost() {
        await _CrawlInterval__WEBPACK_IMPORTED_MODULE_9__.crawlInterval.wait();
        const url = _utils_Utils__WEBPACK_IMPORTED_MODULE_5__.Utils.getURLPathField(window.location.pathname, 'posts');
        try {
            const data = await _API__WEBPACK_IMPORTED_MODULE_4__.API.getPost(url);
            _CrawlInterval__WEBPACK_IMPORTED_MODULE_9__.crawlInterval.addTime();
            await this.fetchAllComments(data.body.post || data.body);
            this.afterFetchPost(data);
        }
        catch (error) {
            console.log(error);
            if (error.message) {
                _Log__WEBPACK_IMPORTED_MODULE_8__.log.error(error.message);
            }
            _Log__WEBPACK_IMPORTED_MODULE_8__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_请求失败下载器会重试这个请求'));
            _CrawlInterval__WEBPACK_IMPORTED_MODULE_9__.crawlInterval.addTime('long');
            this.fetchPost();
        }
    }
}



/***/ }),

/***/ "./src/ts/InitTagPage.ts":
/*!*******************************!*\
  !*** ./src/ts/InitTagPage.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitTagPage: () => (/* binding */ InitTagPage)
/* harmony export */ });
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Colors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Colors */ "./src/ts/Colors.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _InitPageBase__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./InitPageBase */ "./src/ts/InitPageBase.ts");
/* harmony import */ var _API__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./API */ "./src/ts/API.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Log */ "./src/ts/Log.ts");







class InitTagPage extends _InitPageBase__WEBPACK_IMPORTED_MODULE_3__.InitPageBase {
    constructor() {
        super();
        this.init();
    }
    // 添加中间按钮
    addCrawlBtns() {
        _Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.addBtn('crawlBtns', _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.bgBlue, '_抓取该tag的投稿').addEventListener('click', () => {
            this.readyCrawl();
        });
    }
    async FetchPostList() {
        _Log__WEBPACK_IMPORTED_MODULE_6__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_抓取该tag的投稿'));
        let data;
        if (this.nextUrl) {
            data = (await _API__WEBPACK_IMPORTED_MODULE_4__.API.request(this.nextUrl));
        }
        else {
            data = await _API__WEBPACK_IMPORTED_MODULE_4__.API.getTagPostListByUser(await _API__WEBPACK_IMPORTED_MODULE_4__.API.getUserId(_API__WEBPACK_IMPORTED_MODULE_4__.API.getCreatorId(location.href)), _utils_Utils__WEBPACK_IMPORTED_MODULE_5__.Utils.getURLPathField(window.location.pathname, 'tags'));
        }
        this.afterFetchPostListOld(data);
    }
}



/***/ }),

/***/ "./src/ts/Lang.ts":
/*!************************!*\
  !*** ./src/ts/Lang.ts ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   lang: () => (/* binding */ lang)
/* harmony export */ });
/* harmony import */ var _langText__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./langText */ "./src/ts/langText.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");


// 语言类
class Lang {
    constructor() {
        this.type = this.getHtmlLangType();
        this.bindEvents();
    }
    type;
    langTypes = ['zh-cn', 'zh-tw', 'en', 'ja', 'ko', 'ru'];
    flagIndex = new Map([
        ['zh-cn', 0],
        ['zh-tw', 1],
        ['en', 2],
        ['ja', 3],
        ['ko', 4],
        ['ru', 5],
    ]);
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.settingChange, (ev) => {
            const data = ev.detail.data;
            if (data.name !== 'userSetLang') {
                return;
            }
            const old = this.type;
            this.type = data.value === 'auto' ? this.getHtmlLangType() : data.value;
            if (this.type !== old) {
                _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('langChange');
                this.elList.forEach((el) => {
                    this.handleMark(el);
                });
            }
        });
    }
    // 获取页面使用的语言，返回语言标记
    getHtmlLangType() {
        const flag = document.documentElement.lang;
        switch (flag) {
            case 'zh':
            case 'zh-CN':
            case 'zh-Hans':
                return 'zh-cn'; // 简体中文
            case 'ja':
                return 'ja'; // 日本語
            case 'zh-Hant':
            case 'zh-tw':
            case 'zh-TW':
                return 'zh-tw'; // 繁體中文
            case 'ko':
                return 'ko'; // 한국어
            case 'ru':
            case 'ru-RU':
                return 'ru'; // Русский
            default:
                return 'en'; // English
        }
    }
    // translate
    transl(name, ...arg) {
        let content = _langText__WEBPACK_IMPORTED_MODULE_0__.langText[name][this.flagIndex.get(this.type)];
        arg.forEach((val) => (content = content.replace('{}', val)));
        return content;
    }
    // 保存注册的元素
    // 在注册的元素里设置特殊的标记，让本模块可以动态更新其文本
    elList = [];
    register(el) {
        this.elList.push(el);
        this.handleMark(el);
    }
    // 查找元素上的标记，设置其文本和属性
    handleMark(wrap) {
        // 设置 innerHTML
        const textEl = wrap.querySelectorAll('*[data-xztext]');
        for (const el of textEl) {
            // 因为有些文本中含有 html 标签，所以这里需要使用 innerHTML 而不是 textContent
            el.innerHTML = this.transl(el.dataset.xztext);
        }
        // 元素自身存在 xztext 标记的情况
        const text = wrap.dataset.xztext;
        if (text) {
            wrap.innerHTML = this.transl(text);
        }
        // 设置带参数的 innerHTML
        const textArgsEl = wrap.querySelectorAll('*[data-xztextargs]');
        textArgsEl.forEach((el) => this.handleTextArgs(el));
        // 元素自身存在 xztextargs 标记的情况
        const textargs = wrap.dataset.xztextargs;
        if (textargs) {
            this.handleTextArgs(wrap);
        }
        // 设置 tip
        const tipEl = wrap.querySelectorAll('*[data-xztip]');
        for (const el of tipEl) {
            el.dataset.tip = this.transl(el.dataset.xztip);
        }
        // 设置 placeholder
        const placeholderEl = wrap.querySelectorAll('*[data-xzplaceholder]');
        for (const el of placeholderEl) {
            el.setAttribute('placeholder', this.transl(el.dataset.xzplaceholder));
        }
        // 设置 title
        const titleEl = wrap.querySelectorAll('*[data-xztitle]');
        for (const el of titleEl) {
            el.setAttribute('title', this.transl(el.dataset.xztitle));
        }
        // 元素自身存在 title 标记的情况
        const title = wrap.dataset.xztitle;
        if (title) {
            wrap.setAttribute('title', this.transl(title));
        }
    }
    handleTextArgs(el) {
        let args = el.dataset.xztextargs.split(',');
        const first = args.shift();
        el.innerHTML = this.transl(first, ...args);
    }
    // 需要更新已注册元素的文本时调用此方法
    updateText(el, ...args) {
        // 清空文本的情况
        if (args === undefined || args[0] === '') {
            delete el.dataset.xztext;
            delete el.dataset.xztextargs;
            el.innerHTML = '';
            return;
        }
        // 设置文本
        if (args.length === 1) {
            // 无参数文本
            el.dataset.xztext = args[0];
            el.innerHTML = this.transl(args[0]);
            delete el.dataset.xztextargs;
        }
        else {
            // 有参数文本
            el.dataset.xztextargs = args.join(',');
            const first = args.shift();
            el.innerHTML = this.transl(first, ...args);
            delete el.dataset.xztext;
        }
    }
}
const lang = new Lang();



/***/ }),

/***/ "./src/ts/ListenPageSwitch.ts":
/*!************************************!*\
  !*** ./src/ts/ListenPageSwitch.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_1__);


// 监听页面的无刷新切换
class ListenPageSwitch {
    constructor() {
        this.supportListenHistory();
        this.listenPageSwitch();
    }
    // 为监听 url 变化的事件提供支持
    supportListenHistory() {
        const s = document.createElement('script');
        const url = webextension_polyfill__WEBPACK_IMPORTED_MODULE_1___default().runtime.getURL('lib/listen_history_change.js');
        s.src = url;
        document.head.appendChild(s);
    }
    // 无刷新切换页面时派发事件
    listenPageSwitch() {
        // 点击浏览器的前进或后退按钮会触发 popstate 事件
        // 点击链接进入一个 url 不同的页面是 pushState 操作
        // 现在还没有遇到 replaceState 操作
        ;
        ['pushState', 'popstate', 'replaceState'].forEach((item) => {
            window.addEventListener(item, () => {
                _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('pageSwitch');
            });
        });
    }
}
new ListenPageSwitch();


/***/ }),

/***/ "./src/ts/Log.ts":
/*!***********************!*\
  !*** ./src/ts/Log.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   log: () => (/* binding */ log)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Colors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Colors */ "./src/ts/Colors.ts");
/* harmony import */ var _Theme__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Theme */ "./src/ts/Theme.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Toast__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Toast */ "./src/ts/Toast.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _utils_DateFormat__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./utils/DateFormat */ "./src/ts/utils/DateFormat.ts");







// 日志
class Log {
    constructor() {
        // 因为日志区域限制了最大高度，可能会出现滚动条
        // 所以使用定时器，使日志总是滚动到底部
        window.setInterval(() => {
            if (this.toBottom) {
                this.logContent.scrollTop = this.logContent.scrollHeight;
                this.toBottom = false;
            }
        }, 500);
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.clearLog, () => {
            this.removeAll();
        });
    }
    /**每个日志区域显示多少条日志 */
    // 如果日志条数超出最大值，下载器会创建多个日志区域
    max = 100;
    /**最新的日志区域里的日志条数。刷新的日志不会计入 */
    count = 0;
    logWrap = document.createElement('div'); // 日志容器的区域，当日志条数很多时，会产生多个日志容器。默认是隐藏的（display: none）
    activeLogWrapID = 'logWrap'; // 当前活跃的日志容器的 id，也是最新的一个日志容器
    logContent = document.createElement('div'); // 日志的主体区域，始终指向最新的那个日志容器内部
    logContentClassName = 'logContent'; // 日志主体区域的类名
    logWrapClassName = 'logWrap'; // 日志容器的类名，只负责样式
    logWrapFlag = 'logWrapFlag'; // 日志容器的标志，当需要查找日志区域时，使用这个类名而不是 logWrap，因为其他元素可能也具有 logWrap 类名，以应用其样式。
    logButtonsClassName = 'logButtons'; // 日志操作按钮容器的类名（目前只有一个"导出日志"按钮）
    /**储存会刷新的日志所使用的元素（插槽），可以传入 key 来区分多个刷新区域 */
    // 每个刷新区域使用一个 span 元素，里面的文本会变化
    // 通常用于显示进度，例如 0/10, 1/10, 2/10... 10/10
    // 如果不传入 key，那么所有的刷新内容会共用 default 插槽
    slots = {
        default: document.createElement('span'),
    };
    toBottom = false; // 指示是否需要把日志滚动到底部。当有日志被添加或刷新，则为 true。滚动到底部之后复位到 false，避免一直滚动到底部。
    /**不同日志等级的文字颜色 */
    levelColor = [
        'inherit',
        _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.textSuccess,
        _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.textWarning,
        _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.textError,
    ];
    /**
    添加一条日志
    @param str 日志文本，可以是 HTML
    @param level 日志等级。0: normal, 1: success, 2: warning, 3: error
    @param key 每个 key 对应一条专用的日志插槽（一个 span 元素）。
  
    不传入 key 时，每次调用都会新增一条日志。
    传入 key 时，不会新增日志，而是把这条日志输出到 key 对应的插槽里，替换掉该插槽之前的内容。通常用于刷新进度，例如 0/10, 1/10 ... 10/10。如果插槽还不存在，会创建它。
    注意：传入 key 的日志不计入日志条数，也不会触发"日志条数达到上限后创建新日志区域"的逻辑。
    */
    add(str, level, key = '') {
        this.createLogArea();
        let span = document.createElement('span');
        if (key) {
            // 为需要刷新的日志使用插槽
            if (this.slots[key] === undefined) {
                this.slots[key] = span;
            }
            else {
                span = this.slots[key];
            }
        }
        else {
            this.count++;
            // 如果页面上的日志条数超过指定数量，则生成一个新的日志区域
            // 因为日志数量太多的话会占用很大的内存。同时显示 8000 条日志可能占用接近 1 GB 的内存
            if (this.count >= this.max) {
                // 移除 id 属性，也就是 this.activeLogWrapID
                // 下次输出日志时查找不到这个 id，就会新建一个日志区域
                this.logWrap.removeAttribute('id');
                // 滚动到底部
                this.logContent.scrollTop = this.logContent.scrollHeight;
            }
        }
        span.innerHTML = str;
        span.style.color = this.levelColor[level];
        span.appendChild(document.createElement('br'));
        this.logContent.appendChild(span);
        this.toBottom = true; // 需要把日志滚动到底部
    }
    /** 输出普通日志 */
    log(str, key = '') {
        this.add(str, 0, key);
    }
    /** 输出绿色日志，常用于任务开始、任务完成的提示 */
    success(str, key = '') {
        this.add(str, 1, key);
    }
    /** 输出黄色日志，常用于重要提醒、警告信息 */
    warning(str, key = '') {
        this.add(str, 2, key);
    }
    /** 输出红色日志，用于错误信息 */
    error(str, key = '') {
        this.add(str, 3, key);
    }
    /**将一条刷新的日志持久化 */
    // 例如当某个进度显示到 10/10 的时候，就不会再变化了，此时应该将其持久化
    // 其实就是下载器解除了对它的引用，这样它的内容就不会再变化了
    // 并且下载器会为这个 key 生成一个新的 span 元素待用
    persistentRefresh(key) {
        if (key) {
            this.slots[key] = document.createElement('span');
        }
    }
    /**创建新的日志区域 */
    createLogArea() {
        // 先检查是否存在日志区域
        let test = document.getElementById(this.activeLogWrapID);
        // 创建日志区域
        if (test === null) {
            this.count = 0;
            const logWrap = document.createElement('div');
            logWrap.id = this.activeLogWrapID;
            logWrap.classList.add(this.logWrapClassName, this.logWrapFlag);
            const logContent = document.createElement('div');
            logContent.classList.add(this.logContentClassName, 'beautify_scrollbar');
            logWrap.append(logContent);
            // 添加到 body 前面
            this.logWrap = logWrap;
            _Theme__WEBPACK_IMPORTED_MODULE_2__.theme.register(this.logWrap);
            this.logContent = logContent;
            document.body.insertAdjacentElement('beforebegin', this.logWrap);
            // 日志操作按钮要放在日志区域后面，所以新日志区域创建后，把按钮移到它的后面
            this.ensureLogButtons();
        }
    }
    /**日志操作按钮的容器。目前只有"导出日志"按钮 */
    logButtons = null;
    /**把日志操作按钮放到最新的日志区域里、日志内容的下方 */
    // 按钮只创建一次。当它随着旧日志区域被移除后，再次输出日志时会创建新的区域，并把按钮放入新区域
    ensureLogButtons() {
        if (this.logButtons === null) {
            this.logButtons = document.createElement('div');
            this.logButtons.classList.add(this.logButtonsClassName);
            const exportLogBtn = document.createElement('button');
            exportLogBtn.type = 'button';
            exportLogBtn.classList.add('logActionBtn');
            exportLogBtn.dataset.xztext = '_导出日志';
            exportLogBtn.addEventListener('click', () => {
                this.exportLogs();
            });
            this.logButtons.append(exportLogBtn);
            _Lang__WEBPACK_IMPORTED_MODULE_3__.lang.register(this.logButtons);
        }
        // 把按钮放到当前（最新）日志区域里、日志内容的下方。
        // 如果按钮已经在旧区域里，append 会把按钮移动到新区域
        this.logWrap.append(this.logButtons);
    }
    /**把当前日志区域里的日志导出为 html 文件 */
    exportLogs() {
        const allLogWrap = document.querySelectorAll(`.${this.logWrapFlag}`);
        const logs = [];
        for (const wrap of allLogWrap) {
            const content = wrap.querySelector(`.${this.logContentClassName}`);
            if (content) {
                logs.push(content.innerHTML);
            }
        }
        // 没有日志时不导出
        if (logs.length === 0) {
            return;
        }
        const fileName = `log-${_utils_Utils__WEBPACK_IMPORTED_MODULE_5__.Utils.replaceUnsafeStr(document.title || 'fanbox')}-${_utils_DateFormat__WEBPACK_IMPORTED_MODULE_6__.DateFormat.format(new Date(), 'YYYY-MM-DD hh-mm-ss')}.html`;
        const html = `<!DOCTYPE html>
        <html>
        <body>
        <div id="logWrap">
        ${logs.join('\n')}
        </div>
        </body>
        </html>`;
        const blob = new Blob([html], {
            type: 'text/html',
        });
        const url = URL.createObjectURL(blob);
        _utils_Utils__WEBPACK_IMPORTED_MODULE_5__.Utils.downloadFile(url, fileName);
        _Toast__WEBPACK_IMPORTED_MODULE_4__.toast.success(_Lang__WEBPACK_IMPORTED_MODULE_3__.lang.transl('_导出日志成功'), {
            position: 'center',
        });
    }
    removeAll() {
        const allLogWrap = document.querySelectorAll(`.${this.logWrapFlag}`);
        allLogWrap.forEach((wrap) => wrap.remove());
        // 日志操作按钮不属于日志区域，需要单独移除
        if (this.logButtons) {
            this.logButtons.remove();
        }
        this.count = 0;
    }
    showAll() {
        const allLogWrap = document.querySelectorAll(`.${this.logWrapFlag}`);
        allLogWrap.forEach((wrap) => {
            wrap.style.display = 'block';
            // 把内容滚动到底部
            const logContent = wrap.querySelector(`.${this.logContentClassName}`);
            if (logContent) {
                logContent.scrollTop = logContent.scrollHeight;
            }
        });
    }
    hideAll() {
        const allLogWrap = document.querySelectorAll(`.${this.logWrapFlag}`);
        allLogWrap.forEach((wrap) => (wrap.style.display = 'none'));
    }
}
const log = new Log();



/***/ }),

/***/ "./src/ts/MsgBox.ts":
/*!**************************!*\
  !*** ./src/ts/MsgBox.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   msgBox: () => (/* binding */ msgBox)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Colors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Colors */ "./src/ts/Colors.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _BG__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BG */ "./src/ts/BG.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Config */ "./src/ts/Config.ts");
/* harmony import */ var _Theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Theme */ "./src/ts/Theme.ts");






// 简单的消息框
class MsgBox {
    constructor() {
        this.bindEvents();
    }
    typeColor = {
        success: _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.textSuccess,
        warning: _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.textWarning,
        error: _Colors__WEBPACK_IMPORTED_MODULE_1__.Colors.textError,
    };
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.showMsg, (ev) => {
            const msg = ev.detail.data;
            this.create(msg);
        });
    }
    onceFlags = [];
    /** 在当前标签页中只会显示一次的消息。
     *
     * 如果要再次显示该消息，需要先手动调用 resetOnce() 方法清除该标记，然后再次显示消息
     */
    once(flag, msg, type = 'show', arg) {
        if (this.onceFlags.includes(flag)) {
            return;
        }
        this.onceFlags.push(flag);
        switch (type) {
            case 'show':
                this.show(msg, arg);
                break;
            case 'warning':
                this.warning(msg, arg);
                break;
            case 'success':
                this.success(msg, arg);
                break;
            case 'error':
                this.error(msg, arg);
                break;
            default:
                this.show(msg, arg);
                break;
        }
    }
    /**
     * 清除某个 once 标记，使其对应的消息可以再次显示
     */
    resetOnce(flag) {
        const index = this.onceFlags.findIndex((str) => str === flag);
        if (index > -1) {
            this.onceFlags.splice(index);
        }
    }
    show(msg, arg) {
        this.create(Object.assign({}, arg, { msg: msg }));
    }
    success(msg, arg) {
        this.create(Object.assign({ color: this.typeColor.success }, arg, { msg: msg }));
    }
    warning(msg, arg) {
        this.create(Object.assign({ color: this.typeColor.warning }, arg, { msg: msg }));
    }
    error(msg, arg) {
        this.create(Object.assign({ color: this.typeColor.error }, arg, { msg: msg }));
    }
    create(data) {
        const wrap = document.createElement('div');
        wrap.classList.add('xz_msg_box');
        // 在移动端上为消息框添加 mobile 标记，以应用移动端样式
        _Config__WEBPACK_IMPORTED_MODULE_4__.Config.mobile && wrap.classList.add('mobile');
        let colorStyle = '';
        if (data.color) {
            colorStyle = `style="color:${data.color}"`;
        }
        wrap.innerHTML = `
        <p class="title" ${colorStyle}>${data.title || _Config__WEBPACK_IMPORTED_MODULE_4__.Config.appName}</p>
        <div class="content" ${colorStyle}>${data.msg}</div>
        <button class="btn" type="button">${data.btn || _Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_确定')}</button>
      `;
        _Theme__WEBPACK_IMPORTED_MODULE_5__.theme.register(wrap);
        _Lang__WEBPACK_IMPORTED_MODULE_2__.lang.register(wrap);
        const btn = wrap.querySelector('.btn');
        if (btn) {
            wrap.addEventListener('click', (ev) => {
                ev.stopPropagation();
            });
            btn.addEventListener('click', () => {
                this.remove(wrap);
            });
            window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.closeCenterPanel, () => {
                this.remove(wrap);
            });
        }
        document.body.insertAdjacentElement('beforebegin', wrap);
        btn.focus();
        _BG__WEBPACK_IMPORTED_MODULE_3__.bg.useBG(wrap);
    }
    remove(el) {
        el && el.parentNode && el.parentNode.removeChild(el);
    }
}
const msgBox = new MsgBox();



/***/ }),

/***/ "./src/ts/OpenCenterPanel.ts":
/*!***********************************!*\
  !*** ./src/ts/OpenCenterPanel.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");


// 页面右侧的按钮，点击可以打开中间面板
class OpenCenterPanel {
    constructor() {
        this.addBtn();
        this.show();
        this.bindEvents();
    }
    btn = document.createElement('button');
    addBtn() {
        this.btn = document.createElement('button');
        this.btn.classList.add('rightButton');
        this.btn.id = 'openCenterPanelBtn';
        this.btn.setAttribute('data-xztitle', '_显示下载面板');
        this.btn.innerHTML = `<svg class="icon" aria-hidden="true">
  <use xlink:href="#icon-dakai"></use>
</svg>`;
        document.body.append(this.btn);
        _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.register(this.btn);
    }
    bindEvents() {
        // 这里阻止事件冒泡是为了配合 CenterPanel 的“点击页面其他部分隐藏 CenterPanel”的效果
        this.btn.addEventListener('click', (e) => {
            const ev = e || window.event;
            ev.stopPropagation();
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('openCenterPanel');
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.centerPanelClosed, () => {
            this.show();
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.centerPanelOpened, () => {
            this.hide();
        });
    }
    show() {
        this.btn.style.display = 'flex';
    }
    hide() {
        this.btn.style.display = 'none';
    }
}
new OpenCenterPanel();


/***/ }),

/***/ "./src/ts/OutputPanel.ts":
/*!*******************************!*\
  !*** ./src/ts/OutputPanel.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Store */ "./src/ts/Store.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Config */ "./src/ts/Config.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _Toast__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Toast */ "./src/ts/Toast.ts");
/* harmony import */ var _Theme__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Theme */ "./src/ts/Theme.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");









// 输出面板
class OutputPanel {
    constructor() {
        this.addOutPutPanel();
        _Theme__WEBPACK_IMPORTED_MODULE_7__.theme.register(this.outputPanel);
        _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.register(this.outputPanel);
        this.bindEvents();
    }
    outputPanel; // 输出面板
    outputTitle; // 标题容器
    outputContent; // 内容容器
    copyBtn;
    closeBtn;
    bindEvents() {
        this.closeBtn.addEventListener('click', () => {
            this.close();
        });
        this.outputPanel.addEventListener('click', (e) => {
            const ev = e || window.event;
            ev.stopPropagation();
        });
        document.addEventListener('click', () => {
            if (this.outputPanel.style.display !== 'none') {
                this.close();
            }
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.closeCenterPanel, () => {
            this.close();
        });
        // 复制输出内容
        this.copyBtn.addEventListener('click', () => {
            const range = document.createRange();
            range.selectNodeContents(this.outputContent);
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            document.execCommand('copy');
            _Toast__WEBPACK_IMPORTED_MODULE_6__.toast.success(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_已复制到剪贴板'));
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.output, (ev) => {
            this.output(ev.detail.data);
        });
    }
    addOutPutPanel() {
        const html = `
    <div class="outputWrap">
    <div class="outputClose" data-xztitle="_关闭">×</div>
    <div class="outputTitle" data-xztext="_输出信息"></div>
    <div class="outputContent beautify_scrollbar"></div>
    <div class="outputFooter">
    <button class="outputCopy" data-xztext="_复制"></button>
    </div>
    </div>
    `;
        document.body.insertAdjacentHTML('beforebegin', html);
        this.outputPanel = document.querySelector('.outputWrap');
        // 在移动端上为输出面板添加 mobile 标记，以应用移动端样式
        _Config__WEBPACK_IMPORTED_MODULE_4__.Config.mobile && this.outputPanel.classList.add('mobile');
        this.outputTitle = this.outputPanel.querySelector('.outputTitle');
        this.outputContent = this.outputPanel.querySelector('.outputContent');
        this.copyBtn = this.outputPanel.querySelector('.outputCopy');
        this.closeBtn = this.outputPanel.querySelector('.outputClose');
    }
    // 输出内容
    output(data) {
        if (!data.content) {
            return _Toast__WEBPACK_IMPORTED_MODULE_6__.toast.error(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_没有数据可供使用'));
        }
        if (_Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length < _Config__WEBPACK_IMPORTED_MODULE_4__.Config.outputMax) {
            this.copyBtn.disabled = false;
            _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.updateText(this.outputTitle, data.title);
            this.outputContent.innerHTML = data.content;
            this.outputPanel.style.display = 'block';
        }
        else {
            // 如果结果较多，则不直接输出，改为保存 txt 文件
            const file = new Blob([data.content], {
                type: 'text/plain',
            });
            const url = URL.createObjectURL(file);
            const fileName = `output-fanbox-${_Tools__WEBPACK_IMPORTED_MODULE_8__.Tools.formatDateTimeInFilename()}.txt`;
            _utils_Utils__WEBPACK_IMPORTED_MODULE_3__.Utils.downloadFile(url, fileName);
            this.copyBtn.disabled = true;
            _MsgBox__WEBPACK_IMPORTED_MODULE_5__.msgBox.warning(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_输出内容太多已经为你保存到文件'));
        }
    }
    // 关闭输出面板
    close() {
        this.outputPanel.style.display = 'none';
        this.outputContent.innerHTML = '';
        _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.updateText(this.outputTitle, '_输出信息');
    }
}
new OutputPanel();


/***/ }),

/***/ "./src/ts/PageType.ts":
/*!****************************!*\
  !*** ./src/ts/PageType.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   pageType: () => (/* binding */ pageType)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
// 获取页面类型

// 所有页面类型及对应的数字编号
// 可以通过 pageType.list 使用
var PageName;
(function (PageName) {
    PageName[PageName["Unsupported"] = -1] = "Unsupported";
    PageName[PageName["Home"] = 0] = "Home";
    PageName[PageName["Supporting"] = 1] = "Supporting";
    PageName[PageName["UserHome"] = 2] = "UserHome";
    PageName[PageName["UserPostList"] = 3] = "UserPostList";
    PageName[PageName["Post"] = 4] = "Post";
    PageName[PageName["Tags"] = 5] = "Tags";
    PageName[PageName["Shop"] = 6] = "Shop";
    PageName[PageName["Following"] = 7] = "Following";
})(PageName || (PageName = {}));
class PageType {
    constructor() {
        this.type = this.getType();
        // 页面切换时检查新旧页面是否不同
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.pageSwitch, () => {
            this.checkTypeChange();
        });
    }
    type = 0;
    // 所有页面类型
    list = PageName;
    getType() {
        const host = window.location.hostname;
        const path = window.location.pathname;
        const userPage = (!host.startsWith('www.') &&
            !host.startsWith('api.') &&
            !host.startsWith('downloads.')) ||
            path.startsWith('/@');
        if (host === 'www.fanbox.cc' && path === '/') {
            // https://www.fanbox.cc/
            // 自己主页
            return PageName.Home;
        }
        else if (path === '/home/supporting' || path === '/creators/supporting') {
            // https://www.fanbox.cc/home/supporting
            // https://www.fanbox.cc/creators/supporting
            // 正在赞助的创作者
            return PageName.Supporting;
        }
        else if (path === '/creators/following') {
            // https://www.fanbox.cc/creators/following
            // 正在关注的创作者
            return PageName.Following;
        }
        else if (userPage &&
            !path.includes('/posts') &&
            !path.includes('/tags/') &&
            !path.includes('/shop')) {
            // https://kyomoneko.fanbox.cc/
            // https://www.fanbox.cc/@official
            // 画师主页
            return PageName.UserHome;
        }
        else if (userPage && path.endsWith('/posts')) {
            // https://kyomoneko.fanbox.cc/posts
            // https://www.fanbox.cc/@official/posts
            // 画师投稿列表页
            return PageName.UserPostList;
        }
        else if (userPage && path.includes('/posts/')) {
            // https://kyomoneko.fanbox.cc/posts/904593
            // https://www.fanbox.cc/@official/posts/996286
            // 投稿内容页
            return PageName.Post;
        }
        else if (userPage && path.includes('/tags/')) {
            // https://www.fanbox.cc/@xuejianxianzun/tags/image
            // tag 页面
            return PageName.Tags;
        }
        else if (userPage && path.endsWith('/shop')) {
            // https://yajirushikey.fanbox.cc/shop
            // 商店页面
            return PageName.Shop;
        }
        else {
            // 没有匹配到可用的页面类型
            return PageName.Unsupported;
        }
    }
    // 页面切换时，检查页面类型是否变化
    checkTypeChange() {
        const old = this.type;
        this.type = this.getType();
        if (this.type !== old) {
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('pageSwitchedTypeChange', this.type);
        }
        else {
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('pageSwitchedTypeNotChange', this.type);
        }
    }
}
const pageType = new PageType();



/***/ }),

/***/ "./src/ts/ProgressBar.ts":
/*!*******************************!*\
  !*** ./src/ts/ProgressBar.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   progressBar: () => (/* binding */ progressBar)
/* harmony export */ });
/* harmony import */ var _Store__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Store */ "./src/ts/Store.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");




class ProgressBar {
    constructor() {
        this.wrap = _Tools__WEBPACK_IMPORTED_MODULE_1__.Tools.useSlot('progressBar', this.wrapHTML);
        this.downloadedEl = this.wrap.querySelector('.downloaded');
        this.progressColorEl = this.wrap.querySelector('.progress1');
        this.listWrap = this.wrap.querySelector('.progressBarList');
        this.totalNumberEl = this.wrap.querySelector('.totalNumber');
        _Lang__WEBPACK_IMPORTED_MODULE_2__.lang.register(this.wrap);
        this.bindEvents();
    }
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_3__.EVT.list.crawlStart, () => {
            this.hide();
        });
    }
    wrapHTML = `
  <div class="progressBarWrap">
  <div class="total">
  <span class="text" data-xztext="_下载进度"></span>
  <div class="right1">
  <div class="progressBar progressBar1">
  <div class="progress progress1"></div>
  </div>
  <div class="totalNumberWrap">
  <span class="downloaded">0</span>
  /
  <span class="imgNum totalNumber">0</span>
  </div>
  </div>
  </div>

  <ul class="progressBarList"></ul>
  </div>
  `;
    barHTML = `<li class="downloadBar">
  <div class="progressBar progressBar2">
  <div class="progress progress2"></div>
  </div>
  <div class="progressTip progressTip2">
  <span class="fileName"></span>
  </div>
  </li>`;
    wrap;
    downloadedEl;
    progressColorEl;
    listWrap;
    totalNumberEl;
    allProgressBar = [];
    // 重设所有进度
    reset(progressBarNum, downloaded = 0) {
        if (progressBarNum === 0) {
            // 如果进度条数量为 0（抓取结果为空），则隐藏进度条区域
            return this.hide();
        }
        // 重置总进度条
        this.setTotalProgress(downloaded);
        this.totalNumberEl.textContent = _Store__WEBPACK_IMPORTED_MODULE_0__.store.result.length.toString();
        // 重置子进度条
        this.listWrap.innerHTML = this.barHTML.repeat(progressBarNum);
        this.show();
        // 保存子进度条上需要使用到的元素
        const allProgressBar = this.listWrap.querySelectorAll('.downloadBar');
        this.allProgressBar = [];
        for (const bar of allProgressBar) {
            const data = {
                name: bar.querySelector('.fileName'),
                progress: bar.querySelector('.progress'),
            };
            this.allProgressBar.push(data);
        }
    }
    // 设置总进度条的进度
    setTotalProgress(downloaded) {
        this.downloadedEl.textContent = downloaded.toString();
        const progress = (downloaded / _Store__WEBPACK_IMPORTED_MODULE_0__.store.result.length) * 100;
        this.progressColorEl.style.width = progress + '%';
    }
    // 设置子进度条的进度
    setProgress(index, data) {
        const bar = this.allProgressBar[index];
        bar.name.textContent = data.name;
        const progress = data.loaded / data.total || 0; // 若结果为 NaN 则设为 0
        bar.progress.style.width = progress * 100 + '%';
    }
    // 让某个子进度条显示警告色
    showErrorColor(index, show) {
        const bar = this.allProgressBar[index];
        bar.name.classList[show ? 'add' : 'remove']('downloadError');
    }
    show() {
        this.wrap.style.display = 'block';
    }
    hide() {
        this.wrap.style.display = 'none';
    }
}
const progressBar = new ProgressBar();



/***/ }),

/***/ "./src/ts/QuickCrawl.ts":
/*!******************************!*\
  !*** ./src/ts/QuickCrawl.ts ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _PageType__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./PageType */ "./src/ts/PageType.ts");
/* harmony import */ var _States__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./States */ "./src/ts/States.ts");




// 快速抓取
class QuickCrawl {
    constructor() {
        this.addBtn();
        this.setVisible();
        this.bindEvents();
    }
    btn;
    show = true; // 是否显示
    // 指定在哪些页面类型里启用
    enablePageType = [_PageType__WEBPACK_IMPORTED_MODULE_2__.pageType.list.Post];
    addBtn() {
        // 在右侧添加快速抓取按钮
        this.btn = document.createElement('button');
        this.btn.classList.add('rightButton');
        this.btn.id = 'quickCrawlBtn';
        this.btn.setAttribute('data-xztitle', '_快速下载本页');
        this.btn.innerHTML = `<svg class="icon" aria-hidden="true">
  <use xlink:href="#icon-download"></use>
</svg>`;
        document.body.append(this.btn);
        _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.register(this.btn);
    }
    bindEvents() {
        // 点击按钮启动快速抓取
        this.btn.addEventListener('click', () => {
            this.sendDownload();
        }, false);
        // 使用快捷键 Alt + q 启动快速抓取
        window.addEventListener('keydown', (ev) => {
            if (this.show && ev.altKey && ev.code === 'KeyQ') {
                this.sendDownload();
            }
        }, false);
        // 页面类型改变时设置按钮的显示隐藏
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.pageSwitch, () => {
            this.setVisible();
        });
    }
    sendDownload() {
        _States__WEBPACK_IMPORTED_MODULE_3__.states.quickCrawl = true;
        _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('quickCrawl');
    }
    setVisible() {
        this.show = this.enablePageType.includes(_PageType__WEBPACK_IMPORTED_MODULE_2__.pageType.type);
        this.btn.style.display = this.show ? 'flex' : 'none';
    }
}
new QuickCrawl();


/***/ }),

/***/ "./src/ts/RenderCommentsHtml.ts":
/*!**************************************!*\
  !*** ./src/ts/RenderCommentsHtml.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   renderCommentsHtml: () => (/* binding */ renderCommentsHtml)
/* harmony export */ });
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _utils_DateFormat__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils/DateFormat */ "./src/ts/utils/DateFormat.ts");




class RenderCommentsHtml {
    async render(data) {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_1__.settings.saveComment ||
            !data.commentList ||
            data.commentList.items.length === 0) {
            return '';
        }
        const roots = this.buildCommentTree(data.commentList.items);
        const avatarMap = await this.fetchCommentAvatars(roots);
        const comments = roots
            .map((comment) => this.renderCommentHtml(comment, avatarMap))
            .join('\n');
        return `<section class="comments"><h2>${_Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.escapeHtml(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_评论'))}</h2>${comments}</section>`;
    }
    flattenComments(comments) {
        const flat = [];
        const seen = new Set();
        const walk = (list) => {
            for (const comment of list) {
                if (!seen.has(comment.id)) {
                    seen.add(comment.id);
                    flat.push(comment);
                }
                if (comment.replies && comment.replies.length > 0) {
                    walk(comment.replies);
                }
            }
        };
        walk(comments);
        return flat;
    }
    buildCommentTree(comments) {
        const map = new Map();
        for (const comment of this.flattenComments(comments)) {
            map.set(comment.id, { ...comment, replies: [] });
        }
        const roots = [];
        for (const comment of map.values()) {
            if (comment.parentCommentId && map.has(comment.parentCommentId)) {
                map.get(comment.parentCommentId).replies.push(comment);
            }
            else {
                roots.push(comment);
            }
        }
        return roots;
    }
    // 抓取评论者的头像，转换为 base64 data URL。失败的头像回退到原网址
    async fetchCommentAvatars(comments) {
        const map = new Map();
        const seen = new Set();
        await Promise.all(this.flattenComments(comments).map(async (comment) => {
            const url = comment.user && comment.user.iconUrl;
            if (url && !seen.has(url)) {
                seen.add(url);
                const dataUrl = await this.fetchImageAsDataUrl(url);
                if (dataUrl) {
                    map.set(url, dataUrl);
                }
            }
        }));
        return map;
    }
    async fetchImageAsDataUrl(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                return null;
            }
            const blob = await response.blob();
            return await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(reader.error);
                reader.readAsDataURL(blob);
            });
        }
        catch {
            // 头像抓取失败时返回 null，渲染时回退到原网址
            return null;
        }
    }
    renderCommentHtml(comment, avatarMap) {
        const user = comment.user ? comment.user.name : '';
        let avatarUrl = comment.user
            ? avatarMap.get(comment.user.iconUrl) || comment.user.iconUrl
            : '';
        avatarUrl ||= this.noImageDataUrl;
        const meta = `${_Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.escapeHtml(user)} · ${_utils_DateFormat__WEBPACK_IMPORTED_MODULE_3__.DateFormat.format(comment.createdDatetime, 'YYYY-MM-DD hh:mm:ss')}`;
        const avatar = avatarUrl
            ? `<img class="comment-icon" src="${_Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.escapeHtml(avatarUrl)}" alt="" loading="lazy">`
            : '';
        const body = _Tools__WEBPACK_IMPORTED_MODULE_2__.Tools.escapeHtml(comment.body || '');
        const replies = comment.replies
            .map((reply) => this.renderCommentHtml(reply, avatarMap))
            .join('\n');
        return `<div class="comment">${avatar}<div class="comment-main"><p class="comment-meta">${meta}</p><div class="comment-body">${body}</div>${replies ? `<div class="comment-replies">${replies}</div>` : ''}</div></div>`;
    }
    /** 用户没有自定义头像时显示的默认头像 */
    noImageDataUrl = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKoAAACqBAMAAADPWMmxAAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAAAPUExURZ+zx9be5f///7bF1MbS3Ap7yAkAAAOZSURBVGje7ZsNjqwgDMcxeADnwQXeO0ENHkCi9z/T1vIhzoCI675kk5LdqCv85k8pbZlkxesnmvjz7/n295dRH7cqU5nKVKYylalMZSpTmcpUpjKVqUxl6n+m6mmytcHLYtuoi8AmT5kasMs45LoVqLOg1rsnlZUE1KWBqoRvIz1mRfs+cJ06B6obIERRat5QWaqOAwTNHfqMVUUrddj6unFdaa2oz7hcoS6TNqMzQOcG9u7P/s1i8Gk1xro+fbxoM5WpIGGbNPipk2Rn11ng+GUjaKfO93FP+m1Wb1Q36Z3mr3JfG2eYMbzTpHUOPQtUOSMi2ApSrfhGTJu+EU3TxT50ha2DLVOtFlIHe+6WwEGjwuE0dgHRxT7bVePt4H07T30l1Dmlbp+3wemz+pQqnZd1ZeqrqNVqMuBIe+qoVSX78FSrzFNxnrPoFN6ldsUBBsx4rjW/WkEr3ql9tbQzhzzbBU7rp2cdteIPad39Fb1jNa+KVj9ztdvuoJX+DG595kv+SlqPu/FNK6qTdIdtUiLurTJ12+e4o6nvtMSFxTig/BsMAXiLK6P2mEVxwNhqfN1HlBNMcyTco3ZXps6p1ktUXZfq+/QNWoPVxrMcq8A51WWtfkilINDr+mqjYqsWGcEO3eMV0fAw1ZUekLX+feogjKWiSNgHqVDeBE9Q+yepx/LmaWr3aK2tTiLFd/wVSyPDZ5hfRNXGNlGVuRAJNWQ3QZGq60Hbn7j6BuqW66q5AEpHvRLVxY7p9LxJzGzGLFFDlLNnubCYhwtUTac+uXFzh2S9OCZI0aZV7rWJmVabZlZjwlmTwI12lSJhS2yATSQNxA0foGEHzP4ZQWm+EilWGbvOD24AQikVnOwCSIVJguCFRMr4QuQOzic7FpwcmTfBbu+2XDB8ouDDALJQNZa/zYkqad6S5IHzUJAn32OcR0LYV/qkjY1UdbSgPDiFX0ApWqO29nMWUhyNkbauORcMbyuVSI3rZpupWrz5pkiNIUu7tZa3Zi8sGEAGH4hwe4OqC44fLdDfyrFz9KzUx0guebC9l7n9rKNCOHjAdLMeUKXZy/NvPCtVxpy4feT7XWvv1y6J378ZYPxGRaSzFpCVpF6ts/RHOKDf6ZvVm/bzhuANUIVeqgk/922tArtUaS5Hs9arxYv162LiQl2pQK9XxSvWLOt66XjPpw2mMpWpTGUqU5nKVKYylalMff26/4v7CerrJ9oXNlXWuxTC6UcAAAAASUVORK5CYII=`;
}
const renderCommentsHtml = new RenderCommentsHtml();



/***/ }),

/***/ "./src/ts/RenderCommentsText.ts":
/*!**************************************!*\
  !*** ./src/ts/RenderCommentsText.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   renderCommentsText: () => (/* binding */ renderCommentsText)
/* harmony export */ });
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _utils_DateFormat__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils/DateFormat */ "./src/ts/utils/DateFormat.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");




class RenderCommentsText {
    extractTextReg = new RegExp(/<[^<>]+>/g);
    // 把评论转换为纯文本，添加到文本内容里
    render(result, data) {
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_1__.settings.saveComment) {
            return;
        }
        // 评论会在 HTML 文档中渲染的前提：正文存在且正文以 HTML 格式保存
        // 对于正文受价格限制的投稿不会生成 HTML，评论仍以纯文本保存
        if (data.body && _setting_Settings__WEBPACK_IMPORTED_MODULE_1__.settings.saveText && _setting_Settings__WEBPACK_IMPORTED_MODULE_1__.settings.textFormat === 'html') {
            return;
        }
        if (!data.commentList || data.commentList.items.length === 0) {
            return;
        }
        const commentLines = this.getCommentLines(data.commentList.items);
        if (commentLines.length === 0) {
            return;
        }
        // 在评论之前添加一个空行，与正文分隔开
        if (result.textContent.text.length > 0) {
            result.textContent.text.push('');
        }
        // 在正文与评论区之间添加分隔符，没有评论时不添加
        const commentsSeparator = `${_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_评论')}\r\n---\r\n`;
        result.textContent.text.push(commentsSeparator);
        result.textContent.text = result.textContent.text.concat(commentLines);
        result.textContent.fileID ||= _Tools__WEBPACK_IMPORTED_MODULE_3__.Tools.createFileId();
    }
    // 把评论数据转换为纯文本的多行文本
    getCommentLines(comments) {
        const lines = [];
        const roots = this.buildCommentTree(comments);
        for (const comment of roots) {
            this.commentToLines(comment, 0, lines);
        }
        return lines;
    }
    // 把一条评论转换为文本行。回复会缩进显示
    commentToLines(comment, depth, lines) {
        const indent = '  '.repeat(depth);
        const user = comment.user ? comment.user.name : '';
        const body = (comment.body || '')
            .replace(this.extractTextReg, '')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'");
        lines.push(`${indent}${user} (${_utils_DateFormat__WEBPACK_IMPORTED_MODULE_2__.DateFormat.format(comment.createdDatetime, 'YYYY-MM-DD hh:mm:ss')})`);
        if (body) {
            for (const line of body.split(/\r?\n/)) {
                lines.push(indent + line);
            }
        }
        lines.push('');
        for (const reply of comment.replies) {
            this.commentToLines(reply, depth + 1, lines);
        }
    }
    flattenComments(comments) {
        const flat = [];
        const seen = new Set();
        const walk = (list) => {
            for (const comment of list) {
                if (!seen.has(comment.id)) {
                    seen.add(comment.id);
                    flat.push(comment);
                }
                if (comment.replies && comment.replies.length > 0) {
                    walk(comment.replies);
                }
            }
        };
        walk(comments);
        return flat;
    }
    buildCommentTree(comments) {
        const map = new Map();
        for (const comment of this.flattenComments(comments)) {
            map.set(comment.id, { ...comment, replies: [] });
        }
        const roots = [];
        for (const comment of map.values()) {
            if (comment.parentCommentId && map.has(comment.parentCommentId)) {
                map.get(comment.parentCommentId).replies.push(comment);
            }
            else {
                roots.push(comment);
            }
        }
        return roots;
    }
}
const renderCommentsText = new RenderCommentsText();



/***/ }),

/***/ "./src/ts/SaveData.ts":
/*!****************************!*\
  !*** ./src/ts/SaveData.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   saveData: () => (/* binding */ saveData)
/* harmony export */ });
/* harmony import */ var _Filter__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Filter */ "./src/ts/Filter.ts");
/* harmony import */ var _Store__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Store */ "./src/ts/Store.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Log */ "./src/ts/Log.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _RenderCommentsText__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./RenderCommentsText */ "./src/ts/RenderCommentsText.ts");








class SaveData {
    extractTextReg = new RegExp(/<[^<>]+>/g);
    receive(data) {
        // console.log(data)
        const result = this.parsePost(data);
        if (result) {
            _Store__WEBPACK_IMPORTED_MODULE_1__.store.addResult(result);
        }
    }
    parsePost(data, useFilter = true) {
        // 针对投稿进行检查，决定是否保留它
        const id = data.id;
        const creatorId = data.creatorId;
        const fee = data.feeRequired;
        const date = data.publishedDatetime;
        const title = data.title;
        // useFilter 为 false 时跳过投稿级别的过滤，以便获取该投稿的完整文件列表
        const check = !useFilter || _Filter__WEBPACK_IMPORTED_MODULE_0__.filter.check({ id, creatorId, fee, date, title });
        if (!check) {
            return null;
        }
        // 如果投稿检查通过，保存投稿信息
        // 这里的 result 类型是 ResultMeta，它包含了这个投稿里所有的资源和文本信息。
        // 经过 store.addResult 处理之后，可能会生成多个 result，每个 result 里只包含一个文件或者一份文本。
        const meta = {
            postId: data.id,
            type: data.type,
            title: data.title,
            date,
            fee,
            user: data.user.name,
            uid: data.user.userId,
            createID: data.creatorId,
            tags: data.tags.join(','),
            files: [],
            textContent: {
                fileID: '',
                name: data.id,
                ext: 'txt',
                size: null,
                // 文本资源的序号总是 0
                index: 0,
                // text 里的内容有两个来源：外链和正文文本。
                // 在这个模块里，text 里保存的内容不会受“保存投稿中的文字”设置的影响。虽然这个设置可以选择纯文本或者 HTML，但是这个模块里的 text 的内容总是值为“纯文本”时的内容。
                // 如果这个设置的值是 HTML，那么会在下载时生成真正的 HTML 代码。此时并不会使用这个模块里的 text 内容。
                text: [],
                url: '',
                retryUrl: null,
            },
        };
        // 提取它的资源文件，并对每个资源进行检查，决定是否保存
        let index = 0; // 资源的序号
        // 封面图和文本资源的序号是 0，其他文件的序号自增
        // 提取投稿的封面图片
        // 封面图片的序号设置为 0，所以它里面不需要对 index 进行操作
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.savePostCover) {
            // 移除这部分路径，得到的就是缩略图的原图链接
            const cover = data.coverImageUrl?.replace('/c/1200x630_90_a2_g5', '');
            if (cover) {
                const { name, ext } = this.getUrlNameAndExt(cover);
                const r = {
                    fileID: _Tools__WEBPACK_IMPORTED_MODULE_6__.Tools.createFileId(),
                    name,
                    ext,
                    size: null,
                    index,
                    url: cover,
                    retryUrl: null,
                };
                meta.files.push(r);
            }
        }
        // 对于因为价格限制不能抓取文章，在此时返回，但是会保存封面图
        if (data.body === null) {
            _Store__WEBPACK_IMPORTED_MODULE_1__.store.skipDueToFee++;
            _Log__WEBPACK_IMPORTED_MODULE_3__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_跳过文章因为', `<a href="https://www.fanbox.cc/@${creatorId}/posts/${id}" target="_blank">${title}</a>`) +
                _Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_价格限制') +
                ` ${fee}`);
            // 评论是投稿级别的数据，不依赖正文，也可以保存
            _RenderCommentsText__WEBPACK_IMPORTED_MODULE_7__.renderCommentsText.render(meta, data);
            if (meta.files.length > 0) {
                return meta;
            }
            return null;
        }
        // 非 article 投稿都有 text 字段，这这里统一提取里面的链接
        // 但是因为正则没有分组，所以非 article 投稿中如果有多个链接，可能会有遗漏，待考
        // 提取文本中的链接有两种来源，一种是文章正文里的文本，一种是嵌入资源。先从正文提取链接，后提取嵌入资源的链接。这样链接保存下来的顺序比较合理。
        if (data.type !== 'article') {
            let text = '';
            if (data.type === 'entry') {
                text = data.body.html.replace(this.extractTextReg, '');
            }
            else {
                text = data.body.text;
            }
            if (text) {
                const links = this.getTextLinks(text);
                meta.textContent.text = meta.textContent.text.concat(links);
                meta.textContent.fileID = _Tools__WEBPACK_IMPORTED_MODULE_6__.Tools.createFileId();
                // 保存文章正文里的文字
                if (_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.saveText) {
                    meta.textContent.text.push(text);
                }
            }
        }
        // 提取 article 投稿的资源
        if (data.type === 'article') {
            let linkTexts = [];
            let text = ''; // 正文文本
            for (const block of data.body.blocks) {
                if (block.type === 'p' || block.type === 'header') {
                    // 保存正文里的链接
                    // 文本里也可能有链接，稍后会尝试提取链接
                    block.text && linkTexts.push(block.text);
                    if (block.links && block.links.length > 0) {
                        // 保存链接
                        for (const links of block.links) {
                            linkTexts.push(links.url);
                        }
                    }
                    // 保存正文里的文字
                    if (block.text) {
                        if (block.type === 'p') {
                            // 在每个段落后面添加换行
                            text += block.text + '\r\n';
                        }
                        else if (block.type === 'header') {
                            // 对于标题文本，在其前后添加换行，以便和其他文本之间留出一定空白
                            text += `\r\n${block.text}\r\n\r\n`;
                        }
                    }
                    else if (block.text === '') {
                        // 空字符串在网页上渲染出来的表现是一个额外的空行，用于隔开段落。所以这里额外添加一个换行
                        text += '\r\n';
                    }
                }
            }
            for (const link of linkTexts) {
                const links = this.getTextLinks(link);
                meta.textContent.text = meta.textContent.text.concat(links);
                meta.textContent.fileID = _Tools__WEBPACK_IMPORTED_MODULE_6__.Tools.createFileId();
            }
            // 如果有链接，则添加一个空字符串，使其占据一行
            // 这样可以让链接和下面的正文部分之间有一个空行
            if (meta.textContent.text.length > 0) {
                meta.textContent.text.push('');
            }
            if (_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.saveText && text) {
                meta.textContent.text.push(text);
            }
            // 保存图片资源
            for (const block of data.body.blocks) {
                if (block.type === 'image') {
                    const imageData = data.body.imageMap[block.imageId];
                    if (!imageData) {
                        continue;
                    }
                    index++;
                    const resource = this.getImageData(imageData, index, useFilter);
                    resource !== null && meta.files.push(resource);
                }
            }
            // 保存 file 资源
            for (const block of data.body.blocks) {
                if (block.type === 'file') {
                    const fileData = data.body.fileMap[block.fileId];
                    if (!fileData) {
                        continue;
                    }
                    index++;
                    const resource = this.getFileData(fileData, index, useFilter);
                    resource !== null && meta.files.push(resource);
                }
            }
            // 保存嵌入的资源，只能保存到文本
            const embedDataArr = [];
            for (const [id, embedData] of Object.entries(data.body.embedMap)) {
                embedDataArr.push([embedData.serviceProvider, embedData.contentId]);
            }
            const embedLinks = this.getEmbedLinks(embedDataArr, data.id);
            meta.textContent.text = meta.textContent.text.concat(embedLinks);
            meta.textContent.fileID = _Tools__WEBPACK_IMPORTED_MODULE_6__.Tools.createFileId();
            // 保存嵌入的 URL，只能保存到文本
            if (_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.saveLink) {
                const urlArr = [];
                for (const val of Object.values(data.body.urlEmbedMap)) {
                    if (val.type === 'default') {
                        urlArr.push(val.url);
                    }
                    else if (val.type === 'html' || val.type === 'html.card') {
                        // 尝试从 html 代码中提取 url
                        const testURL = val.html.match('iframe src="(http.*)"');
                        if (testURL && testURL.length > 1) {
                            let url = testURL[1];
                            // 对 Google Drive 的链接进行特殊处理，将其从转换后的嵌入网址还原为原始网址
                            if (url.includes('preview?usp=embed_googleplus')) {
                                url = url.replace('preview?usp=embed_googleplus', 'edit?usp=drive_link');
                            }
                            if (url.includes('embeddedfolderview?id=')) {
                                url = url
                                    .replace('embeddedfolderview?id=', 'drive/folders/')
                                    .replace('#list', '?usp=drive_link');
                            }
                            urlArr.push(url);
                        }
                        else {
                            urlArr.push(val.html);
                        }
                    }
                }
                if (urlArr.length > 0) {
                    meta.textContent.text = meta.textContent.text.concat(urlArr.join('\n\n'));
                    meta.textContent.fileID = _Tools__WEBPACK_IMPORTED_MODULE_6__.Tools.createFileId();
                }
            }
        }
        // 提取 image 投稿的资源
        if (data.type === 'image') {
            // 保存图片资源
            for (const imageData of data.body.images) {
                if (!imageData) {
                    continue;
                }
                index++;
                const resource = this.getImageData(imageData, index, useFilter);
                resource !== null && meta.files.push(resource);
            }
        }
        // 提取 entry 投稿的图片资源
        // 不知道此类型投稿中是否有其他类型的资源
        if (data.type === 'entry') {
            const LinkList = data.body.html.match(/<a.*?>/g);
            if (LinkList) {
                for (const a of LinkList) {
                    const matchUrl = a.match('https.*(jpeg|jpg|png|gif|bmp)');
                    if (!matchUrl) {
                        continue;
                    }
                    // 组合出 imageData，添加到结果中
                    index++;
                    const url = matchUrl[0];
                    const { name, ext } = this.getUrlNameAndExt(url);
                    let width = 0;
                    const widthMatch = a.match(/width="(\d*?)"/);
                    if (widthMatch && widthMatch.length > 1) {
                        width = parseInt(widthMatch[1]);
                    }
                    let height = 0;
                    const heightMatch = a.match(/height="(\d*?)"/);
                    if (heightMatch && heightMatch.length > 1) {
                        height = parseInt(heightMatch[1]);
                    }
                    const imageData = {
                        id: name,
                        extension: ext,
                        originalUrl: url,
                        thumbnailUrl: url,
                        width: width,
                        height: height,
                    };
                    const resource = this.getImageData(imageData, index, useFilter);
                    resource !== null && meta.files.push(resource);
                }
            }
        }
        // 提取 file 投稿的资源，也就是作者上传的附件
        if (data.type === 'file') {
            // 保存 file 资源
            for (const fileData of data.body.files) {
                if (!fileData) {
                    continue;
                }
                index++;
                const resource = this.getFileData(fileData, index, useFilter);
                resource !== null && meta.files.push(resource);
            }
        }
        // 提取 video 投稿的资源，注意这里的 video 是引用的外部网站的链接，不是作者上传的附件
        // video 数据保存到文本
        if (data.type === 'video') {
            const video = data.body.video;
            const embedDataArr = [
                [video.serviceProvider, video.videoId],
            ];
            const embedLinks = this.getEmbedLinks(embedDataArr, data.id);
            meta.textContent.text = meta.textContent.text.concat(embedLinks);
            meta.textContent.fileID = _Tools__WEBPACK_IMPORTED_MODULE_6__.Tools.createFileId();
        }
        // 保存投稿中的评论
        // 评论不依赖投稿正文，正文之外的信息（链接等）可能包含在评论里
        _RenderCommentsText__WEBPACK_IMPORTED_MODULE_7__.renderCommentsText.render(meta, data);
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.saveText && _setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.textFormat === 'html') {
            meta.textContent.ext = 'html';
            meta.textContent.htmlData = data;
            meta.textContent.fileID ||= _Tools__WEBPACK_IMPORTED_MODULE_6__.Tools.createFileId();
        }
        // 检查文本里是否含有网址
        let findURL = meta.textContent.text.some((text) => /https?:\/\//.test(text));
        if (findURL) {
            // 如果有外链，则在文件名前面添加 links-
            meta.textContent.name = 'links-' + meta.textContent.name;
            _MsgBox__WEBPACK_IMPORTED_MODULE_5__.msgBox.once('tipLinktext', _Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_提示会把外链保存到文件'));
        }
        if (meta.textContent.ext === 'txt' && meta.textContent.text.length > 0) {
            // 对于 TXT 文件，在内容的开头添加文章标题
            meta.textContent.text.unshift(data.title + '\r\n');
        }
        return meta;
    }
    getImageData(imageData, index, useFilter = true) {
        // useFilter 为 false 时跳过对单个资源的过滤，保留该资源
        if (useFilter && !_Filter__WEBPACK_IMPORTED_MODULE_0__.filter.check({ ext: imageData.extension })) {
            return null;
        }
        return {
            fileID: imageData.id,
            name: imageData.id,
            ext: imageData.extension,
            size: null,
            index,
            url: imageData[_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.imageSize === 'original' ? 'originalUrl' : 'thumbnailUrl'],
            retryUrl: imageData.thumbnailUrl,
        };
    }
    getFileData(fileData, index, useFilter = true) {
        // useFilter 为 false 时跳过对单个资源的过滤，保留该资源
        if (useFilter &&
            !_Filter__WEBPACK_IMPORTED_MODULE_0__.filter.check({
                ext: fileData.extension,
                name: fileData.name,
            })) {
            return null;
        }
        return {
            fileID: fileData.id,
            name: fileData.name,
            ext: fileData.extension,
            size: fileData.size,
            index,
            url: fileData.url,
            retryUrl: null,
        };
    }
    // 从文本里提取链接
    getTextLinks(text) {
        const links = [];
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.saveLink) {
            return links;
        }
        // 一个段落里可能包含多个链接（啊好麻烦），所以用换行符来尝试分割一下
        const textArray = text.split('\n');
        const Reg = /http[s]*:\/\/[\w=\?\.\/&\-\#\!\%]+/g;
        for (const str of textArray) {
            const match = Reg.exec(str);
            Reg.lastIndex = 0;
            if (match && match.length > 0) {
                for (const link of match) {
                    links.push(link);
                }
            }
        }
        return links;
    }
    // 从嵌入的资源里，获取资源的原网址
    getEmbedLinks(dataArr, postId) {
        const links = [];
        if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.saveLink) {
            return links;
        }
        for (const data of dataArr) {
            const [serviceProvider, contentId] = data;
            links.push(_Tools__WEBPACK_IMPORTED_MODULE_6__.Tools.getEmbedUrl(serviceProvider, contentId));
        }
        return links;
    }
    // 传入文件 url，提取文件名和扩展名
    getUrlNameAndExt(url) {
        const split = url.split('/');
        const fileName = split[split.length - 1];
        const name = fileName.split('.')[0];
        const ext = fileName.split('.')[1];
        return {
            name,
            ext,
        };
    }
}
const saveData = new SaveData();



/***/ }),

/***/ "./src/ts/ShowHowToUse.ts":
/*!********************************!*\
  !*** ./src/ts/ShowHowToUse.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Config */ "./src/ts/Config.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");





class ShowHowToUse {
    constructor() {
        this.bindEvents();
    }
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_3__.EVT.list.settingInitialized, () => {
            this.check();
        });
    }
    check() {
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_4__.settings.showHowToUse) {
            this.show();
            (0,_setting_Settings__WEBPACK_IMPORTED_MODULE_4__.setSetting)('showHowToUse', false);
        }
    }
    show() {
        _MsgBox__WEBPACK_IMPORTED_MODULE_2__.msgBox.show(_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_HowToUse') +
            '<br><br>' +
            _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_账户可能被封禁的警告'), {
            title: _Config__WEBPACK_IMPORTED_MODULE_1__.Config.appName,
            btn: _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_我知道了'),
        });
    }
}
new ShowHowToUse();


/***/ }),

/***/ "./src/ts/ShowNotification.ts":
/*!************************************!*\
  !*** ./src/ts/ShowNotification.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Tools */ "./src/ts/Tools.ts");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_4__);





class ShowNotification {
    constructor() {
        this.iconURL = webextension_polyfill__WEBPACK_IMPORTED_MODULE_4___default().runtime.getURL('icon/logo128.png');
        this.bindEvents();
    }
    iconURL = '';
    bindEvents() {
        // 当用户开启“下载完成后显示通知”的提示时，请求权限
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingChange, (ev) => {
            const data = ev.detail.data;
            if (data.name === 'showNotificationAfterDownloadComplete' && data.value) {
                this.requstPremission();
            }
        });
        // 当下载任务完毕时，显示通知
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadComplete, () => {
            window.setTimeout(() => {
                // 如果抓取标签列表没有完成，则不显示通知
                // 在一次抓取多个标签时，当最后一个标签下载完之后会解除 crawlTagList 状态，这时可以显示一条通知
                // 如果有等待下载的任务，则不显示通知
                if (_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.showNotificationAfterDownloadComplete) {
                    this.show(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_下载完毕2'), _Tools__WEBPACK_IMPORTED_MODULE_3__.Tools.getPageTitle());
                }
            }, 0);
        });
    }
    async show(title, text) {
        await this.requstPremission();
        new Notification(title, {
            body: text,
            // 不设置 tag。如果设置了相同的 tag，那么新的通知会覆盖旧的通知，导致如果有多个页面下载完毕，用户只能看到最后一个页面的通知
            // tag: '',
            icon: this.iconURL,
        });
    }
    requstPremission() {
        if (Notification.permission !== 'granted') {
            return Notification.requestPermission();
        }
    }
}
new ShowNotification();


/***/ }),

/***/ "./src/ts/ShowWhatIsNew.ts":
/*!*********************************!*\
  !*** ./src/ts/ShowWhatIsNew.ts ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Config */ "./src/ts/Config.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_5__);






// 显示版本更新说明
class ShowWhatIsNew {
    constructor() {
        // 在 settingInitialized 事件触发后显示消息。如果时间较早，文本可能会被翻译成错误的语言
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_3__.EVT.list.settingInitialized, () => {
            this.show();
        });
        /** 强制显示最近更新 */
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_3__.EVT.list.showRecentUpdates, () => {
            this.showMsg();
        });
    }
    version = webextension_polyfill__WEBPACK_IMPORTED_MODULE_5___default().runtime.getManifest().version;
    show() {
        // 如果这个标记是初始值，说明用户是首次安装这个扩展，或者重置了设置，此时不显示更新说明
        // 这样做的目的：只有当用户是从以前的版本升级到新版本时，才会显示更新说明
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_4__.settings.whatIsNewFlag === _Config__WEBPACK_IMPORTED_MODULE_1__.Config.whatIsNewFlagDefault) {
            (0,_setting_Settings__WEBPACK_IMPORTED_MODULE_4__.setSetting)('whatIsNewFlag', this.version);
            return;
        }
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_4__.settings.whatIsNewFlag === this.version) {
            return;
        }
        this.showMsg();
        (0,_setting_Settings__WEBPACK_IMPORTED_MODULE_4__.setSetting)('whatIsNewFlag', this.version);
    }
    /** 使用消息框显示最近更新说明 */
    showMsg() {
        const msg = `
      <span>${_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_扩展程序升到x版本', this.version)}</span>
      <br>
      <span>${_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_提示可以在release页面查看更新日志')}</span>
      <br>
      <br>
      <div>${_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_版本更新说明')}</div>
      <br>
      ${_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_赞助方式提示')}`;
        _MsgBox__WEBPACK_IMPORTED_MODULE_2__.msgBox.show(msg, {
            title: _Config__WEBPACK_IMPORTED_MODULE_1__.Config.appName + ` ${_Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_最近更新')}`,
            btn: _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.transl('_我知道了'),
        });
    }
}
new ShowWhatIsNew();


/***/ }),

/***/ "./src/ts/States.ts":
/*!**************************!*\
  !*** ./src/ts/States.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   states: () => (/* binding */ states)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");

// 储存需要跨模块使用的、会变化的状态
// 这里的状态不需要持久化保存
// 状态的值通常只由单一的模块修改
class States {
    constructor() {
        this.bindEvents();
    }
    /**指示 settings 是否初始化完毕 */
    settingInitialized = false;
    /**表示下载器是否处于繁忙状态
     *
     * 繁忙：下载器正在抓取作品，或者正在下载文件
     */
    busy = false;
    /**快速下载标记
     *
     * 快速下载模式中不会显示下载面板，并且总是会自动开始下载
     *
     * 启动快速下载时设为 true，下载完成或中止时复位到 false
     */
    quickCrawl = false;
    /**是否处于下载中 */
    downloading = false;
    // 保存每次抓取完成和下载完成的时间戳，用来判断这次抓取结果是否已被下载完毕
    crawlCompleteTime = 1;
    downloadCompleteTime = 0;
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingInitialized, () => {
            this.settingInitialized = true;
        });
        const idle = [
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.crawlFinish,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadPause,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStop,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadComplete,
        ];
        idle.forEach((type) => {
            window.addEventListener(type, () => {
                this.busy = false;
            });
        });
        const busy = [_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.crawlStart, _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStart];
        busy.forEach((type) => {
            window.addEventListener(type, () => {
                this.busy = true;
            });
        });
        // 下载完成，或者下载中止时，复位快速下载类状态
        const resetQuickState = [
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.crawlEmpty,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStop,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadPause,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadComplete,
        ];
        for (const ev of resetQuickState) {
            window.addEventListener(ev, () => {
                this.quickCrawl = false;
            });
        }
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStart, () => {
            this.downloading = true;
        });
        const downloadIdle = [
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadPause,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStop,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadComplete,
        ];
        for (const ev of downloadIdle) {
            window.addEventListener(ev, () => {
                this.downloading = false;
            });
        }
    }
}
const states = new States();



/***/ }),

/***/ "./src/ts/Store.ts":
/*!*************************!*\
  !*** ./src/ts/Store.ts ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   store: () => (/* binding */ store)
/* harmony export */ });
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Config */ "./src/ts/Config.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");


// 存储抓取结果和状态
class Store {
    constructor() {
        this.bindEvents();
    }
    postIdList = [];
    /**抓取结果的元数据 */
    resultMeta = [];
    /**抓取结果 */
    result = [];
    /**抓取完成的时间 */
    date = new Date();
    /**因为价格限制而不能抓取的文章 */
    skipDueToFee = 0;
    /**缓存每个投稿里的图片/视频/音频文件数量，用于生成 {PVA} 标记。key 是 postId */
    pvaMap = new Map();
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.crawlStart, () => {
            this.resetResult();
        });
    }
    getCommonData(data) {
        return {
            postId: data.postId,
            type: data.type,
            title: data.title,
            date: data.date,
            fee: data.fee,
            user: data.user,
            uid: data.uid,
            createID: data.createID,
            tags: data.tags,
        };
    }
    // 添加每个作品的信息。只需要传递有值的属性
    addResult(data) {
        this.resultMeta.push(data);
        // 为投稿里的所有的 文本内容 生成一份数据
        // 但是此时并不会生成文本的 URL，等到下载时才会为其生成 URL
        // HTML 可能只有资源，没有纯文本内容
        if (data.textContent.text.length > 0 || data.textContent.htmlData) {
            const result = Object.assign(this.getCommonData(data), data.textContent);
            this.result.push(result);
        }
        // 为投稿里的每个 files 生成一份数据
        const files = data.files;
        // 统计并缓存本投稿里的图片/视频/音频文件数量，供生成 {PVA} 标记使用
        // 在把本投稿的所有文件都加入 result 之后再设置缓存，确保数值是完整的
        const pva = { P: 0, V: 0, A: 0 };
        for (const fileData of files) {
            const result = Object.assign(this.getCommonData(data), fileData);
            this.result.push(result);
            const ext = fileData.ext.toLowerCase();
            if (_Config__WEBPACK_IMPORTED_MODULE_0__.Config.fileType.image.includes(ext)) {
                pva.P++;
            }
            else if (_Config__WEBPACK_IMPORTED_MODULE_0__.Config.fileType.video.includes(ext)) {
                pva.V++;
            }
            else if (_Config__WEBPACK_IMPORTED_MODULE_0__.Config.fileType.music.includes(ext)) {
                pva.A++;
            }
        }
        this.pvaMap.set(data.postId, pva);
        // console.log(this.result)
    }
    resetResult() {
        this.postIdList = [];
        this.resultMeta = [];
        this.result = [];
        this.skipDueToFee = 0;
        // 清空缓存。因为重新抓取时 result 会被重置并重新生成，旧的缓存已经失效
        this.pvaMap.clear();
    }
    /**
     * 获取一个投稿里的图片/视频/音频文件数量，用于生成 {PVA} 标记。
     * 正常情况下数量在 addResult 时已经缓存；如果缓存中没有（例如从存档恢复任务时直接整体赋值了 result），
     * 则在这里遍历 result 现场统计一次，并把结果缓存起来。
     */
    getPva(postId) {
        const cached = this.pvaMap.get(postId);
        if (cached) {
            return cached;
        }
        const pva = { P: 0, V: 0, A: 0 };
        for (const item of this.result) {
            if (item.postId !== postId) {
                continue;
            }
            const ext = item.ext.toLowerCase();
            if (_Config__WEBPACK_IMPORTED_MODULE_0__.Config.fileType.image.includes(ext)) {
                pva.P++;
            }
            else if (_Config__WEBPACK_IMPORTED_MODULE_0__.Config.fileType.video.includes(ext)) {
                pva.V++;
            }
            else if (_Config__WEBPACK_IMPORTED_MODULE_0__.Config.fileType.music.includes(ext)) {
                pva.A++;
            }
        }
        this.pvaMap.set(postId, pva);
        return pva;
    }
}
const store = new Store();



/***/ }),

/***/ "./src/ts/Theme.ts":
/*!*************************!*\
  !*** ./src/ts/Theme.ts ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   theme: () => (/* binding */ theme)
/* harmony export */ });
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Config */ "./src/ts/Config.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");


// 下载器的主题默认跟随页面主题。如果用户设置了下载器主题，则不再跟随页面主题
class Theme {
    constructor() {
        this.bindEvents();
    }
    allTheme = ['white', 'dark'];
    defaultTheme = 'white'; // 默认主题
    theme = 'white'; // 保存当前使用的主题
    settingTheme = ''; // 保存用户设置的下载器主题
    elList = []; // 保存已注册的元素
    // 主题标记以及对应的 className
    // 把需要响应主题变化的元素注册到这个组件里，元素会被添加当前主题的 className
    classNameMap = new Map([
        ['white', 'theme-white'],
        ['dark', 'theme-dark'],
    ]);
    // 页面上储存的主题标记，与本组件里的主题的对应关系
    htmlFlagMap = new Map([
        ['', 'white'],
        ['default', 'white'],
        ['light', 'white'],
        ['dark', 'dark'],
    ]);
    selector = 'html'; // 通过这个选择器查找含有主题标记的元素
    timer = 0;
    bindEvents() {
        // 主题设置变化时修改主题
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.settingChange, (ev) => {
            const data = ev.detail.data;
            if (data.name === 'theme') {
                this.settingTheme = data.value;
                this.setTheme(data.value);
            }
        });
        // 使用定时器查找标记元素
        this.timer = window.setInterval(() => {
            this.findFlag();
        }, 300);
    }
    // 查找含有 pixiv 主题标记的元素，并监听其变化
    findFlag() { }
    getThemeFromHtml() {
        if (_Config__WEBPACK_IMPORTED_MODULE_0__.Config.mobile) {
            // 移动端需要使用不同的方法来获取主题
            const dark = document.body.classList.contains('dark');
            const pageTheme = dark ? 'dark' : 'white';
            _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('getPageTheme', pageTheme);
            return pageTheme;
        }
        else {
            // 桌面端
            // html 标签上有 data-immersive-translate-page-theme="light" 属性
            const el = document.querySelector(this.selector);
            const htmlFlag = el.dataset.immersiveTranslatePageTheme;
            if (el) {
                const pageTheme = this.htmlFlagMap.get(htmlFlag) || 'white';
                _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.fire('getPageTheme', pageTheme);
                return pageTheme || this.defaultTheme;
            }
            // 根据 html 元素的背景颜色判断
            // 目前不使用该方法
            return this.defaultTheme;
        }
    }
    setTheme(flag) {
        // 如果用户设置了下载器主题，则始终使用下载器主题（忽略页面主题）
        if (this.allTheme.includes(this.settingTheme)) {
            flag = this.settingTheme;
        }
        let result = 'white'; // 储存根据标记所选择的主题
        // 根据标记，设置要使用的主题
        switch (flag) {
            case 'white':
                result = 'white';
                break;
            case 'dark':
                result = 'dark';
                break;
            default:
                // 如果传递的值是本模块不能识别的，包括 'auto'，就都自动获取
                result = this.getThemeFromHtml() || this.defaultTheme;
                break;
        }
        // 如果计算出的主题和当前主题不同，则执行变化
        if (result !== this.theme) {
            this.theme = result;
            for (const el of this.elList) {
                this.setClass(el);
            }
        }
    }
    // 把元素注册到本组件里
    register(el) {
        this.elList.push(el);
        this.setClass(el);
    }
    // 给元素设置主题对应的 className
    setClass(el) {
        // 先清除所有主题颜色的 className
        for (const className of this.classNameMap.values()) {
            if (el.classList.contains(className)) {
                el.classList.remove(className);
            }
        }
        // 添加当前主题对应的 className
        const name = this.classNameMap.get(this.theme);
        name && el.classList.add(name);
    }
}
const theme = new Theme();



/***/ }),

/***/ "./src/ts/Tip.ts":
/*!***********************!*\
  !*** ./src/ts/Tip.ts ***!
  \***********************/
/***/ (() => {

"use strict";

// 显示自定义的提示
class Tip {
    constructor() {
        this.addTipEl();
    }
    tipEl = document.createElement('div'); // tip 元素
    // 显示提示
    addTipEl() {
        const tipHTML = `<div id="tip"></div>`;
        document.body.insertAdjacentHTML('beforeend', tipHTML);
        this.tipEl = document.getElementById('tip');
        const tips = document.querySelectorAll('.has_tip');
        for (const el of tips) {
            for (const ev of ['mouseenter', 'mouseleave']) {
                el.addEventListener(ev, (event) => {
                    const e = (event || window.event);
                    const text = el.dataset.tip;
                    if (!text) {
                        console.log(el);
                    }
                    this.showTip(text, {
                        type: ev === 'mouseenter' ? 1 : 0,
                        x: e.clientX,
                        y: e.clientY,
                    });
                });
            }
        }
    }
    // 显示中间面板上的提示。参数 arg 指示鼠标是移入还是移出，并包含鼠标位置
    showTip(text, arg) {
        if (!text) {
            throw new Error('No tip text.');
        }
        if (arg.type === 1) {
            this.tipEl.innerHTML = text;
            this.tipEl.style.left = arg.x + 30 + 'px';
            this.tipEl.style.top = arg.y - 30 + 'px';
            this.tipEl.style.display = 'block';
        }
        else if (arg.type === 0) {
            this.tipEl.style.display = 'none';
        }
    }
}
new Tip();


/***/ }),

/***/ "./src/ts/Toast.ts":
/*!*************************!*\
  !*** ./src/ts/Toast.ts ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   toast: () => (/* binding */ toast)
/* harmony export */ });
/* harmony import */ var _Colors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Colors */ "./src/ts/Colors.ts");

// 轻提示，只显示文字和背景颜色
// 适用于无需用户进行确认的提示
class Toast {
    constructor() {
        this.bindEvents();
    }
    defaultCfg = {
        msg: '',
        color: _Colors__WEBPACK_IMPORTED_MODULE_0__.Colors.white,
        bgColor: _Colors__WEBPACK_IMPORTED_MODULE_0__.Colors.bgBrightBlue,
        dealy: 1500,
        enter: 'up',
        leave: 'fade',
        position: 'mouse',
    };
    successCfg = {
        msg: '',
        color: _Colors__WEBPACK_IMPORTED_MODULE_0__.Colors.white,
        bgColor: _Colors__WEBPACK_IMPORTED_MODULE_0__.Colors.bgSuccess,
        dealy: 1500,
        enter: 'up',
        leave: 'fade',
        position: 'mouse',
    };
    warningCfg = {
        msg: '',
        color: _Colors__WEBPACK_IMPORTED_MODULE_0__.Colors.white,
        bgColor: _Colors__WEBPACK_IMPORTED_MODULE_0__.Colors.bgWarning,
        dealy: 1500,
        enter: 'up',
        leave: 'fade',
        position: 'mouse',
    };
    errorCfg = {
        msg: '',
        color: _Colors__WEBPACK_IMPORTED_MODULE_0__.Colors.white,
        bgColor: _Colors__WEBPACK_IMPORTED_MODULE_0__.Colors.bgError,
        dealy: 1500,
        enter: 'up',
        leave: 'fade',
        position: 'mouse',
    };
    tipClassName = 'xzToast';
    mousePosition = { x: 0, y: 0 };
    minTop = 20;
    once = 1; // 每一帧移动多少像素
    total = 20; // 移动多少像素后消失
    bindEvents() {
        // 必须是监听 mousemove 而不是 click
        window.addEventListener('mousemove', (ev) => {
            this.mousePosition.x = ev.x;
            this.mousePosition.y = ev.y;
        });
    }
    show(msg, arg) {
        this.create(Object.assign({}, this.defaultCfg, arg, { msg: msg }));
    }
    success(msg, arg) {
        this.create(Object.assign({}, this.successCfg, arg, { msg: msg }));
    }
    warning(msg, arg) {
        this.create(Object.assign({}, this.warningCfg, arg, { msg: msg }));
    }
    error(msg, arg) {
        this.create(Object.assign({}, this.errorCfg, arg, { msg: msg }));
    }
    create(arg) {
        const span = document.createElement('span');
        span.textContent = arg.msg;
        span.style.color = arg.color;
        // 设置背景颜色，优先使用 color
        span.style.backgroundColor = arg.bgColor;
        span.style.opacity = '0'; // 先使提示完全透明
        // 把提示添加到页面上
        span.classList.add(this.tipClassName);
        document.body.appendChild(span);
        // 设置 left，使其居中
        // 默认的中间点是窗口的中间
        let centerPoint = window.innerWidth / 2;
        if (arg.position === 'mouse') {
            // 把中间点设置为鼠标所处的位置
            centerPoint = this.mousePosition.x;
        }
        // 设置 left
        const rect = span.getBoundingClientRect();
        let left = centerPoint - rect.width / 2;
        const minLeft = 0; // 防止提示左侧超出窗口
        const maxLeft = window.innerWidth - rect.width; // 防止提示右侧超出窗口
        if (left < minLeft) {
            left = minLeft;
        }
        if (left > maxLeft) {
            left = maxLeft;
        }
        span.style.left = left + 'px';
        // 设置 top
        let lastTop = 0;
        if (arg.position === 'topCenter') {
            lastTop = this.minTop;
        }
        if (arg.position === 'center') {
            lastTop = window.innerHeight / 2 - this.minTop;
        }
        if (arg.position === 'mouse') {
            // 跟随鼠标位置
            // top 值减去一点高度，使文字出现在鼠标上方
            let y = this.mousePosition.y - 40;
            if (y < this.minTop) {
                y = this.minTop;
            }
            lastTop = y;
        }
        // 出现动画
        if (arg.enter === 'none') {
            span.style.top = lastTop + 'px';
            span.style.opacity = '1';
        }
        else {
            this.enter(span, arg.enter, lastTop);
        }
        // 消失动画
        window.setTimeout(() => {
            if (arg.leave === 'none') {
                span.remove();
            }
            else {
                this.leave(span, arg.leave, lastTop);
            }
        }, arg.dealy);
    }
    // 提示出现的动画
    enter(el, way, lastTop) {
        const startTop = lastTop + this.total; // 初始 top 值
        const once = 2;
        const total = this.total;
        let numberOfTimes = 0; // 执行次数
        const frame = function (timestamp) {
            numberOfTimes++;
            // 计算总共上移了多少像素
            const move = once * numberOfTimes;
            // 计算不透明度
            const opacity = move / total;
            if (move <= total && opacity <= 1) {
                if (way === 'up') {
                    el.style.top = startTop - move + 'px';
                }
                el.style.opacity = opacity.toString();
                // 请求下一帧
                window.requestAnimationFrame(frame);
            }
        };
        window.requestAnimationFrame(frame);
    }
    // 提示消失的动画
    leave(el, way, lastTop) {
        const startTop = lastTop; // 初始 top 值
        const once = this.once;
        const total = this.total;
        let numberOfTimes = 0; // 执行次数
        const frame = function (timestamp) {
            numberOfTimes++;
            // 计算总共上移了多少像素
            const move = once * numberOfTimes;
            // 计算不透明度
            const opacity = 1 - move / total;
            if (move < total && opacity > 0) {
                if (way === 'up') {
                    el.style.top = startTop - move + 'px';
                }
                el.style.opacity = opacity.toString();
                // 请求下一帧
                window.requestAnimationFrame(frame);
            }
            else {
                // 动画执行完毕，删除元素
                el.remove();
            }
        };
        window.requestAnimationFrame(frame);
    }
}
const toast = new Toast();



/***/ }),

/***/ "./src/ts/Tools.ts":
/*!*************************!*\
  !*** ./src/ts/Tools.ts ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Tools: () => (/* binding */ Tools)
/* harmony export */ });
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _utils_DateFormat__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils/DateFormat */ "./src/ts/utils/DateFormat.ts");


class Tools {
    static getUserId() {
        const Reg = /creator\/(\d*)?/;
        const testString = [location.href, document.head.innerHTML];
        for (const string of testString) {
            const result = Reg.exec(string);
            if (result && result.length > 1) {
                return result[1];
            }
        }
        throw new Error('getUserId failed!');
    }
    // 动态添加 css 样式
    static addStyle(css) {
        const e = document.createElement('style');
        e.innerHTML = css;
        document.body.append(e);
    }
    // 寻找 slot，本程序使用的 slot 都要有 data-name 属性
    static findSlot(name) {
        const slot = document.querySelector(`slot[data-name=${name}]`);
        if (!slot) {
            throw new Error(`No such slot: ${name}`);
        }
        return slot;
    }
    // 使用指定的插槽
    static useSlot(name, element) {
        const slot = this.findSlot(name);
        if (typeof element === 'string') {
            // 插入字符串形式的元素
            const wrap = document.createElement('div');
            wrap.innerHTML = element;
            const el = wrap.children[0];
            slot.appendChild(el);
            return el;
        }
        else {
            // 插入 html 元素
            slot.appendChild(element);
            return element;
        }
    }
    // 清空指定的插槽
    static clearSlot(name) {
        this.findSlot(name).innerHTML = '';
    }
    // 创建下载面板上的通用按钮
    // 注意 textFlag 和 titleFlag 必须是 LangText 里存在的属性，这是为了能根据语言设置动态切换文本
    // 如果 text 和 title 是直接设置的字符串，那么不应该使用这个方法设置，而是由调用者自行设置
    static addBtn(slot, bg = '', textFlag = '', titleFlag = '') {
        const e = document.createElement('button');
        e.type = 'button';
        e.style.backgroundColor = bg;
        textFlag && e.setAttribute('data-xztext', textFlag);
        titleFlag && e.setAttribute('data-xztitle', titleFlag);
        this.useSlot(slot, e);
        _Lang__WEBPACK_IMPORTED_MODULE_0__.lang.register(e);
        return e;
    }
    /**获取页面标题 */
    // 删除了下载器在标题上添加的状态
    static getPageTitle() {
        let result = document.title
            .replace(/\[(↑|→|▶|↓|║|■|✓| )\]/, '')
            .replace(/^ (\d+) /, '');
        // 如果开头有空格则去掉空格
        if (result.startsWith(' ')) {
            result = result.replace(/ */, '');
        }
        return result;
    }
    // 嵌入的文件只支持指定的网站，每个网站有固定的前缀
    static providerDict = {
        youtube: 'https://www.youtube.com/watch?v=',
        fanbox: 'https://www.fanbox.cc/',
        gist: 'https://gist.github.com/',
        soundcloud: 'https://soundcloud.com/',
        vimeo: 'https://player.vimeo.com/video/',
        twitter: 'https://twitter.com/i/web/status/',
        google_forms: 'https://docs.google.com/forms/d/e/',
    };
    static getEmbedUrl(serviceProvider, contentId) {
        let url = this.providerDict[serviceProvider] + contentId;
        if (serviceProvider === 'google_forms') {
            url += '/viewform';
        }
        return url;
    }
    static escapeHtml(value) {
        return value.replace(/[&<>"']/g, (character) => {
            const entities = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;',
            };
            return entities[character];
        });
    }
    // 下载器自己生成的 txt 文件没有 id，所以这里需要自己给它生成一个 id
    // 使用时间戳并不保险，因为有时候代码执行太快，会生成重复的时间戳。所以后面加上随机字符
    static createFileId() {
        return (new Date().getTime().toString() +
            Math.random().toString(16).replace('.', ''));
    }
    /** 下载器导出的一些文件的名字里含有时间戳。这个方法用来格式化这种时间戳，格式固定为 2026-08-07 08-01-00 */
    static formatDateTimeInFilename(date) {
        const now = date || new Date();
        return _utils_DateFormat__WEBPACK_IMPORTED_MODULE_1__.DateFormat.format(now, 'YYYY-MM-DD hh-mm-ss');
    }
}



/***/ }),

/***/ "./src/ts/UnifiedURL.ts":
/*!******************************!*\
  !*** ./src/ts/UnifiedURL.ts ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EVT */ "./src/ts/EVT.ts");

class UnifiedURL {
    constructor() {
        this.bindEvents();
    }
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingChange, (ev) => {
            const data = ev.detail.data;
            if (data.name === 'unifiedURL' && data.value) {
                this.check();
            }
        });
    }
    check() {
        // 首先取出二级域名
        // https://www.fanbox.cc/
        const test = location.hostname.match(/(.*)\.fanbox.cc/);
        if (!test || test.length < 2) {
            return;
        }
        const subDomain = test[1];
        // 对于一些特定的二级域名，不会跳转
        if (subDomain === 'www' ||
            subDomain === 'api' ||
            subDomain === 'downloads') {
            return;
        }
        // 如果二级域名不符合上面的条件，那么就是用户名。
        // 判断用户是否登录，如果未登录，则不会跳转
        // 因为未登录时，fanbox 会强制把网址改为用户名在前的形式，下载器无法把网址改成用户名在后的形式
        const metaElement = document.head.querySelector('meta#metadata');
        if (!metaElement) {
            return;
        }
        const content = metaElement.getAttribute('content');
        if (!content) {
            return;
        }
        const data = JSON.parse(content);
        // null 说明用户未登录。登录后是 string id
        if (data.context.user.userId === null) {
            return;
        }
        // 用户名在后面时，path 不能以斜线结尾，否则会 404。（用户名在前且处于用户主页时，path 就只有一个斜线）
        let path = location.pathname;
        if (path.endsWith('/')) {
            path = path.substring(0, path.length - 1);
        }
        // 在 https://www.fanbox.cc/ 后面插入用户名
        const newURL = `https://www.fanbox.cc/@${subDomain}` + path;
        location.href = newURL;
    }
}
new UnifiedURL();


/***/ }),

/***/ "./src/ts/download/CreateHtmlDocument.ts":
/*!***********************************************!*\
  !*** ./src/ts/download/CreateHtmlDocument.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createHtmlDocument: () => (/* binding */ createHtmlDocument)
/* harmony export */ });
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Config */ "./src/ts/Config.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _FileName__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../FileName */ "./src/ts/FileName.ts");
/* harmony import */ var _RenderCommentsHtml__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../RenderCommentsHtml */ "./src/ts/RenderCommentsHtml.ts");





class CreateHtmlDocument {
    async create(data, result) {
        const postUrl = `https://www.fanbox.cc/@${encodeURIComponent(data.creatorId)}/posts/${encodeURIComponent(data.id)}`;
        const safePostUrl = this.getSafeExternalUrl(postUrl);
        const commonResult = this.getCommonResult(result);
        const htmlPath = _FileName__WEBPACK_IMPORTED_MODULE_3__.fileName.getFileName({
            ...commonResult,
            ...result.textContent,
        });
        let coverHtml = '';
        let body = '';
        const cover = result.files.find((file) => file.index === 0);
        if (data.body) {
            if (data.type === 'article') {
                body = data.body.blocks
                    .map((block) => {
                    if (block.type === 'p' || block.type === 'header') {
                        const tag = block.type === 'header' ? 'h2' : 'p';
                        return `<${tag}>${this.renderInlineText(block.text, block.styles || [], block.links || [])}</${tag}>`;
                    }
                    if (block.type === 'image') {
                        const image = data.body.imageMap[block.imageId];
                        if (!image) {
                            return '';
                        }
                        return this.renderPostImage(image, result, commonResult, htmlPath);
                    }
                    if (block.type === 'file') {
                        const file = data.body.fileMap[block.fileId];
                        if (!file) {
                            return '';
                        }
                        return this.renderPostFile(file.url, `${file.name}.${file.extension}`, file.extension, file.id, result, commonResult, htmlPath);
                    }
                    // 对于嵌入的 URL，fanbox 在显示时会对其进行解析，以显示简略说明。但下载器不会这么做，所以只显示简单的超链接即可。
                    if (block.type === 'embed') {
                        const embed = data.body.embedMap[block.embedId];
                        if (!embed) {
                            return '';
                        }
                        const url = _Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.getEmbedUrl(embed.serviceProvider, embed.contentId);
                        return this.renderExternalLink(url, url, 'embed');
                    }
                    if (block.type !== 'url_embed' || !_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.saveLink) {
                        return '';
                    }
                    const urlEmbed = data.body.urlEmbedMap[block.urlEmbedId];
                    if (!urlEmbed) {
                        return '';
                    }
                    let url = '';
                    if (urlEmbed.type === 'default') {
                        url = urlEmbed.url;
                    }
                    else if (urlEmbed.type === 'html' ||
                        urlEmbed.type === 'html.card') {
                        const matchedUrl = urlEmbed.html.match('iframe src="(http.*)"');
                        if (matchedUrl && matchedUrl.length > 1) {
                            url = matchedUrl[1];
                            if (url.includes('preview?usp=embed_googleplus')) {
                                url = url.replace('preview?usp=embed_googleplus', 'edit?usp=drive_link');
                            }
                            if (url.includes('embeddedfolderview?id=')) {
                                url = url
                                    .replace('embeddedfolderview?id=', 'drive/folders/')
                                    .replace('#list', '?usp=drive_link');
                            }
                        }
                    }
                    else if (urlEmbed.type === 'fanbox.post') {
                        url = `https://www.fanbox.cc/@${encodeURIComponent(urlEmbed.postInfo.creatorId)}/posts/${encodeURIComponent(urlEmbed.postInfo.id)}`;
                    }
                    return this.renderExternalLink(url, url, 'embed');
                })
                    .join('\n');
            }
            else if (data.type === 'entry') {
                body = this.sanitizeEntryHtml(data.body.html, result, commonResult, htmlPath);
            }
            else {
                // 前面已经处理了 article 和 entry 类型的投稿，现在剩余的类型有：'file' | 'image' | 'video' | 'text'
                body = this.textToHtml(data.body.text);
                if (data.type === 'image') {
                    body =
                        data.body.images
                            .map((image) => this.renderPostImage(image, result, commonResult, htmlPath))
                            .join('\n') + body;
                }
                else if (data.type === 'file') {
                    body += data.body.files
                        .map((file) => this.renderPostFile(file.url, `${file.name}.${file.extension}`, file.extension, file.id, result, commonResult, htmlPath))
                        .join('\n');
                }
                else if (data.type === 'video') {
                    const url = _Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.getEmbedUrl(data.body.video.serviceProvider, data.body.video.videoId);
                    body = this.renderExternalLink(url, url, 'embed') + body;
                }
            }
        }
        if (cover) {
            const coverPath = _FileName__WEBPACK_IMPORTED_MODULE_3__.fileName.getFileName({
                ...commonResult,
                ...cover,
            });
            const relativeCoverPath = this.getRelativePath(htmlPath, coverPath);
            if (!body.includes(relativeCoverPath)) {
                coverHtml = this.renderImageSource(relativeCoverPath, cover.name);
            }
        }
        const commentsHtml = await _RenderCommentsHtml__WEBPACK_IMPORTED_MODULE_4__.renderCommentsHtml.render(data);
        return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' https: http: data:; media-src 'self' https: http: file: blob: data:; style-src 'unsafe-inline'; script-src 'none'; frame-src 'none'; object-src 'none'; form-action 'none';">
<title>${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(data.title)}</title>
<style>body{max-width:800px;margin:0 auto;padding:24px;font-family:Arial,sans-serif;line-height:1.7;color:#222;overflow-wrap:anywhere}img,video{max-width:100%;height:auto}video,audio{display:block;margin:0 auto}audio{width:80%;max-width:100%}.media{margin:1.5em 0;text-align:center}.media-name{margin:0 0 .5em}a{color:#06c}figure{margin:1.5em 0;text-align: center;}h1{line-height:1.3}.meta{color:#666;font-size:.9em}.comments{margin-top:2em;border-top:1px solid #ddd;padding-top:1em}.comment{display:flex;gap:.6em;margin:1em 0}.comment-icon{width:32px;height:32px;border-radius:50%;flex-shrink:0}.comment-main{flex:1;min-width:0}.comment-meta{color:#666;font-size:.85em;margin:0 0 .3em}.comment-body{white-space:pre-line}.comment-replies{margin-left:1.5em}</style>
</head>
<body>
<header><h1>${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(data.title)}</h1><p class="meta"><a href="${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(safePostUrl)}" rel="noopener noreferrer">${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(safePostUrl)}</a></p></header>
<main>${coverHtml}${body}${commentsHtml}</main>
</body>
</html>`;
    }
    renderInlineText(text, styles, links) {
        const boundaries = new Set([0, text.length]);
        const ranges = [...styles, ...links];
        for (const range of ranges) {
            boundaries.add(Math.max(0, Math.min(text.length, range.offset)));
            boundaries.add(Math.max(0, Math.min(text.length, range.offset + range.length)));
        }
        const points = [...boundaries].sort((a, b) => a - b);
        let html = '';
        for (let i = 0; i < points.length - 1; i++) {
            const start = points[i];
            const end = points[i + 1];
            let part = _Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(text.slice(start, end));
            const bold = styles.some((style) => start >= style.offset && end <= style.offset + style.length);
            const link = links.find((item) => start >= item.offset && end <= item.offset + item.length);
            if (bold) {
                part = `<strong>${part}</strong>`;
            }
            const url = link && this.getSafeExternalUrl(link.url);
            if (url) {
                part = `<a href="${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(url)}" rel="noopener noreferrer">${part}</a>`;
            }
            html += part;
        }
        return html;
    }
    getSafeExternalUrl(value) {
        try {
            const url = new URL(value);
            return url.protocol === 'http:' || url.protocol === 'https:'
                ? url.href
                : null;
        }
        catch {
            return null;
        }
    }
    getCommonResult(result) {
        return {
            postId: result.postId,
            type: result.type,
            title: result.title,
            date: result.date,
            fee: result.fee,
            user: result.user,
            uid: result.uid,
            createID: result.createID,
            tags: result.tags,
        };
    }
    /** 把文章里的图片渲染为 img 标签。注意：如果图片已经下载，会使用本地路径；否则使用原始 URL */
    renderPostImage(image, result, commonResult, htmlPath) {
        const downloadedImage = result.files.find((file) => file.fileID === image.id);
        if (downloadedImage) {
            const imagePath = _FileName__WEBPACK_IMPORTED_MODULE_3__.fileName.getFileName({
                ...commonResult,
                ...downloadedImage,
            });
            return this.renderImageSource(this.getRelativePath(htmlPath, imagePath), image.id);
        }
        return this.renderImage(image[_setting_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.imageSize === 'original' ? 'originalUrl' : 'thumbnailUrl'], image.id);
    }
    getRelativePath(fromFile, toFile) {
        const from = fromFile.replace(/\\/g, '/').split('/');
        const to = toFile.replace(/\\/g, '/').split('/');
        from.pop();
        while (from.length > 0 && to.length > 0 && from[0] === to[0]) {
            from.shift();
            to.shift();
        }
        return [
            ...from.map(() => '..'),
            ...to.map((segment) => encodeURIComponent(segment)),
        ].join('/');
    }
    renderImage(src, alt) {
        const safeSrc = this.getSafeExternalUrl(src);
        return safeSrc ? this.renderImageSource(safeSrc, alt) : '';
    }
    renderImageSource(src, alt) {
        return `<figure><img src="${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(src)}" alt="${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(alt)}"></figure>`;
    }
    renderExternalLink(url, text, className, local = false) {
        const safeUrl = this.getSafeExternalUrl(url);
        const content = _Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(text);
        if (local) {
            return `<p class="${className}"><a href="${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(url)}" rel="noopener noreferrer">${content}</a></p>`;
        }
        return safeUrl
            ? `<p class="${className}"><a href="${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(safeUrl)}" rel="noopener noreferrer">${content}</a></p>`
            : content
                ? `<p class="${className}">${content}</p>`
                : '';
    }
    renderPostFile(url, text, extension, fileId, result, commonResult, htmlPath) {
        const downloadedFile = result.files.find((file) => file.fileID === fileId);
        if (downloadedFile) {
            const filePath = _FileName__WEBPACK_IMPORTED_MODULE_3__.fileName.getFileName({
                ...commonResult,
                ...downloadedFile,
            });
            const relativeFilePath = this.getRelativePath(htmlPath, filePath);
            // 如果这个文件是图片，则直接显示 img 标签
            if (_Config__WEBPACK_IMPORTED_MODULE_1__.Config.fileType.image.includes(extension.toLowerCase())) {
                return this.renderImageSource(relativeFilePath, text);
            }
            return this.renderFileContent(relativeFilePath, text, extension, true);
        }
        return this.renderFileContent(url, text, extension);
    }
    renderFileContent(url, text, extension, local = false) {
        const source = local ? url : this.getSafeExternalUrl(url);
        if (!source) {
            return this.renderExternalLink(url, text, 'attachment', local);
        }
        const safeSource = _Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(source);
        const safeText = _Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(text);
        // 为视频和音频文件生成对应的 html 标签，以便用户可以直接播放它们。这也使得体验与 fanbox 网页里的体验更接近。
        // PS：fanbox 的视频格式有 3 种：'mp4','mov','avi'，只对 mp4 生成 video 标签。这是因为 mov 和 avi 是容器格式，其中的视频编码或音频编码不固定，浏览器可能不支持某些编码，会导致视频无法播放。而且浏览器对 avi 容器的支持很差。
        switch (extension.toLowerCase()) {
            case 'mp4':
                return `<div class="attachment media"><p class="media-name">${safeText}</p><video controls preload="metadata" src="${safeSource}">${safeText}</video></div>`;
            case 'wav':
            case 'mp3':
            case 'flac':
                return `<div class="attachment media"><p class="media-name">${safeText}</p><audio controls preload="metadata" src="${safeSource}">${safeText}</audio></div>`;
            default:
                return this.renderExternalLink(url, text, 'attachment', local);
        }
    }
    textToHtml(text) {
        return text
            .split(/\r?\n/)
            .map((line) => `<p>${this.renderTextWithLinks(line) || '<br>'}</p>`)
            .join('\n');
    }
    renderTextWithLinks(text) {
        const urlReg = /https?:\/\/[^\s<>"']+/g;
        let html = '';
        let previousIndex = 0;
        let match;
        while ((match = urlReg.exec(text)) !== null) {
            const urlText = match[0];
            html += _Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(text.slice(previousIndex, match.index));
            const url = this.getSafeExternalUrl(urlText);
            html += url
                ? `<a href="${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(url)}" rel="noopener noreferrer">${_Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(urlText)}</a>`
                : _Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(urlText);
            previousIndex = match.index + urlText.length;
        }
        return html + _Tools__WEBPACK_IMPORTED_MODULE_0__.Tools.escapeHtml(text.slice(previousIndex));
    }
    sanitizeEntryHtml(html, result, commonResult, htmlPath) {
        const document = new DOMParser().parseFromString(html, 'text/html');
        const allowedTags = new Set([
            'p',
            'br',
            'strong',
            'b',
            'em',
            'i',
            'u',
            's',
            'h1',
            'h2',
            'h3',
            'h4',
            'h5',
            'h6',
            'ul',
            'ol',
            'li',
            'blockquote',
            'pre',
            'code',
            'a',
            'img',
            'figure',
            'figcaption',
            'div',
            'span',
        ]);
        const sanitizeNode = (node) => {
            for (const child of [...node.childNodes]) {
                sanitizeNode(child);
            }
            if (!(node instanceof Element)) {
                return;
            }
            const tag = node.tagName.toLowerCase();
            if (node.namespaceURI !== 'http://www.w3.org/1999/xhtml' ||
                !allowedTags.has(tag)) {
                node.replaceWith(...node.childNodes);
                return;
            }
            const allowedAttributes = tag === 'a'
                ? new Set(['href', 'title'])
                : tag === 'img'
                    ? new Set(['src', 'alt', 'title', 'width', 'height'])
                    : new Set();
            for (const attribute of [...node.attributes]) {
                if (!allowedAttributes.has(attribute.name.toLowerCase())) {
                    node.removeAttribute(attribute.name);
                }
            }
            const urlAttribute = tag === 'a' ? 'href' : tag === 'img' ? 'src' : null;
            if (urlAttribute && node.hasAttribute(urlAttribute)) {
                const sourceUrls = [node.getAttribute(urlAttribute)];
                if (tag === 'img' &&
                    node.parentElement?.tagName.toLowerCase() === 'a') {
                    const href = node.parentElement.getAttribute('href');
                    href && sourceUrls.push(href);
                }
                const downloadedImage = tag === 'img'
                    ? result.files.find((file) => file.fileID === this.getImageFileId(sourceUrls[0]))
                    : undefined;
                if (downloadedImage) {
                    const imagePath = _FileName__WEBPACK_IMPORTED_MODULE_3__.fileName.getFileName({
                        ...commonResult,
                        ...downloadedImage,
                    });
                    node.setAttribute('src', this.getRelativePath(htmlPath, imagePath));
                }
                else {
                    const url = this.getSafeExternalUrl(node.getAttribute(urlAttribute));
                    if (url) {
                        node.setAttribute(urlAttribute, url);
                    }
                    else {
                        node.removeAttribute(urlAttribute);
                    }
                }
            }
            if (tag === 'img' && node.hasAttribute('src')) {
                const src = node.getAttribute('src');
                if (!src.startsWith('../') && !src.startsWith('./')) {
                    const url = this.getSafeExternalUrl(src);
                    if (url) {
                        node.setAttribute('src', url);
                    }
                }
            }
        };
        for (const child of [...document.body.childNodes]) {
            sanitizeNode(child);
        }
        return document.body.innerHTML;
    }
    getImageFileId(url) {
        try {
            const pathname = new URL(url).pathname;
            const fileName = pathname.split('/').pop() || '';
            return fileName.split('.')[0];
        }
        catch {
            return '';
        }
    }
}
const createHtmlDocument = new CreateHtmlDocument();



/***/ }),

/***/ "./src/ts/download/Download.ts":
/*!*************************************!*\
  !*** ./src/ts/download/Download.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Download: () => (/* binding */ Download)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _FileName__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../FileName */ "./src/ts/FileName.ts");
/* harmony import */ var _ProgressBar__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../ProgressBar */ "./src/ts/ProgressBar.ts");
/* harmony import */ var _DownloadRecord__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./DownloadRecord */ "./src/ts/download/DownloadRecord.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Log */ "./src/ts/Log.ts");
/* harmony import */ var _States__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../States */ "./src/ts/States.ts");
/* harmony import */ var _DownloadInterval__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./DownloadInterval */ "./src/ts/download/DownloadInterval.ts");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../Config */ "./src/ts/Config.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../setting/Settings */ "./src/ts/setting/Settings.ts");












class Download {
    constructor(progressBarIndex, data) {
        this.progressBarIndex = progressBarIndex;
        this.arg = data;
        this.download(data);
        this.bindEvents();
    }
    progressBarIndex;
    arg;
    fileName = '';
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadSuccess, (event) => {
            const donwloadSuccessData = event.detail.data;
            if (donwloadSuccessData.url === this.arg.data.url) {
                this.setProgressBar(1024, 1024);
            }
        });
    }
    // 跳过下载这个文件。可以传入用于提示的文本
    skipDownload(data, msg) {
        if (msg) {
            _Log__WEBPACK_IMPORTED_MODULE_5__.log.warning(msg);
        }
        if (_States__WEBPACK_IMPORTED_MODULE_6__.states.downloading) {
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('skipDownload', data);
        }
    }
    // 设置进度条信息
    setProgressBar(loaded, total) {
        _ProgressBar__WEBPACK_IMPORTED_MODULE_2__.progressBar.setProgress(this.progressBarIndex, {
            name: this.fileName,
            loaded: loaded,
            total: total,
        });
    }
    // 下载文件
    async download(arg) {
        this.fileName = _FileName__WEBPACK_IMPORTED_MODULE_1__.fileName.getFileName(arg.data);
        // 检查是否是重复文件
        const url = arg.data.url;
        if (!url.startsWith('blob')) {
            const duplicate = await _DownloadRecord__WEBPACK_IMPORTED_MODULE_3__.downloadRecord.checkDeduplication(arg.data);
            if (duplicate) {
                return this.skipDownload({
                    id: arg.id,
                    reason: 'duplicate',
                }, _Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_跳过下载因为重复文件', this.fileName));
            }
        }
        await _DownloadInterval__WEBPACK_IMPORTED_MODULE_7__.downloadInterval.wait();
        // 重设当前下载栏的信息
        this.setProgressBar(0, 0);
        // 向浏览器发送下载任务
        this.browserDownload(url, this.fileName, arg.id, arg.taskBatch);
    }
    // 向浏览器发送下载任务
    async browserDownload(url, fileName, id, taskBatch) {
        // Firefox Android 不支持 downloads API，改为使用 a 标签下载文件
        if (_Config__WEBPACK_IMPORTED_MODULE_10__.Config.downloadsAPIDisabled) {
            // a 标签不能建立文件夹，所以移除路径部分，只保留文件名
            const lastName = fileName.split('/').pop() || fileName;
            _utils_Utils__WEBPACK_IMPORTED_MODULE_9__.Utils.downloadFile(url, lastName);
            // 向后台发送消息，使其模拟返回一个下载成功的消息，让下载流程得以继续。
            // 注意：这个分支不携带文件数据，只传递任务信息即可
            webextension_polyfill__WEBPACK_IMPORTED_MODULE_8___default().runtime
                .sendMessage({
                msg: 'save_work_file_a_download',
                fileUrl: url,
                fileName: fileName,
                id,
                taskBatch,
            })
                .catch((error) => {
                // 消息发送失败时打印错误，避免下载任务卡住却没有提示
                console.error('发送 save_work_file_a_download 消息失败', error);
            });
            return;
        }
        const sendData = {
            msg: 'send_download',
            fileUrl: url,
            fileName: fileName,
            id,
            taskBatch,
            // 同名文件冲突时的处理方式由用户设置决定
            conflictAction: _setting_Settings__WEBPACK_IMPORTED_MODULE_11__.settings.conflictAction,
        };
        // 下载器动态生成的文件（url 是 blob URL）在 Firefox 和 Chrome 的隐私窗口里
        // 不能直接使用前台生成的 blob URL 下载，需要同时携带文件数据。
        // 详见 Config.sendBlob / sendDataURL 的注释
        if (url.startsWith('blob:') && this.arg.blob) {
            if (_Config__WEBPACK_IMPORTED_MODULE_10__.Config.sendDataURL) {
                sendData.dataURL = await _utils_Utils__WEBPACK_IMPORTED_MODULE_9__.Utils.blobToDataURL(this.arg.blob);
            }
            if (_Config__WEBPACK_IMPORTED_MODULE_10__.Config.sendBlob) {
                sendData.blob = this.arg.blob;
            }
        }
        webextension_polyfill__WEBPACK_IMPORTED_MODULE_8___default().runtime.sendMessage(sendData).catch((error) => {
            // 消息发送失败时打印错误（例如扩展被更新后 context invalidated）
            console.error('发送下载消息失败', error);
        });
    }
}



/***/ }),

/***/ "./src/ts/download/DownloadControl.ts":
/*!********************************************!*\
  !*** ./src/ts/download/DownloadControl.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _Store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Store */ "./src/ts/Store.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Log */ "./src/ts/Log.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Colors__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Colors */ "./src/ts/Colors.ts");
/* harmony import */ var _Download__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Download */ "./src/ts/download/Download.ts");
/* harmony import */ var _ProgressBar__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../ProgressBar */ "./src/ts/ProgressBar.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _States__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../States */ "./src/ts/States.ts");
/* harmony import */ var _ShowSkipCount__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./ShowSkipCount */ "./src/ts/download/ShowSkipCount.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _DownloadStates__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./DownloadStates */ "./src/ts/download/DownloadStates.ts");
/* harmony import */ var _Toast__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../Toast */ "./src/ts/Toast.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../Config */ "./src/ts/Config.ts");
/* harmony import */ var _GetTotalDownload__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./GetTotalDownload */ "./src/ts/download/GetTotalDownload.ts");
/* harmony import */ var _CreateHtmlDocument__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./CreateHtmlDocument */ "./src/ts/download/CreateHtmlDocument.ts");
/* harmony import */ var _FileName__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../FileName */ "./src/ts/FileName.ts");
/* harmony import */ var _utils_DateFormat__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../utils/DateFormat */ "./src/ts/utils/DateFormat.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _SaveData__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../SaveData */ "./src/ts/SaveData.ts");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_21___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_21__);
// 下载控制






















class DownloadControl {
    constructor() {
        this.createDownloadArea();
        this.bindEvents();
        const skipTipWrap = this.wrapper.querySelector('.skip_tip');
        new _ShowSkipCount__WEBPACK_IMPORTED_MODULE_10__.ShowSkipCount(skipTipWrap);
    }
    downloadThread = 2; // 同时下载的线程数
    taskBatch = 0; // 标记任务批次，每次重新下载时改变它的值，传递给后台使其知道这是一次新的下载
    taskList = {}; // 下载任务列表，使用下载的文件的 id 做 key，保存下载栏编号和它在下载状态列表中的索引
    /**记录每个文件的累计失败次数。以文件的 fileID 为 key，避免不同文件（不同 URL）的失败次数互相混淆。
     *
     * 当一个文件的累计失败次数达到 Config.retryMax 时，不再重试
     */
    retryCount = new Map();
    downloaded = 0; // 已下载的任务数量
    reTryTimer = 0; // 重试下载的定时器
    wrapper = document.createElement('div');
    downStatusEl = document.createElement('span');
    stop = false; // 是否停止下载
    pause = false; // 是否暂停下载
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.crawlStart, () => {
            this.hideDownloadArea();
            this.reset();
        });
        for (const ev of [_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.crawlFinish, _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.resume]) {
            window.addEventListener(ev, (ev) => {
                // 当恢复了未完成的抓取数据时，将下载状态设置为暂停
                this.pause = ev.type === 'resume';
                // 让开始下载的方法进入任务队列，以便让监听上述事件的其他部分的代码先执行完毕
                window.setTimeout(() => {
                    this.readyDownload();
                }, 0);
            });
        }
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.skipDownload, (ev) => {
            const data = ev.detail.data;
            this.downloadSuccess(data);
        });
        // 监听浏览器下载文件后，返回的消息
        webextension_polyfill__WEBPACK_IMPORTED_MODULE_21___default().runtime.onMessage.addListener((msg) => {
            if (!this.taskBatch) {
                return;
            }
            // 丢失文件名的情况。对于下载器动态创建的 Blob URL，文件名会是 UUID
            // 对于 Fanbox 原有的 URL，文件名会是 URL 最后一段路径（浏览器会把这段作为默认的文件名）
            if (msg.data?.uuid) {
                _Log__WEBPACK_IMPORTED_MODULE_3__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_uuid'), 'filenameUUID');
                _MsgBox__WEBPACK_IMPORTED_MODULE_11__.msgBox.once('uuidTip', _Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_uuid'), 'show');
                this.pauseDownload();
                // 此时 return，这个文件的下载状态会保持为“下载中”，可以在之后再次下载。
                return;
            }
            // 文件下载成功。
            // 当一个文件满足以下条件时，才会触发 downloadSuccess 事件：
            // 1. 它是通过 send_download 消息发送给后台下载的，这样前台才会收到 downloaded 消息
            //    通过 save_file_no_replay 保存的文件（如错误记录 txt）不会写入后台的下载记录，
            //    浏览器下载完成后后台不会向前台回传任何消息
            // 2. 浏览器下载成功（状态变为 complete）且没有出错。
            //    出错时后台回传的是 download_err 消息
            // 3. 文件名正常。如果文件名异常（data.uuid 为 true，如实际文件名是 UUID 或与预期不符），就会在上面 return
            // 4. 前台处于下载轮次中（taskBatch 不为 0）
            if (msg.msg === 'downloaded') {
                _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('downloadSuccess', msg.data);
                // 文件下载成功，清除它的失败次数记录
                this.retryCount.delete(msg.data.id);
                this.downloadSuccess(msg.data);
            }
            else if (msg.msg === 'download_err') {
                // 浏览器把文件保存到本地时出错
                if (msg.err === 'USER_CANCELED') {
                    // 用户操作导致下载取消的情况，跳过这个文件，不再重试保存它，也不会保存错误 txt 文件。
                    // 触发条件如：
                    // 用户在浏览器弹出“另存为”对话框时取消保存
                    // 用户让 IDM 转接这个下载时
                    _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_user_canceled_tip'));
                    this.logErrorFileInfo(msg.data);
                    this.downloadSuccess(msg.data);
                    return;
                }
                else {
                    // 对于其他所有错误，走统一的重试流程：
                    // 尝试重新下载这个文件数次；达到重试上限时，保存一个对应的 txt 文件，不再重试它。
                    this.downloadError(msg.data, msg.err);
                }
                _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('downloadError');
            }
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadComplete, () => {
            this.setDownStateText(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_下载完毕2'), _Colors__WEBPACK_IMPORTED_MODULE_5__.Colors.textSuccess);
            _Log__WEBPACK_IMPORTED_MODULE_3__.log.success(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_下载完毕'));
            _Log__WEBPACK_IMPORTED_MODULE_3__.log.log('');
            _Toast__WEBPACK_IMPORTED_MODULE_13__.toast.success(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_下载完毕2'));
        });
    }
    logErrorFileInfo(data) {
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_文件下载出错时显示文件名和网址', data.filename, data.url));
    }
    setDownloaded() {
        this.downloaded = _DownloadStates__WEBPACK_IMPORTED_MODULE_12__.downloadStates.downloadedCount();
        const text = `${this.downloaded} / ${_Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length}`;
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.log(text, 'showDownloadProgress');
        // 设置总下载进度条
        _ProgressBar__WEBPACK_IMPORTED_MODULE_7__.progressBar.setTotalProgress(this.downloaded);
        // 所有文件正常下载完毕（跳过下载的文件也算正常下载）
        if (this.downloaded === _Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length) {
            window.setTimeout(() => {
                // 延后触发下载完成的事件。因为下载完成事件是由上游事件（跳过下载，或下载成功事件）派生的，如果这里不延迟触发，可能导致其他模块先接收到下载完成事件，后接收到上游事件。
                _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('downloadComplete');
            }, 0);
            this.reset();
        }
    }
    // 显示或隐藏下载区域
    showDownloadArea() {
        this.wrapper.style.display = 'block';
    }
    hideDownloadArea() {
        this.wrapper.style.display = 'none';
    }
    // 设置下载状态文本，默认颜色为主题蓝色
    setDownStateText(str, color = '') {
        const el = document.createElement('span');
        el.textContent = str;
        if (color) {
            el.style.color = color;
        }
        this.downStatusEl.innerHTML = '';
        this.downStatusEl.appendChild(el);
    }
    reset() {
        this.pause = false;
        this.stop = false;
        clearTimeout(this.reTryTimer);
    }
    createDownloadArea() {
        const html = `<div class="download_area">
    <div class="centerWrap_btns">
    <button class="startDownload" type="button" style="background:${_Colors__WEBPACK_IMPORTED_MODULE_5__.Colors.bgBlue};" data-xztext="_开始下载"></button>
    <button class="pauseDownload" type="button" style="background:${_Colors__WEBPACK_IMPORTED_MODULE_5__.Colors.bgYellow};" data-xztext="_暂停下载"></button>
    <button class="stopDownload" type="button" style="background:${_Colors__WEBPACK_IMPORTED_MODULE_5__.Colors.bgRed};" data-xztext="_停止下载"></button>
    <button class="previewFileName" type="button" style="background:${_Colors__WEBPACK_IMPORTED_MODULE_5__.Colors.bgGreen};" data-xztext="_预览文件名"></button>
    </div>
    <div class="download_status_text_wrap">
    <span data-xztext="_当前状态"></span>
    <span class="down_status" data-xztext="_未开始下载"></span>
    <span class="skip_tip warn"></span>
    </div>
    </div>`;
        this.wrapper = _Tools__WEBPACK_IMPORTED_MODULE_1__.Tools.useSlot('downloadArea', html);
        _Lang__WEBPACK_IMPORTED_MODULE_4__.lang.register(this.wrapper);
        this.downStatusEl = this.wrapper.querySelector('.down_status');
        this.wrapper
            .querySelector('.startDownload')
            .addEventListener('click', () => {
            this.startDownload();
        });
        this.wrapper
            .querySelector('.pauseDownload')
            .addEventListener('click', () => {
            this.pauseDownload();
        });
        this.wrapper
            .querySelector('.stopDownload')
            .addEventListener('click', () => {
            this.stopDownload();
        });
        this.wrapper
            .querySelector('.previewFileName')
            .addEventListener('click', () => {
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('previewFileName');
        });
    }
    // 下载线程设置
    setDownloadThread() {
        const setThread = _setting_Settings__WEBPACK_IMPORTED_MODULE_8__.settings.downloadThread;
        if (setThread < 1 ||
            setThread > _Config__WEBPACK_IMPORTED_MODULE_14__.Config.downloadThreadMax ||
            isNaN(setThread)) {
            // 如果数值非法，则重设为默认值
            this.downloadThread = _Config__WEBPACK_IMPORTED_MODULE_14__.Config.downloadThreadMax;
        }
        else {
            this.downloadThread = setThread; // 设置为用户输入的值
        }
        // 如果剩余任务数量少于下载线程数
        if (_Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length - this.downloaded < this.downloadThread) {
            this.downloadThread = _Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length - this.downloaded;
        }
        // 重设下载进度条
        _ProgressBar__WEBPACK_IMPORTED_MODULE_7__.progressBar.reset(this.downloadThread, this.downloaded);
    }
    // 抓取完毕之后，已经可以开始下载时，根据一些状态进行处理
    readyDownload() {
        if (_States__WEBPACK_IMPORTED_MODULE_9__.states.busy || _Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length === 0) {
            return;
        }
        this.showDownloadArea();
        this.setDownloaded();
        this.setDownloadThread();
        // 视情况自动开始下载
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_8__.settings.autoStartDownload || _States__WEBPACK_IMPORTED_MODULE_9__.states.quickCrawl) {
            this.startDownload();
        }
    }
    // 开始下载
    startDownload() {
        // 如果正在下载中，或无图片，则不予处理
        if (_States__WEBPACK_IMPORTED_MODULE_9__.states.busy || _Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length === 0) {
            return;
        }
        if (this.pause) {
            // 从上次中断的位置继续下载
            // 把“使用中”的下载状态重置为“未使用”
            _DownloadStates__WEBPACK_IMPORTED_MODULE_12__.downloadStates.resume();
        }
        else {
            // 如果之前没有暂停任务，也没有进入恢复模式，则重新下载
            // 初始化下载状态列表
            _DownloadStates__WEBPACK_IMPORTED_MODULE_12__.downloadStates.init();
            // 开始新一轮下载，清除每个文件的失败次数记录，重新给予重试机会
            // 注意：暂停后继续下载（上面的分支）不会清除记录，同一轮任务中的失败次数会继续累计
            this.retryCount.clear();
        }
        // 重置一些条件
        this.reset();
        this.setDownloaded();
        this.taskBatch = new Date().getTime(); // 修改本批下载任务的标记
        this.setDownloadThread();
        _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('downloadStart');
        _MsgBox__WEBPACK_IMPORTED_MODULE_11__.msgBox.resetOnce('totalDownloadLimit');
        // 启动或继续下载，建立并发下载线程
        for (let i = 0; i < this.downloadThread; i++) {
            this.createDownload(i);
        }
        this.setDownStateText(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_正在下载中'));
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_正在下载中'));
        if (_Config__WEBPACK_IMPORTED_MODULE_14__.Config.mobile) {
            _Log__WEBPACK_IMPORTED_MODULE_3__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_移动端浏览器可能不会建立文件夹的说明'));
            if (_Config__WEBPACK_IMPORTED_MODULE_14__.Config.isFirefox) {
                _Log__WEBPACK_IMPORTED_MODULE_3__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_在移动版Firefox上提示无法可靠的批量下载'));
            }
        }
    }
    // 暂停下载
    pauseDownload() {
        clearTimeout(this.reTryTimer);
        if (_Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length === 0) {
            return;
        }
        // 停止的优先级高于暂停。点击停止可以取消暂停状态，但点击暂停不能取消停止状态
        if (this.stop === true) {
            return;
        }
        if (this.pause === false) {
            // 如果正在下载中
            if (_States__WEBPACK_IMPORTED_MODULE_9__.states.busy) {
                this.pause = true; // 发出暂停信号
                _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('downloadPause');
                this.setDownStateText(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_已暂停'), '#f00');
                _Log__WEBPACK_IMPORTED_MODULE_3__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_已暂停'));
                _Log__WEBPACK_IMPORTED_MODULE_3__.log.log('');
            }
            else {
                // 不在下载中的话不允许启用暂停功能
                return;
            }
        }
    }
    // 停止下载
    stopDownload() {
        clearTimeout(this.reTryTimer);
        if (_Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length === 0 || this.stop) {
            return;
        }
        this.stop = true;
        _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('downloadStop');
        this.setDownStateText(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_已停止'), '#f00');
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_已停止'));
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.log('');
        this.pause = false;
    }
    downloadError(data, err) {
        if (this.pause || this.stop) {
            return false;
        }
        const task = this.taskList[data.id];
        if (!task) {
            return false;
        }
        // 累计这个文件的失败次数。以 fileID 为 key，不同文件（不同 URL）的失败次数不会互相混淆
        const count = (this.retryCount.get(data.id) || 0) + 1;
        this.retryCount.set(data.id, count);
        // 失败次数未达到上限，复位这个任务的状态，再次下载它
        if (count < _Config__WEBPACK_IMPORTED_MODULE_14__.Config.retryMax) {
            _DownloadStates__WEBPACK_IMPORTED_MODULE_12__.downloadStates.setState(task.index, -1);
            this.createDownload(task.progressBarIndex, err);
            return;
        }
        // 失败次数达到上限
        // 在日志里显示这个文件的错误信息
        if (err === 'SERVER_BAD_CONTENT') {
            // 404 错误。文件不存在
            _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_文件下载失败因为SERVER_BAD_CONTENT'));
        }
        else if (err === 'SERVER_FAILED') {
            // 通常是 500 错误，尝试重试下载
            _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_文件下载失败因为SERVER_FAILED'));
        }
        else if (err === 'NETWORK_FAILED') {
            // 网络错误。通常是文件下载了一部分，但最终无法完成下载
            _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_文件下载失败因为NETWORK_FAILED'));
        }
        else if (err === 'SERVER_FORBIDDEN') {
            // 403 错误。服务器拒绝了下载请求
            _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_文件下载失败并且错误代码是', err));
            // 下载器会把文件交给浏览器去下载，而在无痕（隐私）窗口里，
            // 浏览器下载 fanbox 的付费资源时可能会失败，所以检测到这种情况时输出提示
            if (_Config__WEBPACK_IMPORTED_MODULE_14__.Config.incognito) {
                _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_无痕模式里下载失败的提示'), 'tipIncognitoDownloadFailed');
            }
        }
        else {
            // 其他错误
            _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_文件下载失败并且错误代码是', err || ''));
        }
        this.logErrorFileInfo(data);
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_下载器会跳过这个错误文件的提示'));
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.log('');
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.error(_Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_下载完成后重试出错的文件的提示'), 'tipRetryDownloadError');
        _Log__WEBPACK_IMPORTED_MODULE_3__.log.log('');
        // 清除它的失败次数记录，以便下次重新下载时重新给予重试机会
        this.retryCount.delete(data.id);
        // 保存这个文件的错误记录
        this.saveErrorRecord(data, err || '');
        // 把它视为完成，以便开始下载下一个文件
        this.downloadSuccess(data);
    }
    // 为一个多次下载失败的文件，生成一份错误记录 txt 并保存到本地。
    // txt 与原文件在同一个文件夹里、使用相同的命名规则，只是后缀名改为 txt
    async saveErrorRecord(data, err) {
        // 下载器自己生成的文本文件（正文 txt / HTML）不做错误记录。
        // 它的 url 是 blob，而且它本身就是下载器生成的文件，失败后重新下载即可
        if (data.url.startsWith('blob:')) {
            return;
        }
        const task = this.taskList[data.id];
        if (!task) {
            return;
        }
        const result = _Store__WEBPACK_IMPORTED_MODULE_2__.store.result[task.index];
        if (!result || 'text' in result) {
            return;
        }
        // 原始文件名（包含完整路径）
        const originalName = _FileName__WEBPACK_IMPORTED_MODULE_17__.fileName.getFileName(result);
        // 错误记录 txt 的文件名：与原始文件同名，仅把末尾的扩展名替换为 txt
        // 注意：不能把 ext 改成 txt 后重新走命名规则，因为命名规则会根据扩展名选用不同的模板
        // （图片一套、非图片另一套），那样生成的记录名可能与原始文件不同名
        const recordName = originalName.replace(/\.[^./]+$/, '') + '.txt';
        const text = [
            _Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_文件下载失败下面是错误信息'),
            '',
            `URL:`,
            data.url,
            '',
            `Error Code:`,
            err,
            '',
            `File:`,
            originalName,
            '',
            'Time:',
            _utils_DateFormat__WEBPACK_IMPORTED_MODULE_18__.DateFormat.format(new Date(), 'YYYY-MM-DD hh:mm:ss'),
        ].join('\r\n');
        const blob = new Blob([text], {
            type: 'text/plain;charset=utf-8',
        });
        // Firefox Android 不支持 downloads API，使用 a 标签下载错误记录。
        // a 标签不能建立文件夹，所以只保留文件名部分
        if (_Config__WEBPACK_IMPORTED_MODULE_14__.Config.downloadsAPIDisabled) {
            _utils_Utils__WEBPACK_IMPORTED_MODULE_19__.Utils.downloadFile(URL.createObjectURL(blob), recordName.split('/').pop() || recordName);
            return;
        }
        const sendData = {
            msg: 'save_file_no_replay',
            fileUrl: URL.createObjectURL(blob),
            fileName: recordName,
            // 同名文件冲突时的处理方式由用户设置决定
            conflictAction: _setting_Settings__WEBPACK_IMPORTED_MODULE_8__.settings.conflictAction,
        };
        // 在 Firefox / Chrome 的隐私窗口里下载 blob 文件时，需要携带文件数据，
        // 详见 Config.sendBlob / sendDataURL 的注释
        if (_Config__WEBPACK_IMPORTED_MODULE_14__.Config.sendDataURL) {
            sendData.dataURL = await _utils_Utils__WEBPACK_IMPORTED_MODULE_19__.Utils.blobToDataURL(blob);
        }
        if (_Config__WEBPACK_IMPORTED_MODULE_14__.Config.sendBlob) {
            sendData.blob = blob;
        }
        // 通过后台脚本把错误记录下载到本地。
        // 使用 save_file_no_replay 消息，该下载不会返回下载状态，不会触发下载成功/失败流程，
        // 也不会影响上述失败次数的统计
        webextension_polyfill__WEBPACK_IMPORTED_MODULE_21___default().runtime.sendMessage(sendData).catch(() => { });
    }
    async downloadSuccess(data) {
        const task = this.taskList[data.id];
        // 更改这个任务状态为“已完成”
        _DownloadStates__WEBPACK_IMPORTED_MODULE_12__.downloadStates.setState(task.index, 1);
        // 增加已下载数量
        this.setDownloaded();
        // 是否继续下载
        // 检查下载总体积限制
        if (_setting_Settings__WEBPACK_IMPORTED_MODULE_8__.settings.totalDownloadLimitSwitch) {
            const total = await _GetTotalDownload__WEBPACK_IMPORTED_MODULE_15__.getTotalDownload.getToday();
            if (total > _setting_Settings__WEBPACK_IMPORTED_MODULE_8__.settings.totalDownloadLimitByte) {
                this.pauseDownload();
                const msg = _Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_下载已暂停原因') +
                    '<br>' +
                    _Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_达到每天下载的文件大小限制的说明');
                _Log__WEBPACK_IMPORTED_MODULE_3__.log.warning(msg, 'totalDownloadLimit');
                _MsgBox__WEBPACK_IMPORTED_MODULE_11__.msgBox.once('totalDownloadLimit', msg, 'warning', {
                    title: _Lang__WEBPACK_IMPORTED_MODULE_4__.lang.transl('_已暂停'),
                });
            }
        }
        // 检查是否还有未完成的下载
        const no = task.progressBarIndex;
        if (this.checkContinueDownload()) {
            this.createDownload(no);
        }
    }
    // 当一个文件下载完成后，检查是否还有后续下载任务
    checkContinueDownload() {
        // 如果没有全部下载完毕
        if (this.downloaded < _Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length) {
            // 如果任务已停止
            if (this.pause || this.stop) {
                return false;
            }
            // 如果已完成的数量 加上 线程中未完成的数量，仍然没有达到文件总数，继续添加任务
            if (this.downloaded + this.downloadThread - 1 < _Store__WEBPACK_IMPORTED_MODULE_2__.store.result.length) {
                return true;
            }
            else {
                return false;
            }
        }
        else {
            return false;
        }
    }
    // 查找需要进行下载的作品，建立下载
    // 可选第二个参数：下载失败的错误代码。当错误是 SERVER_FAILED 时，会改用缩略图 url 重试；
    // 如果没有缩略图 url 可用，则保存错误记录并跳过这个文件
    async createDownload(progressBarIndex, errorCode) {
        const index = _DownloadStates__WEBPACK_IMPORTED_MODULE_12__.downloadStates.getFirstDownloadItem();
        if (index === undefined) {
            throw new Error('There are no data to download');
        }
        else {
            let result = _Store__WEBPACK_IMPORTED_MODULE_2__.store.result[index];
            // 下载器动态生成的文件内容（Blob）。目前只有文本数据（保存的正文 txt / HTML）会有。
            // 它需要在发送下载消息时一并传给后台：在 Firefox 和 Chrome 的隐私窗口里，
            // 前台生成的 blob URL 无法在后台使用，需要发送文件数据（Blob 或 dataURL），
            // 详见 Config.sendBlob / sendDataURL 的注释
            let fileBlob = null;
            // 对于文本数据，此时创建其 URL
            // 空正文的 HTML 也需要生成文件，否则无法保存只有资源的投稿
            if ('text' in result) {
                // 是否以 HTML 格式下载文本。
                // 这里以当前设置为准，而不是以抓取时保存的 ext 为准：
                // 用户可能在抓取之后修改了文本格式设置（例如从 HTML 切换为纯文本），
                // 如果仍按抓取时的 ext 下载，会得到不符合当前设置的 HTML 文件
                const isHtml = !!result.htmlData &&
                    _setting_Settings__WEBPACK_IMPORTED_MODULE_8__.settings.saveText &&
                    _setting_Settings__WEBPACK_IMPORTED_MODULE_8__.settings.textFormat === 'html';
                // 有可保存的文本内容时才生成文件。
                // HTML 模式即使正文为空（text 数组为空）也要生成文件，以便保存只有资源的投稿
                if (isHtml || result.text.length > 0) {
                    if (isHtml) {
                        // HTML 需要在下载时生成，才能获取其他文件的文件名，从而使用相对路径引用它们。
                        // HTML 会尽量引用本地文件，而不是远程 URL（远程 URL 无法显示付费内容）。
                        // 如果只使用本次抓取到的文件，就会遗漏被过滤条件排除的文件。例如用户以前下载过某个
                        // 投稿的全部文件，这次为了提高速度而在抓取时排除了某些文件类型，那么本次抓取结果里
                        // 只有一部分文件，但用户本地其实已有完整的文件。所以这里重新解析该投稿，
                        // 不使用任何过滤条件，以获得该投稿的完整文件列表
                        // 注意：重新解析只是为了获得完整的文件列表（用于匹配已下载的文件并生成相对路径），
                        // 并不会改动 store 里的数据。文件命名（包括 {PVA} 标记）仍然以 store 中的数据为准，
                        // 这样 HTML 文件会与本次下载的文件保存在相同的文件夹里，相对路径才能正常工作
                        // 也就是说，{PVA} 标记以本次下载为准；以下载新投稿的情况为优先，而不是为了匹配旧文件优先。
                        let files = [];
                        const fullMeta = _SaveData__WEBPACK_IMPORTED_MODULE_20__.saveData.parsePost(result.htmlData, false);
                        if (fullMeta) {
                            files = fullMeta.files;
                        }
                        const resultMeta = {
                            postId: result.postId,
                            type: result.type,
                            title: result.title,
                            date: result.date,
                            fee: result.fee,
                            user: result.user,
                            uid: result.uid,
                            createID: result.createID,
                            tags: result.tags,
                            files,
                            textContent: result,
                        };
                        result.text = [
                            await _CreateHtmlDocument__WEBPACK_IMPORTED_MODULE_16__.createHtmlDocument.create(result.htmlData, resultMeta),
                        ];
                        result.ext = 'html';
                    }
                    else {
                        // 纯文本下载。同时修正扩展名，避免文件名仍使用抓取时保存的 html
                        result.ext = 'txt';
                    }
                    const text = result.text.join('\r\n');
                    fileBlob = new Blob([text], {
                        type: isHtml
                            ? 'text/html;charset=utf-8'
                            : 'text/plain;charset=utf-8',
                    });
                    result.url = URL.createObjectURL(fileBlob);
                    result.size = fileBlob.size;
                }
            }
            // 如果出现了服务端错误，可能是获取原图时出现错误，改为使用缩略图进行下载
            if (errorCode === 'SERVER_FAILED') {
                if (result.retryUrl) {
                    ;
                    [result.url, result.retryUrl] = [result.retryUrl, result.url];
                }
                else {
                    // 如果没有缩略图 URL 可用，则保存对应的错误文件，然后把它视为下载成功，以便继续下载下一个文件
                    const data = {
                        url: result.url,
                        id: result.fileID,
                        filename: _FileName__WEBPACK_IMPORTED_MODULE_17__.fileName.getFileName(result),
                        tabId: 0,
                        uuid: false,
                        size: -1,
                    };
                    this.saveErrorRecord(data, errorCode);
                    return this.downloadSuccess(data);
                }
            }
            const data = {
                id: result.fileID,
                data: result,
                index: index,
                progressBarIndex: progressBarIndex,
                taskBatch: this.taskBatch,
                // 动态生成的文件（url 是 blob URL）携带文件数据，用于在 Firefox /
                // Chrome 隐私窗口里下载。其他文件（原始 URL）没有 blob，值为 undefined
                blob: fileBlob || undefined,
            };
            // 保存任务信息
            this.taskList[data.data.fileID] = {
                index,
                progressBarIndex: progressBarIndex,
            };
            // 建立下载
            new _Download__WEBPACK_IMPORTED_MODULE_6__.Download(progressBarIndex, data);
        }
    }
}
new DownloadControl();


/***/ }),

/***/ "./src/ts/download/DownloadInterval.ts":
/*!*********************************************!*\
  !*** ./src/ts/download/DownloadInterval.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   downloadInterval: () => (/* binding */ downloadInterval)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Log */ "./src/ts/Log.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Config */ "./src/ts/Config.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/Utils */ "./src/ts/utils/Utils.ts");






class DownloadInterval {
    constructor() {
        this.bindEvents();
    }
    /**允许开始下载的时间戳 */
    // 不管设置里的值是多少，初始值都是 0，即允许第一次下载立即开始
    // 在开始下载第一个文件后，才会有实际的值
    allowDownloadTime = 0;
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingChange, (ev) => {
            const data = ev.detail.data;
            if (data.name === 'downloadInterval') {
                if (data.value === 0) {
                    this.reset();
                }
            }
        });
        const resetEvents = [
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.crawlFinish,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStart,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadPause,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStop,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadComplete,
        ];
        resetEvents.forEach((evt) => {
            window.addEventListener(evt, () => {
                this.reset();
            });
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStart, () => {
            // 在开始下载时，如果应用了间隔时间，则显示一条日志提醒
            if (_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.downloadInterval > 0) {
                const msg = _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_下载间隔') +
                    `: ${_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.downloadInterval} ` +
                    _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_秒');
                _Log__WEBPACK_IMPORTED_MODULE_2__.log.warning(msg, 'downloadInterval');
            }
        });
    }
    reset() {
        this.allowDownloadTime = 0;
    }
    addTime() {
        // 对 settings.downloadInterval 进行随机，生成它的 0.8 倍至 1.2 倍之间的数字
        const randomFactor = 0.8 + Math.random() * 0.4;
        const interval = _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.downloadInterval * 1000 * randomFactor;
        this.allowDownloadTime = new Date().getTime() + interval;
    }
    wait() {
        return new Promise(async (resolve) => {
            // 首先检查此设置不应该生效的情况，立即放行
            if (_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.downloadInterval === 0) {
                // 在 Firefox Android 上会使用 a 标签下载文件（见 Config.downloadsAPIDisabled）。
                // 如果不添加延迟时间，极端情况下 1 秒内可能会下载几十个文件，浏览器实际上
                // 可能不会下载部分文件，所以强制添加 200 ms 的延迟
                if (_Config__WEBPACK_IMPORTED_MODULE_4__.Config.downloadsAPIDisabled) {
                    await _utils_Utils__WEBPACK_IMPORTED_MODULE_5__.Utils.sleep(200);
                }
                return resolve(true);
            }
            // 可以立即开始下载
            if (new Date().getTime() >= this.allowDownloadTime) {
                this.addTime();
                return resolve(true);
            }
            // 需要等待
            const timer = window.setInterval(() => {
                if (new Date().getTime() >= this.allowDownloadTime) {
                    window.clearInterval(timer);
                    this.addTime();
                    return resolve(true);
                }
            }, 50);
        });
    }
}
const downloadInterval = new DownloadInterval();



/***/ }),

/***/ "./src/ts/download/DownloadRecord.ts":
/*!*******************************************!*\
  !*** ./src/ts/download/DownloadRecord.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   downloadRecord: () => (/* binding */ downloadRecord)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Log */ "./src/ts/Log.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _utils_IndexedDB__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/IndexedDB */ "./src/ts/utils/IndexedDB.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _Toast__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Toast */ "./src/ts/Toast.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../Tools */ "./src/ts/Tools.ts");









// 保存下载记录，用来判断重复下载的文件
class DownloadRecord {
    constructor() {
        this.IDB = new _utils_IndexedDB__WEBPACK_IMPORTED_MODULE_4__.IndexedDB();
        this.init();
    }
    IDB;
    DBName = 'DLRecord';
    DBVer = 1;
    storeName = 'record';
    async init() {
        await this.initDB();
        this.bindEvents();
    }
    // 初始化数据库，获取数据库对象
    async initDB() {
        // 在升级事件里创建表和索引
        const onUpdate = (db) => {
            if (!db.objectStoreNames.contains(this.storeName)) {
                const store = db.createObjectStore(this.storeName, { keyPath: 'url' });
                store.createIndex('url', 'url', { unique: true });
            }
        };
        return new Promise(async (resolve, reject) => {
            resolve(await this.IDB.open(this.DBName, this.DBVer, onUpdate));
        });
    }
    /**去掉文件 url 开头的协议和域名部分，以减少索引字段的长度 */
    removeHttp(url) {
        // url 如：
        // https://downloads.fanbox.cc/files/post/1745346/kDCd7V1aaHQPltLU2ZTxxfuX.jpeg
        return url.replace('https://downloads.fanbox.cc/', '');
    }
    bindEvents() {
        // 当有文件下载完成时，存储这个任务的记录
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadSuccess, (ev) => {
            const successData = ev.detail.data;
            // 如果是 Blob URL 则不保存这个下载记录
            // 如果文件名异常，不保存这个下载记录，以便用户之后重新下载这个文件
            if (!successData.url.startsWith('blob') && !successData.uuid) {
                this.addRecord({
                    url: this.removeHttp(successData.url),
                });
            }
        });
        // 导入下载记录的按钮
        {
            const btn = document.querySelector('#importDownloadRecord');
            if (btn) {
                btn.addEventListener('click', () => {
                    _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('importDownloadRecord');
                });
            }
        }
        // 监听导入下载记录的事件
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.importDownloadRecord, () => {
            this.importRecordFromJSON();
        });
        // 导出下载记录的按钮
        {
            const btn = document.querySelector('#exportDownloadRecord');
            if (btn) {
                btn.addEventListener('click', () => {
                    _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('exportDownloadRecord');
                });
            }
        }
        // 监听导出下载记录的事件
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.exportDownloadRecord, () => {
            this.exportRecord();
        });
        // 清空下载记录的按钮
        {
            const btn = document.querySelector('#clearDownloadRecord');
            if (btn) {
                btn.addEventListener('click', () => {
                    _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('clearDownloadRecord');
                });
            }
        }
        // 监听清空下载记录的事件
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.clearDownloadRecord, () => {
            this.clearRecords();
        });
    }
    // 添加一条下载记录
    async addRecord(record) {
        this.IDB.put(this.storeName, record);
    }
    /** 检查一个作品是否是重复下载
     *
     * 返回值 true 表示重复，false 表示不重复
     */
    async checkDeduplication(result) {
        return new Promise(async (resolve, reject) => {
            // 如果未启用去重，直接返回不重复
            if (!_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.deduplication) {
                return resolve(false);
            }
            // 在数据库进行查找
            const data = (await this.IDB.get(this.storeName, this.removeHttp(result.url)));
            return resolve(!!data);
        });
    }
    // 清空下载记录
    clearRecords() {
        this.IDB.clear(this.storeName);
        _Toast__WEBPACK_IMPORTED_MODULE_6__.toast.success(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_下载记录已清除'));
    }
    // 导出下载记录
    async exportRecord() {
        const record = (await this.IDB.getAll(this.storeName));
        const blob = _utils_Utils__WEBPACK_IMPORTED_MODULE_5__.Utils.json2BlobSafe(record);
        const url = URL.createObjectURL(blob);
        _utils_Utils__WEBPACK_IMPORTED_MODULE_5__.Utils.downloadFile(url, `record-fanbox-total ${record.length}-${_Tools__WEBPACK_IMPORTED_MODULE_8__.Tools.formatDateTimeInFilename()}.json`);
        _Toast__WEBPACK_IMPORTED_MODULE_6__.toast.success(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_导出成功'));
    }
    // 导入下载记录
    async importRecord(record) {
        _Log__WEBPACK_IMPORTED_MODULE_2__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_导入下载记录'));
        _Log__WEBPACK_IMPORTED_MODULE_2__.log.log(record.length.toString());
        await this.IDB.batchAddData(this.storeName, record, 'url');
        _Log__WEBPACK_IMPORTED_MODULE_2__.log.success(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_导入成功'));
        _Toast__WEBPACK_IMPORTED_MODULE_6__.toast.success(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_导入成功'));
        _MsgBox__WEBPACK_IMPORTED_MODULE_7__.msgBox.success(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_导入成功'), {
            title: _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_导入下载记录'),
        });
    }
    // 从 json 文件导入
    async importRecordFromJSON() {
        const record = (await _utils_Utils__WEBPACK_IMPORTED_MODULE_5__.Utils.loadJSONFile().catch((err) => {
            _MsgBox__WEBPACK_IMPORTED_MODULE_7__.msgBox.error(err);
            return;
        }));
        if (!record) {
            return;
        }
        // 判断格式是否符合要求
        if (Array.isArray(record) === false || record[0].url === undefined) {
            return _MsgBox__WEBPACK_IMPORTED_MODULE_7__.msgBox.error(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_格式错误'));
        }
        this.importRecord(record);
    }
}
const downloadRecord = new DownloadRecord();



/***/ }),

/***/ "./src/ts/download/DownloadStates.ts":
/*!*******************************************!*\
  !*** ./src/ts/download/DownloadStates.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   downloadStates: () => (/* binding */ downloadStates)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Store__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Store */ "./src/ts/Store.ts");


// 下载状态列表
class DownloadStates {
    constructor() {
        this.bindEvents();
    }
    states = [];
    bindEvents() {
        // 初始化下载状态
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.crawlFinish, () => {
            this.init();
        });
    }
    // 创建新的状态列表
    init() {
        this.states = new Array(_Store__WEBPACK_IMPORTED_MODULE_1__.store.result.length).fill(-1);
    }
    // 统计下载完成的数量
    downloadedCount() {
        let count = 0;
        const length = this.states.length;
        for (let i = 0; i < length; i++) {
            if (this.states[i] === 1) {
                count++;
            }
        }
        return count;
    }
    // 接受传入的状态数据
    // 目前只有在恢复下载的时候使用
    replace(states) {
        this.states = states;
    }
    // 恢复之前的下载任务
    // 这会把之前的“下载中”标记复位到“未开始下载”，以便再次下载
    resume() {
        const length = this.states.length;
        for (let i = 0; i < length; i++) {
            if (this.states[i] === 0) {
                this.setState(i, -1);
            }
        }
    }
    // 获取第一个“未开始下载”标记的索引
    getFirstDownloadItem() {
        const length = this.states.length;
        for (let i = 0; i < length; i++) {
            if (this.states[i] === -1) {
                this.setState(i, 0);
                return i;
            }
        }
        return undefined;
    }
    // 设置已下载列表中的标记
    setState(index, value) {
        this.states[index] = value;
    }
    clear() {
        this.states = [];
    }
}
const downloadStates = new DownloadStates();



/***/ }),

/***/ "./src/ts/download/GetTotalDownload.ts":
/*!*********************************************!*\
  !*** ./src/ts/download/GetTotalDownload.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getTotalDownload: () => (/* binding */ getTotalDownload)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_3__);




class GetTotalDownload {
    constructor() {
        this.bindEvents();
    }
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.totalDownloadHistory, () => {
            this.getHistory30Day();
        });
    }
    /**
     * 向后台脚本发送消息，并等待其返回响应。
     *
     * 后台脚本是 MV3 的 Service Worker，可能已经被浏览器回收。当它被回收后，
     * 第一次发送消息时它需要重新启动，此时可能拿不到响应（响应为 undefined/null，
     * 或者 sendMessage 抛出错误）。等待片刻后重试即可成功，
     * 所以这里在拿到响应之前会按指定次数自动重试。
     */
    async sendMessageWithRetry(msg, maxRetry) {
        try {
            const response = (await webextension_polyfill__WEBPACK_IMPORTED_MODULE_3___default().runtime.sendMessage({
                msg,
            }));
            // 后台脚本未就绪时，响应可能是 undefined 或 null
            if (response !== undefined && response !== null) {
                return response;
            }
        }
        catch (error) {
            // 后台脚本未就绪时 sendMessage 可能会抛出错误（例如没有接收端），等待片刻后重试
        }
        if (maxRetry > 0) {
            // 等待后台脚本完成启动，然后再次发送消息
            await new Promise((resolve) => window.setTimeout(resolve, 500));
            return this.sendMessageWithRetry(msg, maxRetry - 1);
        }
        // 重试次数已用尽，以 undefined 告知调用方
        return undefined;
    }
    async getToday() {
        const response = await this.sendMessageWithRetry('getTotalDownload', 2);
        return response?.total || -1;
    }
    async getHistory30Day() {
        const response = await this.sendMessageWithRetry('getTotalDownloadHistory30', 2);
        // 多次重试后仍然没有获取到数据。可能的情况：
        // - 后台脚本之前被回收了，现在重试数次之后仍然没能获取到数据
        // - 用户在安装这个扩展后从来没有下载过文件，没有记录，此时 response 是 undefined
        if (!response) {
            console.log('getTotalDownloadHistory30 response:', response);
            _MsgBox__WEBPACK_IMPORTED_MODULE_2__.msgBox.warning(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_没有数据可供使用'));
            return;
        }
        // response.history 例如：
        // [{date: '2025-08-03', bytes: 18431824}]
        if (response.history.length === 0) {
            _MsgBox__WEBPACK_IMPORTED_MODULE_2__.msgBox.warning(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_没有数据可供使用'));
            return;
        }
        const array = [];
        response.history.forEach(({ date, bytes }) => {
            // 选择显示单位
            let size = '';
            const MiB = bytes / 1024 / 1024;
            const GiB = MiB / 1024;
            if (GiB < 1) {
                size = `${MiB.toFixed(2)} MiB`;
            }
            else {
                size = `${GiB.toFixed(2)} GiB`;
            }
            array.push(`<p><span>${date}</span> <span>${size}</span></p>`);
        });
        // 显示历史记录
        const html = `<div id="downloadTotal30Day">
    <style>
      #downloadTotal30Day span{width:30%;display: inline-block;}
    </style>
    ${array.join('')}
    </div>`;
        _MsgBox__WEBPACK_IMPORTED_MODULE_2__.msgBox.show(html, {
            title: _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_最近30天内的下载记录'),
        });
    }
}
const getTotalDownload = new GetTotalDownload();



/***/ }),

/***/ "./src/ts/download/Resume.ts":
/*!***********************************!*\
  !*** ./src/ts/download/Resume.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Log */ "./src/ts/Log.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Store */ "./src/ts/Store.ts");
/* harmony import */ var _States__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../States */ "./src/ts/States.ts");
/* harmony import */ var _DownloadStates__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./DownloadStates */ "./src/ts/download/DownloadStates.ts");
/* harmony import */ var _utils_IndexedDB__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../utils/IndexedDB */ "./src/ts/utils/IndexedDB.ts");
/* harmony import */ var _Toast__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Toast */ "./src/ts/Toast.ts");








// 断点续传。恢复未完成的下载
class Resume {
    constructor() {
        this.IDB = new _utils_IndexedDB__WEBPACK_IMPORTED_MODULE_6__.IndexedDB();
        this.init();
    }
    IDB;
    DBName = 'PFD';
    DBVer = 1;
    dataName = 'taskData'; // 下载任务数据的表名
    statesName = 'taskStates'; // 下载状态列表的表名
    putStatesTime = 1000; // 每隔指定时间存储一次最新的下载状态
    needPutStates = false; // 指示是否需要更新存储的下载状态
    // 本模块所操作的下载数据的 id
    // 使用抓取完成时的时间戳作为当前下载任务的 id
    taskId;
    async init() {
        await this.initDB();
        this.bindEvents();
        if (_States__WEBPACK_IMPORTED_MODULE_4__.states.settingInitialized) {
            this.restoreData();
        }
        this.regularPutStates();
        this.clearExired();
    }
    // 初始化数据库，获取数据库对象
    async initDB() {
        // 在升级事件里创建表和索引
        const onUpdate = (db) => {
            if (!db.objectStoreNames.contains(this.dataName)) {
                const dataStore = db.createObjectStore(this.dataName, {
                    keyPath: 'id',
                });
                dataStore.createIndex('id', 'id', { unique: true });
                dataStore.createIndex('url', 'url', { unique: true });
            }
            if (!db.objectStoreNames.contains(this.statesName)) {
                const statesStore = db.createObjectStore(this.statesName, {
                    keyPath: 'id',
                });
                statesStore.createIndex('id', 'id', { unique: true });
            }
        };
        // 打开数据库
        return new Promise(async (resolve, reject) => {
            resolve(await this.IDB.open(this.DBName, this.DBVer, onUpdate));
        });
    }
    // 恢复未完成任务的数据
    async restoreData() {
        // 如果下载器在抓取或者在下载，则不恢复数据
        if (_States__WEBPACK_IMPORTED_MODULE_4__.states.busy) {
            return;
        }
        // 恢复抓取结果
        const url = this.getURL();
        const taskData = (await this.IDB.get(this.dataName, url, 'url'));
        if (taskData === null) {
            return;
        }
        _Log__WEBPACK_IMPORTED_MODULE_1__.log.warning(_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_正在恢复抓取结果'));
        _Store__WEBPACK_IMPORTED_MODULE_3__.store.result = taskData.data;
        _Store__WEBPACK_IMPORTED_MODULE_3__.store.date = taskData.date;
        this.taskId = taskData.id;
        // 恢复下载状态
        const taskStates = (await this.IDB.get(this.statesName, this.taskId, 'id'));
        if (taskStates) {
            _DownloadStates__WEBPACK_IMPORTED_MODULE_5__.downloadStates.replace(taskStates.states);
        }
        // 恢复完成
        _Log__WEBPACK_IMPORTED_MODULE_1__.log.success(_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_已恢复抓取结果'));
        _Log__WEBPACK_IMPORTED_MODULE_1__.log.log('');
        _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('resume');
    }
    bindEvents() {
        // 抓取完成时，保存这次任务的数据
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.crawlFinish, async () => {
            this.saveData();
        });
        // 当有文件下载完成或者跳过下载时，更新下载状态
        const saveEv = [_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadSuccess, _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.skipDownload];
        saveEv.forEach((val) => {
            window.addEventListener(val, () => {
                this.needPutStates = true;
            });
        });
        // 任务下载完毕时，以及停止任务时，清除这次任务的数据
        const clearDataEv = [_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadComplete, _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStop];
        for (const ev of clearDataEv) {
            window.addEventListener(ev, async () => {
                this.clearData();
            });
        }
        // 切换页面时，重新检查恢复数据
        const restoreEvt = [_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.pageSwitch, _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingInitialized];
        restoreEvt.forEach((evt) => {
            window.addEventListener(evt, () => {
                this.restoreData();
            });
        });
        // 清空已保存的抓取结果
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.clearSavedCrawl, () => {
            this.clearSavedCrawl();
        });
    }
    // 存储抓取结果
    async saveData() {
        if (_Store__WEBPACK_IMPORTED_MODULE_3__.store.result.length === 0) {
            return;
        }
        this.taskId = _Store__WEBPACK_IMPORTED_MODULE_3__.store.date.getTime();
        const url = this.getURL();
        // 首先检查这个网址下是否已经存在数据，如果有数据，则清除之前的数据，保持每个网址只有一份数据
        const taskData = (await this.IDB.get(this.dataName, url, 'url'));
        if (taskData) {
            await this.IDB.delete(this.dataName, taskData.id);
            await this.IDB.delete(this.statesName, taskData.id);
        }
        // 如果此时本次任务已经完成，就不进行保存了
        if (_DownloadStates__WEBPACK_IMPORTED_MODULE_5__.downloadStates.downloadedCount() === _Store__WEBPACK_IMPORTED_MODULE_3__.store.result.length) {
            return;
        }
        // 保存本次任务的数据
        _Log__WEBPACK_IMPORTED_MODULE_1__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_正在保存抓取结果'));
        const resultData = {
            id: this.taskId,
            url: url,
            data: _Store__WEBPACK_IMPORTED_MODULE_3__.store.result,
            date: _Store__WEBPACK_IMPORTED_MODULE_3__.store.date,
        };
        try {
            await this.IDB.add(this.dataName, resultData);
        }
        catch (error) {
            // 当存储失败时
            console.error(error);
            if (error.target && error.target.error && error.target.error.message) {
                const msg = error.target.error.message;
                _Log__WEBPACK_IMPORTED_MODULE_1__.log.error('IndexedDB: ' + msg);
            }
        }
        // 保存 states 数据
        const statesData = {
            id: this.taskId,
            states: _DownloadStates__WEBPACK_IMPORTED_MODULE_5__.downloadStates.states,
        };
        this.IDB.add(this.statesName, statesData);
        _Log__WEBPACK_IMPORTED_MODULE_1__.log.success(_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_已保存抓取结果'));
        _Log__WEBPACK_IMPORTED_MODULE_1__.log.log('');
    }
    // 定时 put 下载状态
    async regularPutStates() {
        window.setInterval(() => {
            if (this.needPutStates) {
                const statesData = {
                    id: this.taskId,
                    states: _DownloadStates__WEBPACK_IMPORTED_MODULE_5__.downloadStates.states,
                };
                this.needPutStates = false;
                // 如果此时本次任务已经完成，就不进行保存了
                if (_DownloadStates__WEBPACK_IMPORTED_MODULE_5__.downloadStates.downloadedCount() === _Store__WEBPACK_IMPORTED_MODULE_3__.store.result.length) {
                    return;
                }
                this.IDB.put(this.statesName, statesData);
            }
        }, this.putStatesTime);
    }
    async clearData() {
        if (!this.taskId) {
            return;
        }
        // 下载完成时，清除这次任务储存的数据，需要使用保存的 taskId，而不是 URL
        // 因为用户在下载时可能切换了页面 URL，如果使用 URL 就会导致差找不到对应的数据
        const taskData = (await this.IDB.get(this.dataName, this.taskId, 'id'));
        if (!taskData) {
            return;
        }
        this.IDB.delete(this.dataName, this.taskId);
        this.IDB.delete(this.statesName, this.taskId);
    }
    // 清除过期的数据
    async clearExired() {
        // 数据的过期时间，设置为 31 天。31*24*60*60*1000
        const expiryTime = 2678400000;
        // 每隔一天检查一次数据是否过期
        const nowTime = new Date().getTime();
        let lastCheckTime = 0;
        const storeName = 'lastCheckExired';
        const data = localStorage.getItem(storeName);
        if (data === null) {
            localStorage.setItem(storeName, lastCheckTime.toString());
        }
        else {
            lastCheckTime = Number.parseInt(data);
        }
        if (nowTime - lastCheckTime < 86400000) {
            return;
        }
        localStorage.setItem(storeName, nowTime.toString());
        // 检查数据是否过期
        const callback = (item) => {
            if (item) {
                const data = item.value;
                if (nowTime - data.date.getTime() > expiryTime) {
                    this.IDB.delete(this.dataName, data.url);
                    this.IDB.delete(this.statesName, data.id);
                }
                item.continue();
            }
        };
        this.IDB.openCursor(this.dataName, callback);
    }
    // 清空已保存的抓取结果
    async clearSavedCrawl() {
        await Promise.all([
            this.IDB.clear(this.dataName),
            this.IDB.clear(this.statesName),
        ]);
        _Toast__WEBPACK_IMPORTED_MODULE_7__.toast.success(_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_数据清除完毕'));
    }
    // 处理本页面的 url
    getURL() {
        return window.location.href.split('#')[0];
    }
}
new Resume();


/***/ }),

/***/ "./src/ts/download/SaveFanCard.ts":
/*!****************************************!*\
  !*** ./src/ts/download/SaveFanCard.ts ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   saveFanCard: () => (/* binding */ saveFanCard)
/* harmony export */ });
/* harmony import */ var _API__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../API */ "./src/ts/API.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Log__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Log */ "./src/ts/Log.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Config */ "./src/ts/Config.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_7__);








// 保存粉丝卡
// 生成粉丝卡的代码是从 Fanbox 的代码里逆向出来的。因为粉丝卡是动态生成的，需要在一张静态的背景图片上绘制文字，为了保持生成的效果与 Fanbox 完全一致，需要逆向代码（当然我也可以偷懒了😄）
class SaveFanCard {
    displayName = true; // 是否显示用户名
    busy = false; // 是否正在保存粉丝卡
    errorCount = 0;
    async save(scope) {
        if (this.busy) {
            const msg = _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_正在保存粉丝卡请稍后再试');
            _MsgBox__WEBPACK_IMPORTED_MODULE_3__.msgBox.error(msg);
            return;
        }
        this.busy = true;
        this.displayName = window.confirm(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_你想在粉丝卡上显示你的用户名吗'));
        this.loadMaskURL();
        let createIds = [];
        if (scope === 'all') {
            const allPlan = await _API__WEBPACK_IMPORTED_MODULE_0__.API.getAllSupportingPlan();
            if (Array.isArray(allPlan.body.plans) && allPlan.body.plans.length > 0) {
                createIds = allPlan.body.plans.map((plan) => plan.creatorId);
            }
            else {
                const msg = _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_你没有赞助任何创作者所以无法生成粉丝卡');
                _Log__WEBPACK_IMPORTED_MODULE_2__.log.error(msg);
                _MsgBox__WEBPACK_IMPORTED_MODULE_3__.msgBox.error(msg);
                return;
            }
        }
        else {
            const createId = _API__WEBPACK_IMPORTED_MODULE_0__.API.getCreatorId(window.location.href);
            createIds.push(createId);
        }
        const total = createIds.length;
        let no = 0;
        _Log__WEBPACK_IMPORTED_MODULE_2__.log.success(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_开始保存粉丝卡'));
        _Log__WEBPACK_IMPORTED_MODULE_2__.log.log(`${no} / ${total}`, 'saveFanCard');
        for (const createId of createIds) {
            const data = await this.getFanCardData(createId);
            if (data) {
                if (!data.backgroundURL) {
                    _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_没有获取到背景图片的URL');
                }
                await this.generateSupporterCard(data.backgroundURL, data.title, data.fee, data.creatorName, data.yourName, data.sinceDate);
                _Log__WEBPACK_IMPORTED_MODULE_2__.log.log(_Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_已保存该创作者的粉丝卡') + ': ' + data.creatorName);
            }
            no++;
            _Log__WEBPACK_IMPORTED_MODULE_2__.log.log(`${no} / ${total}`, 'saveFanCard');
            if (no < total) {
                await _utils_Utils__WEBPACK_IMPORTED_MODULE_4__.Utils.sleep(1000);
            }
        }
        // 如果全都出错了，则不显示保存完毕的消息
        if (this.errorCount < total) {
            const msg = _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_粉丝卡保存完毕');
            _Log__WEBPACK_IMPORTED_MODULE_2__.log.success(msg);
            _MsgBox__WEBPACK_IMPORTED_MODULE_3__.msgBox.success(msg);
        }
        // 添加一行空的日志，单纯起到添加间隔的作用
        _Log__WEBPACK_IMPORTED_MODULE_2__.log.log('');
        // 重置一些状态
        this.busy = false;
        this.errorCount = 0;
    }
    async getFanCardData(createId) {
        let supportInfo = null;
        try {
            supportInfo = await _API__WEBPACK_IMPORTED_MODULE_0__.API.getSupportingPlanForOneCreator(createId);
        }
        catch (error) {
            this.errorCount++;
            // 如果你没有赞助这个创作者，会返回 404 状态码
            let msg = _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_你不是xx的赞助者无法生成粉丝卡', createId);
            if (error?.status !== 404) {
                msg = _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl('_获取你对xx的赞助计划时出现错误', createId);
            }
            _Log__WEBPACK_IMPORTED_MODULE_2__.log.error(msg);
            _MsgBox__WEBPACK_IMPORTED_MODULE_3__.msgBox.error(msg);
            return null;
        }
        return {
            ...supportInfo.body.plan,
            creatorName: supportInfo.body.plan.user.name,
            yourName: supportInfo.body.supportTransactions[0].supporter.name,
            // coverImageUrl 可能为 null，这是因为创作者没有为该赞助等级设置图片
            backgroundURL: supportInfo.body.plan.coverImageUrl ||
                supportInfo.body.supporterCardImageUrl,
            sinceDate: supportInfo.body.supportStartDatetime,
        };
    }
    // 在需要时加载遮罩图片（蒙版）
    loadMaskURL() {
        if (!this.config.assets.cardMask) {
            this.config.assets.cardMask = webextension_polyfill__WEBPACK_IMPORTED_MODULE_7___default().runtime.getURL('images/cardMask.png');
        }
    }
    config = {
        canvasWidth: 1280,
        canvasHeight: 800,
        fontFamily: 'Arial, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen, Ubuntu, Cantarell, Droid Sans, Helvetica Neue, Hiragino Kaku Gothic ProN, Meiryo, sans-serif',
        assets: {
            cardMask: '',
            logoDark: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASQAAAAoCAYAAABXTIcjAAAPPUlEQVR4Xu1d7bXbNhIFpALWrmDtCiKTBcSpIEkFa1cQuwI7FcRbQeIK1qlgXwoQ87aCOBXELoDEntEB34EozNwLENJ7yrH+igTxNRd3LgYD7778vvTAlx742/TAbrd7tN1uvw0hPPHeP08bFkK49d5/HMfx19vb248PsdG+7/tQWrEQwkdpWAjhZpomadwtWwb6Xgjhx2EY3qbl9X3/i3Pun9Y3xnF8iTq567qfvfdPtHJCCP8bhuFV+n/XdTfe+6+tb+/3ez//33XdO+/9D6g/0nesZ5nvO+fe7/f7F+ib6f+73W633W5/KnlHe3a/339jlRPH71/Mt0IIL4dhkPGmfrvd7vl2u/0vengcx29ub29vtOdQObn30TtGnaQen5xzN+M4/lZiP0b9n2w2mzfee3YeyLd/tPpEvtV13Svv/bfA9lqV87IKkDKVux3H8TVqnLxXA0hd173w3v9sdUoI4fUwDO+MARMD/B2UcWIMDCCk4NL3/XfOuf+sNZD5fdRf8lypEcs7K4zppGkIXLuu+8NaCBYFFoFrQTvMcne73ZPtdvuHNm6NAWn5GQoctLr1ff9DCOGt9/4RmnfL/0MI76ZpEkARgDz5oX6JL/y63+9l3qu/ruv+suoXQvhtGIbnrQDpUBFp3DAMr62KIQPLMaQIZNJh/9DKFtY2DMNTY9Bk1VVX6RDCn8MwnLCnUkCKlPkvNDEYECEngxvH8Slih8v6FBgyaoqzAIltw/wRNI617QghfJqmSfopa3hxjqnewpkBabaft8Mw/Ag7PHkgsn6WFWlFC6EQBpntm77vPzjnEEtS5yBDKOb+bQpIEZR+GYbhpQEMpouoAVLXdbICvLEGS6PlAhKbzUZWaXUF0QCiFJCkfl3Xia/+lVXXEMK/l+5hjbFpQIom9aUAiZmMy7qWAGxJO9AiYC2WlwCkaD8nkoU2lo3AaC5eBSWmjzW7jUAvLvWRnpW2KZ3DzQEJdWotQ4rMQ4Q4lSVpWgoyCsuoKwEJ6kgzRbWAgwHhGv1IvslMMgRq8/8WQyrRjxKWROtIhe24sfSuhwBI0gfjOD5DuhI5N9ghnJ9T+wfZgcZsGYacLhRnAaTYqVkKVwtIkXkwLOnxknoiDcNaOdFASL2WBsnqSEh7YagyWvW1GVloyObEBoAkut2u0DJoHam0HRb7eiiAJGK3BZxxQ8LUQwv7++5xbT6R/fz9fr8X9+7uhxakJRk4GyA557JC1xpAYljSUtwmOvLzfr9XXbkaQGJ1JOSa9H0PjRmVcZ+AxPbDso4lOhIxvkfFA9fiXjWktKIAOE0XqBaMonfzcZomYWgnehJhC0c2XyOVMID0fhzHu23YzWYjvqDsepnb8BpLWgNIDEtaTmYCoU2fnRiErKjbdZ2ERqA+OllRFqsL0tuyQjwzIUsN2SpTY0gsU8yVzQJtaTsssGvNkJZuubgv0X6E6aMwlmyYQkl7JYwlhufIgitxSWg+HoZC27Fmvp2OW41UAgEpt6JE5PuA4nOcczkKh4zMBAjGJ50FSOLZz+M4PrF2XmoBCQFhHHi1rczg1+pH8m2mfBS7g4DPiskSY3HOPTKMxATr+dtMO5b11Np1bkBK6iybLLLxoQKEBgrMvHLOybz+Lg3DiTYrMUXmxtDMkrQda7TQpnhBSCUnoTpVgBQntBm3oRncWoYk5RKDctAgkPBn0fd58tQCElodYv8cYi9yhk2+T4u/y28whrwWkIDL+V4ASdtOZnYhWWDN9G9Wo7oUIEWmb8bWGbvNZjxP9ExUURzZxNxXmrCO5uXMQIn5lSUD1YAUO9WMYlairlcxJBYMx3F8vNlsfjcC8iA7Ytooz+RcFoKdCTVWY6eYiG/WrckBHjFhZLfHjG62GBLSj4QBRIakrdi3+/3+GWJhTDuWZWgxSZcEJFRvxXaYoFsUACpHS9ButcxNNSwFsSTxjJxzUlcr7i/rHawCJLQLdC5AIlmShOdbsQ9UvEctQ4pgBnUkAc4aAbE2/qjE1VkDSEg/krKlLtaxD61vUoBBhq0BWm436SEBUq7vGXZDhgysCktBLEl2CS3biy5lViq5WkBiGIi1urLsYg0gEa6lykJQqP0a/Yh1ddYAEmJ4wiqJMYQ6Ui0g5bbWLwlIyKhzwEIQAGqTgw0bsMI5CJakmp8llawCJGSsOWGuhYY0t5QxeKVX6DgX1EbNZWN0Ak1nIwy16vxaKbNYCUiqOx8PMR9ik/q+V48EMTrSCkA6OXJzSUDq+17dujeOMaEzgfS8RnZIaFHwfKlie6ZUUg1ISCOIDTrRIFBHMEJziduR6xSWHa3RkFitK8d0GCMracN9aEhgnO8MBwA+1JGIvvqsRfcv59olACnJsmDJCdmD4oTtmAfM03nALLTWgsTEBNaQgWpAYs7R5DQAolMpbWduLNOxi46hV5G1gIQYQKzXidEhrWCtfsS6bCEEiT8z8+ZM0/R+ebAXgUTKnJFrh3Qk5lve+2yalUzMWtPASBHPvfd3qXlCCDt0Ij9lj+dktMj909j7AtTgyYklKKGFtBiQYjzDTyjvinZWqzUgoQlZ2iHL5xnAA0cn4EnpzNETMzPBWv2IBSRVBEj+qBFf03cILWVtHqOnVlqRNFauNUNi+i99RsBomqbnuU0OZp6XuNho0WMAqYIlQTLAANIhGVvScSrVXHRuNkamNSCxLCbWDeZtaQ1IMcGVmQhtOZHQkZHa82ulKy5jUAogmeEgKetBAity4ZGhCtgDNnBnJPcJSLKAT9MkwYxaXiKYiA6djSxlN6jvo+3RLAmxIykPAhIzKZfPWC7FOQCJFbcZkbQ1ICGDiyvREXijPmIGFo0bMmT0/vx/DpCs+ufmBnheDR5lmF4EJDN+ZwbI+wKk6Nq9HcdR3N9rAyRK3JY2DsPwGM2rswCSRR2RsTGovFjpJdALJkSLhg+TdLUGJCnP2kmK9boLQkMA1kI/YgwZTRwNkAigO2GpKH8USABnMof5XbCbd1gQ7guQ5r6MwPRyeWKeHa/7YEiIzTNeU/pMc0BC7kRrQGJ84UWn0DsRrDuIJgISEFO9DWkqLfQjdoIzoLRcfNB4GDnT1ahesNtDARIQzw8bC/cNSAkwncgdBNCbmTszCy10tRA5YOq0sD0zq2tzlw2BUWQLq4+OzI1k0htk3EnYKek7a0XtCGpyqNHUkWZQIwy6+vzagllCTaIGkBD41ojglmEgo0gOWps51cUNPkNO7c9y08cRAwAXRiTM8+g8GmqnvHdpUduKpdLmDsKIJgwp7g68QFnuWgMSMt7aTmkNSMgNi5PpkNAOAWAL/ejMDMk8/JnbxkfGZmXXRO8udvTU1MKiL1q3xdSksM3VOy6iorugG1+OkrShdpYCElo4og2okfJMfXL2h3JdVQNSTB8h1yB9YG4bmSvXymWrYUcJJaZZEgIIKRO5bAwQz9vP4MiImUyOYTQJu4QMqWTFjSBnshBN/2KCbLU+RoaxACSVqcarvdQrsloB0tz/5O7rEUsibIeWI5h5bZ2Lq2FHCftTQzkYQDpK0CaBcqU3XKSGQnQqFRhJaC2mfSLqmEyconvZtI+iCSBuyTRN74BAXxy2oNUHGXLpisu4pmL0zrnsnWve+6O7+Jb11owDtSMFEgb4tP5qDUixv8zD10tXlTg/BuN8WGJgLbTM0SawOKopeiEgIWGrZFVmmAL7PSL5058gQ56Zt/gMgGSKiDEO5a11+h3dPVcyFsiQawCJdANKqnn3bG0Ww0yMFwo6zdbvTIAE50SaLwv1L3KHEnbM3FEol6Zmc6GjMBthwig7pca+rxKQEDuSDpEgM3QxJOOSIGbDumwIACJ7EB1D1RaY1BKstaP61AASkaGArV7uuSw7RO3IABKTU+jk+2cCJHOzY6lBMZopM0fQcR1pvBazx7CjuEEgYr51Q1CWEFwrIJmnnmeWRYAJZElEGZSGxLBD55wcM9FuAG2mH0ldkCGXAhIj3K9BIy2wDrVD2dWDeaoyLuOJ7oG+ja66QgCzfB/lmIp1hgna0B2FsZysoE2wo0MgK2pbnF8nNxNdHSAhdpQ2lHzWvAOrJSAxZRlG20w/OgcgMSLtGkCK43oyVggUFECCCcouBEjF6USQBqv1UyJBwPijWMZJ4kCGHc3aLPNsLqbu6gCJiAw9WiFQlDQKNGRAhNllk0FmVg3NaFvqR+cAJLRyrgWj6Eac7CLVABJpLEdVbu2yMXOhJog09pOcSPh+ufvddd0btHkQG51d/JCrt9xFRZpXjiVdFSChyZdzM1AnatQxWVGa7LKxIKAZLqMNlBh9TV9a5aNNhpK6lbBE1A5NJ0THVc7FkJ49e/b1ZrN5Zbjmd5/OjTlq76LeNyEESScrP4l9UsMa0vcU8GWuoz/aIa9xMa8KkFDsQy7OhVwNVb+7JUNase3cVD9iwZER/WNZzA00MMIcgUROR0IGagASdSh0NtQahrQGhNde7177bU33YhhdLmiXCFWQCPM79/BqAAlNvEhVtZQnMCeRFgHdEpCi26ZGC5cwg9oJN7/H9CcLSKRWl71aPW1HDZtF7dDaUJrL5x4ASQ1yRG1eMzdq2ZEmfTDaYuqaXg0gIXZk3WTAUEfjHqxmLlsEpGJBtbV+1JohEfoRxfDIcTpadJBxgswTdEzSJQFJyxpZCt4VwKRpR1AIB8BvZuNIr6W6CkBa63ZFIEBRsdnUJK0ZEmN0Gf3C3AmsmHhNt/0J/YjaIawZ5zWAhN4ldBV4/KZibCQJvmSNPDqUmysHubgl346xezvlSi4UZmPedkIsWBL3dNCfrgKQmAYh0beUOs6D2RqQKnQkil2UTL6WDIkBETb6nlw4js4hIlBBbiejcUi9LsSQaDCKYyhCszD4r0rHf/G8+l3GHUcMHo1RlFsOCdwePCCRE97MKjgPHkrklrvRtDUgVehIFLsonZDMJEHGLN9kGB9Tzlz/0q1i1A70bUasvRAgyZnRtzXnRBntTZsfKHUuwX7ZG6ChdioxTA8ekBh2xB6UrSnrTIBE60ho9SkFotaiNmMMbJxWBGuYOyod77WAxCx45wAkAQLJVS/b8jFjRjZ1LTu+0g+bzUbmFcWWRKeSmKRcdsrEO2B2IqkDvSTT+ujZBv8dnpPJ55xDsRifGP/92vtDXEc5QQLaIV2xylCuvZ+urf5yhGez2byQsfXey/jO58nmZHEfpmm6ufQcJ+eb+z8OR7gT9SZ7mwAAAABJRU5ErkJggg==',
            logoLight: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASQAAAAoCAYAAABXTIcjAAAOXUlEQVR4Xu1d7bEltRGVIsBEYIgAiMBLBIYIYCPAROAlAkMEZiMAR2CIAIjASwRABHKdKWlqrkbd5+hj7nuX2qna2h9v7ow+uo9OH7V6Ynh7vR2BtyPwpxmBlNJfQgh/DyG8F0J4UXXs5xDCmxDCf2KM+P/ZXTGllAZahc7g3w+5c+iodAnv+yrG+Or4sJTStyGEv5IXvGSDnFL6d54o61G/xBj/Ub0bffyb9+4YYyx/Tyl9HUL4gg3G8TfevSkl+v4QwusY4+fsnVW/Pgwh/KvnN9a9McaPSR8wf5+J78I84n7pSinB6f4r3PxxjBFj2byE55x+L/zGeh3a8Xv2nx9jjLL/OO0HAP0zhKDaAdoAXzPHBO9KKcEfAHDeteo5L0cBqW4cBvRL1rncQQaALUDCIANMvAvvBxhYBgcH/Ik84+QMCiBUgPRJCOG7WQcpvxcAHLd2OXGeB9WRaVcYuKaU/kcWguM7usC1AxTc56aU4NBop3WtBKT6HRI4OLaNBRCLONhR7wWfgc8BIE+XMC74DRgX7N68Ukq/kfYBmF+sAqTSkK9jjF+ShnUDUnYgDNg7zrPfxBjfdyaNrdK/xhhhlDfXACDBKDD47KIgIhoD3vM+Y4eNft0FkDr6UJrozuNEP2A/GKem42Ub82zzSkAq3XoVY/yKGc7x75n1q6zIejQIBfpngdL3AksybTClpBCKbXxXAxI6/G2M8aUDDKOAhBUAlNS7mrQ8x9VY/bwVpAkQvYCUDRsT/AFp6zd1eDjobE0gZUbdwSzYo4LHkERjrN8hA2xnP9xFgLDRewASxuEUITi+hKhhFozK401QEsfYbHdKCSF1rWcdu7Xb8BWA5A6qEII0O5ZBBbqVx5KatFxwCtOpBwFJ0ZE2iup5e0pJAeGuEKe8TzQyCka4gQASY6atd1D2ONiPHzy965kAErr2EdOVRNuQ5u9wkzk+gh80ma3IkPf5vgqQ0MfmKjcKSJl5KA76bk09BQ3DdABhIk4OmVKSdCRBe1Gosuy8FdW/V8gG3Q76Xc8lg+wAsHqhxVOHbGWMGHAqemjPeB/vtSIFxV4+jTHCZvcrb0h5Gxo3ZOBKQGoKXZOAhJCLsaQbcVsw2D9ijGYoNwhIqo7khiYpJcWZ5fDm3oCUWa2ip9XOI+tIwvzWz/ZCi+cCSOaCnhdmFgKNghF+B/8CQzvpSYIv3Pj8iFSiANJr6EKHHgIpEbeybfjmoM4AksiSboxZQGg3ZhcmoRmypJQwsWyMTitKBRpMbxvSj/I4KiueZNgW01OZovESCWgHAMkEuwtCtpuwPIcvGHcwfWYblh7aM2+/ZIDBAokNG/bOMhXNHWtxrPd5G5FKFEBqbcOjg6Bmbn5OCKFF4ZiTMYBg27MY1G0yhfj1D0wU2XmheUAthxSAEO30VmvF8OTQpnZ60bjc3B2GViQnC84CO7KcxAXr8m6xH3VTLWdfzZCaOmFmDhCRPYCwQEHR5GDXnxzTcPI7kVPENoY2lmTtWAsL7W7TglRy6uMQIOUVVgGGFphNAVJ+N5uUzVEF4Y/uaEwwJGWr0xS2hdUFQzGkH3UwpFlA8kJOMO+SVdzCNroL2dGP+vnW5sddACm3m9mHtbnD8nnweFMUF3yijFXzGYJdbmAmLBRNMjAMSHlQGXu4CpAUMHw3J0KecovyiFN2JPbRCtmUNnorkbJTJ4U1LW8XDGZnmowJGc9nOhry1XCPtWL/HGP8iL1b7Ef9mGZO0tUhWxWOMwbc8h1ls4QlgCo6LJpqLggCS/oUDI1k5zcBdxaQ2C7QJYAksiSApbetTtnRDCDl3yo60mlXUHzvsH7UwSyGGZKgH5XjJt6xj+bYdDq2hWmtrPx7MiQGSK28J2WXWUkZUBa7GfbOfM8kA48MSAoD8RZYiV2MhmwiaJosREi1H9aP7gRIrtFDdxM0PqojDTIkDMFpa/3ODImFbCdgSSkxAiAtUiklKW2A5Jcpi63lfyYZmAUkFrKdRKvZXbZqdWRakjUgsjNPAhIzOrSvxSIVsB3Wj+4ESJ5t4BDzlpuUUvKOBFEdaQKQ8PqbRenOgORt3VvHmNiZwB67Zlou06IU2275nyuVDAOSmGPSop1sIKRQqsOpWoMisSMxdDIzlQUGgFecjEh0MrkPhsbDQgaTvTFdJ4+bN897nwngUx1JGCs4gJXdf2Nr9wCkzE5QZcGTE6wdNuY77gHzajFnZMKdf/HkRMtUXNCcASTlHE0ra5oNqgxIKmBUoyKvIurzCbVlh4JPTifshEjU3AMOwZHxczBQVjcH43lzj/Ds3XGEci2ujqS8yymzUuesrdaQMPfH0iJghexE/s4eB7QyWfMTwr8me6/apGhatRm6C2k3IGVkBMKzQ31WDsZqQFJW+uOgdDGLmZAtAxqL+1tHT1go2gWqEwxJIUMj4uv+G2EbebaOESpAeGVFdp3qAoakjN/xHuRmvTCypBU77wEkBUxYTqC6Y1f6SO1WAaRSjK081D0Qehhd60zMUkBSWUxuF63bUlvQAkBCMhorhHZjSMKRkSn9aDLcrYeoBUgsHNhZjyCwMqdwHTWL596icAwfVzOkHkD6MSczWiVAKCCxs5ED7IZGKwKb7yIDCiD1DGq51zs9fwUgMUZR2kVF0gsASdnRuAEYQfjvYnlPwJC8OT7ZBumvWxWBhWwZkFj+zgaQT8iQAEJgLADHRwMkVdz+PcaI3ED3ugqQTOooOBtF5QrpWQLe8XZapGs1IGU2wnSkHSgFxjCtH13JkBhAtKoLppTc+lFEo6MMSZiDbUF4QkAqZgc7QVtuTsyr8/VEDEk5AF76R5n9FYA0UwQLDe8FJCUWPuKMvBOhhoPMEAQBcWcBgqZC43C2CqkGrjynnBss9woU3qqZ7pWo8BY4FZC8vKhtY+EZAJLpuALQu3WpGgut4jdT4XLDfmgVh9WARBFwJUMSyxvU40IHpWJgTA+hhpALpbs6UgE1waHpGCtAohi48pwGIDERf0QEnzmEXA5as9CZid8jFSORclAX8GcH0suw3yRGivN1b1F7pAyKa7+rAAm7A5+zKnd5ZV6mIQnOa/mU7NSzonbuM3MG3LbpQsL7pvWjixkSO/zZSgVhgq13jIH99rij54WG35CvxYwA0qndeRGF7sI2Om4yyS8AJLZwwEzMTHmxPS3/cwnBDCABhMAevle+NnKg9EsAaZAdlWbILEkACMqQRCDeJp8cGXGLyYmMZrtNNCh5xRWB18pApjqgU3OpB5C8HU/sJlsHsdG9JYB08ANl97VmScx3ZDlCsWtSNWCEHZXum3alAFJdoA3OzJLlTN9YFbIJWgvzT4klKRPHNCRRi8LXJqBzeBUWu9MWrEG4CJCYk8FurG+u3XyLr9FuqxxGDyBR4HOMZikgZZtg58HqTHJ2v6wvCn44ewLB8z+zRK8CSF0iM0MBYSCk9wnFn34lBbDcusWHlWxaQ8rGx0RE5KHgHu/0u7wCCvPAHLnJCrznCuI9a5b399EqhnWOl5oiUrflCkCiNnH8EIQwvhLzF3Zy0fdmxni2ZTaGzPdM23pIQBLYEQYEuSfsw5A0JFnIkBgAYPWDjuFpC7S0hOrxFzEkph+pzWvdZ9VoZ+NaAxLLSbLaeAUgMUZZl8BlAIa2UxsRjuvgOc2cPfF8JjYIoNd5XwhqEoJHBSR26nljWQKYUJYkPEPSkPLKwjQACI3WF0CX6UdXaEjiqjsDSM3EOgFYW0DCQp9WO68AJAYwNSApYKoUaGPfKET/m4K2UJp5a7O44XTaoHk4QBLYEQaz7FgpWaTuirIYkGj453jsMv3oIkBiq/0MGJXftmoEdTGk3HelQNk9Qja2sLYqQbBFzWVJIlDgGa3dULksjsikTv17REBimaE3nST1djDwbEWhIKKI2qKO1K2hjHq5wCy6NCRh5Rxt6vF3rfpaI4CkONalgCQCw0gSKdqNjG8wHNjufqWUUC6YbR7gfis8ZkB+s4sqaF47eSiNfChAGnEiMV72Ph64EpCY83hOS7WBHo8fGUvv+cImQ0/zrHtPjiL0w/rCiPK582M7loRsKSUkRoJNWqH58Z0jjPD4e9huASVEC15aA+srdihZqFfvCnaHmI8GSCz3oXVwU1kNTZa0OGQb3XZeqh+tDtlEek7TLNiZNqz89QHNCUBSwnnmpDMLDAPoqc+7s4c7f7fKBjG968R2sp0pet0eHj4MIAmGh/5bJU+UrFTr09/LGFKeoN6V2aTQE0a3NDGyR9cjLIuFBCejF+zCYki9tXxGGNLMFJkpHkKfZ97b6qfCjqxPSyna4s6sHgmQGDsya/UKX8DABFrfwVoNSIrT1Qa1LP+oPFg0apoWkUGW5aVIDE+cp7pUC2Mp3sFc1u6nYkhmDtBh/kbsiAGVpR0p7MgDfvY59b0Kx0MAkhgSMHGaUUfrW12rAUmJq2vDWaofXRCysd0iaYdwZJ4FYB2uFFBNwr0YEhZWVI2sD+WewEQIcRkAHf+O3L0PjWqVbH7dkjjihsdGCB4FkJSVjG3fd1HHw0q0GpB6dSSJXfRY3kpAEkFEyr4XNYe6DvYwQxLfV4b2HoAkg1FuO2wJ9vlB7/xX95vvFcNxl8ELiwaas+mDzx6QRIN3qwoeJk+mjlcB0oCOJLGLXoMUjYSGbGKYRZ9zGO8uvU/oh/tucfsdzbsakHBm9NXIOVFxJ9kyEVY6l7Ej9QvQinb68hEASWFHdAdH1DpwW61RLGVIuR098f9y/WgxQ6J9UfO0crsUJrvP0QJAUnZhrwAkAAFkhFIxo1m6Vl1o8jhgLlS2hGodAMBTdcrD4qDsREoHekWm9SaqHf4z3JfZFsvFAHWk8fujj0cu37J9rNG5UElxylEefZwerf35CA+ABHOLf+U8WSkWBwDCkam72rhob+H/WrvKYRGXdawAAAAASUVORK5CYII=',
        },
    };
    async loadImage(url) {
        // 粉丝卡的背景图是保存在 pixiv 上的，例如：
        // https://pixiv.pximg.net/c/1280x800_90_a2_g5/fanbox/public/images/plan/335879/cover/VyxOduCIButmyx17qGlmYOW4.jpeg
        // 为了避免跨域限制（会导致这个 img 无法绘制到 canvas 上），需要将其转换为 blob URL。
        // 对 chrome-extension:// 协议的本地资源也需要采用同样的方法，因为这种 URL 不能作为 img 的 src，会报错。
        if (url.startsWith('http') || url.startsWith('chrome-extension://')) {
            // const fetchOptions = url.startsWith('http') ? { credentials: 'same-origin' } : {}
            const res = await fetch(url, { credentials: 'same-origin' });
            const blob = await res.blob();
            url = URL.createObjectURL(blob);
        }
        return new Promise((resolve, reject) => {
            const img = document.createElement('img');
            img.onload = () => {
                if (url.startsWith('blob')) {
                    URL.revokeObjectURL(url);
                }
                return resolve(img);
            };
            img.onerror = (err) => reject(new Error(`Failed to load image: ${url}`));
            img.src = url;
        });
    }
    // 截断文本以适应 maxWidth，必要时添加省略号
    truncateText(ctx, text, fontSize, maxWidth) {
        ctx.font = `${fontSize}px ${this.config.fontFamily}`;
        if (ctx.measureText(text).width <= maxWidth) {
            return text;
        }
        let truncatedText = text;
        while (truncatedText.length > 1 &&
            ctx.measureText(truncatedText + '...').width > maxWidth) {
            truncatedText = truncatedText.slice(0, -1);
        }
        return truncatedText.length < text.length ? `${truncatedText}...` : text;
    }
    drawTextWithOutline(ctx, text, x, y, fontSize, textAlign, fontWeight = 'normal') {
        ctx.textAlign = textAlign;
        ctx.font = `${fontWeight} ${fontSize}px ${this.config.fontFamily}`;
        // 使用“multiply”混合模式，使文本看起来更柔和
        ctx.globalCompositeOperation = 'multiply';
        // 外阴影/描边
        ctx.lineJoin = 'round';
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#bbb';
        ctx.strokeText(text, x, y);
        // 内阴影/描边
        ctx.fillStyle = '#ddd';
        ctx.lineWidth = 4;
        ctx.strokeText(text, x + 2, y + 2);
        // 填充文本
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#fff';
        ctx.lineWidth = 0;
        ctx.fillText(text, x, y);
        return ctx.measureText(text).width;
    }
    drawCroppedBackgroundImage(ctx, image) {
        const canvasWidth = ctx.canvas.width;
        const canvasHeight = ctx.canvas.height;
        const imgWidth = image.width;
        const imgHeight = image.height;
        const canvasAspectRatio = canvasWidth / canvasHeight;
        const imgAspectRatio = imgWidth / imgHeight;
        let sourceX = 0, sourceY = 0, sourceWidth = imgWidth, sourceHeight = imgHeight;
        if (imgAspectRatio > canvasAspectRatio) {
            // 如果 Image 比 canvas 的宽高比更宽，裁剪两侧
            sourceWidth = imgHeight * canvasAspectRatio;
            sourceX = (imgWidth - sourceWidth) / 2;
        }
        else {
            // 如果 Image 比 canvas 的宽高比更高，裁剪顶部/底部
            sourceHeight = imgWidth / canvasAspectRatio;
            sourceY = (imgHeight - sourceHeight) / 2;
        }
        ctx.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, canvasWidth, canvasHeight);
    }
    drawAdaptiveLogo(ctx, logoLight, logoDark, x, y, width, height) {
        const imageData = ctx.getImageData(x, y, width, height);
        const data = imageData.data;
        let r = 0, g = 0, b = 0;
        // 为提高性能，对像素子集进行采样
        for (let i = 0; i + 3 < data.length; i += 16) {
            r += data[i];
            g += data[i + 1];
            b += data[i + 2];
        }
        const pixelCount = data.length / 16;
        const avgBrightness = (r / pixelCount + g / pixelCount + b / pixelCount) / 3;
        // 如果平均亮度高（浅色背景），则使用深色 Logo，否则使用浅色 Logo
        const useDarkLogo = avgBrightness > 210;
        ctx.drawImage(useDarkLogo ? logoDark : logoLight, x, y, width, height);
    }
    drawCanvasContent(canvas, cardMaskImage, logoLightImage, logoDarkImage, backgroundImage, planTitle, fee, name, since) {
        canvas.width = this.config.canvasWidth;
        canvas.height = this.config.canvasHeight;
        const ctx = canvas.getContext('2d');
        // 1. 绘制背景图片
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, this.config.canvasWidth, this.config.canvasHeight);
        this.drawCroppedBackgroundImage(ctx, backgroundImage);
        // 2. 绘制方案名称
        let rightEdge = this.config.canvasWidth - 96;
        let currentY = 96;
        const truncatedTitle = this.truncateText(ctx, planTitle, 32, rightEdge - this.config.canvasWidth / 3);
        this.drawTextWithOutline(ctx, truncatedTitle, rightEdge, currentY, 32, 'right', 'bold');
        // 3. 绘制方案金额
        currentY += 64;
        let currentX = rightEdge;
        currentX -=
            this.drawTextWithOutline(ctx, 'month', currentX, currentY, 40, 'right') +
                8;
        currentX -=
            this.drawTextWithOutline(ctx, '/', currentX, currentY, 40, 'right') + 8;
        currentX -=
            this.drawTextWithOutline(ctx, 'JPY', currentX, currentY, 40, 'right') + 16;
        this.drawTextWithOutline(ctx, new Intl.NumberFormat('ja-JP').format(fee), currentX, currentY, 56, 'right');
        // 4. 绘制开始支持的日期
        const leftEdge = 96;
        currentY = this.config.canvasHeight - 64;
        this.drawTextWithOutline(ctx, since, leftEdge, currentY, 48, 'left');
        this.drawTextWithOutline(ctx, 'SINCE', leftEdge, currentY - 56, 32, 'left');
        // 5. 绘制赞助者的用户名
        currentY -= 80;
        // 如果不显示用户名，则使用占位符
        const _name = this.displayName ? name : '＊＊＊＊';
        const truncatedUserName = this.truncateText(ctx, _name, 48, this.config.canvasWidth / 2 - leftEdge);
        this.drawTextWithOutline(ctx, truncatedUserName, leftEdge, currentY - 56, 48, 'left');
        this.drawTextWithOutline(ctx, 'NAME', leftEdge, currentY - 56 - 56, 32, 'left');
        // 6. 绘制右下角的 PIXIV FANBOX Logo
        const logoX = this.config.canvasWidth - 64 - 400;
        const logoY = this.config.canvasHeight - 64 - 54;
        this.drawAdaptiveLogo(ctx, logoLightImage, logoDarkImage, logoX, logoY, 400, 54);
        // 7. 应用蒙版时四角产生圆角的透明区域
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(cardMaskImage, 0, 0, this.config.canvasWidth, this.config.canvasHeight);
    }
    /** 生成粉丝卡并返回 Blob URL */
    async generateSupporterCard(bgImageUrl, planTitle, fee, creatorName, yourName, sinceDate) {
        // 并行加载所有必要的图像
        const [cardMask, logoLight, logoDark, background] = await Promise.all([
            this.loadImage(this.config.assets.cardMask),
            this.loadImage(this.config.assets.logoLight),
            this.loadImage(this.config.assets.logoDark),
            this.loadImage(bgImageUrl),
        ]);
        const canvas = document.createElement('canvas');
        // 格式化开始赞助的日期，例如 "2025.12.25"
        const options = {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        };
        const since = new Date(sinceDate)
            .toLocaleDateString('ja-JP', options)
            .replace(/\//g, '.');
        // 将所有内容绘制到 canvas 上
        this.drawCanvasContent(canvas, cardMask, logoLight, logoDark, background, planTitle, fee, yourName, since);
        // 保存粉丝卡
        const blob = await this.canvasToBlob(canvas);
        const creator = _utils_Utils__WEBPACK_IMPORTED_MODULE_4__.Utils.replaceUnsafeStr(creatorName);
        const fileName = `fanbox/${creator}/fancard-${creator}.png`;
        this.download(blob, fileName);
    }
    async canvasToBlob(canvas) {
        return new Promise((resolve, reject) => {
            canvas.toBlob((blob) => {
                if (blob) {
                    resolve(blob);
                }
                else {
                    reject(new Error('Failed to convert canvas to Blob'));
                }
            }, 'image/png');
        });
    }
    async download(blob, fileName) {
        // Firefox Android 不支持 downloads API，使用 a 标签下载。
        // a 标签不能建立文件夹，所以只保留文件名部分
        if (_Config__WEBPACK_IMPORTED_MODULE_5__.Config.downloadsAPIDisabled) {
            _utils_Utils__WEBPACK_IMPORTED_MODULE_4__.Utils.downloadFile(URL.createObjectURL(blob), fileName.split('/').pop() || fileName);
            return;
        }
        const sendData = {
            msg: 'save_file_no_replay',
            fileUrl: URL.createObjectURL(blob),
            fileName,
            // 同名文件冲突时的处理方式由用户设置决定
            conflictAction: _setting_Settings__WEBPACK_IMPORTED_MODULE_6__.settings.conflictAction,
        };
        // 在 Firefox / Chrome 的隐私窗口里下载 blob 文件时，需要携带文件数据，
        // 详见 Config.sendBlob / sendDataURL 的注释
        if (_Config__WEBPACK_IMPORTED_MODULE_5__.Config.sendDataURL) {
            sendData.dataURL = await _utils_Utils__WEBPACK_IMPORTED_MODULE_4__.Utils.blobToDataURL(blob);
        }
        if (_Config__WEBPACK_IMPORTED_MODULE_5__.Config.sendBlob) {
            sendData.blob = blob;
        }
        webextension_polyfill__WEBPACK_IMPORTED_MODULE_7___default().runtime.sendMessage(sendData).catch(() => { });
    }
}
const saveFanCard = new SaveFanCard();



/***/ }),

/***/ "./src/ts/download/ShowSkipCount.ts":
/*!******************************************!*\
  !*** ./src/ts/download/ShowSkipCount.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShowSkipCount: () => (/* binding */ ShowSkipCount)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");


// 显示跳过下载的文件数量
class ShowSkipCount {
    constructor(el) {
        this.el = el;
        _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.register(this.el);
        this.bindEvents();
    }
    count = 0; // 跳过下载的数量
    el; // 显示提示文本的容器
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.crawlStart, () => {
            this.reset();
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStop, () => {
            // 重置计数但不清空提示文字，因为用户还需要看
            this.count = 0;
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.skipDownload, () => {
            this.addCount();
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadStart, () => {
            if (this.count === 0) {
                this.reset();
            }
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.downloadComplete, () => {
            // 重置计数但不清空提示文字，因为用户还需要看
            this.count = 0;
        });
    }
    addCount() {
        this.count++;
        _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.updateText(this.el, '_已跳过n个文件', this.count.toString());
    }
    reset() {
        this.count = 0;
        _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.updateText(this.el, '');
    }
}



/***/ }),

/***/ "./src/ts/download/ShowStatusOnTitle.ts":
/*!**********************************************!*\
  !*** ./src/ts/download/ShowStatusOnTitle.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _PageType__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../PageType */ "./src/ts/PageType.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _States__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../States */ "./src/ts/States.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Tools */ "./src/ts/Tools.ts");




/**
↑ 抓取中
→ 等待下一步操作（搜索页）
▶ 可以开始下载
↓ 下载中
║ 下载暂停
■ 下载停止
✓ 下载完毕
*/
var Flags;
(function (Flags) {
    Flags["crawling"] = "\u2191";
    Flags["waiting"] = "\u2192";
    Flags["readyDownload"] = "\u25B6";
    Flags["downloading"] = "\u2193";
    Flags["paused"] = "\u2551";
    Flags["stopped"] = "\u25A0";
    Flags["completed"] = "\u2713";
    Flags["space"] = " ";
})(Flags || (Flags = {}));
// 把下载器运行中的状态添加到页面标题前面
class ShowStatusOnTitle {
    constructor() {
        this.bindEvents();
    }
    flashingTimer; // title 闪烁时，使用的定时器
    pageSwitchTimer; // 页面切换后，检查页面标题是否变化了的定时器
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.crawlStart, () => {
            this.set(Flags.crawling);
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.worksUpdate, () => {
            this.set(Flags.waiting);
        });
        for (const ev of [_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.crawlFinish, _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.resume]) {
            window.addEventListener(ev, () => {
                this.set(Flags.readyDownload);
            });
        }
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.downloadStart, () => {
            this.set(Flags.downloading);
        });
        // 切换了页面之后，标题可能会被 pixiv 修改，这样就没有标记了
        // 在这里监听页面切换的事件，如果切换后下载器仍在下载中，则重新添加标记
        // 回调函数应该在 pixiv 修改标题之后执行
        // 但是 pageSwitch 触发时，标题尚未被 pixiv 修改。pixiv 是在 pageSwitch 之后修改标题的。
        // 所以我使用定时器来检查标题是否被 pixiv 修改了
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.pageSwitch, () => {
            window.clearInterval(this.pageSwitchTimer);
            if (!_States__WEBPACK_IMPORTED_MODULE_2__.states.downloading) {
                return;
            }
            const nowTitle = _Tools__WEBPACK_IMPORTED_MODULE_3__.Tools.getPageTitle();
            this.pageSwitchTimer = window.setInterval(() => {
                if (_Tools__WEBPACK_IMPORTED_MODULE_3__.Tools.getPageTitle() !== nowTitle) {
                    this.set(Flags.downloading);
                    window.clearInterval(this.pageSwitchTimer);
                }
            }, 500);
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.downloadComplete, () => {
            this.set(Flags.completed);
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.downloadPause, () => {
            this.set(Flags.paused);
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.downloadStop, () => {
            this.set(Flags.stopped);
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.crawlEmpty, () => {
            this.reset();
        });
    }
    // 检查标题里是否含有标记
    includeFlag(flag) {
        if (!flag) {
            // 没有传递标记，则检查所有标记
            for (const value of Object.values(Flags)) {
                const str = `[${value}]`;
                if (document.title.includes(str)) {
                    return true;
                }
            }
        }
        else {
            // 否则检查指定标记
            const str = `[${flag}]`;
            return document.title.includes(str);
        }
        return false;
    }
    // 重设 title
    reset() {
        window.clearInterval(this.flashingTimer);
        const metaTagPage = [_PageType__WEBPACK_IMPORTED_MODULE_0__.pageType.list.UserHome, _PageType__WEBPACK_IMPORTED_MODULE_0__.pageType.list.UserPostList];
        // 从 og:title 标签获取标题。og:title 标签是最早更新标题的。但不确定是否在所有页面上都可以直接使用 og:title 标签的内容，所以这里只在部分页面上使用
        if (metaTagPage.includes(_PageType__WEBPACK_IMPORTED_MODULE_0__.pageType.type)) {
            const ogTitle = document.querySelector('meta[property="og:title"]');
            if (ogTitle) {
                document.title = ogTitle.content;
                return;
            }
        }
        // 去掉 title 里的标记
        const index = document.title.indexOf(']');
        document.title = document.title.substring(index + 1);
    }
    // 在标题上显示指定标记
    set(flag) {
        const str = `[${flag}]`;
        // 如果 title 里没有标记，就添加标记
        if (!this.includeFlag()) {
            document.title = `${str} ${document.title}`;
        }
        else {
            // 如果已经有标记了，则替换为新当前传入的标记
            document.title = document.title.replace(/\[.?\]/, str);
        }
        // 可以开始下载，或者等待下一步操作，进行闪烁提醒
        if (flag === Flags.readyDownload || flag === Flags.waiting) {
            this.flashing(flag);
        }
        else {
            window.clearInterval(this.flashingTimer);
        }
    }
    // 闪烁提醒，把给定的标记替换成空白，来回切换
    flashing(flag) {
        window.clearInterval(this.flashingTimer);
        const str = `[${flag}]`;
        const whiteSpace = `[${Flags.space}]`;
        this.flashingTimer = window.setInterval(() => {
            if (this.includeFlag(flag)) {
                // 如果含有标记，就替换成空白
                document.title = document.title.replace(str, whiteSpace);
            }
            else {
                if (this.includeFlag(Flags.space)) {
                    // 如果含有空白，就替换成标记
                    document.title = document.title.replace(whiteSpace, str);
                }
                else {
                    // 如果都没有，一般是页面切换了，标题被重置了，取消闪烁
                    window.clearInterval(this.flashingTimer);
                }
            }
        }, 500);
    }
}
new ShowStatusOnTitle();


/***/ }),

/***/ "./src/ts/langText.ts":
/*!****************************!*\
  !*** ./src/ts/langText.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   langText: () => (/* binding */ langText)
/* harmony export */ });
const langText = {
    _开始抓取: [
        `开始抓取`,
        `開始抓取`,
        `Start crawling`,
        `クロールを開始する`,
        `크롤링 시작`,
        `Начать сканирование`,
    ],
    _抓取结果为零: [
        `抓取完毕，但是没有找到符合筛选条件的文件。通常这是因为投稿或文件不符合某些筛选条件的要求。你可以在顶部日志里查看详细信息。`,
        `抓取完畢，但是沒有找到符合篩選條件的檔案。通常是因為投稿或檔案不符合某些篩選條件的要求。你可以在頂部日誌中查看詳細資訊。`,
        `Crawling is complete, but no files matching the filter criteria were found. This is usually because the post or its files don't meet one or more of the filter conditions you set. You can check the log at the top for details.`,
        `クロールが完了しましたが、条件に一致するファイルが見つかりませんでした。通常は、投稿やファイルが設定したフィルター条件を満たしていないことが原因です。詳細は上部のログで確認できます。`,
        `크롤링이 완료되었지만 필터 조건에 맞는 파일을 찾지 못했습니다. 일반적으로 게시물이나 파일이 설정한 필터 조건 중 하나 이상을 충족하지 못했기 때문입니다. 자세한 내용은 상단 로그에서 확인할 수 있습니다.`,
        `Сканирование завершено, но файлы, соответствующие условиям фильтра, не найдены. Обычно это означает, что публикация или файлы не соответствуют одному или нескольким заданным условиям фильтра. Подробности можно посмотреть в журнале в верхней части страницы.`,
    ],
    _当前任务尚未完成2: [
        `当前任务尚未完成，请等待完成后再下载。`,
        `目前任務尚未完成，請等待完成後再下載。`,
        `The current task is not finished yet. Please wait for it to finish before downloading.`,
        `現在のタスクはまだ完了していません。完了するまでお待ちください。`,
        `현재 작업이 아직 완료되지 않았습니다. 완료될 때까지 기다린 후 다운로드해 주세요.`,
        `Текущая задача ещё не завершена. Пожалуйста, дождитесь её завершения, прежде чем загружать.`,
    ],
    _关闭: [`关闭`, `關閉`, `Close`, `閉じる`, `닫기`, `Закрыть`],
    _输出信息: [
        `输出信息`,
        `輸出資訊`,
        `Output log`,
        `出力ログ`,
        `출력 로그`,
        `Журнал вывода`,
    ],
    _复制: [`复制`, `複製`, `Copy`, `コピー`, `복사`, `Копировать`],
    _已复制到剪贴板: [
        `已复制到剪贴板，可直接粘贴`,
        `已複製到剪貼簿，可直接貼上`,
        `Copied to the clipboard. You can paste it directly.`,
        `クリップボードにコピーしました。そのまま貼り付けられます。`,
        `클립보드에 복사되었습니다. 바로 붙여넣을 수 있습니다.`,
        `Скопировано в буфер обмена. Можно сразу вставить.`,
    ],
    _github: [
        `GitHub 页面，欢迎 star`,
        `GitHub 頁面，歡迎 Star`,
        `GitHub page. If you like it, please give it a star!`,
        `GitHub のページです。気に入っていただけたらスターを付けていただけると嬉しいです。`,
        `GitHub 페이지입니다. 마음에 드신다면 Star를 눌러 주세요.`,
        `Это страница проекта на GitHub. Поставьте звезду, если он вам нравится!`,
    ],
    _pixivDownloader: [
        `Pixiv 下载器`,
        `Pixiv 下載器`,
        `Pixiv Downloader`,
        `Pixiv ダウンローダー`,
        `Pixiv 다운로더`,
        `Загрузчик Pixiv`,
    ],
    _其他: [`其他`, `其他`, `Other`, `その他`, `기타`, `Другое`],
    _设置文件夹名的提示: [
        `可以使用 <span class="key">/</span> 建立文件夹。示例：`,
        `可以使用 <span class="key">/</span> 建立資料夾。範例：`,
        `You can use <span class="key">/</span> to create folders. Example:`,
        `<span class="key">/</span> を使ってフォルダーを作成できます。例：`,
        `<span class="key">/</span>을 사용하여 폴더를 만들 수 있습니다. 예:`,
        `Для создания папок можно использовать <span class="key">/</span>. Пример:`,
    ],
    _命名标记user: [
        `创作者的名字`,
        `創作者的名字`,
        `Creator's name`,
        `クリエイターの名前`,
        `크리에이터의 이름`,
        `Имя создателя`,
    ],
    _命名标记creator_id: [
        `创作者的 ID。通常是创作者的英文名或罗马音名字。当你进入某个创作者的页面之后，可以在地址栏里看到这个 ID。`,
        `創作者的 ID。通常是創作者的英文名或羅馬拼音的名字。當你進入某個創作者的頁面之後，可以在網址列中看到這個 ID。`,
        `The creator's ID. It is usually the creator's English name or romanized name. After you visit a creator's page, you can see this ID in the address bar.`,
        `クリエイターの ID です。通常はクリエイターの英語名またはローマ字表記の名前です。クリエイターのページを開くと、アドレスバーでこの ID を確認できます。`,
        `크리에이터의 ID입니다. 보통 크리에이터의 영문 이름 또는 로마자 표기 이름입니다. 크리에이터의 페이지에 들어가면 주소 표시줄에서 이 ID를 확인할 수 있습니다.`,
        `ID создателя. Обычно это английское имя создателя или имя в романизации. Когда вы заходите на страницу создателя, этот ID можно увидеть в адресной строке.`,
    ],
    _命名标记uid: [
        `创作者的用户 ID，是纯数字。通常是他的 Pixiv 用户 ID。`,
        `創作者的使用者 ID，是純數字。通常是他的 Pixiv 使用者 ID。`,
        `The creator's user ID, which is a purely numeric ID. It is usually the creator's Pixiv user ID.`,
        `クリエイターのユーザー ID で、数字のみで構成されています。通常はその Pixiv のユーザー ID です。`,
        `크리에이터의 사용자 ID로, 숫자로만 이루어져 있습니다. 보통 해당 크리에이터의 Pixiv 사용자 ID입니다.`,
        `ID пользователя создателя, состоящий только из цифр. Обычно это его ID пользователя Pixiv.`,
    ],
    _预览文件名: [
        `预览文件名`,
        `預覽檔案名稱`,
        `Preview file names`,
        `ファイル名のプレビュー`,
        `파일명 미리보기`,
        `Предпросмотр имён файлов`,
    ],
    _下载线程: [
        `同时下载<span class="key">数量</span>`,
        `同時下載<span class="key">數量</span>`,
        `Simultaneous download <span class="key">count</span>`,
        `同時ダウンロード<span class="key">数</span>`,
        `동시 다운로드 <span class="key">개수</span>`,
        `<span class="key">Количество</span> одновременных загрузок`,
    ],
    _线程数字: [
        `可以输入 1-3 之间的数字，设置同时下载的数量`,
        `可以輸入 1-3 之間的數字，設定同時下載的數量`,
        `Enter a number between 1 and 3 to set how many files to download at the same time.`,
        `1〜3 の数字を入力して、同時にダウンロードする数を設定できます。`,
        `1~3 사이의 숫자를 입력하여 동시에 다운로드할 파일 수를 설정할 수 있습니다.`,
        `Введите число от 1 до 3, чтобы задать количество файлов, загружаемых одновременно.`,
    ],
    _当前状态: [
        `当前状态 `,
        `目前狀態 `,
        `Current status `,
        `現在の状態 `,
        `현재 상태 `,
        `Текущий статус `,
    ],
    _未开始下载: [
        `未开始下载`,
        `尚未開始下載`,
        `Download not started yet`,
        `ダウンロードはまだ開始されていません`,
        `다운로드가 아직 시작되지 않았습니다`,
        `Загрузка ещё не началась`,
    ],
    _常见问题: [
        `常见问题`,
        `常見問題`,
        `FAQ`,
        `よくある質問`,
        `자주 묻는 질문`,
        `Часто задаваемые вопросы`,
    ],
    _uuid: [
        `下载器检测到下载后的文件名可能异常。如果文件名是一串随机的字母和数字，或者没有使用下载器设置里的命名规则，就表示发生了此问题。<br>
这不是下载器自身的问题，而是被其他扩展程序影响了，导致下载器设置的文件名丢失。<br>
当你遇到这个问题时，可以考虑下面的处理方法：<br>
1. 推荐：你可以新建一个浏览器本地用户来使用这个下载器。对于 Chrome 和 Edge 浏览器，你可以点击浏览器右上角的头像图标，然后创建新的个人资料（不需要登录 Google 或 Microsoft 账号）。每个用户都有独立的浏览器窗口，所以你可以为新用户安装这个下载器，并且不要安装其他扩展程序。当你需要下载 Pixiv 或 Fanbox 的文件时，使用这个用户进行下载，就可以避免受到其他扩展程序的影响。
<br>
2. 你可以找出导致此问题的扩展程序，并在使用本下载器时，临时禁用它们。这些扩展程序通常具有下载文件、管理下载的功能，例如：IDM Integration Module、Chrono 下载管理器、mage Downloade 等。如果你不确定是哪个扩展导致的，可以先禁用所有扩展，然后一个一个启用，并使用下载器进行下载，这样就可以找出是哪个扩展导致了此问题。<br>
<br>
技术细节：<br>
某些扩展程序会监听 chrome.downloads.onDeterminingFilename 事件，这很容易导致预设的文件名丢失。<br>
假设本下载器为某个文件设置了自定义文件名：user/image.jpg。<br>
如果另一个扩展程序监听了 onDeterminingFilename 事件，浏览器会询问它对文件名的建议（使它有机会修改文件名）。问题在于：此时浏览器传递的文件名是默认的（也就是 URL 里的最后一段路径），而不是下载器设置的文件名。<br>
所以下载器设置的文件名会丢失，并且文件名会变成 URL 里的最后一段路径。<br>`,
        `下載器偵測到下載後的檔案名稱可能異常。如果檔案名稱是一串隨機的字母與數字，或沒有使用下載器設定中的命名規則，就表示發生了此問題。<br>
這不是下載器本身的問題，而是受到其他擴充功能的影響，導致下載器設定的檔案名稱遺失。<br>
遇到此問題時，可以參考下列處理方式：<br>
1. 建議：你可以建立一個新的瀏覽器本機使用者來使用這個下載器。在 Chrome 與 Edge 瀏覽器中，點擊瀏覽器右上角的頭像圖示，即可建立新的使用者設定檔（不需要登入 Google 或 Microsoft 帳號）。每個使用者都有獨立的瀏覽器視窗，因此你可以為新使用者安裝這個下載器，並且不要安裝其他擴充功能。當你需要下載 Pixiv 或 Fanbox 的檔案時，使用這個使用者來下載，就能避免受到其他擴充功能的影響。
<br>
2. 你可以找出造成此問題的擴充功能，並在使用本下載器時暫時停用它們。這類擴充功能通常具備下載檔案、管理下載的功能，例如：IDM Integration Module、Chrono 下載管理員、mage Downloade 等。如果你不確定是哪個擴充功能造成的，可以先停用所有擴充功能，再逐一啟用並使用下載器下載，這樣就能找出是哪個擴充功能導致了此問題。<br>
<br>
技術細節：<br>
有些擴充功能會監聽 chrome.downloads.onDeterminingFilename 事件，這很容易導致預先設定的檔案名稱遺失。<br>
假設本下載器為某個檔案設定了自訂檔案名稱：user/image.jpg。<br>
如果另一個擴充功能監聽 onDeterminingFilename 事件，瀏覽器會詢問它對檔案名稱的建議（使它有機會修改檔案名稱）。問題在於：此時瀏覽器傳遞的檔案名稱是預設值（也就是 URL 中最後一段路徑），而不是下載器設定的檔案名稱。<br>
因此下載器設定的檔案名稱會遺失，檔案名稱會變成 URL 中最後一段路徑。<br>`,
        `The downloader has detected that the downloaded file name may be wrong. If the file name is a random string of letters and numbers, or doesn't follow the naming rules in the downloader settings, this problem has occurred.<br>
This is not a problem with the downloader itself — it is caused by other extensions interfering, which makes the file name set by the downloader get lost.<br>
If you run into this problem, here are some ways to deal with it:<br>
1. Recommended: create a new local browser user (profile) to use this downloader. In Chrome and Edge, click the avatar icon in the top-right corner of the browser and create a new profile (you don't need to sign in to a Google or Microsoft account). Each user has their own browser window, so you can install this downloader for the new user and avoid installing other extensions. When you need to download files from Pixiv or Fanbox, download with this user to avoid interference from other extensions.
<br>
2. You can find out which extension is causing this problem and temporarily disable it while using this downloader. Such extensions usually provide download or download-managing features, e.g. IDM Integration Module, Chrono Download Manager, mage Downloade, etc. If you're not sure which one it is, disable all extensions first, then enable them one by one and try downloading again — this way you can find out which extension causes the problem.<br>
<br>
Technical details:<br>
Some extensions listen to the chrome.downloads.onDeterminingFilename event, which can easily cause the preset file name to be lost.<br>
Suppose this downloader sets a custom file name for a file: user/image.jpg.<br>
If another extension listens to the onDeterminingFilename event, the browser will ask it for a suggested file name (giving it a chance to change the file name). The problem is that at this point the browser passes the default file name (i.e. the last path segment of the URL), not the file name set by the downloader.<br>
As a result, the file name set by the downloader is lost and the file name becomes the last path segment of the URL.<br>`,
        `ダウンローダーは、ダウンロード後のファイル名が異常になっている可能性を検出しました。ファイル名がランダムな英数字の並びになっていたり、ダウンローダー設定の命名規則が適用されていない場合は、この問題が発生しています。<br>
これはダウンローダー自体の問題ではなく、他の拡張機能の影響で、ダウンローダーが設定したファイル名が失われているのです。<br>
この問題が発生した場合は、次のような対処方法を検討してください。<br>
1. 推奨：このダウンローダーを使うために、ブラウザのローカルユーザー（プロフィール）を新しく作成する方法です。Chrome や Edge では、ブラウザ右上のアバターアイコンをクリックして新しいプロフィールを作成できます（Google や Microsoft アカウントへのログインは不要です）。ユーザーごとにブラウザウィンドウが分かれるので、新しいユーザーにはこのダウンローダーだけをインストールし、他の拡張機能はインストールしないでください。Pixiv や Fanbox のファイルをダウンロードする際はこのユーザーを使えば、他の拡張機能の影響を避けられます。
<br>
2. 原因となっている拡張機能を特定し、このダウンローダーを使う間は一時的に無効にすることもできます。このような拡張機能は通常、ファイルのダウンロードやダウンロード管理の機能を持ちます。例：IDM Integration Module、Chrono Download Manager、mage Downloade など。どの拡張機能が原因かわからない場合は、すべての拡張機能を無効にしてから、1つずつ有効にしてダウンロードを試すことで、原因の拡張機能を特定できます。<br>
<br>
技術的な詳細：<br>
一部の拡張機能は chrome.downloads.onDeterminingFilename イベントを監視しており、これによって事前に設定したファイル名が失われることがよくあります。<br>
このダウンローダーがファイルにカスタムのファイル名（例：user/image.jpg）を設定したとします。<br>
別の拡張機能が onDeterminingFilename イベントを監視している場合、ブラウザーはその拡張機能にファイル名の提案を求めます（ファイル名を変更する機会が与えられます）。問題は、このときブラウザーが渡すファイル名はデフォルトのもの（URL の最後のパス部分）であり、ダウンローダーが設定したファイル名ではないことです。<br>
その結果、ダウンローダーが設定したファイル名は失われ、ファイル名は URL の最後のパス部分になってしまいます。<br>`,
        `다운로더가 다운로드 후 파일 이름이 잘못되었을 수 있음을 감지했습니다. 파일 이름이 무작위 영문과 숫자의 나열이거나 다운로더 설정의 명명 규칙이 적용되지 않은 경우, 이 문제가 발생한 것입니다.<br>
이것은 다운로더 자체의 문제가 아니라 다른 확장 프로그램의 영향으로 다운로더가 설정한 파일 이름이 유실된 것입니다.<br>
이 문제가 발생하면 다음과 같은 해결 방법을 고려해 보세요.<br>
1. 권장: 이 다운로더를 사용할 새 브라우저 로컬 사용자(프로필)를 만드세요. Chrome 및 Edge에서는 브라우저 오른쪽 위의 아바타 아이콘을 클릭하여 새 프로필을 만들 수 있습니다(Google 또는 Microsoft 계정에 로그인할 필요 없음). 사용자마다 브라우저 창이 분리되므로, 새 사용자에게는 이 다운로더만 설치하고 다른 확장 프로그램은 설치하지 마세요. Pixiv 또는 Fanbox의 파일을 다운로드할 때 이 사용자로 다운로드하면 다른 확장 프로그램의 영향을 피할 수 있습니다.
<br>
2. 문제를 일으키는 확장 프로그램을 찾아서, 이 다운로더를 사용하는 동안에는 해당 확장 프로그램을 임시로 비활성화할 수 있습니다. 이러한 확장 프로그램은 보통 파일 다운로드나 다운로드 관리 기능을 제공합니다(예: IDM Integration Module, Chrono Download Manager, mage Downloade 등). 어떤 확장 프로그램이 원인인지 확실하지 않다면 모든 확장 프로그램을 비활성화한 뒤 하나씩 활성화하면서 다운로드를 시도해 보면 원인을 찾을 수 있습니다.<br>
<br>
기술적 세부 사항:<br>
일부 확장 프로그램은 chrome.downloads.onDeterminingFilename 이벤트를 감시하며, 이로 인해 미리 설정된 파일 이름이 쉽게 유실될 수 있습니다.<br>
이 다운로더가 파일에 사용자 지정 파일 이름(예: user/image.jpg)을 설정했다고 가정해 보겠습니다.<br>
다른 확장 프로그램이 onDeterminingFilename 이벤트를 감시하면, 브라우저는 그 확장 프로그램에 파일 이름 제안을 요청합니다(파일 이름을 변경할 기회가 주어집니다). 문제는 이때 브라우저가 전달하는 파일 이름이 기본값(URL의 마지막 경로 부분)이며, 다운로더가 설정한 파일 이름이 아니라는 점입니다.<br>
그 결과 다운로더가 설정한 파일 이름은 유실되고, 파일 이름은 URL의 마지막 경로 부분이 됩니다.<br>`,
        `Загрузчик обнаружил, что имя файла после загрузки может быть некорректным. Если имя файла представляет собой случайный набор букв и цифр или не соответствует правилам названий из настроек загрузчика, значит, возникла эта проблема.<br>
Это проблема не самого загрузчика, а результат влияния других расширений, из-за которого заданное загрузчиком имя файла теряется.<br>
Если вы столкнулись с этой проблемой, можно попробовать следующие способы:<br>
1. Рекомендуемый способ: создайте нового локального пользователя браузера (профиль) для работы с этим загрузчиком. В Chrome и Edge нажмите на значок аватара в правом верхнем углу и создайте новый профиль (входить в аккаунт Google или Microsoft не нужно). У каждого пользователя собственное окно браузера, поэтому для нового пользователя можно установить только этот загрузчик и не ставить другие расширения. Когда нужно скачивать файлы с Pixiv или Fanbox, загружайте их под этим пользователем — так вы избежите влияния других расширений.
<br>
2. Можно найти расширение, вызывающее проблему, и временно отключать его во время работы загрузчика. Такие расширения обычно отвечают за скачивание файлов и управление загрузками, например: IDM Integration Module, Chrono Download Manager, mage Downloade и т. д. Если вы не знаете, какое именно расширение мешает, отключите все расширения, затем включайте их по одному и пробуйте загрузку — так вы определите виновника.<br>
<br>
Технические подробности:<br>
Некоторые расширения слушают событие chrome.downloads.onDeterminingFilename, из-за чего заранее заданное имя файла легко теряется.<br>
Предположим, загрузчик задал для файла собственное имя: user/image.jpg.<br>
Если другое расширение слушает событие onDeterminingFilename, браузер запрашивает у него предложение по имени файла (давая ему возможность изменить имя). Проблема в том, что в этот момент браузер передаёт имя файла по умолчанию — то есть последний сегмент пути из URL, — а не имя, заданное загрузчиком.<br>
В итоге заданное загрузчиком имя файла теряется, и имя файла становится последним сегментом пути из URL.<br>`,
    ],
    _正在下载中: [
        `正在下载中`,
        `正在下載中`,
        `Downloading`,
        `ダウンロード中`,
        `다운로드 중`,
        `Идёт загрузка`,
    ],
    _下载完毕: [
        `✓ 下载完毕!`,
        `✓ 下載完畢!`,
        `✓ Download complete!`,
        `✓ ダウンロード完了！`,
        `✓ 다운로드 완료!`,
        `✓ Загрузка завершена!`,
    ],
    _已暂停: [
        `下载已暂停`,
        `下載已暫停`,
        `Download paused`,
        `ダウンロードを一時停止しました`,
        `다운로드가 일시중지되었습니다`,
        `Загрузка приостановлена`,
    ],
    _已停止: [
        `下载已停止`,
        `下載已停止`,
        `Download stopped`,
        `ダウンロードを停止しました`,
        `다운로드가 중지되었습니다`,
        `Загрузка остановлена`,
    ],
    _抓取完毕: [
        `抓取完毕！`,
        `抓取完畢！`,
        `Crawl finished!`,
        `クロールが完了しました！`,
        `크롤링 완료!`,
        `Сканирование завершено!`,
    ],
    _自动开始下载: [
        `<span class="key">自动</span>开始下载`,
        `<span class="key">自動</span>開始下載`,
        `<span class="key">Automatically</span> start downloading`,
        `<span class="key">自動</span>でダウンロードを開始する`,
        `<span class="key">자동으로</span> 다운로드 시작하기`,
        `<span class="key">Автоматически</span> начинать загрузку`,
    ],
    _自动下载的提示: [
        `当“开始下载”状态可用时，自动开始下载，不需要点击下载按钮。`,
        `當「開始下載」狀態可用時，會自動開始下載，不需要點擊下載按鈕。`,
        `When the "Start download" status becomes available, downloading starts automatically — no need to click the download button.`,
        `「ダウンロードを開始」状態になると、ダウンロードボタンをクリックしなくても自動的にダウンロードが始まります。`,
        `"다운로드 시작" 상태가 되면 다운로드 버튼을 클릭하지 않아도 자동으로 다운로드가 시작됩니다.`,
        `Когда появится статус «Начать загрузку», загрузка начнётся автоматически — нажимать кнопку загрузки не нужно.`,
    ],
    _是否重置设置: [
        `是否重置设置？`,
        `是否重設設定？`,
        `Reset settings?`,
        `設定をリセットしますか？`,
        `설정을 초기화하시겠습니까?`,
        `Сбросить настройки?`,
    ],
    _id范围: [
        `<span class="key">ID</span> 范围`,
        `<span class="key">ID</span> 範圍`,
        `<span class="key">ID</span> range`,
        `<span class="key">ID</span>の範囲`,
        `<span class="key">ID</span> 범위`,
        `Диапазон <span class="key">ID</span>`,
    ],
    _设置id范围提示: [
        `您可以输入一个投稿 ID，抓取比它新或者比它旧的投稿`,
        `您可以輸入一個投稿 ID，擷取比它新或比它舊的投稿。`,
        `You can enter a post ID to crawl posts newer or older than it.`,
        `投稿 ID を入力すると、それより新しい投稿や古い投稿をクロールできます。`,
        `게시물 ID를 입력하면 그보다 최신이거나 오래된 게시물을 크롤링할 수 있습니다.`,
        `Вы можете ввести ID публикации, чтобы сканировать публикации новее или старее её.`,
    ],
    _大于: [`大于`, `大於`, `Greater than`, `より大きい`, `보다 큼`, `Больше`],
    _小于: [`小于`, `小於`, `Less than`, `より小さい`, `보다 작음`, `Меньше`],
    _投稿时间: [
        `投稿<span class="key">时间</span>`,
        `投稿<span class="key">時間</span>`,
        `Posting <span class="key">time</span>`,
        `投稿<span class="key">日時</span>`,
        `투고 <span class="key">시간</span>`,
        `<span class="key">Время</span> публикации`,
    ],
    _设置投稿时间提示: [
        `您可以下载指定时间内发布的投稿`,
        `您可以下載指定時間內發布的投稿。`,
        `You can download posts published within a specified time period.`,
        `指定した期間内に公開された投稿をダウンロードできます。`,
        `지정된 기간 내에 게시된 게시물을 다운로드할 수 있습니다.`,
        `Вы можете загружать публикации, опубликованные за указанный период времени.`,
    ],
    _没有数据可供使用: [
        `没有数据可供使用`,
        `沒有資料可供使用`,
        `No data available.`,
        `利用可能なデータがありません。`,
        `사용 가능한 데이터가 없습니다.`,
        `Нет доступных данных.`,
    ],
    _最小值: [
        `最小值`,
        `最小值`,
        `Minimum value`,
        `最小値`,
        `최소값`,
        `Минимальное значение`,
    ],
    _文件类型: [
        `<span class="key">文件</span>类型`,
        `<span class="key">檔案</span>類型`,
        `<span class="key">File</span> type`,
        `<span class="key">ファイル</span>タイプ`,
        `<span class="key">파일</span> 유형`,
        `<span class="key">Тип</span> файла`,
    ],
    _图片: [`图片`, `圖片`, `Image`, `画像`, `이미지`, `Изображение`],
    _视频: [`视频`, `影片`, `Video`, `動画`, `동영상`, `Видео`],
    _音乐: [`音频`, `音訊`, `Audio`, `音声`, `오디오`, `Аудио`],
    _压缩文件: [
        `压缩文件`,
        `壓缩檔`,
        `Compressed file`,
        `圧縮ファイル`,
        `압축 파일`,
        `Сжатый файл`,
    ],
    _PS文件: [
        `源文件`,
        `原始檔`,
        `Source file`,
        `ソースファイル`,
        `소스 파일`,
        `Исходный файл`,
    ],
    _费用类型: [
        `<span class="key">费用</span>类型`,
        `<span class="key">費用</span>型別`,
        `<span class="key">Fee</span> type`,
        `<span class="key">料金</span>タイプ`,
        `<span class="key">수수료</span> 유형`,
        `<span class="key">Тип</span> оплаты`,
    ],
    _免费投稿: [
        `免费投稿`,
        `免費投稿`,
        `Free post`,
        `無料投稿`,
        `무료 게시물`,
        `Бесплатная публикация`,
    ],
    _付费投稿: [
        `付费投稿`,
        `付費投稿`,
        `Paid post`,
        `有償投稿`,
        `유료 게시물`,
        `Платная публикация`,
    ],
    _价格范围: [
        `<span class="key">价格</span>范围`,
        `<span class="key">價格</span>範圍`,
        `<span class="key">Price</span> range`,
        `<span class="key">価格</span>帯`,
        `<span class="key">가격</span> 범위`,
        `<span class="key">Диапазон</span> цен`,
    ],
    _保存投稿中的外部链接: [
        `保存投稿中的外部<span class="key">链接</span>`,
        `儲存投稿中的外部<span class="key">連結</span>`,
        `Save external <span class="key">links</span> in the posts`,
        `投稿中の外部<span class="key">リンク</span>を保存`,
        `게시물의 외부 <span class="key">링크</span> 저장`,
        `Сохранить внешние <span class="key">ссылки</span> в публикациях`,
    ],
    _保存投稿中的文字: [
        `保存投稿中的<span class="key">文字</span>`,
        `儲存投稿中的<span class="key">文字</span>`,
        `Save the <span class="key">text</span> in the posts`,
        `投稿の<span class="key">本文</span>を保存`,
        `게시물의 <span class="key">텍스트</span> 저장`,
        `Сохранить <span class="key">текст</span> в публикациях`,
    ],
    _格式: [`格式：`, `格式：`, `Format:`, `形式：`, `형식:`, `Формат:`],
    _保存投稿中的文字的说明: [
        `你可以设置是否保存投稿的正文文本。<br><br>有两种格式可以选择：<br>1. TXT：由于 TXT 文件里只能保存纯文本，所以查看它时不会显示投稿里的图片、视频、超链接等内容。<br>2. HTML：查看时可以显示投稿里的图片、视频、超链接等内容，阅读体验更好。<br><br>另外，由于每篇投稿的外部链接、正文、评论都会保存到同一个文件里，所以这个设置里的格式就是这些内容的保存格式。<br>PS：如果你关闭了这个设置，那么外部链接和评论总是会保存到 TXT 文件里。`,
        `你可以設定是否儲存投稿的正文文字。<br><br>有兩種格式可以選擇：<br>1. TXT：由於 TXT 檔案只能儲存純文字，查看時不會顯示投稿中的圖片、影片、超連結等內容。<br>2. HTML：查看時可以顯示投稿中的圖片、影片、超連結等內容，閱讀體驗更好。<br><br>此外，由於每篇投稿的外部連結、正文、評論都會儲存在同一個檔案裡，所以此設定中的格式就是這些內容的儲存格式。<br>PS：如果你關閉了這個設定，外部連結和評論一律會儲存到 TXT 檔案裡。`,
        `You can choose whether to save the main text of posts.<br><br>There are two available formats:<br>1. TXT: Because TXT files can only contain plain text, images, videos, hyperlinks, and other content in the post will not be displayed when viewing them.<br>2. HTML: Images, videos, hyperlinks, and other content in the post can be displayed when viewing it, providing a better reading experience.<br><br>In addition, each post's external links, main text, and comments are saved in the same file, so this setting determines the format used to save all of that content.<br>PS: If you turn off this setting, external links and comments are always saved in a TXT file.`,
        `投稿の本文テキストを保存するかどうかを設定できます。<br><br>選択できる形式は2種類あります。<br>1. TXT：TXT ファイルにはプレーンテキストしか保存できないため、投稿内の画像、動画、ハイパーリンクなどは表示されません。<br>2. HTML：投稿内の画像、動画、ハイパーリンクなどを表示できるため、より快適に閲覧できます。<br><br>また、各投稿の外部リンク、本文、コメントは同じファイルに保存されるため、この設定の形式はこれらの内容の保存形式になります。<br>PS：この設定をオフにした場合、外部リンクとコメントは常に TXT ファイルに保存されます。`,
        `게시물의 본문 텍스트를 저장할지 설정할 수 있습니다.<br><br>선택할 수 있는 형식은 두 가지입니다.<br>1. TXT: TXT 파일에는 일반 텍스트만 저장할 수 있으므로 게시물의 이미지, 동영상, 하이퍼링크 등의 내용은 볼 때 표시되지 않습니다.<br>2. HTML: 게시물의 이미지, 동영상, 하이퍼링크 등의 내용을 표시할 수 있어 더 나은 읽기 경험을 제공합니다.<br><br>또한 각 게시물의 외부 링크, 본문, 댓글은 같은 파일에 저장되므로 이 설정의 형식이 이러한 내용의 저장 형식이 됩니다.<br>PS: 이 설정을 끄면 외부 링크와 댓글은 항상 TXT 파일에 저장됩니다.`,
        `Вы можете выбрать, сохранять ли основной текст публикаций.<br><br>Доступны два формата:<br>1. TXT: поскольку в TXT-файлах можно сохранить только обычный текст, изображения, видео, гиперссылки и другое содержимое публикации при просмотре не будут отображаться.<br>2. HTML: при просмотре могут отображаться изображения, видео, гиперссылки и другое содержимое публикации, что делает чтение удобнее.<br><br>Кроме того, внешние ссылки, основной текст и комментарии каждой публикации сохраняются в одном файле, поэтому этот параметр определяет формат сохранения всего этого содержимого.<br>PS: если отключить этот параметр, внешние ссылки и комментарии всегда будут сохраняться в TXT-файл.`,
    ],
    _保存投稿中的评论: [
        `保存投稿中的<span class="key">评论</span>`,
        `儲存投稿中的<span class="key">評論</span>`,
        `Save <span class="key">comments</span> in the posts`,
        `投稿の<span class="key">コメント</span>を保存`,
        `게시물의 <span class="key">댓글</span> 저장`,
        `Сохранить <span class="key">комментарии</span> в публикациях`,
    ],
    _HTML: [`HTML`, `HTML`, `HTML`, `HTML`, `HTML`, `HTML`],
    _评论: [`评论`, `評論`, `Comments`, `コメント`, `댓글`, `Комментарии`],
    _抓取文件数量: [
        `已获取 {} 个文件`,
        `已取得 {} 個檔案`,
        `Obtained {} files`,
        `{} 個のファイルを取得`,
        `{}개의 파일을 획득하였습니다`,
        `Получено {} файлов`,
    ],
    _抓取赞助的所有用户的投稿: [
        `抓取赞助的所有用户的投稿`,
        `擷取所有贊助使用者的投稿`,
        `Crawl posts from all sponsored users`,
        `支援中のすべてのユーザーの投稿をクロールする`,
        `후원 중인 모든 사용자의 게시물 크롤링`,
        `Собрать все публикации спонсируемых пользователей`,
    ],
    _没有赞助的用户: [
        `没有可用的数据，可能是因为你没有赞助的创作者。如果你认为是程序错误，请向作者反馈。`,
        `沒有可用的資料，可能是因為你沒有贊助的創作者。如果你認為是程式錯誤，請向作者反饋。`,
        `There is no available data, probably because you don't have a sponsored creator. If you think it's a program error, please give feedback to the author.`,
        `利用可能なデータがありません。おそらくスポンサークリエイターがいないためです。プログラミングのミスだと思われる場合は、作者にフィードバックしてください。`,
        `사용 가능한 데이터가 없습니다. 스폰서 크리에이터가 없기 때문일 수 있습니다. 프로그램 오류라고 생각되면 작성자에게 피드백을 보내주세요.`,
        `Нет доступных данных, вероятно, потому что у вас нет спонсируемых авторов. Если вы считаете, что это ошибка программы, пожалуйста, сообщите автору.`,
    ],
    _抓取关注的所有用户的投稿: [
        `抓取关注的所有用户的投稿`,
        `抓取關注的所有使用者的投稿`,
        `Crawl all posts of followed users`,
        `フォローしているユーザーのすべての投稿をクロールする`,
        `팔로우 중인 모든 사용자의 게시물을 크롤링합니다.`,
        `Собрать все публикации отслеживаемых пользователей`,
    ],
    _抓取关注的所有用户的投稿的提示: [
        `提示：关注的用户里不包含赞助的用户。\n\n如果你有多个关注的用户，抓取他们的所有投稿可能会产生大量的网络请求。你可以根据需要设置一些过滤条件，以避免产生不必要的抓取。例如设置“费用类型”、“投稿时间”等。\n\n是否立即开始抓取？`,
        `提示：關注的使用者裡不包含贊助的使用者。\n\n如果你有多個關注的使用者，擷取他們的所有投稿可能會產生大量的網路請求。你可以根據需要設定一些過濾條件，以避免產生不必要的擷取。例如設定"費用類型"、"投稿時間"等。\n\n是否立即開始擷取？`,
        `Tip: Followed users do not include sponsored users. \n\nIf you have multiple followed users, crawling all their posts may generate a large number of network requests. You can set some filtering conditions as needed to avoid unnecessary crawling. For example, set "fee type", "posting time", etc. \n\nDo you want to start crawling now?`,
        `ヒント：フォローしているユーザーにはスポンサーユーザーは含まれません。\n\nフォローしているユーザーが複数いる場合、そのすべての投稿をクロールすると、大量のネットワークリクエストが発生する可能性があります。不要なクロールを回避するために、必要に応じてフィルタリング条件を設定できます。たとえば、「料金タイプ」、「投稿時間」などを設定します。\n\n今すぐクロールを開始しますか？`,
        `팁：팔로우된 사용자에는 스폰서 사용자가 포함되지 않습니다. \n\n팔로우된 사용자가 여러 명인 경우, 모든 게시물을 크롤링하면 많은 네트워크 요청이 발생할 수 있습니다. 불필요한 크롤링을 피하기 위해 필요에 따라 필터링 조건을 설정할 수 있습니다. 예를 들어, "수수료 유형", "게시 시간" 등을 설정하세요. \n\n지금 크롤링을 시작하시겠습니까?`,
        `Подсказка: отслеживаемые пользователи не включают спонсируемых пользователей.\n\nЕсли вы отслеживаете нескольких пользователей, сканирование всех их публикаций может привести к большому количеству сетевых запросов. При необходимости вы можете установить фильтры, чтобы избежать ненужного сканирования. Например, установите «тип оплаты», «время публикации» и т.д.\n\nНачать сканирование сейчас?`,
    ],
    _正在关注的创作者: [
        `正在关注的创作者`,
        `關注中的創作者`,
        `Followed creators`,
        `フォロー中のクリエイター`,
        `팔로우 중인 크리에이터`,
        `Отслеживаемые создатели`,
    ],
    _没有找到关注的用户: [
        `没有找到关注的用户`,
        `沒有找到關注的使用者`,
        `No followed users found`,
        `フォローしているユーザーが見つかりません`,
        `팔로우 중인 사용자를 찾을 수 없습니다`,
        `Отслеживаемые пользователи не найдены`,
    ],
    _抓取该用户的投稿: [
        `抓取该用户的投稿`,
        `擷取該使用者的投稿`,
        `Crawl this user's posts`,
        `このユーザーの投稿をクロール`,
        `이 크리에이터의 게시물 크롤링`,
        `Сканировать публикации этого пользователя`,
    ],
    _抓取该tag的投稿: [
        `抓取该 tag 的投稿`,
        `擷取該 tag 的投稿`,
        `Crawl posts with this tag`,
        `このタグの投稿をクロール`,
        `이 태그의 게시물 크롤링`,
        `Сканировать публикации с этим тегом`,
    ],
    _抓取这篇投稿: [
        `抓取这篇投稿`,
        `擷取這篇投稿`,
        `Crawl this post`,
        `この投稿をクロール`,
        `이 게시물을 크롤링`,
        `Сканировать эту публикацию`,
    ],
    _抓取商品的封面图: [
        `抓取商品的封面图`,
        `擷取商品的封面圖`,
        `Crawl the cover image of the product`,
        `商品の表紙画像をクロール`,
        `상품의 표지 이미지를 크롤링`,
        `Сканировать обложку товара`,
    ],
    _命名标记postid: [
        `投稿 ID`,
        `投稿 ID`,
        `Post ID`,
        `投稿ID`,
        `게시물 ID`,
        `ID публикации`,
    ],
    _命名标记title: [
        `投稿标题`,
        `投稿標題`,
        `Post title`,
        `投稿のタイトル`,
        `게시물 제목`,
        `Заголовок публикации`,
    ],
    _命名标记tags: [
        `投稿的 tag 列表（可能为空）`,
        `投稿的 tag 列表（可能為空）`,
        `Post's tag list (may be empty)`,
        `投稿のタグリスト（空の場合があります）`,
        `게시물의 태그 목록 (비어있을 수 있음)`,
        `Список тегов публикации (может быть пустым)`,
    ],
    _命名标记PVA: [
        `输出每篇投稿的资源标记。P、V、A 分别表示图片、视频、音频。完整输出如【15P1V1A】或[15P+1V+1A]（这取决于下载器的语言），每个投稿独立计算。根据投稿的实际情况，可能只会输出部分标记，或者不输出任何内容。它适合放在最后一层文件夹的末尾，例如：fanbox/{user}/{date}-{title}{PVA}/{name}`,
        `輸出每篇投稿的資源標記。P、V、A 分別表示圖片、影片、音訊。完整輸出如【15P1V1A】或[15P+1V+1A]（取決於下載器的語言），每個投稿獨立計算。根據投稿的實際情況，可能只會輸出部分標記，或者不輸出任何內容。它適合放在最後一層資料夾的末尾，例如：fanbox/{user}/{date}-{title}{PVA}/{name}`,
        `Outputs the resource tag for each post. P, V, and A stand for image, video, and audio respectively. A complete output looks like [15P+1V+1A] or 【15P1V1A】 (depending on the downloader's language), and is calculated independently for each post. Depending on the actual content of the post, only some of the tags may be output, or nothing at all. It is suitable for placing at the end of the last folder level, for example: fanbox/{user}/{date}-{title}{PVA}/{name}`,
        `各投稿のリソースタグを出力します。P、V、A はそれぞれ画像、動画、音声を表します。完全な出力は【15P1V1A】または[15P+1V+1A]のようになります（ダウンローダーの言語によって異なります）。各投稿ごとに独立して計算されます。投稿の実際の内容に応じて、一部のタグだけが出力されたり、何も出力されなかったりします。最後のフォルダの末尾に置くのに適しています。例：fanbox/{user}/{date}-{title}{PVA}/{name}`,
        `각 게시물의 리소스 태그를 출력합니다. P, V, A는 각각 이미지, 동영상, 오디오를 나타냅니다. 완전한 출력은 [15P+1V+1A] 또는 【15P1V1A】와 같습니다(다운로더의 언어에 따라 다릅니다). 각 게시물마다 독립적으로 계산됩니다. 게시물의 실제 내용에 따라 일부 태그만 출력되거나 아무것도 출력되지 않을 수 있습니다. 마지막 폴더의 끝에 배치하기에 적합합니다. 예: fanbox/{user}/{date}-{title}{PVA}/{name}`,
        `Выводит метку ресурсов для каждой публикации. P, V и A означают изображение, видео и аудио соответственно. Полный вывод выглядит как [15P+1V+1A] или 【15P1V1A】 (в зависимости от языка загрузчика) и рассчитывается независимо для каждой публикации. В зависимости от фактического содержания публикации могут выводиться только некоторые метки или ничего. Её удобно размещать в конце последней папки, например: fanbox/{user}/{date}-{title}{PVA}/{name}`,
    ],
    _命名标记date: [
        `投稿的发布日期，如 2019-08-29`,
        `投稿的發布日期，如 2019-08-29`,
        `The publication date of the post, such as 2019-08-29`,
        `投稿の公開日、例：2019-08-29`,
        `게시물의 게시일, 예: 2019-08-29`,
        `Дата публикации, например, 2019-08-29`,
    ],
    _命名标记fee: [
        `投稿的价格`,
        `投稿的價格`,
        `Post price`,
        `投稿の価格`,
        `게시물 가격`,
        `Цена публикации`,
    ],
    _命名标记index: [
        `文件在它所属的投稿里的序号`,
        `檔案在它所屬的投稿裡的序號`,
        `The serial number of the file in the post it belongs to`,
        `投稿内のファイルの連番`,
        `게시물의 파일 일련번호`,
        `Порядковый номер файла в публикации`,
    ],
    _命名标记name: [
        `文件在投稿里的文件名`,
        `檔案在投稿裡的名稱`,
        `File name in the post`,
        `投稿内のファイル名`,
        `게시물의 파일명`,
        `Имя файла в публикации`,
    ],
    _命名标记ext: [
        `文件的扩展名`,
        `檔案的副檔名`,
        `File extension`,
        `ファイルの拡張子`,
        `파일 확장자`,
        `Расширение файла`,
    ],
    _命名标记提醒: [
        `您可以使用多个标记；建议在不同标记之间添加分割用的字符。示例：{postid}-{title}<br>建议在命名规则中包含 {postid} 和 {index}，防止文件名重复。`,
        `您可以使用多個標記；建議在不同標記之間加入分隔用的字元。範例：{postid}-{title}<br>建議在命名規則中包含 {postid} 和 {index}，防止檔名重複。`,
        `You can use multiple markers; it is recommended to add separator characters between different markers. Example: {postid}-{title} <br>It is recommended to include {postid} and {index} in the naming rules to prevent duplicate file names.`,
        `複数のタグを使用できます。異なるタグを区切るために文字を追加することを推奨します。例：{postid}-{title} <br>ファイル名の重複を防ぐために、命名規則に{postid}と{index}を含めることを推奨します。`,
        `여러 태그를 사용할 수 있습니다. 서로 다른 태그 사이에 구분 문자를 추가하는 것이 좋습니다. 예: {postid}-{title} <br>파일명 중복을 방지하기 위해 명명 규칙에 {postid}와 {index}를 포함하는 것이 좋습니다.`,
        `Вы можете использовать несколько тегов; рекомендуется добавлять разделительные символы между тегами. Пример: {postid}-{title}<br>Рекомендуется включать {postid} и {index} в правила именования, чтобы избежать дублирования имен файлов.`,
    ],
    _日期格式: [
        `日期和时间<span class="key">格式</span>`,
        `日期和時間<span class="key">格式</span>`,
        `Date and time <span class="key">format</span>`,
        `日付と時刻の<span class="key">書式</span>`,
        `날짜 및 시간 <span class="key">형식</span>`,
        `даты и времени <span class="key">формат</span>`,
    ],
    _日期格式提示: [
        `你可以使用以下标记来设置日期和时间格式。这会影响命名规则里的 {date} 和 {task_date}。<br>对于时间如 2021-04-30T06:40:08`,
        `你可以使用以下標記來設定日期和時間格式。這會影響命名規則裡的 {date} 和 {task_date}。<br>對於時間如 2021-04-30T06:40:08`,
        `You can use the following markers to set the date and time format. This will affect {date} and {task_date} in the naming rules. <br>For time such as 2021-04-30T06:40:08`,
        `以下のタグを使用して日付と時刻の書式を設定できます。これは命名規則の{date}と{task_date}に影響します。<br>例：2021-04-30T06:40:08`,
        `다음 태그를 사용하여 날짜 및 시간 형식을 설정할 수 있습니다. 이는 명명 규칙의 {date}와 {task_date}에 영향을 미칩니다. <br>예: 2021-04-30T06:40:08`,
        `Вы можете использовать следующие теги для установки формата даты и времени. Это повлияет на {date} и {task_date} в правилах именования.<br>Для времени, например, 2021-04-30T06:40:08`,
    ],
    _命名标记taskDate: [
        `本次任务抓取完成时的时间。例如：2020-10-21`,
        `本次任務擷取完成時的時間。例如：2020-10-21`,
        `The time when the task was completed. For example: 2020-10-21`,
        `タスクを完了した日時。例：2020-10-21`,
        `작업 완료 날짜. 예: 2020-10-21`,
        `Время завершения задачи сканирования. Например: 2020-10-21`,
    ],
    _提示: [`提示`, `提示`, `Tip`, `ヒント`, `팁`, `Подсказка`],
    _保存投稿中的封面图片: [
        `保存投稿中的<span class="key">封面</span>图片`,
        `儲存投稿中的<span class="key">封面</span>圖片`,
        `Save the <span class="key">cover</span> image in the posts`,
        `投稿の<span class="key">表紙</span>画像を保存`,
        `게시물의 <span class="key">표지</span> 이미지 저장`,
        `Сохранить <span class="key">обложку</span> изображения в публикациях`,
    ],
    _列表页抓取完成: [
        `列表页面抓取完成`,
        `清單頁面擷取完成`,
        `The list page crawl is complete`,
        `リストページのクロールが完了しました`,
        `목록 페이지 크롤링이 완료되었습니다`,
        `Сканирование страницы списка завершено`,
    ],
    _当前有x个投稿: [
        `当前有 {} 个投稿 `,
        `目前有 {} 個投稿 `,
        `There are currently {} posts`,
        `現在 {} 件の投稿があります`,
        `현재 {}개의 게시물이 있습니다`,
        `Сейчас есть {} публикаций`,
    ],
    _开始获取投稿信息: [
        `开始获取投稿信息`,
        `開始取得投稿資訊`,
        `Start retrieving post information`,
        `投稿情報の取得を開始します`,
        `게시물 정보 가져오기를 시작합니다`,
        `Начать получение информации о публикации`,
    ],
    _待处理: [
        `待处理`,
        `待處理`,
        `Pending`,
        `処理待ち`,
        `처리 대기`,
        `В ожидании`,
    ],
    _最近更新: [
        `最近更新`,
        `最近更新`,
        `Recent updates`,
        `最近の更新`,
        `최근 업데이트`,
        `Последние обновления`,
    ],
    _我知道了: [
        `我知道了`,
        `我知道了`,
        `Got it`,
        `了解しました`,
        `알겠습니다`,
        `Понятно`,
    ],
    _格式错误: [
        `格式错误`,
        `格式錯誤`,
        `Format error`,
        `フォーマットエラー`,
        `형식 오류`,
        `Ошибка формата`,
    ],
    _导入成功: [
        `导入成功`,
        `匯入成功`,
        `Imported successfully`,
        `インポート成功`,
        `가져오기 성공`,
        `Успешный импорт`,
    ],
    _导出成功: [
        `导出成功`,
        `匯出成功`,
        `Exported successfully`,
        `エクスポート成功`,
        `내보내기 성공`,
        `Успешный экспорт`,
    ],
    _导出日志: [
        `导出日志`,
        `匯出日誌`,
        `Export log`,
        `ログのエクスポート`,
        `로그 내보내기`,
        `Экспорт журнала`,
    ],
    _导出日志成功: [
        `导出日志成功`,
        `匯出日誌成功`,
        `Log exported successfully`,
        `ログのエクスポートに成功しました`,
        `로그 내보내기 성공`,
        `Журнал успешно экспортирован`,
    ],
    _确定: [`确定`, `確定`, `Confirm`, `確定`, `확인`, `Подтвердить`],
    _时间范围: [
        `时间范围`,
        `時間範圍`,
        `Time range`,
        `時間範囲`,
        `시간 범위`,
        `Диапазон времени`,
    ],
    _背景图片: [
        `<span class="key">背景</span>图片`,
        `<span class="key">背景</span>圖片`,
        `<span class="key">Background</span> image`,
        `<span class="key">背景</span>画像`,
        `<span class="key">배경</span> 이미지`,
        `<span class="key">Фоновое</span> изображение`,
    ],
    _选择文件: [
        `选择文件`,
        `選擇檔案`,
        `Select a file`,
        `ファイルを選択`,
        `파일 선택`,
        `Выбрать файл`,
    ],
    _不透明度: [
        `不透明度`,
        `不透明度`,
        `Opacity`,
        `不透明度`,
        `투명도`,
        `Непрозрачность`,
    ],
    _对齐方式: [
        `对齐方式`,
        `對齊方式`,
        `Alignment`,
        `整列方法`,
        `정렬 방식`,
        `Выравнивание`,
    ],
    _顶部: [`顶部`, `頂部`, `Top`, `上揃え`, `상단`, `Верх`],
    _居中: [`居中`, `居中`, `Center`, `中央揃え`, `중앙`, `Центр`],
    _常见问题说明: [
        `下载器不能绕过付费限制。
    <br><br>
    下载的文件保存在浏览器的下载目录里。如果你想保存到其他位置，需要修改下载器的下载目录。
    <br><br>
    建议在浏览器的下载设置中关闭“下载前询问每个文件的保存位置”。
    <br><br>
    如果下载后的文件名异常，请禁用其他有下载功能的浏览器扩展。
    <br><br>
    请不要在浏览器的无痕（隐私）窗口里下载。这是因为在无痕（隐私）模式里，浏览器可能无法下载 Fanbox 的付费资源，会导致下载失败。
    <br><br>
    如果你的浏览器在启动时停止响应，可能是因为浏览器的下载记录太多了导致的。你可以尝试清除浏览器的下载记录。
    <br><br>
    下载器 QQ 群：853021998
    <br><br>
    如果你需要一个机场（梯子）的话，可以试试我现在用的机场：魔法喵 <a href="https://mofacgb.cc/register?code=GYjQWDob" title="魔法喵" target="_blank">https://mofacgb.cc</a>，性价比很高，9.9 元 768 GB 流量（倍率都是 1x），而且速度很快，下载国外网盘的文件时可以跑满我的带宽（70 MB/s）。
    <br>
    如果上面的网址打不开，可以访问地址发布页：<a href="https://mofmiao.com" title="魔法喵" target="_blank">https://mofmiao.com</a>
    <br>
    你也可以查看我写的使用体验：<a href="https://saber.love/?p=12736" title="魔法喵使用体验" target="_blank">魔法喵使用体验</a>
    <br>
    我的邀请码：GYjQWDob
    <br><br>
    `,
        `下載器不能繞過付費限制。
<br><br>
下載的檔案儲存在瀏覽器的下載目錄裡。如果你想儲存到其他位置，需要修改下載器的下載目錄。
<br><br>
建議在瀏覽器的下載設定中關閉「下載前詢問每個檔案的儲存位置」。
<br><br>
如果下載後的檔案名稱異常，請停用其他有下載功能的瀏覽器擴充功能。
<br><br>
請不要在瀏覽器的無痕（隱私）視窗裡下載。這是因為在無痕（隱私）模式裡，瀏覽器可能無法下載 Fanbox 的付費資源，會導致下載失敗。
<br><br>
如果你的瀏覽器在啟動時停止響應，可能是因為瀏覽器的下載記錄太多了導致的。你可以嘗試清除瀏覽器的下載記錄。
<br><br>
下載器 QQ 群：853021998
<br><br>
如果你需要一個機場（梯子）的話，可以試試我現在用的機場：魔法喵 <a href="https://mofacgb.cc/register?code=GYjQWDob" title="魔法喵" target="_blank">https://mofacgb.cc</a>，性價比很高，9.9 元 768 GB 流量（倍率都是 1x），而且速度很快，下載國外網盤的檔案時可以跑滿我的頻寬（70 MB/s）。
<br>
如果上面的網址打不開，可以訪問地址發布頁：<a href="https://mofmiao.com" title="魔法喵" target="_blank">https://mofmiao.com</a>
<br>
你也可以查看我寫的使用體驗：<a href="https://saber.love/?p=12736" title="魔法喵使用體驗" target="_blank">魔法喵使用體驗</a>
<br>
我的邀請碼：GYjQWDob
<br><br>
`,
        `The downloader cannot bypass paid restrictions.
<br><br>
Downloaded files are saved in the browser's download folder. If you want to save them elsewhere, you need to change the downloader's download folder.
<br><br>
It is recommended to turn off "Ask where to save each file before downloading" in your browser's download settings.
<br><br>
If the file names appear incorrect after downloading, disable other browser extensions that have download features.
<br><br>
Please do not download in the browser's incognito (private) window. This is because in incognito (private) mode the browser may be unable to download paid content from Fanbox, and the download will fail.
<br><br>
If your browser stops responding when it starts up, it may be because the browser's download history is too large. You can try clearing the browser's download history.
<br><br>
Downloader QQ group: 853021998
<br><br>
If you need a proxy (VPN), you can try the one I'm currently using: Magic Cat <a href="https://mofacgb.cc/register?code=GYjQWDob" title="魔法喵" target="_blank">https://mofacgb.cc</a>. It's very cost-effective: 9.9 yuan for 768 GB of traffic (all at 1x rate), and it's fast—when downloading files from foreign cloud storage, it can saturate my bandwidth (70 MB/s).
<br>
If the link above doesn't open, you can visit the mirror page: <a href="https://mofmiao.com" title="魔法喵" target="_blank">https://mofmiao.com</a>
<br>
You can also read my review here: <a href="https://saber.love/?p=12736" title="魔法喵使用体验" target="_blank">Magic Cat review</a>
<br>
My referral code: GYjQWDob
<br><br>
`,
        `ダウンローダーは有料制限を回避できません。
<br><br>
ダウンロードしたファイルはブラウザのダウンロードフォルダに保存されます。他の場所に保存したい場合は、ダウンローダーのダウンロードフォルダを変更する必要があります。
<br><br>
ブラウザのダウンロード設定で「ダウンロード前に各ファイルの保存場所を確認する」をオフにすることをお勧めします。
<br><br>
ダウンロード後のファイル名がおかしい場合は、ダウンロード機能を持つ他のブラウザ拡張機能を無効にしてください。
<br><br>
ブラウザのシークレット（プライベート）ウィンドウでダウンロードしないでください。シークレット（プライベート）モードでは、ブラウザが Fanbox の有料コンテンツをダウンロードできない場合があり、ダウンロードが失敗します。
<br><br>
ブラウザを起動時に応答しなくなった場合は、ブラウザのダウンロード履歴が多すぎることが原因かもしれません。ブラウザのダウンロード履歴を削除してみてください。
<br><br>
ダウンローダー QQ グループ：853021998
<br><br>
プロキシ（VPN）が必要な場合は、私が現在使っているものをお試しください：魔法喵 <a href="https://mofacgb.cc/register?code=GYjQWDob" title="魔法喵" target="_blank">https://mofacgb.cc</a>。コストパフォーマンスが非常に高く、9.9 元で 768 GB の通信量（倍率はすべて 1x）で、速度も速いため、海外のクラウドストレージからファイルをダウンロードする際は私の帯域幅（70 MB/s）を最大まで使い切れます。
<br>
上記の URL が開かない場合は、アドレス公開ページをご覧ください：<a href="https://mofmiao.com" title="魔法喵" target="_blank">https://mofmiao.com</a>
<br>
私が書いた使用感もご覧いただけます：<a href="https://saber.love/?p=12736" title="魔法喵使用体验" target="_blank">魔法喵の使用感</a>
<br>
私の紹介コード：GYjQWDob
<br><br>
`,
        `다운로더는 유료 제한을 우회할 수 없습니다.
<br><br>
다운로드한 파일은 브라우저의 다운로드 폴더에 저장됩니다. 다른 위치에 저장하려면 다운로더의 다운로드 폴더를 변경해야 합니다.
<br><br>
브라우저의 다운로드 설정에서 "다운로드 전에 각 파일의 저장 위치를 묻기"를 끄는 것을 권장합니다.
<br><br>
다운로드 후 파일 이름이 이상하다면, 다운로드 기능이 있는 다른 브라우저 확장 프로그램을 비활성화하세요.
<br><br>
브라우저의 시크릿(비공개) 창에서 다운로드하지 마세요. 시크릿(비공개) 모드에서는 브라우저가 Fanbox의 유료 콘텐츠를 다운로드하지 못해 다운로드가 실패할 수 있습니다.
<br><br>
브라우저를 시작할 때 응답하지 않는다면, 브라우저의 다운로드 기록이 너무 많기 때문일 수 있습니다. 브라우저의 다운로드 기록을 삭제해 보세요.
<br><br>
다운로더 QQ 그룹: 853021998
<br><br>
프록시(VPN)가 필요하다면, 제가 현재 사용하는 것을 추천합니다: 魔法喵 <a href="https://mofacgb.cc/register?code=GYjQWDob" title="魔法喵" target="_blank">https://mofacgb.cc</a>. 가성비가 매우 높아 9.9위안에 768 GB 트래픽(배율 모두 1x)이며, 속도도 빨라 해외 클라우드에서 파일을 다운로드할 때 제 대역폭(70 MB/s)을 꽉 채울 수 있습니다.
<br>
위의 주소가 열리지 않으면 주소 공개 페이지를 방문하세요: <a href="https://mofmiao.com" title="魔法喵" target="_blank">https://mofmiao.com</a>
<br>
제가 쓴 사용 후기도 보실 수 있습니다: <a href="https://saber.love/?p=12736" title="魔法喵使用体验" target="_blank">魔法喵 사용 후기</a>
<br>
제 추천 코드: GYjQWDob
<br><br>
`,
        `Загрузчик не может обойти платные ограничения.
<br><br>
Загруженные файлы сохраняются в папке загрузок браузера. Если вы хотите сохранить их в другом месте, измените папку загрузки в настройках загрузчика.
<br><br>
Рекомендуется отключить в настройках загрузок браузера опцию «Спрашивать, куда сохранять каждый файл перед загрузкой».
<br><br>
Если после загрузки имена файлов отображаются некорректно, отключите другие расширения браузера с функциями загрузки.
<br><br>
Не скачивайте в окне инкогнито (приватном окне) браузера. Причина в том, что в режиме инкогнито браузер может не суметь скачать платные материалы Fanbox, и загрузка завершится ошибкой.
<br><br>
Если браузер перестает отвечать при запуске, возможно, причина в слишком большом количестве записей о загрузках. Попробуйте очистить историю загрузок браузера.
<br><br>
Группа QQ загрузчика: 853021998
<br><br>
Если вам нужен прокси (VPN), попробуйте тот, которым пользуюсь сейчас я: 魔法喵 <a href="https://mofacgb.cc/register?code=GYjQWDob" title="魔法喵" target="_blank">https://mofacgb.cc</a>. Очень выгодно: 9,9 юаня за 768 ГБ трафика (коэффициент везде 1x), и скорость высокая — при скачивании файлов с зарубежных облачных хранилищ он полностью использует мою пропускную способность (70 МБ/с).
<br>
Если ссылку выше не открыть, перейдите на страницу публикации адреса: <a href="https://mofmiao.com" title="魔法喵" target="_blank">https://mofmiao.com</a>
<br>
Также вы можете прочитать мой отзыв: <a href="https://saber.love/?p=12736" title="魔法喵使用体验" target="_blank">Отзыв о 魔法喵</a>
<br>
Мой реферальный код: GYjQWDob
<br><br>
`,
    ],
    _赞助我: [
        `赞助我`,
        `贊助我`,
        `Sponsor me`,
        `スポンサーになる`,
        `후원하기`,
        `Поддержать меня`,
    ],
    _赞助方式提示: [
        `如果您觉得这个工具对您有帮助，可以考虑赞助我，谢谢~<br>
    您可以在 Patreon 上赞助我：<br>
    <a href="https://www.patreon.com/xuejianxianzun" target="_blank">https://www.patreon.com/xuejianxianzun</a><br>
    中国大陆用户可以在“爱发电”上赞助我：<br>
    <a href="https://afdian.com/a/xuejianxianzun" target="_blank">https://afdian.com/a/xuejianxianzun</a><br>
    也可以扫描二维码：<br>
    <a href="https://github.com/xuejianxianzun/PixivBatchDownloader#%E6%94%AF%E6%8C%81%E5%92%8C%E6%8D%90%E5%8A%A9" target="_blank">在 GitHub 上查看二维码</a>
    `,
        `如果您覺得這個工具對您有幫助，可以考慮贊助我，謝謝~<br>
您可以在 Patreon 上贊助我：<br>
<a href="https://www.patreon.com/xuejianxianzun" target="_blank">https://www.patreon.com/xuejianxianzun</a><br>
中國大陸使用者可以在「愛發電」上贊助我：<br>
<a href="https://afdian.com/a/xuejianxianzun" target="_blank">https://afdian.com/a/xuejianxianzun</a><br>
也可以掃描 QR 碼：<br>
<a href="https://github.com/xuejianxianzun/PixivBatchDownloader#%E6%94%AF%E6%8C%81%E5%92%8C%E6%8D%90%E5%8A%A9" target="_blank">在 GitHub 上查看 QR 碼</a>
`,
        `If you find this tool helpful, please consider sponsoring me. Thank you!<br>
You can sponsor me on Patreon:<br>
<a href="https://www.patreon.com/xuejianxianzun" target="_blank">https://www.patreon.com/xuejianxianzun</a><br>
Users in mainland China can sponsor me on "Afdian":<br>
<a href="https://afdian.com/a/xuejianxianzun" target="_blank">https://afdian.com/a/xuejianxianzun</a><br>
You can also scan the QR code:<br>
<a href="https://github.com/xuejianxianzun/PixivBatchDownloader#%E6%94%AF%E6%8C%81%E5%92%8C%E6%8D%90%E5%8A%A9" target="_blank">View the QR code on GitHub</a>
`,
        `このツールが役に立ったと思われる場合は、スポンサーになることをご検討ください。ありがとうございます。<br>
以下の Patreon でご支援いただけます：<br>
<a href="https://www.patreon.com/xuejianxianzun" target="_blank">https://www.patreon.com/xuejianxianzun</a><br>
中国本土のユーザーは「愛発電（Afdian）」でご支援いただけます：<br>
<a href="https://afdian.com/a/xuejianxianzun" target="_blank">https://afdian.com/a/xuejianxianzun</a><br>
QR コードをスキャンすることもできます：<br>
<a href="https://github.com/xuejianxianzun/PixivBatchDownloader#%E6%94%AF%E6%8C%81%E5%92%8C%E6%8D%90%E5%8A%A9" target="_blank">GitHub で QR コードを確認する</a>
`,
        `이 도구가 도움이 된다면 후원해 보시기 바랍니다. 감사합니다!<br>
Patreon에서 저를 후원해 주세요:<br>
<a href="https://www.patreon.com/xuejianxianzun" target="_blank">https://www.patreon.com/xuejianxianzun</a><br>
중국 본토 사용자는 "아프디안(Afdian)"에서 후원하실 수 있습니다:<br>
<a href="https://afdian.com/a/xuejianxianzun" target="_blank">https://afdian.com/a/xuejianxianzun</a><br>
QR 코드를 스캔할 수도 있습니다:<br>
<a href="https://github.com/xuejianxianzun/PixivBatchDownloader#%E6%94%AF%E6%8C%81%E5%92%8C%E6%8D%90%E5%8A%A9" target="_blank">GitHub에서 QR 코드 보기</a>
`,
        `Если вы считаете этот инструмент полезным, пожалуйста, рассмотрите возможность спонсировать меня. Спасибо!<br>
Вы можете спонсировать меня на Patreon:<br>
<a href="https://www.patreon.com/xuejianxianzun" target="_blank">https://www.patreon.com/xuejianxianzun</a><br>
Пользователи из материкового Китая могут спонсировать меня через «Afdian»:<br>
<a href="https://afdian.com/a/xuejianxianzun" target="_blank">https://afdian.com/a/xuejianxianzun</a><br>
Также можно отсканировать QR-код:<br>
<a href="https://github.com/xuejianxianzun/PixivBatchDownloader#%E6%94%AF%E6%8C%81%E5%92%8C%E6%8D%90%E5%8A%A9" target="_blank">Посмотреть QR-код на GitHub</a>
`,
    ],
    _隐藏下载面板: [
        `隐藏下载面板（Alt + X）`,
        `隱藏下載面板（Alt + X）`,
        `Hide the download panel (Alt + X)`,
        `ダウンロードパネルを非表示にする（Alt + X）`,
        `다운로드 패널 숨기기 (Alt + X)`,
        `Скрыть панель загрузки (Alt + X)`,
    ],
    _显示下载面板: [
        `显示下载面板 (Alt + X)`,
        `顯示下載面板 (Alt + X)`,
        `Show download panel (Alt + X)`,
        `ダウンロードパネルを表示 (Alt + X)`,
        `다운로드 패널 보이기 (Alt + X)`,
        `Показать панель загрузки (Alt + X)`,
    ],
    _输出内容太多已经为你保存到文件: [
        `因为输出内容太多，已经为您保存到文件。`,
        `因為輸出內容太多，已經為你儲存到檔案。`,
        `Because there is too much output, it has been saved to a file.`,
        `出力内容が多いため、ファイルに保存しました。`,
        `출력 내용이 너무 많아, 파일로 저장했습니다.`,
        `Из-за большого объема выходных данных они были сохранены в файл.`,
    ],
    _保存: [`保存`, `儲存`, `Save`, `保存`, `저장`, `Сохранить`],
    _加载: [`加载`, `載入`, `Load`, `ロード`, `불러오기`, `Загрузить`],
    _保存命名规则提示: [
        `保存命名规则，最多 20 个`,
        `儲存命名規則，最多 20 個`,
        `Save naming rule, up to 20`,
        `命名規則を保存します。最大 20 個まで`,
        `명명 규칙 저장, 최대 20개`,
        `Сохранить правила названий, до 20.`,
    ],
    _已保存命名规则: [
        `已保存命名规则`,
        `已儲存命名規則`,
        `Naming rule saved`,
        `命名規則を保存しました`,
        `명명 규칙이 저장되었습니다.`,
        `Правила названий сохранены`,
    ],
    _快速下载本页: [
        `快速下载本页作品 (Alt + Q)`,
        `快速下載本頁作品 (Alt + Q)`,
        `Download the works on this page quickly (Alt + Q)`,
        `このページの作品をすばやくダウンロードする (Alt + Q)`,
        `이 페이지의 작품 빠르게 다운로드 (Alt + Q)`,
        `Быстро скачать работы на этой странице (Alt + Q)`,
    ],
    _高亮显示关键字: [
        `<span class="key">高亮</span>显示关键字`,
        `<span class="key">標明</span>顯示關鍵字`,
        `<span class="key">Highlight</span> keywords`,
        `<span class="key">強調</span>表示キーワード`,
        `<span class="key">강조</span> 키워드 표시`,
        `<span class="key">Выделить</span> ключевые слова`,
    ],
    _导出: [
        `导出`,
        `匯出`,
        `Export`,
        `エクスポート`,
        `내보내기`,
        `Экспортировать`,
    ],
    _导入: [`导入`, `匯入`, `Import`, `インポート`, `불러오기`, `Импортировать`],
    _清除: [`清除`, `清除`, `Clear`, `クリア`, `비우기`, `Очистить`],
    _管理设置: [
        `管理<span class="key">设置</span>`,
        `管理<span class="key">設定</span>`,
        `Manage <span class="key">settings</span>`,
        `<span class="key">設定</span>の管理`,
        `<span class="key">설정</span> 관리`,
        `Управление <span class="key">настройками</span>`,
    ],
    _导出设置: [
        `导出设置`,
        `匯出設定`,
        `Export settings`,
        `設定をエクスポート`,
        `설정 내보내기`,
        `Экспорт настроек`,
    ],
    _导入设置: [
        `导入设置`,
        `匯入設定`,
        `Import settings`,
        `設定をインポート`,
        `설정 불러오기`,
        `Импорт настроек`,
    ],
    _重置设置: [
        `重置设置`,
        `重設設定`,
        `Reset settings`,
        `設定をリセット`,
        `설정 초기화`,
        `Сбросить настройки`,
    ],
    _自动检测: [
        `自动检测`,
        `自動偵測`,
        `Auto-detect`,
        `自動検出`,
        `자동`,
        `Автоопределение`,
    ],
    _显示高级设置: [
        `显示<span class="key">高级</span>设置`,
        `顯示<span class="key">進階</span>設定`,
        `Show <span class="key">advanced</span> settings`,
        `<span class="key">詳細</span>設定を表示する`,
        `<span class="key">고급</span> 설정 보기`,
        `Показать <span class="key">расширенные</span> настройки`,
    ],
    _显示高级设置说明: [
        `被隐藏的设置仍然会发挥作用`,
        `被隱藏的設定仍然會發揮作用`,
        `Hidden settings will still work`,
        `隠していた設定がそのまま機能する`,
        `숨겨진 설정은 계속 작동합니다.`,
        `Скрытые настройки все равно будут работать.`,
    ],
    _下载完成后显示通知: [
        `下载完成后显示<span class="key">通知</span>`,
        `下載完成後顯示<span class="key">通知</span>`,
        `Show <span class="key">notification</span> after download is complete`,
        `ダウンロードが完了した後に<span class="key">通知</span>を表示する`,
        `다운로드가 완료되면 <span class="key">알림</span> 표시`,
        `Показать <span class="key">уведомление</span> после завершения загрузки`,
    ],
    _下载完成后显示通知的说明: [
        `当所有文件下载完成后显示一条系统通知。可能会请求通知权限。`,
        `當所有檔案下載完成後顯示一條系統通知。可能會請求通知許可權。`,
        `Show a system notification when all files have been downloaded. May require notification permission.`,
        `すべてのファイルのダウンロードが完了したらシステム通知を表示します。通知の許可が必要になる場合があります。`,
        `모든 파일이 다운로드되면 시스템 알림을 표시합니다. 알림 권한이 필요할 수 있습니다.`,
        `После завершения загрузки всех файлов отображается системное уведомление. Может потребоваться разрешение на уведомления.`,
    ],
    _下载完毕2: [
        `下载完毕`,
        `下載完畢`,
        `Download complete`,
        `ダウンロードが完了しました`,
        `다운로드 완료`,
        `Загрузка завершена`,
    ],
    _在序号前面填充0: [
        `在序号前面<span class="key">填充 0</span>`,
        `在序號前面<span class="key">填充 0</span>`,
        `<span class="key">Pad with 0</span> in front of the serial number`,
        `シリアル番号の前に<span class="key">0</span>を記入`,
        `일련번호 앞 <span class="key">0 채우기</span>`,
        `Добавить <span class="key">0</span> перед порядковым номером`,
    ],
    _在序号前面填充0的说明: [
        `这可以解决一些软件不能正确的按照文件名来排序文件的问题。`,
        `這可以解決一些軟體不能正確的按照檔名來排序檔案的問題。`,
        `This can solve the problem that some software cannot correctly sort files by file name.`,
        `これにより、一部のソフトウェアがファイルをファイル名で正しくソートできないという問題を解決できます。`,
        `이것은 일부 소프트웨어가 파일 이름별로 파일을 올바르게 정렬할 수 없는 문제를 해결할 수 있습니다.`,
        `Это решает проблему, когда некоторые программы не могут правильно сортировать файлы по имени.`,
    ],
    _序号总长度: [
        `序号总长度`,
        `序號總長度`,
        `Total length of serial number`,
        `シリアル番号の全長`,
        `일련번호 전체 길이`,
        `Общая длина номера`,
    ],
    _不下载重复文件: [
        `不下载<span class="key">重复</span>文件`,
        `不下載<span class="key">重複</span>檔案`,
        `Don't download <span class="key">duplicate</span> files`,
        `<span class="key">重複</span>するファイルをダウンロードしない`,
        `<span class="key">중복</span>파일 다운로드하지 않기`,
        `Не загружать <span class="key">повторяющиеся</span> файлы`,
    ],
    _不下载重复文件的提示: [
        `下载器会保存自己的下载记录。每个下载成功（保存到硬盘）的文件都会保存一条下载记录。下载失败的文件不会产生下载记录。<br>
    如果你启用了“不下载重复文件”功能，那么下载器会在下载每一个文件前检查下载记录，如果它是重复文件，下载器就会跳过它（不下载它）。<br>
    <br>
    补充说明：<br>
    - 这不是一个可靠的功能。下载器没有权限读取硬盘上的文件，所以只能依赖自己保存的下载记录。如果你把下载过的文件删除了，下载器是不会知道的，依然会认为文件下载过，从而跳过下载。如果有时你确实需要重新下载，可以关闭此功能。<br>
    - 下载器的下载记录保存在浏览器的 IndexedDB 里。它不是浏览器的下载记录，所以清除浏览器的下载记录不会影响此功能。额外提一句，如果浏览器的下载记录太多，会导致浏览器在启动时卡住一段时间。如果你遇到了此问题，应该清除浏览器的下载记录。<br>
    - 注意：清除浏览器的数据时，清除“Cookie 及其他网站数据”会导致下载器的下载记录被清空！如果你要清理此项，可以提前导出下载记录，以避免丢失下载记录。<br>
    - 如果你使用多个设备或浏览器，可以点击“导出”按钮导出下载器的下载记录，然后在新的设备上导入。<br>
    - 如果你想清空下载器的下载记录，可以点击此设置右边的“清除”按钮。<br>
    `,
        `下載器會儲存自己的下載記錄。每個下載成功（儲存到硬碟）的檔案都會儲存一條下載記錄。下載失敗的檔案不會產生下載記錄。<br>
    如果你啟用了"不下載重複檔案"功能，那麼下載器會在下載每一個檔案前檢查下載記錄，如果它是重複檔案，下載器就會跳過它（不下載它）。<br>
    <br>
    補充說明：<br>
    - 這不是一個可靠的功能。下載器沒有許可權讀取硬碟上的檔案，所以只能依賴自己儲存的下載記錄。如果你把下載過的檔案刪除了，下載器是不會知道的，依然會認為檔案下載過，從而跳過下載。如果有時你確實需要重新下載，可以關閉此功能。<br>
    - 下載器的下載記錄儲存在瀏覽器的 IndexedDB 裡。它不是瀏覽器的下載記錄，所以清除瀏覽器的下載記錄不會影響此功能。額外提一句，如果瀏覽器的下載記錄太多，會導致瀏覽器在啟動時卡住一段時間。如果你遇到了此問題，應該清除瀏覽器的下載記錄。<br>
    - 注意：清除瀏覽器的資料時，清除"Cookie 及其他網站資料"會導致下載器的下載記錄被清空！如果你要清理此項，可以提前匯出下載記錄，以避免丟失下載記錄。<br>
    - 如果你使用多個裝置或瀏覽器，可以點選"匯出"按鈕匯出下載器的下載記錄，然後在新的裝置上匯入。<br>
    - 如果你想清空下載器的下載記錄，可以點選此設定右邊的"清除"按鈕。<br>
    `,
        `This downloader will save its own download record. Each file that is successfully downloaded (saved to disk) will have a download record saved. Files that fail to download will not have a download record. <br>
    If you enable the "Do not download duplicate files" feature, the downloader will check the download record before downloading each file. If it is a duplicate file, the downloader will skip it (not download it). <br>
    <br>
    Additional notes: <br>
    - This is not a reliable feature. The downloader does not have permission to read files on the disk, so it can only rely on its own saved download records. If you delete a downloaded file, the downloader will not know and will still think that the file has been downloaded and skip the download. If you do need to re-download sometimes, you can turn this feature off. <br>
    - The downloader's download record is saved in the browser's IndexedDB. It is not the browser's download history, so clearing the browser's download history will not affect this feature. As an extra note, if the browser has too many download history entries, it will cause the browser to get stuck for a while when it starts. If you encounter this problem, you should clear the browser's download history. <br>
    - Note: When clearing the browser's data, clearing "Cookies and other website data" will cause the downloader's download record to be cleared! If you want to clear this item, you can export the download record in advance to avoid losing the download record. <br>
    - If you use multiple devices or browsers, you can click the "Export" button to export the downloader's download record, and then import it on a new device. <br>
    - If you want to clear the downloader's download record, you can click the "Clear" button to the right of this setting. <br>
    `,
        `このダウンローダーは独自のダウンロード履歴を保存します。正常にダウンロード（ディスクに保存）されたファイルにはダウンロード記録が保存されます。ダウンロードに失敗したファイルにはダウンロード記録は保存されません。<br>
    「<span class="key">重複</span>するファイルをダウンロードしない」機能を有効にすると、ダウンローダーは各ファイルをダウンロードする前にダウンロード記録を確認します。重複ファイルの場合は、ダウンローダーはそのファイルをスキップ（ダウンロードしない）します。<br>
    <br>
    補足事項：<br>
    - これは信頼できる機能ではありません。ダウンローダーはディスク上のファイルを読み取る権限がないため、保存されたダウンロード記録のみに依存します。ダウンロード済みのファイルを削除しても、ダウンローダーはそれを認識できず、ファイルがダウンロード済みであると認識してダウンロードをスキップします。再ダウンロードが必要な場合は、この機能をオフにすることができます。<br>
    - ダウンローダーのダウンロード履歴はブラウザのIndexedDBに保存されます。これはブラウザのダウンロード履歴ではないため、ブラウザのダウンロード履歴を消去してもこの機能には影響しません。なお、ブラウザにダウンロード履歴が多すぎると、起動時にしばらくフリーズすることがあります。この問題が発生した場合は、ブラウザのダウンロード履歴を消去することをお勧めします。<br>
    - 注：ブラウザのデータを消去する際に、「Cookieとその他のウェブサイトデータ」を消去すると、ダウンローダーのダウンロード履歴も消去されます。この項目を消去する場合は、ダウンロード履歴の損失を防ぐために、事前にダウンロード履歴をエクスポートしておくことをお勧めします。 <br>
    - 複数のデバイスやブラウザを使用している場合は、「エクスポート」ボタンをクリックしてダウンローダーのダウンロード履歴をエクスポートし、新しいデバイスにインポートすることができます。<br>
    - ダウンローダーのダウンロード履歴を消去したい場合は、この設定の右側にある「クリア」ボタンをクリックしてください。<br>
    `,
        `이 다운로더는 자체 다운로드 기록을 저장합니다. 성공적으로 다운로드된(디스크에 저장된) 각 파일에는 다운로드 기록이 저장됩니다. 다운로드에 실패한 파일에는 다운로드 기록이 없습니다. <br>
    "<span class="key">중복</span>파일 다운로드 안 함" 기능을 활성화하면 다운로더는 각 파일을 다운로드하기 전에 다운로드 기록을 확인합니다. 중복 파일인 경우, 다운로더는 해당 파일을 건너뜁니다(다운로드하지 않습니다). <br>
    <br>
    추가 참고 사항: <br>
    - 이 기능은 신뢰할 수 없습니다. 다운로더는 디스크에 있는 파일을 읽을 권한이 없으므로 자체 저장된 다운로드 기록에만 의존합니다. 다운로드한 파일을 삭제하면 다운로더는 해당 파일이 다운로드된 것으로 인식하지 못하고 다운로드를 건너뜁니다. 다시 다운로드해야 하는 경우 이 기능을 끌 수 있습니다. <br>
    - 다운로더의 다운로드 기록은 브라우저의 IndexedDB에 저장됩니다. 브라우저의 다운로드 기록이 아니므로 브라우저의 다운로드 기록을 삭제해도 이 기능에는 영향을 미치지 않습니다. 참고로, 브라우저에 다운로드 기록이 너무 많으면 브라우저가 시작 시 잠시 멈춥니다. 이 문제가 발생하면 브라우저의 다운로드 기록을 삭제해야 합니다. <br>
    - 참고: 브라우저 데이터를 삭제할 때 "쿠키 및 기타 웹사이트 데이터"를 삭제하면 다운로더의 다운로드 기록이 삭제됩니다! 이 항목을 삭제하려면 다운로드 기록을 미리 내보내어 다운로드 기록이 손실되는 것을 방지할 수 있습니다. <br>
    - 여러 기기 또는 브라우저를 사용하는 경우, "내보내기" 버튼을 클릭하여 다운로더의 다운로드 기록을 내보낸 후 새 기기로 가져올 수 있습니다. <br>
    - 다운로더의 다운로드 기록을 지우려면 이 설정 오른쪽에 있는 "지우기" 버튼을 클릭하세요. <br>
    `,
        `Загрузчик сохраняет собственную историю загрузок. Каждый успешно загруженный файл (сохраненный на диск) получает запись в истории загрузок. Файлы, которые не удалось загрузить, не записываются.<br>
    Если вы включите функцию «Не загружать <span class="key">повторяющиеся</span> файлы», загрузчик будет проверять историю загрузок перед загрузкой каждого файла. Если файл является повторяющимся, загрузчик пропустит его (не будет загружать).<br>
    <br>
    Дополнительные пояснения:<br>
    - Это не надежная функция. У загрузчика нет прав на чтение файлов на диске, поэтому он может полагаться только на сохраненную историю загрузок. Если вы удалили загруженный файл, загрузчик этого не узнает и будет считать, что файл уже загружен, пропуская загрузку. Если вам нужно повторно загрузить файлы, вы можете отключить эту функцию.<br>
    - История загрузок сохраняется в IndexedDB браузера. Это не история загрузок браузера, поэтому очистка истории загрузок браузера не влияет на эту функцию. Дополнительно: если в браузере слишком много записей в истории загрузок, это может привести к зависанию браузера при запуске. Если вы столкнулись с этой проблемой, очистите историю загрузок браузера.<br>
    - Внимание: при очистке данных браузера удаление «Cookies и других данных сайтов» приведет к удалению истории загрузок загрузчика! Если вы планируете очистить эти данные, экспортируйте историю загрузок заранее, чтобы избежать потери данных.<br>
    - Если вы используете несколько устройств или браузеров, вы можете нажать кнопку «Экспортировать», чтобы экспортировать историю загрузок, а затем импортировать ее на новое устройство.<br>
    - Если вы хотите очистить историю загрузок загрузчика, нажмите кнопку «Очистить» справа от этой настройки.<br>
    `,
    ],
    _下载记录已清除: [
        `下载记录已清除`,
        `已清除下載紀錄`,
        `Download record has been cleared`,
        `ダウンロード履歴がクリアされました`,
        `다운로드 기록이 비워졌습니다`,
        `История загрузок очищена`,
    ],
    _跳过下载因为重复文件: [
        `检测到文件 {} 已经下载过，跳过此次下载`,
        `偵測到檔案 {} 已經下載過，跳過此次下載。`,
        `Detected that file {} has already been downloaded, skipping this download.`,
        `ファイル {} はすでにダウンロード済みであることを検出しました。今回のダウンロードをスキップします。`,
        `파일 {}이(가) 이미 다운로드되어 있어, 다운로드를 건너뜁니다`,
        `Обнаружено, что файл {} уже загружен, загрузка пропущена`,
    ],
    _导入下载记录: [
        `导入下载记录`,
        `匯入下載紀錄`,
        `Import download record`,
        `ダウンロード記録をインポート`,
        `다운로드 기록 불러오기`,
        `Импортировать историю загрузок`,
    ],
    _HowToUse: [
        `点击页面右侧的蓝色按钮可以打开下载器面板。<br>下载器可以在不同的页面里下载不同的内容，例如首页、用户主页、文章页面。<br><br>下载的文件保存在浏览器的下载目录里。<br><br>建议您在浏览器的下载设置中关闭“下载前询问每个文件的保存位置”。<br><br><strong>下载器不能绕过付费限制。</strong>`,
        `點選頁面右側的藍色按鈕可以開啟下載器面板。<br>下載器可以在不同的頁面裡下載不同的內容，例如首頁、使用者主頁、文章頁面。<br><br>下載的檔案儲存在瀏覽器的下載目錄裡。<br><br>請不要在瀏覽器的下載選項裡選取「下載每個檔案前先詢問儲存位置」。<br><br><strong>下載器不能繞過付費限制。</strong>`,
        `Click the blue button on the right side of the page to open the downloader panel.<br>The downloader can download different content on different pages, such as the home page, user home page, and article page.<br><br>The downloaded files are saved in the browser's download folder.<br><br>It is recommended to turn off "Ask where to save each file before downloading" in the browser's download settings.<br><br><strong>The downloader cannot bypass paid restrictions.</strong>`,
        `ページ右側の青いボタンをクリックすると、ダウンローダーパネルが開きます。<br>ダウンローダーは、ホームページ、ユーザーホームページ、記事ページなど、さまざまなページのさまざまなコンテンツをダウンロードできます。<br><br>ダウンロードしたファイルは、ブラウザのダウンロードディレクトリに保存されます。<br><br>ブラウザのダウンロード設定で 「 ダウンロード前に各ファイルの保存場所を確認する 」 をオフにすることをお勧めします。<br><br><strong>ダウンローダーは、有料の制限を回避できません。</strong>`,
        `페이지 오른쪽에 있는 파란색 버튼을 클릭하면 다운로드 패널이 열립니다。<br>다운로더는 홈페이지, 사용자 홈페이지, 기사 페이지 등 다양한 페이지에서 다양한 콘텐츠를 다운로드할 수 있습니다。<br><br>다운로드한 파일은 브라우저의 다운로드 디렉토리에 저장됩니다。<br><br>브라우저의 다운로드 설정에서 "다운로드 전에 각 파일의 저장 위치 확인"을 끄는 것이 좋습니다。<br><br><strong>다운로더는 유료 제한을 우회할 수 없습니다。</strong>`,
        `Нажмите синюю кнопку справа на странице, чтобы открыть панель загрузчика.<br>Загрузчик может загружать различный контент на разных страницах, например, на главной странице, странице пользователя или странице статьи.<br><br>Загруженные файлы сохраняются в папке загрузок браузера.<br><br>Рекомендуется отключить в настройках браузера опцию «Запрашивать место сохранения каждого файла перед загрузкой».<br><br><strong>Загрузчик не может обойти платные ограничения.</strong>`,
    ],
    _开始下载: [
        `开始下载`,
        `開始下載`,
        `Start download`,
        `開始`,
        `다운로드 시작`,
        `Начать загрузку`,
    ],
    _暂停下载: [
        `暂停下载`,
        `暫停下載`,
        `Pause download`,
        `一時停止`,
        `다운로드 일시중지`,
        `Приостановить загрузку`,
    ],
    _停止下载: [
        `停止下载`,
        `停止下載`,
        `Stop download`,
        `停止`,
        `다운로드 정지`,
        `Остановить загрузку`,
    ],
    _下载进度: [
        `下载进度`,
        `下載進度`,
        `Download progress`,
        `ダウンロード進捗`,
        `다운로드 진행률`,
        `Прогресс загрузки`,
    ],
    _数据清除完毕: [
        `数据清除完毕`,
        `資料清除完畢`,
        `Data cleared`,
        `データがクリアされました`,
        `데이터가 비워졌습니다`,
        `Данные очищены`,
    ],
    _已跳过n个文件: [
        `已跳过 {} 个文件`,
        `已跳過 {} 個檔案`,
        `{} files skipped`,
        `{} 個のファイルをスキップしました`,
        `{}개의 파일을 건너뛰었습니다`,
        `Пропущено {} файлов`,
    ],
    _统一网址格式: [
        `统一<span class="key">网址</span>格式`,
        `統一<span class="key">網址</span>格式`,
        `Unified <span class="key">URL</span> Format`,
        `統一 <span class="key">URL</span> 形式`,
        `통합 <span class="key">URL</span> 형식`,
        `Унифицированный формат <span class="key">URL</span>`,
    ],
    _统一网址格式的说明: [
        `保持用户名在域名之后，例如：https://www.fanbox.cc/@creator_id`,
        `保持使用者名稱在域名後面，例如：https://www.fanbox.cc/@creator_id`,
        `Keep the username after the domain name, for example: https://www.fanbox.cc/@creator_id`,
        `ユーザー名はドメイン名の後にあります。例: https://www.fanbox.cc/@creator_id`,
        `도메인 이름 뒤에 사용자 이름을 유지합니다. 예를 들면 다음과 같습니다. https://www.fanbox.cc/@creator_id`,
        `Сохранять имя пользователя после домена, например: https://www.fanbox.cc/@creator_id`,
    ],
    _正在保存抓取结果: [
        `正在保存抓取结果`,
        `正在儲存擷取結果`,
        `Saving crawl results`,
        `クロール結果を保存しています`,
        `긁어오기 결과 저장 중`,
        `Сохранение результатов сканирования`,
    ],
    _已保存抓取结果: [
        `已保存抓取结果`,
        `已儲存擷取結果`,
        `Crawl results saved`,
        `クロール結果を保存しました`,
        `긁어오기 결과가 저장되었습니다`,
        `Результаты сканирования сохранены`,
    ],
    _正在恢复抓取结果: [
        `正在恢复抓取结果`,
        `正在還原擷取結果`,
        `Restoring crawl results`,
        `クロール結果を復元しています`,
        `긁어오기 결과 복구 중`,
        `Восстановление результатов сканирования`,
    ],
    _已恢复抓取结果: [
        `已恢复抓取结果`,
        `已還原擷取結果`,
        `Crawl results restored`,
        `クロール結果を復元しました`,
        `긁어오기 결과가 복구되었습니다`,
        `Результаты сканирования восстановлены`,
    ],
    _清空已保存的抓取结果: [
        `清空已保存的抓取结果`,
        `清除已儲存的擷取結果`,
        `Clear saved crawl results`,
        `保存したクロール結果をクリアします`,
        `저장된 긁어오기 결과 비우기`,
        `Очистить сохраненные результаты сканирования`,
    ],
    _价格限制: [
        `价格限制`,
        `價格限制`,
        `Price limit`,
        `価格制限`,
        `가격 제한`,
        `Ограничение по цене`,
    ],
    _因为价格限制而跳过的投稿数量: [
        `因为价格限制而跳过的投稿数量：`,
        `因為價格限制而跳過的投稿數量：`,
        `Number of posts skipped due to price limit: `,
        `価格制限によりスキップされた投稿の数: `,
        `가격 제한으로 인해 건너뛴 게시물 수: `,
        `Количество публикаций, пропущенных из-за ограничения по цене:`,
    ],
    _投稿标题必须含有文字: [
        `投稿<span class="key">标题</span>必须含有文字`,
        `投稿<span class="key">標題</span>必須含有文字`,
        `Post <span class="key">title</span> must contain text`,
        `投稿の<span class="key">タイトル</span>にはテキストを含める必要があります`,
        `게시물 <span class="key">제목</span>에는 텍스트가 포함되어야 합니다`,
        `Заголовок <span class="key">публикации</span> должен содержать текст`,
    ],
    _投稿标题不能含有文字: [
        `投稿<span class="key">标题</span>不能含有文字`,
        `投稿<span class="key">標題</span>不能含有文字`,
        `Post <span class="key">title</span> cannot contain text`,
        `投稿の<span class="key">タイトル</span>にテキストを含めることはできません`,
        `게시물 <span class="key">제목</span>은 텍스트를 포함할 수 없습니다`,
        `Заголовок <span class="key">публикации</span> не должен содержать текст`,
    ],
    _文件名中必须含有文字: [
        `<span class="key">文件名</span>中必须含有文字`,
        `<span class="key">檔名</span>中必須含有文字`,
        `<span class="key">File name</span> must contain text`,
        `<span class="key">ファイル名</span>に指定した文字列を含める必要があります`,
        `<span class="key">파일 이름</span>에는 다음이 포함되어야 합니다`,
        `<span class="key">Имя файла</span> должно содержать текст`,
    ],
    _文件名中不能含有文字: [
        `<span class="key">文件名</span>中不能含有文字`,
        `<span class="key">檔名</span>中不能含有文字`,
        `<span class="key">File name</span> cannot contain text`,
        `<span class="key">ファイル名</span>に指定した文字列を含めないでください`,
        `<span class="key">파일 이름</span>에는 다음을 포함할 수 없습니다`,
        `<span class="key">Имя файла</span> не должно содержать текст`,
    ],
    _文件指的是附件: [
        `此处的文件指作者上传的附件（会显示文件名的那些），通常是压缩文件、视频、音频。`,
        `此處的檔案指作者上傳的附件（會顯示檔名的那些），通常是壓縮檔案、影片、音訊。`,
        `The file here refers to the attachment uploaded by the author (the file name will be displayed), usually a compressed file, video, or audio.`,
        `ここでのファイルとは、作成者がアップロードした添付ファイル (ファイル名が表示されます) を指し、通常は圧縮ファイル、ビデオ、またはオーディオです。`,
        `여기서 파일이란 작성자가 업로드한 첨부파일(파일명이 표시됩니다.)을 의미하며 일반적으로 압축된 파일, 비디오, 오디오 등입니다.`,
        `Здесь файлы относятся к вложениям, загруженным автором (с отображаемыми именами файлов), обычно это архивы, видео или аудио.`,
    ],
    _多条文字用逗号分割: [
        `你可以设置多条文字，不区分大小写；每条之间用半角逗号(,)分割`,
        `你可以設定多條文字，不區分大小寫；每條之間用半形逗號(,)分割`,
        `You can set multiple texts. They are not case-sensitive; separate each one with a half-width comma (,).`,
        `複数のテキストを設定でき、大文字と小文字を区別しません。それぞれをカンマ (,) で区切ります`,
        `대소문자를 구분하지 않고 여러 텍스트를 설정할 수 있으며 각각을 쉼표(,)로 구분할 수 있습니다.`,
        `Вы можете указать несколько текстов, без учета регистра; разделяйте их запятой (,).`,
    ],
    _日期时间格式错误: [
        `日期时间格式错误`,
        `日期時間格式錯誤`,
        `Wrong datetime format`,
        `間違った日時形式`,
        `잘못된 날짜/시간 형식`,
        `Неверный формат даты и времени`,
    ],
    _跳过文章因为: [
        `跳过 {} 因为：`,
        `跳過 {} 因為：`,
        `Skip {} because:`,
        `{} をスキップする理由:`,
        `다음과 같은 이유로 {}를 건너뜁니다.`,
        `Пропущено {} по причине:`,
    ],
    _不支持的浏览器: [
        `你的浏览器不能正常使用这个扩展程序，主要原因可能是浏览器内核版本太低，或者存在兼容性问题。<br>建议您更换成最新版本的 Chrome 或 Edge 浏览器。`,
        `你的瀏覽器不能正常使用這個擴充套件程式，主要原因可能是瀏覽器核心版本太低，或者存在相容性問題。<br>建議您更換成最新版本的 Chrome 或 Edge 瀏覽器。`,
        `Your browser cannot use this extension properly. The main reason may be that the browser kernel version is too low, or there is a compatibility problem. <br>We recommend that you switch to the latest version of Chrome or Edge.`,
        `お使いのブラウザでは、この拡張機能を正しく使用できません。主な理由としては、ブラウザのカーネル バージョンが低すぎるか、互換性の問題がある可能性があります。 <br>最新バージョンの Chrome または Edge に切り替えることをお勧めします。`,
        `브라우저에서 이 확장 프로그램을 제대로 사용할 수 없습니다. 주된 이유는 브라우저 커널 버전이 너무 낮거나 호환성 문제가 있기 때문일 수 있습니다. <br>최신 버전의 Chrome 또는 Edge로 전환하는 것이 좋습니다.`,
        `Ваш браузер не может корректно использовать это расширение. Основная причина может заключаться в слишком низкой версии ядра браузера или в проблемах совместимости.<br>Рекомендуется перейти на последнюю версию браузера Chrome или Edge.`,
    ],
    _user_canceled_tip: [
        `未保存该文件，错误代码：USER_CANCELED。原因：用户取消下载，或者被其他软件接管了下载。下载器不会重试下载它。`,
        `未儲存該檔案，錯誤代碼：USER_CANCELED。原因：使用者取消下載，或者被其他軟體接管了下載。下載器不會重試下載它。`,
        `The file was not saved, error code: USER_CANCELED. Reason: the download was canceled by the user, or it was taken over by other software. The downloader will not retry downloading it.`,
        `ファイルは保存されませんでした。エラーコード：USER_CANCELED。原因：ユーザーによるダウンロードのキャンセル、または他のソフトウェアによるダウンロードの引き継ぎ。ダウンローダーはこのファイルの再試行を行いません。`,
        `파일이 저장되지 않았습니다. 오류 코드: USER_CANCELED. 원인: 사용자가 다운로드를 취소했거나 다른 소프트웨어가 다운로드를 가로챘습니다. 다운로더는 이 파일을 다시 시도하지 않습니다.`,
        `Файл не был сохранен, код ошибки: USER_CANCELED. Причина: загрузка отменена пользователем или перехвачена другим программным обеспечением. Загрузчик не будет повторять попытку загрузки этого файла.`,
    ],
    _文件下载失败因为SERVER_BAD_CONTENT: [
        `文件下载失败，错误代码：SERVER_BAD_CONTENT。原因：文件可能已经不存在（404）。`,
        `檔案下載失敗，錯誤代碼：SERVER_BAD_CONTENT。原因：檔案可能已經不存在（404）。`,
        `File download failed, error code: SERVER_BAD_CONTENT. Reason: the file may no longer exist (404).`,
        `ファイルのダウンロードに失敗しました。エラーコード：SERVER_BAD_CONTENT。原因：ファイルが存在しない可能性があります（404）。`,
        `파일 다운로드에 실패했습니다. 오류 코드: SERVER_BAD_CONTENT. 원인: 파일이 더 이상 존재하지 않을 수 있습니다(404).`,
        `Не удалось загрузить файл, код ошибки: SERVER_BAD_CONTENT. Причина: файл, возможно, больше не существует (404).`,
    ],
    _文件下载失败因为SERVER_FAILED: [
        `文件下载失败，错误代码：SERVER_FAILED。原因：服务器端的错误（500）。`,
        `檔案下載失敗，錯誤代碼：SERVER_FAILED。原因：伺服器端的錯誤（500）。`,
        `File download failed, error code: SERVER_FAILED. Reason: a server-side error (500).`,
        `ファイルのダウンロードに失敗しました。エラーコード：SERVER_FAILED。原因：サーバー側のエラー（500）。`,
        `파일 다운로드에 실패했습니다. 오류 코드: SERVER_FAILED. 원인: 서버 측 오류(500).`,
        `Не удалось загрузить файл, код ошибки: SERVER_FAILED. Причина: ошибка на стороне сервера (500).`,
    ],
    _文件下载失败因为NETWORK_FAILED: [
        `文件下载失败，错误代码：NETWORK_FAILED。原因：网络错误，浏览器下载这个文件失败。`,
        `檔案下載失敗，錯誤代碼：NETWORK_FAILED。原因：網路錯誤，瀏覽器下載這個檔案失敗。`,
        `File download failed, error code: NETWORK_FAILED. Reason: a network error occurred and the browser failed to download this file.`,
        `ファイルのダウンロードに失敗しました。エラーコード：NETWORK_FAILED。原因：ネットワークエラーにより、ブラウザでのファイルのダウンロードに失敗しました。`,
        `파일 다운로드에 실패했습니다. 오류 코드: NETWORK_FAILED. 원인: 네트워크 오류로 브라우저가 이 파일을 다운로드하지 못했습니다.`,
        `Не удалось загрузить файл, код ошибки: NETWORK_FAILED. Причина: сетевая ошибка, браузеру не удалось загрузить этот файл.`,
    ],
    _文件下载失败并且错误代码是: [
        `文件下载失败，错误代码：{}`,
        `檔案下載失敗，錯誤代碼：{}`,
        `File download failed, error code: {}`,
        `ファイルのダウンロードに失敗しました。エラーコード：{}`,
        `파일 다운로드에 실패했습니다. 오류 코드: {}`,
        `Не удалось загрузить файл, код ошибки: {}`,
    ],
    _无痕模式里下载失败的提示: [
        `可能的原因：当前页面处于无痕模式里，请在普通模式里下载。下载器会把文件交给浏览器下载，但在无痕模式里，浏览器可能无法下载 fanbox 的付费资源。在普通模式里可以下载。`,
        `可能的原因：目前頁面處於無痕模式裡，請在一般模式裡下載。下載器會把檔案交給瀏覽器下載，但在無痕模式裡，瀏覽器可能無法下載 fanbox 的付費資源。在一般模式裡可以下載。`,
        `Possible cause: this page is in incognito (private) mode. Please download in normal mode. The downloader hands files over to the browser to download them, but in incognito mode the browser may be unable to download paid content from fanbox. Downloading in normal mode works.`,
        `考えられる原因：現在のページがシークレットモードになっています。通常モードでダウンロードしてください。ダウンローダーはファイルのダウンロードをブラウザに任せますが、シークレットモードではブラウザが fanbox の有料コンテンツをダウンロードできない場合があります。通常モードならダウンロードできます。`,
        `가능한 원인: 현재 페이지가 시크릿 모드에 있습니다. 일반 모드에서 다운로드하세요. 다운로더는 파일 다운로드를 브라우저에 맡기지만, 시크릿 모드에서는 브라우저가 fanbox의 유료 콘텐츠를 다운로드하지 못할 수 있습니다. 일반 모드에서는 다운로드할 수 있습니다.`,
        `Возможная причина: текущая страница открыта в режиме инкогнито (приватном режиме). Пожалуйста, скачивайте в обычном режиме. Загрузчик передаёт файлы браузеру для загрузки, но в режиме инкогнито браузер может не суметь скачать платные материалы fanbox. В обычном режиме скачивание работает.`,
    ],
    _文件下载出错时显示文件名和网址: [
        `文件名：{}<br>网址：{}`,
        `檔案名稱：{}<br>網址：{}`,
        `File name: {}<br>URL: {}`,
        `ファイル名：{}<br>URL：{}`,
        `파일 이름: {}<br>URL: {}`,
        `Имя файла: {}<br>URL: {}`,
    ],
    _下载器会跳过这个错误文件的提示: [
        `该文件已经达到重试次数上限，下载器会保存一个同名的 txt 文件，然后跳过它。`,
        `該檔案已達到重試次數上限，下載器會儲存一個同名的 txt 檔案，然後跳過它。`,
        `This file has reached the retry limit. The downloader will save a txt file with the same name and then skip this file.`,
        `このファイルは再試行回数の上限に達しました。ダウンローダーは同名の txt ファイルを保存し、このファイルをスキップします。`,
        `이 파일이 재시도 횟수 상한에 도달했습니다. 다운로더는 같은 이름의 txt 파일을 저장한 후 이 파일을 건너뜁니다.`,
        `Этот файл достиг предела количества повторных попыток. Загрузчик сохранит txt-файл с тем же именем и пропустит этот файл.`,
    ],
    _下载完成后重试出错的文件的提示: [
        `如果你想重试下载出错的文件，可以这样做：<br>
    如果出错的文件较少，你可以选择错误提示里的网址，然后右键，选择“转到”以在新标签页中打开它。如果这个文件能成功加载的话，你可以手动保存它。<br>
    如果出错的文件较多，你可以在所有文件都下载完毕后，再次点击“开始下载”按钮进行重试。建议启用“不下载重复文件”功能以提高效率。`,
        `如果你想重試下載出錯的檔案，可以這樣做：<br>
如果出錯的檔案較少，你可以選擇錯誤提示裡的網址，然後右鍵，選擇「轉到」以在新分頁中開啟它。如果這個檔案能成功載入的話，你可以手動儲存它。<br>
如果出錯的檔案較多，你可以在所有檔案都下載完畢後，再次點擊「開始下載」按鈕進行重試。建議啟用「不下載重複檔案」功能以提高效率。`,
        `If you want to retry the files that failed to download, you can do the following:<br>
If only a few files failed, you can select the URL in the error message, right-click it, and choose "Open link in new tab". If the file loads successfully, you can save it manually.<br>
If many files failed, you can wait until all the other files have finished downloading, then click the "Start download" button again to retry. It is recommended to enable the "Do not download duplicate files" option to improve efficiency.`,
        `ダウンロードに失敗したファイルを再試行したい場合は、次のようにしてください：<br>
失敗したファイルが少ない場合は、エラー情報内の URL を選択して右クリックし、「新しいタブでリンクを開く」を選択してください。ファイルが正常に読み込まれた場合は、手動で保存できます。<br>
失敗したファイルが多い場合は、すべてのファイルのダウンロードが完了した後、再度「開始ダウンロード」ボタンをクリックして再試行してください。効率を上げるには「重複するファイルをダウンロードしない」機能を有効にすることをお勧めします。`,
        `다운로드에 실패한 파일을 다시 시도하려면 다음과 같이 하세요：<br>
실패한 파일이 적다면 오류 정보에 있는 URL을 선택한 후 마우스 오른쪽 버튼을 클릭하고 "이동"을 선택하면 새 탭에서 열립니다. 파일이 정상적으로 로드되면 수동으로 저장할 수 있습니다.<br>
실패한 파일이 많다면 모든 파일의 다운로드가 완료된 후 "다운로드 시작" 버튼을 다시 클릭하여 재시도하세요. 효율을 높이려면 "중복파일 다운로드하지 않기" 기능을 활성화하는 것이 좋습니다.`,
        `Если вы хотите повторить загрузку файлов, которые не удалось загрузить, сделайте следующее：<br>
Если таких файлов немного, выделите URL в сообщении об ошибке, нажмите на него правой кнопкой мыши и выберите «Перейти», чтобы открыть его в новой вкладке. Если файл успешно загрузится, вы можете сохранить его вручную.<br>
Если таких файлов много, дождитесь завершения загрузки всех остальных файлов и снова нажмите кнопку «Начать загрузку». Для повышения эффективности рекомендуется включить функцию «Не загружать повторяющиеся файлы».`,
    ],
    _文件下载失败下面是错误信息: [
        `文件下载失败，下面是错误信息：`,
        `檔案下載失敗，下面是錯誤資訊：`,
        `File download failed, here is the error information:`,
        `ファイルのダウンロードに失敗しました。以下はエラー情報です：`,
        `파일 다운로드에 실패했습니다. 아래는 오류 정보입니다:`,
        `Не удалось загрузить файл, ниже приведена информация об ошибке:`,
    ],
    _yandex浏览器的警告: [
        `如果你在 Yandex 浏览器（Android）上使用 Pixiv Fanbox Downloader，请换成 Kiwi 浏览器。<br>
    因为下载器在最近将会升级到 Manifest version 3，但是 Yandex 浏览器不支持 Manifest version 3， 所以它不能使用新版本的下载器。`,
        `如果你在 Yandex 瀏覽器（Android）上使用 Pixiv Fanbox Downloader，請換成 Kiwi 瀏覽器。<br>
因為下載器在最近將會升級到 Manifest version 3，但是 Yandex 瀏覽器不支援 Manifest version 3， 所以它不能使用新版本的下載器。`,
        `If you are using Pixiv Fanbox Downloader on Yandex browser（Android）, please switch to Kiwi browser. <br>
Because the downloader will be upgraded to Manifest version 3 in the near future, but Yandex browser does not support Manifest version 3, so it cannot use the new version of the downloader.`,
        `Yandex ブラウザ（Android）で Pixiv Fanbox Downloader を使用している場合は、Kiwi ブラウザに切り替えてください。 <br>
ダウンローダは近いうちにマニフェスト バージョン 3 にアップグレードされますが、Yandex ブラウザはマニフェスト バージョン 3 をサポートしていないため、新しいバージョンのダウンローダを使用することはできません。`,
        `Yandex Browser(Android)에서 Pixiv Fanbox Downloader를 사용하는 경우 Kiwi 브라우저로 전환하십시오. <br>
다운로더는 가까운 시일 내에 Manifest 버전 3으로 업그레이드되지만 Yandex 브라우저는 Manifest 버전 3을 지원하지 않으므로 새 버전의 다운로더를 사용할 수 없습니다.`,
        `Если вы используете Pixiv Fanbox Downloader в браузере Yandex (Android), пожалуйста, переключитесь на браузер Kiwi.<br>
Загрузчик скоро будет обновлен до Manifest версии 3, но браузер Yandex не поддерживает Manifest версии 3, поэтому он не сможет использовать новую версию загрузчика.`,
    ],
    _图片的命名规则: [
        `图片的<span class="key">命名规则</span>`,
        `圖片的<span class="key">命名規則</span>`,
        `<span class="key">Naming rule</span> for image files`,
        `画像ファイルの<span class="key">命名規則</span>`,
        `이미지 파일의<span class="key">명명 규칙</span>`,
        `<span class="key">Правила названий</span> для файлов изображений`,
    ],
    _非图片的命名规则: [
        `<span class="key">非图片</span>的命名规则`,
        `<span class="key">非圖片</span>的命名規則`,
        `Naming rule for <span class="key">non-image files</span>`,
        `<span class="key">画像以外</span>のファイルの命名規則`,
        `<span class="key">이미지가 아닌</span> 파일의 명명 규칙`,
        `<span class="key">Не являющиеся изображениями</span> правила названий файлов`,
    ],
    _任一: [`任一`, `任一`, `Any`, `何れか`, `어느 하나`, `Любой`],
    _提示会把外链保存到文件: [
        `这次的抓取结果里有一些网址，它们通常是外部链接。下载器会把它们保存到以“links-”开头的文件里，你可以手动处理。`,
        `這次的擷取結果裡有一些網址，它們通常是外部連結。下載器會把它們儲存到以「links-」開頭的檔案裡，你可以手動處理。`,
        `This crawl result contains some URLs, which are usually external links. The downloader will save them in a file whose name begins with "links-". You can handle them manually.`,
        `今回のクロール結果には、通常外部リンクである URL がいくつか含まれています。ダウンローダーはそれらを「links-」で始まるファイルに保存します。手動で処理できます。`,
        `이번 크롤링 결과에는 일반적으로 외부 링크인 URL이 일부 포함되어 있습니다. 다운로더는 이를 "links-"로 시작하는 파일에 저장하며, 수동으로 처리할 수 있습니다.`,
        `В результатах этого сканирования есть несколько URL-адресов, обычно это внешние ссылки. Загрузчик сохранит их в файл, имя которого начинается с "links-". Вы можете обработать их вручную.`,
    ],
    _下载器会等待几分钟然后再继续抓取: [
        `下载器会等待几分钟，然后再继续抓取。`,
        `下載器會等待幾分鐘，然後再繼續抓取。`,
        `The downloader will wait a few minutes before continuing to crawl.`,
        `ダウンローダーは数分間待機してから、クロールを続行します。`,
        `다운로더가 몇 분 기다린 후 크롤링을 계속합니다.`,
        `Загрузчик подождет несколько минут, а затем продолжит сканирование.`,
    ],
    _抓取间隔: [
        `抓取<span class="key">间隔</span>`,
        `抓取<span class="key">間隔</span>`,
        `Crawl <span class="key">interval</span>`,
        `クロール<span class="key">間隔</span>`,
        `크롤링 <span class="key">간격</span>`,
        `Интервал <span class="key">сканирования</span>`,
    ],
    _抓取间隔的说明: [
        `抓取投稿时，每个请求之间的间隔时间，单位是秒。<br>
    这是为了降低下载器发送请求的频率（特别是大量抓取时），从而减少账号被封的可能性。<br>
    你可以修改此设置，最小值是 0（即无限制）。`,
        `抓取投稿時，每個請求之間的間隔時間，單位是秒。<br>
    這是為了降低下載器傳送請求的頻率（特別是大量抓取時），從而減少賬號被封的可能性。<br>
    你可以修改此設定，最小值是 0（即無限制）。`,
        `The time interval between each request when crawling posts, in seconds. <br>
    This is intended to reduce the frequency of requests sent by the downloader (especially when crawling large volumes), thereby reducing the likelihood of your account being blocked. <br>
    You can modify this setting; the minimum value is 0 (no limit). `,
        `投稿をクロールする際の各リクエスト間の時間間隔（秒単位）。<br>
    これは、ダウンローダーから送信されるリクエストの頻度を減らすことを目的としています（特に大量の投稿をクロールする場合）。これにより、アカウントがブロックされる可能性が低減されます。<br>
    この設定は変更できます。最小値は 0（制限なし）です。`,
        `게시물을 크롤링할 때 각 요청 사이의 시간 간격(초)입니다. <br>
    이 설정은 다운로더가 보내는 요청 빈도를 줄이기 위한 것입니다(특히 대용량 게시물을 크롤링할 때). 따라서 계정이 차단될 가능성이 줄어듭니다. <br>
    이 설정은 수정할 수 있으며, 최소값은 0(제한 없음)입니다. `,
        `Интервал времени между каждым запросом при сканировании публикаций, в секундах.<br>
    Это сделано для снижения частоты запросов, отправляемых загрузчиком (особенно при сканировании больших объемов), чтобы уменьшить вероятность блокировки вашего аккаунта.<br>
    Вы можете изменить эту настройку; минимальное значение — 0 (без ограничений).`,
    ],
    _下载间隔: [
        `下载<span class="key">间隔</span>`,
        `下載<span class="key">間隔</span>`,
        `Download <span class="key">interval</span>`,
        `ダウンロード<span class="key">間隔</span>`,
        `다운로드 <span class="key">간격</span>`,
        `Интервал <span class="key">загрузки</span>`,
    ],
    _秒: [`秒`, `秒`, `seconds`, `秒`, `초`, `секунд`],
    _间隔时间: [
        `间隔时间：`,
        `間隔時間：`,
        `Interval time:`,
        `インターバル時間：`,
        `간격 시간:`,
        `Интервал времени:`,
    ],
    _下载间隔的说明: [
        `每隔一定时间开始一次下载，单位是秒。<br>
    默认值为 1，即每小时最多会从 Fanbox 下载 3600 个文件。<br>
    这是为了降低从 Fanbox 下载文件的频率（特别是下载体积较小的图片时），从而减少账号被封的可能性。<br>
    你可以修改此设置，最小值是 0（即无限制）。`,
        `每隔一定時間開始一次下載，單位是秒。<br>
    預設值為 1，即每小時最多會從 Fanbox 下載 3600 個檔案。<br>
    這是為了降低從 Fanbox 下載檔案的頻率（特別是下載體積較小的圖片時），從而減少賬號被封的可能性。<br>
    你可以修改此設定，最小值是 0（即無限制）。`,
        `The interval at which downloads are initiated, measured in seconds. <br>
    The default value is 1, meaning a maximum of 3,600 files will be downloaded from Fanbox per hour. <br>
    This is intended to reduce the frequency of downloads from Fanbox (especially when downloading small images), thereby reducing the likelihood of your account being blocked. <br>
    You can modify this setting; the minimum value is 0 (no limit). `,
        `ダウンロードを開始する間隔（秒単位）。<br>
    デフォルト値は1で、Fanboxから1時間あたり最大3,600個のファイルがダウンロードされます。<br>
    これは、Fanboxからのダウンロード頻度（特に小さな画像をダウンロードする場合）を減らし、アカウントがブロックされる可能性を減らすことを目的としています。<br>
    この設定は変更できます。最小値は0（制限なし）です。`,
        `다운로드 시작 간격(초)입니다. <br>
    기본값은 1이며, Fanbox에서 시간당 최대 3,600개의 파일이 다운로드됩니다. <br>
    이 설정은 Fanbox에서 다운로드 빈도(특히 작은 이미지 다운로드 시)를 줄여 계정이 차단될 가능성을 줄이기 위한 것입니다. <br>
    이 설정은 수정할 수 있으며, 최소값은 0(제한 없음)입니다. `,
        `Интервал, через который начинается загрузка, измеряется в секундах.<br>
    Значение по умолчанию — 1, что означает максимум 3600 файлов, загружаемых с Fanbox за час.<br>
    Это сделано для снижения частоты загрузок с Fanbox (особенно при загрузке небольших изображений), чтобы уменьшить вероятность блокировки вашего аккаунта.<br>
    Вы можете изменить эту настройку; минимальное значение — 0 (без ограничений).`,
    ],
    _已有抓取结果时进行提醒: [
        `这个标签页里已经有抓取结果了，重新开始抓取会清空这些抓取结果。\n请确认是否要重新开始抓取？`,
        `這個標籤頁裡已經有抓取結果了，重新開始抓取會清空這些抓取結果。\n請確認是否要重新開始抓取？`,
        `There are already crawl results on this tab. Restarting the crawl will clear these crawl results. \nPlease confirm that you want to restart the crawl?`,
        `このタブにはすでにクロール結果があります。クロールを再開すると、これらのクロール結果は消去されます。 \nクロールを再開するかどうかを確認してください?`,
        `이 탭에는 이미 크롤링 결과가 있습니다. 크롤링을 다시 시작하면 크롤링 결과가 지워집니다. \n크롤링을 다시 시작할 것인지 확인해주세요.`,
        `На этой вкладке уже есть результаты сканирования. Перезапуск сканирования очистит эти результаты.\nПожалуйста, подтвердите, хотите ли вы перезапустить сканирование?`,
    ],
    _账户可能被封禁的警告: [
        `<strong>警告</strong>：频繁和大量的抓取、下载可能会导致你的账号被封禁。<br>
    下载器默认会减慢抓取和下载的速度。但如果你的账户依然被封禁，下载器不会承担任何责任。<br>
    当你需要下载很多文件时，建议设置比较大的下载间隔时间。<br><br>`,
        `<strong>警告</strong>：頻繁和大量的抓取、下載可能會導致你的賬號被封禁。<br>
    下載器預設會減慢抓取和下載的速度。但如果你的賬戶依然被封禁，下載器不會承擔任何責任。<br>
    當你需要下載很多檔案時，建議設定比較大的下載間隔時間。<br><br>`,
        `<strong>Warning</strong>: Frequent and heavy crawling and downloading may result in your account being banned. <br>
    The downloader will slow down crawling and downloading speeds by default. However, if your account is still banned, the downloader will not be held responsible. <br>
    If you need to download a lot of files, it is recommended to set a longer download interval. <br><br>`,
        `<strong>警告</strong>: 頻繁かつ大量のクロールやダウンロードを行うと、アカウントがブロックされる可能性があります。<br>
    ダウンローダーはデフォルトでクロールとダウンロードの速度を低下させます。それでもアカウントがブロックされた場合、ダウンローダーは責任を負いません。<br>
    大量のファイルをダウンロードする必要がある場合は、ダウンロード間隔を長めに設定することをお勧めします。<br><br>`,
        `<strong>경고</strong>: 잦은 크롤링 및 다운로드는 계정 차단으로 이어질 수 있습니다。 <br>
    다운로더는 기본적으로 크롤링 및 다운로드 속도를 늦춥니다。 하지만 계정이 여전히 차단된 경우에도 다운로더는 책임을 지지 않습니다。 <br>
    많은 파일을 다운로드해야 하는 경우, 다운로드 간격을 더 길게 설정하는 것이 좋습니다。 <br><br>`,
        `<strong>Предупреждение</strong>: Частые и массовые загрузки и сканирования могут привести к блокировке вашего аккаунта.<br>
    Загрузчик по умолчанию снижает скорость загрузки и сканирования. Однако, если ваш аккаунт все равно будет заблокирован, загрузчик не несет за это ответственности.<br>
    Если вам нужно загрузить много файлов, рекомендуется установить более длинный интервал загрузки.<br>`,
    ],
    _移动端浏览器可能不会建立文件夹的说明: [
        `⚠️如果你使用的是移动端的浏览器，它可能不会建立文件夹。这不是下载器的问题。<br>如果你遇到了这种情况，需要修改命名规则以避免文件名重复。一个简单的方法是把默认命名规则里的 '/' 修改成 '-'。`,
        `⚠️如果你使用的是移動端的瀏覽器，它可能不會建立資料夾。這不是下載器的問題。<br>如果你遇到了這種情況，需要修改命名規則以避免檔名重複。一個簡單的方法是把預設命名規則裡的 '/' 修改成 '-'。`,
        `⚠️If you are using a mobile browser, it may not create a folder. This is not a problem with the downloader. If this happens, you need to modify the naming rules to avoid duplicate file names. A simple way to do this is to change the '/' in the default naming rules to '-'.`,
        `⚠️モバイルブラウザをご利用の場合、フォルダが作成されない場合があります。これはダウンローダーの問題ではありません。このような場合は、ファイル名の重複を避けるために命名規則を変更する必要があります。簡単な方法としては、デフォルトの命名規則の「/」を「-」に変更することです。`,
        `⚠️모바일 브라우저를 사용하는 경우 폴더가 생성되지 않을 수 있습니다. 이는 다운로더 문제가 아닙니다. 이 경우 파일 이름 중복을 방지하기 위해 파일 이름 지정 규칙을 수정해야 합니다. 간단한 방법은 기본 파일 이름 지정 규칙에서 '/'를 '-'로 변경하는 것입니다.`,
        `⚠️Если вы используете мобильный браузер, он может не создавать папки. Это не проблема загрузчика.<br>В таком случае вам нужно изменить правила именования, чтобы избежать дублирования имен файлов. Простой способ — заменить '/' в правилах именования по умолчанию на '-'.`,
    ],
    _在移动版Firefox上提示无法可靠的批量下载: [
        `⚠️在移动版 Firefox 上，下载器无法可靠地批量下载文件（即连续下载多个文件）。这是移动版 Firefox 的限制，不是下载器的问题。`,
        `⚠️在移動版 Firefox 上，下載器無法可靠地批量下載檔案（即連續下載多個檔案）。這是移動版 Firefox 的限制，不是下載器的問題。`,
        `⚠️On Firefox for Android, the downloader cannot reliably download files in batches (i.e., download multiple files in succession). This is a limitation of Firefox for Android, not a problem with the downloader.`,
        `⚠️モバイル版 Firefox では、ダウンローダーはファイルを確実に一括ダウンロードできません（つまり、複数のファイルを連続してダウンロードすること）。これはモバイル版 Firefox の制限であり、ダウンローダーの問題ではありません。`,
        `⚠️모바일 Firefox에서는 다운로더가 파일을 안정적으로 일괄 다운로드할 수 없습니다(즉, 여러 파일을 연속으로 다운로드하는 것). 이는 모바일 Firefox의 제한이며 다운로더의 문제가 아닙니다.`,
        `⚠️В мобильном Firefox загрузчик не может надёжно выполнять пакетную загрузку файлов (то есть последовательную загрузку нескольких файлов). Это ограничение мобильного Firefox, а не проблема загрузчика.`,
    ],
    _请求失败下载器会重试这个请求: [
        `请求失败。下载器会重试这个请求，无须手动处理。`,
        `請求失敗。下載器會重試這個請求，無須手動處理。`,
        `The request failed. The downloader will retry the request, no manual processing is required.`,
        `リクエストが失敗しました。ダウンローダーがリクエストを再試行するため、手動処理は必要ありません。`,
        `요청이 실패했습니다. 다운로더가 요청을 다시 시도하며, 수동 처리는 필요하지 않습니다.`,
        `Запрос не удался. Загрузчик повторит запрос, ручная обработка не требуется.`,
    ],
    _正在自动完成Fanbox验证: [
        `正在自动完成 Fanbox 验证，请稍候`,
        `正在自動完成 Fanbox 驗證，請稍候`,
        `Completing Fanbox verification automatically. Please wait`,
        `Fanbox の認証を自動的に完了しています。しばらくお待ちください`,
        `Fanbox 인증을 자동으로 진행하고 있습니다. 잠시 기다려 주세요`,
        `Автоматически выполняется проверка Fanbox. Пожалуйста, подождите`,
    ],
    _Fanbox验证完成: [
        `Fanbox 验证完成`,
        `Fanbox 驗證完成`,
        `Fanbox verification completed`,
        `Fanbox の認証が完了しました`,
        `Fanbox 인증이 완료되었습니다`,
        `Проверка Fanbox завершена`,
    ],
    _Fanbox自动验证未完成: [
        `Fanbox 自动验证未完成。如果持续失败，请您手动打开一篇投稿（即点击一篇文章）来完成验证，然后回到该页面重新抓取。`,
        `Fanbox 自動驗證未完成。如果持續失敗，請手動開啟一篇投稿（即點擊一篇文章）來完成驗證，然後回到此頁面重新抓取。`,
        `Automatic Fanbox verification could not be completed. If the problem persists, manually open a post (that is, click an article) to complete the verification, then return to this page and start crawling again.`,
        `Fanbox の自動認証を完了できませんでした。失敗が続く場合は、いずれかの投稿を手動で開いて（記事をクリックして）認証を完了し、その後このページに戻って再度クロールしてください。`,
        `Fanbox 자동 인증을 완료하지 못했습니다. 문제가 계속되면 게시물 하나를 직접 열어(게시글을 클릭하여) 인증을 완료한 다음 이 페이지로 돌아와 다시 크롤링해 주세요.`,
        `Не удалось автоматически пройти проверку Fanbox. Если проблема сохраняется, вручную откройте любую публикацию (то есть нажмите на статью), чтобы завершить проверку, затем вернитесь на эту страницу и снова запустите сканирование.`,
    ],
    _每天下载的文件大小限制: [
        `每天下载的文件<span class="key">大小</span>限制`,
        `每天下載的檔案<span class="key">大小</span>限制`,
        `Daily download <span class="key">file size</span> limit`,
        `1日のダウンロード<span class="key">ファイルサイズ</span>制限`,
        `일일 다운로드 <span class="key">파일 크기</span> 제한`,
        `Ограничение на <span class="key">размер</span> файлов для ежедневной загрузки`,
    ],
    _达到每天下载的文件大小限制的说明: [
        `每天下载的文件大小限制。<br><br>这是下载器的一个安全功能，目的是为了避免在一天内下载过多的文件，导致账号被封禁。默认值是 10 GB，这是一个相对安全的限制。达到限制之后，需要等到第二天才能继续下载。<br>如果你想现在就继续下载，可以在下载器界面的下半部分找到“每天下载的文件大小限制”设置，并关闭它。`,
        `每天下載的檔案大小限制。<br><br>這是下載器的一項安全功能，目的是避免在一天內下載過多檔案，導致帳號被封禁。預設值為 10 GB，這是一個相對安全的限制。達到限制後，需要等到第二天才能繼續下載。<br>如果你想現在繼續下載，可以在下載器介面的下半部分找到「每天下載的檔案大小限制」設定，並將其關閉。`,
        `Daily download file size limit.<br><br>This is a safety feature of the downloader, intended to prevent your account from being banned due to downloading too many files in one day. The default value is 10 GB, which is a relatively safe limit. Once the limit is reached, you need to wait until the next day to continue downloading.<br>If you want to continue downloading now, find the "Daily download file size limit" setting in the lower half of the downloader interface and turn it off.`,
        `1日のダウンロードファイルサイズ制限。<br><br>これは、1日に過剰なファイルをダウンロードしてアカウントが停止されるのを防ぐための、ダウンローダーの安全機能です。デフォルト値は 10 GB で、比較的安全な制限です。制限に達した後は、翌日まで待ってからダウンロードを続行する必要があります。<br>今すぐダウンロードを続けたい場合は、ダウンローダー画面の下部にある「1日のダウンロードファイルサイズ制限」設定を見つけて無効にしてください。`,
        `일일 다운로드 파일 크기 제한.<br><br>하루에 너무 많은 파일을 다운로드하여 계정이 정지되는 것을 방지하기 위한 다운로더의 안전 기능입니다. 기본값은 비교적 안전한 제한인 10 GB입니다. 제한에 도달한 후에는 다음 날까지 기다려야 다운로드를 계속할 수 있습니다.<br>지금 다운로드를 계속하려면 다운로더 화면 하단에서 "일일 다운로드 파일 크기 제한" 설정을 찾아 해제하세요.`,
        `Ограничение на размер файлов для ежедневной загрузки.<br><br>Это функция безопасности загрузчика, предназначенная для предотвращения блокировки аккаунта из-за загрузки слишком большого количества файлов за один день. Значение по умолчанию — 10 ГБ, это относительно безопасное ограничение. После достижения лимита нужно дождаться следующего дня, чтобы продолжить загрузку.<br>Если вы хотите продолжить загрузку сейчас, найдите настройку «Ограничение на размер файлов для ежедневной загрузки» в нижней части интерфейса загрузчика и отключите её.`,
    ],
    _每天下载的文件大小限制的说明: [
        `每当下载完一个文件之后，下载器都会检查今天下载的文件的总体积。<br>
    如果达到了限制，下载器会自动暂停下载。<br>
    此功能是为了避免下载过多的文件，导致账号被封禁。<br>
    <br>
    说明：<br>
    1. “今天”指自然天，而非最近 24 小时。<br>
    2. 下载器只会统计下载成功的文件的体积。
    `,
        `每當下載完一個檔案之後，下載器都會檢查今天下載的檔案的總體積。<br>
    如果達到了限制，下載器會自動暫停下載。<br>
    此功能是為了避免下載過多的檔案，導致賬號被封禁。<br>
    <br>
    說明：<br>
    1. “今天”指自然天，而非最近 24 小時。<br>
    2. 下載器只會統計下載成功的檔案的體積。`,
        `After each file download, the downloader will check the total size of files downloaded today. <br>
    If the limit is reached, the downloader will automatically pause the download. <br>
    This feature is to prevent your account from being blocked due to excessive file downloads. <br>
    <br>
    Note: <br>
    1. "Today" refers to the calendar day, not the last 24 hours. <br>
    2. The downloader only counts the size of successfully downloaded files.`,
        `各ファイルのダウンロード後、ダウンローダーは今日ダウンロードされたファイルの合計サイズを確認します。<br>
    制限に達した場合、ダウンローダーは自動的にダウンロードを一時停止します。<br>
    この機能は、過剰なファイルダウンロードによるアカウント停止を防ぐためのものです。<br>
    <br>
    注: <br>
    1. 「今日」とは、過去24時間ではなく、暦日を指します。<br>
    2. ダウンローダーは、正常にダウンロードされたファイルのサイズのみをカウントします。`,
        `각 파일을 다운로드할 때마다 다운로더는 오늘 다운로드된 파일의 총 크기를 확인합니다. <br>
    한도에 도달하면 다운로더는 자동으로 다운로드를 일시 중지합니다. <br>
    이 기능은 과도한 파일 다운로드로 인해 계정이 정지되는 것을 방지하기 위한 것입니다. <br>
    <br>
    참고: <br>
    1. "오늘"은 지난 24시간이 아닌 해당 날짜를 의미합니다. <br>
    2. 다운로더는 성공적으로 다운로드된 파일의 크기만 계산합니다.`,
        `После каждой загрузки файла загрузчик проверяет общий размер файлов, загруженных сегодня.<br>
    Если достигнут лимит, загрузчик автоматически приостановит загрузку.<br>
    Эта функция предназначена для предотвращения блокировки вашего аккаунта из-за чрезмерных загрузок файлов.<br>
    <br>
    Примечание:<br>
    1. «Сегодня» означает календарный день, а не последние 24 часа.<br>
    2. Загрузчик учитывает только размер успешно загруженных файлов.`,
    ],
    _下载已暂停原因: [
        `下载已暂停，原因：`,
        `下載已暫停，原因：`,
        `Downloads paused due to:`,
        `ダウンロードが一時停止された理由:`,
        `다운로드가 일시 중지된 이유:`,
        `Загрузка приостановлена по причине:`,
    ],
    _查看历史数据: [
        `查看历史数据`,
        `檢視歷史資料`,
        `View historical data`,
        `履歴データの表示`,
        `이전 데이터 보기`,
        `Просмотр исторических данных`,
    ],
    _最近30天内的下载记录: [
        `最近 30 天内下载的文件的体积`,
        `最近 30 天內下載的檔案的體積`,
        `File size downloaded in the last 30 days`,
        `過去30日間にダウンロードされたファイルサイズ`,
        `지난 30일 동안 다운로드된 파일 크기`,
        `Размер файлов, загруженных за последние 30 дней`,
    ],
    _图片尺寸: [
        `图片<span class="key">尺寸</span>`,
        `圖片<span class="key">尺寸</span>`,
        `Image <span class="key">size</span>`,
        `画像<span class="key">サイズ</span>`,
        `이미지 <span class="key">크기</span>`,
        `<span class="key">Размер</span> изображения`,
    ],
    _图片尺寸的提示: [
        `下载投稿里的图片时，使用哪种尺寸`,
        `下載投稿裡的圖片時，使用哪種尺寸`,
        `When downloading images in the post, which size is used?`,
        `投稿内の画像をダウンロードする際、どのサイズを使用しますか`,
        `게시물 내 이미지를 다운로드할 때 어떤 크기를 사용하나요`,
        `При скачивании изображений в публикации, какой размер используется?`,
    ],
    _原图: [`原图`, `原圖`, `Original`, `Original`, `원본`, `Оригинал`],
    _缩略图: [`缩略图`, `縮圖`, `Thumbnail`, `サムネイル`, `썸네일`, `Миниатюра`],
    _保存所有粉丝卡: [
        `保存所有粉丝卡`,
        `保存所有粉絲卡`,
        `Save all fan cards`,
        `すべてのファンのカードを保存`,
        `모든 팬 카드 저장`,
        `Сохранить все фанатские карты`,
    ],
    _保存该用户的粉丝卡: [
        `保存该用户的粉丝卡`,
        `保存該用戶的粉絲卡`,
        `Save this user's fan card`,
        `このユーザーのファンのカードを保存します`,
        `이 사용자의 팬 카드를 저장합니다`,
        `Сохранить фанатскую карту этого пользователя`,
    ],
    _已保存该创作者的粉丝卡: [
        `已保存该创作者的粉丝卡`,
        `已保存該創作者的粉絲卡`,
        `The fan card of this creator has been saved`,
        `このクリエイターのファンのカードを保存しました`,
        `이 크리에이터의 팬 카드를 저장했습니다`,
        `Фанатская карта этого создателя сохранена`,
    ],
    _正在保存粉丝卡请稍后再试: [
        `正在保存粉丝卡，请稍后再试。`,
        `正在保存粉絲卡，請稍後再試。`,
        `Saving fan card, please try again later.`,
        `ファンのカードを保存中です。後ほどお試しください。`,
        `팬 카드 저장 중, 잠시 후 다시 시도해 주세요.`,
        `Сохранение фанатской карты, попробуйте позже.`,
    ],
    _你不是xx的赞助者无法生成粉丝卡: [
        `你不是 {} 的赞助者，无法生成粉丝卡。`,
        `你不是 {} 的贊助者，無法生成粉絲卡。`,
        `You are not a supporter of {}, so you cannot generate a fan card.`,
        `あなたは {} のサポーターではないため、ファンのカードを生成できません。`,
        `{}의 후원자가 아니므로 팬 카드를 생성할 수 없습니다.`,
        `Вы не спонсор {}, поэтому не можете генерировать фанатскую карту.`,
    ],
    _获取你对xx的赞助计划时出现错误: [
        `下载器获取你对 {} 的赞助计划时出现错误`,
        `下載器獲取你對 {} 的贊助計劃時出現錯誤`,
        `An error occurred when the downloader fetched your sponsorship plan for {}`,
        `ダウンロードツールが {} に対するあなたのスポンサーシッププランを取得する際にエラーが発生しました`,
        `다운로더가 {}에 대한 후원 계획을 가져올 때 오류가 발생했습니다`,
        `При получении загрузчиком вашего плана спонсорства для {} произошла ошибка`,
    ],
    _你想在粉丝卡上显示你的用户名吗: [
        `你想在粉丝卡上显示你的用户名吗？
选择“是”会显示用户名，
选择“否”会隐藏用户名。`,
        `你想在粉絲卡上顯示你的用戶名嗎？
選擇「是」會顯示用戶名，
選擇「否」會隱藏用戶名。`,
        `Do you want to display your username on the fan card?
Selecting "Yes" will show the username,
Selecting "No" will hide the username.`,
        `ファンのカードにユーザー名を表示しますか？
「はい」を選択するとユーザー名が表示されます。
「いいえ」を選択するとユーザー名が非表示になります。`,
        `팬 카드에 사용자 이름을 표시하시겠습니까?
"예"를 선택하면 사용자 이름이 표시됩니다.
"아니오"를 선택하면 사용자 이름이 숨겨집니다.`,
        `Хотите ли вы отображать ваше имя пользователя на фанатской карте?
Выбор «Да» отобразит имя пользователя,
Выбор «Нет» скроет имя пользователя.`,
    ],
    _你没有赞助任何创作者所以无法生成粉丝卡: [
        `你没有赞助任何创作者，所以无法生成粉丝卡。`,
        `你沒有贊助任何創作者，所以無法生成粉絲卡。`,
        `You have not sponsored any creators, so you cannot generate a fan card.`,
        `どのクリエイターもスポンサーしていないため、ファンのカードを生成できません。`,
        `어떤 크리에이터도 후원하지 않았으므로 팬 카드를 생성할 수 없습니다.`,
        `Вы не спонсируете ни одного создателя, поэтому не можете генерировать фанатскую карту.`,
    ],
    _开始保存粉丝卡: [
        `开始保存粉丝卡`,
        `開始保存粉絲卡`,
        `Start saving the fan card`,
        `ファンのカードの保存を開始します`,
        `팬 카드 저장을 시작합니다`,
        `Начать сохранение фанатской карты`,
    ],
    _粉丝卡保存完毕: [
        `粉丝卡保存完毕`,
        `粉絲卡保存完畢`,
        `Fan card saved successfully`,
        `ファンのカードの保存が完了しました`,
        `팬 카드 저장 완료`,
        `Фанатская карта сохранена`,
    ],
    _没有获取到背景图片的URL: [
        `没有获取到背景图片的 URL`,
        `沒有獲取到背景圖片的 URL`,
        `Failed to obtain the background image URL`,
        `背景画像の URL を取得できませんでした`,
        `배경 이미지 URL을 가져오지 못했습니다`,
        `Не удалось получить URL фонового изображения`,
    ],
    _颜色主题: [
        `颜色<span class="key">主题</span>`,
        `色彩<span class="key">主題</span>`,
        `Color <span class="key">theme</span>`,
        `<span class="key">カラー</span>テーマ`,
        `색상 <span class="key">테마</span>`,
        `Цветовая <span class="key">тема</span>`,
    ],
    _提示可以在release页面查看更新日志: [
        `你可以在本项目的 <a href="https://github.com/xuejianxianzun/PixivFanboxDownloader/releases" target="_blank">GitHub Releases 页面</a> 查看每个版本的更新记录（中文）。`,
        `你可以在本項目的 <a href="https://github.com/xuejianxianzun/PixivFanboxDownloader/releases" target="_blank">GitHub Releases 頁面</a> 查看每個版本的更新紀錄（中文）。`,
        `You can view the release notes for each version (in Chinese) on this project's <a href="https://github.com/xuejianxianzun/PixivFanboxDownloader/releases" target="_blank">GitHub Releases page</a>.`,
        `本プロジェクトの <a href="https://github.com/xuejianxianzun/PixivFanboxDownloader/releases" target="_blank">GitHub Releases ページ</a> で、各バージョンの更新履歴（中国語）を確認できます。`,
        `본 프로젝트의 <a href="https://github.com/xuejianxianzun/PixivFanboxDownloader/releases" target="_blank">GitHub Releases 페이지</a>에서 각 버전의 업데이트 내역(중국어)을 확인할 수 있습니다.`,
        `Вы можете просмотреть историю изменений каждой версии (на китайском языке) на странице <a href="https://github.com/xuejianxianzun/PixivFanboxDownloader/releases" target="_blank">GitHub Releases</a> этого проекта.`,
    ],
    _扩展程序升到x版本: [
        `此扩展程序已经升级到 {} 版本。`,
        `此擴充程式已經升級到 {} 版本。`,
        `This extension has been upgraded to version {}.`,
        `この拡張機能はバージョン {} にアップグレードされました。`,
        `이 확장 프로그램이 {} 버전으로 업그레이드되었습니다.`,
        `Это расширение было обновлено до версии {}.`,
    ],
    _pixivDownloader的说明: [
        `如果你需要一个 Pixiv.net 下载器，可以尝试我制作的 Powerful Pixiv Downloader。<br><br>
Chromium 内核的浏览器（例如 Chrome、Edge）可以从 Chrome Web Store 安装：<br><a href="https://chromewebstore.google.com/detail/powerful-pixiv-downloader/dkndmhgdcmjdmkdonmbgjpijejdcilfh" target="_blank">Powerful Pixiv Downloader</a><br><br>
Firefox 浏览器可以从 Firefox Add-ons 安装：<br><a href="https://addons.mozilla.org/en-US/firefox/addon/powerfulpixivdownloader/" target="_blank">Powerful Pixiv Downloader</a><br>`,
        `如果你需要一個 Pixiv.net 下載器，可以試試我製作的 Powerful Pixiv Downloader。<br><br>
Chromium 核心的瀏覽器（例如 Chrome、Edge）可以從 Chrome Web Store 安裝：<br><a href="https://chromewebstore.google.com/detail/powerful-pixiv-downloader/dkndmhgdcmjdmkdonmbgjpijejdcilfh" target="_blank">Powerful Pixiv Downloader</a><br><br>
Firefox 瀏覽器可以從 Firefox Add-ons 安裝：<br><a href="https://addons.mozilla.org/en-US/firefox/addon/powerfulpixivdownloader/" target="_blank">Powerful Pixiv Downloader</a><br>`,
        `If you need a Pixiv.net downloader, you can try Powerful Pixiv Downloader made by me.<br><br>
Browsers based on Chromium, such as Chrome and Edge, can install it from the Chrome Web Store:<br><a href="https://chromewebstore.google.com/detail/powerful-pixiv-downloader/dkndmhgdcmjdmkdonmbgjpijejdcilfh" target="_blank">Powerful Pixiv Downloader</a><br><br>
Firefox users can install it from Firefox Add-ons:<br><a href="https://addons.mozilla.org/en-US/firefox/addon/powerfulpixivdownloader/" target="_blank">Powerful Pixiv Downloader</a><br>`,
        `Pixiv.net のダウンローダーが必要なら、私が作成した Powerful Pixiv Downloader を試してみてください。<br><br>
Chromium ベースのブラウザ（Chrome、Edge など）は、Chrome Web Store からインストールできます。<br><a href="https://chromewebstore.google.com/detail/powerful-pixiv-downloader/dkndmhgdcmjdmkdonmbgjpijejdcilfh" target="_blank">Powerful Pixiv Downloader</a><br><br>
Firefox は Firefox Add-ons からインストールできます。<br><a href="https://addons.mozilla.org/en-US/firefox/addon/powerfulpixivdownloader/" target="_blank">Powerful Pixiv Downloader</a><br>`,
        `Pixiv.net 다운로더가 필요하다면 제가 만든 Powerful Pixiv Downloader를 사용해 보세요.<br><br>
Chromium 기반 브라우저(예: Chrome, Edge)는 Chrome Web Store에서 설치할 수 있습니다.<br><a href="https://chromewebstore.google.com/detail/powerful-pixiv-downloader/dkndmhgdcmjdmkdonmbgjpijejdcilfh" target="_blank">Powerful Pixiv Downloader</a><br><br>
Firefox 브라우저는 Firefox Add-ons에서 설치할 수 있습니다.<br><a href="https://addons.mozilla.org/en-US/firefox/addon/powerfulpixivdownloader/" target="_blank">Powerful Pixiv Downloader</a><br>`,
        `Если вам нужен загрузчик для Pixiv.net, попробуйте Powerful Pixiv Downloader, который я сделал.<br><br>
Браузеры на базе Chromium, например Chrome и Edge, можно установить из Chrome Web Store:<br><a href="https://chromewebstore.google.com/detail/powerful-pixiv-downloader/dkndmhgdcmjdmkdonmbgjpijejdcilfh" target="_blank">Powerful Pixiv Downloader</a><br><br>
Для Firefox его можно установить из Firefox Add-ons:<br><a href="https://addons.mozilla.org/en-US/firefox/addon/powerfulpixivdownloader/" target="_blank">Powerful Pixiv Downloader</a><br>`,
    ],
    _版本更新说明: [
        `<strong>🐞修复问题：当用户 IP 变化后，在创作者的主页抓取时可能发生 403 错误</strong><br>
这是因为 Fanbox 采用了新的验证机制导致的。现在当发生此问题时，下载器会尝试打开一个后台标签页完成验证，以避免 403 错误。<br>
<strong>🐞修复问题：在 Firefox 的身份标签页里下载时，可能会下载失败</strong><br>
这是 Firefox 浏览器特有的问题，为了修复这个问题，下载器新增了 <span class="blue">cookies</span> 权限来向浏览器传递身份标签页的 Cookie 容器标识。下载器不会读取或修改 Cookie 内容。`,
        `<strong>🐞修復問題：當使用者 IP 變化後，在創作者的主頁擷取時可能發生 403 錯誤</strong><br>
這是因為 Fanbox 採用了新的驗證機制導致的。現在發生此問題時，下載器會嘗試開啟一個背景分頁來完成驗證，以避免 403 錯誤。<br>
<strong>🐞修復問題：在 Firefox 的容器分頁裡下載時，可能會下載失敗</strong><br>
這是 Firefox 瀏覽器特有的問題。為了修復這個問題，下載器新增了 <span class="blue">cookies</span> 權限，向瀏覽器傳遞容器分頁的 Cookie 儲存區識別碼。下載器不會讀取或修改 Cookie 的內容。`,
        `<strong>🐞 Fixed: a 403 error could occur when crawling a creator's homepage after the user's IP address changed</strong><br>
This was caused by Fanbox adopting a new verification mechanism. Now, when this happens, the downloader tries to open a background tab to complete verification and avoid a 403 error.<br>
<strong>🐞 Fixed: downloads could fail in Firefox container tabs</strong><br>
This issue is specific to Firefox. To fix it, the downloader now requests the <span class="blue">cookies</span> permission to pass the container tab's cookie store identifier to the browser. The downloader does not read or modify cookie contents.`,
        `<strong>🐞不具合を修正：ユーザーの IP アドレスが変わった後、クリエイターのホームページでクロールすると 403 エラーが発生することがある</strong><br>
これは Fanbox が新しい認証方式を採用したことが原因です。この問題が発生した場合、ダウンローダーは 403 エラーを防ぐため、バックグラウンドのタブを開いて認証を完了するよう試みます。<br>
<strong>🐞不具合を修正：Firefox のコンテナータブでダウンロードすると失敗することがある</strong><br>
これは Firefox 固有の問題です。修正のため、ダウンローダーに <span class="blue">cookies</span> 権限を追加し、コンテナータブの Cookie ストア識別子をブラウザに渡せるようにしました。ダウンローダーが Cookie の内容を読み取ったり変更したりすることはありません。`,
        `<strong>🐞문제 수정: 사용자의 IP 주소가 변경된 후 크리에이터 홈에서 크롤링하면 403 오류가 발생할 수 있는 문제</strong><br>
이는 Fanbox가 새로운 인증 방식을 도입했기 때문입니다. 이제 이 문제가 발생하면 다운로더가 403 오류를 방지하기 위해 백그라운드 탭을 열어 인증을 완료하도록 시도합니다.<br>
<strong>🐞문제 수정: Firefox 컨테이너 탭에서 다운로드가 실패할 수 있는 문제</strong><br>
이는 Firefox에만 해당하는 문제입니다. 이를 해결하기 위해 다운로더에 <span class="blue">cookies</span> 권한을 추가하여 컨테이너 탭의 쿠키 저장소 식별자를 브라우저에 전달합니다. 다운로더는 쿠키 내용을 읽거나 수정하지 않습니다.`,
        `<strong>🐞Исправлена ошибка: после смены IP-адреса пользователя при сканировании главной страницы создателя могла возникать ошибка 403</strong><br>
Причиной стал новый механизм проверки Fanbox. Теперь при возникновении этой проблемы загрузчик попытается открыть фоновую вкладку, чтобы пройти проверку и избежать ошибки 403.<br>
<strong>🐞Исправлена ошибка: загрузки в контейнерных вкладках Firefox могли завершаться ошибкой</strong><br>
Эта проблема характерна только для Firefox. Чтобы исправить её, в загрузчик добавлено разрешение <span class="blue">cookies</span> для передачи браузеру идентификатора хранилища cookie контейнерной вкладки. Загрузчик не читает и не изменяет содержимое cookie.`,
    ],
    _帮助: [`帮助`, `幫助`, `Help`, `ヘルプ`, `도움말`, `Справка`],
    _开始获取投稿列表: [
        `开始获取投稿列表`,
        `開始取得投稿清單`,
        `Start fetching the post list`,
        `投稿リストの取得を開始します`,
        `게시물 목록 가져오기를 시작합니다`,
        `Начать получать список публикаций`,
    ],
    _没有找到投稿列表的提示: [
        `没有找到投稿列表，可能是因为这个创作者没有任何投稿`,
        `沒有找到投稿清單，可能是因為這位創作者沒有任何投稿`,
        `No post list was found. This creator may not have any posts.`,
        `投稿リストが見つかりませんでした。このクリエイターには投稿がない可能性があります。`,
        `게시물 목록을 찾을 수 없습니다. 이 크리에이터에게는 게시물이 없을 수 있습니다.`,
        `Список публикаций не найден. Возможно, у этого создателя нет публикаций.`,
    ],
    _文件名重复时的处理方式: [
        `文件名<span class="key">重复</span>时的处理方式`,
        `檔名<span class="key">重複</span>時的處理方式`,
        `How to handle <span class="key">duplicate</span> file names`,
        `ファイル名が<span class="key">重複</span>した場合の処理方法`,
        `파일명 <span class="key">중복</span> 시 처리 방법`,
        `Что делать, если имя файла <span class="key">повторяется</span>`,
    ],
    _文件名重复时的处理方式的说明: [
        `当你重复下载相同的文件时，硬盘上可能已经存在同名文件。你可以决定如何处理：<br>
- 添加序号：在本次下载的文件名后面添加一个序号，例如“(1)”，以避免文件名重复。<br>
- 覆盖已有文件：覆盖硬盘上的同名文件。<br>
- 手动处理：浏览器会显示另存为窗口，此时你可以自行决定如何处理：可以覆盖、可以修改文件名，也可以取消保存这个文件。<br>
<br>
谨慎使用“手动处理”：<br>
在另存为窗口显示期间，浏览器会被冻结，下载也会暂停。<br>
另外，如果下载的文件里有很多同名文件，那么浏览器会频繁弹出另存为窗口。<br>
所以请谨慎使用“手动处理”方式。`,
        `當你重複下載相同的檔案時，硬碟上可能已經存在同名檔案。你可以決定如何處理：<br>
- 新增序號：在本次下載的檔名後面新增一個序號，例如「(1)」，以避免檔名重複。<br>
- 覆寫已有檔案：覆寫硬碟上的同名檔案。<br>
- 手動處理：瀏覽器會顯示「另存新檔」視窗，此時你可以自行決定如何處理：可以覆寫、可以修改檔名，也可以取消儲存這個檔案。<br>
<br>
請謹慎使用「手動處理」：<br>
在「另存新檔」視窗顯示期間，瀏覽器會被凍結，下載也會暫停。<br>
另外，如果下載的檔案裡有很多同名檔案，瀏覽器會頻繁彈出「另存新檔」視窗。<br>
所以請謹慎使用「手動處理」方式。`,
        `When you download the same file again, a file with the same name may already exist on your disk. You can decide how to handle it:<br>
- Add a serial number: A serial number, such as "(1)", is added after the file name of this download to avoid duplicate file names.<br>
- Overwrite existing file: Overwrite the file with the same name on your disk.<br>
- Handle manually: The browser will show a "Save As" dialog. You can then decide how to handle it yourself: you can overwrite the file, change its file name, or cancel saving it.<br>
<br>
Use "Handle manually" with caution:<br>
While the "Save As" dialog is shown, the browser is frozen and downloads are paused.<br>
Also, if many of the files being downloaded have the same name, the "Save As" dialog will pop up frequently.<br>
So please use the "Handle manually" option with caution.`,
        `同じファイルを繰り返しダウンロードすると、ディスク上に同じ名前のファイルが既に存在する場合があります。処理方法を選択できます：<br>
- 連番を付ける：ダウンロードしたファイル名の末尾に「(1)」などの連番を追加し、ファイル名の重複を防ぎます。<br>
- 既存のファイルを上書き：ディスク上にある同じ名前のファイルを上書きします。<br>
- 手動で処理：ブラウザーに「名前を付けて保存」ダイアログが表示されるので、上書きするか、ファイル名を変更するか、保存をキャンセルするかを自分で決められます。<br>
<br>
「手動で処理」は慎重に使用してください：<br>
「名前を付けて保存」ダイアログが表示されている間、ブラウザーはフリーズし、ダウンロードも一時停止します。<br>
また、ダウンロードするファイルの中に同じ名前のものが多いと、「名前を付けて保存」ダイアログが頻繁に表示されます。<br>
そのため、「手動で処理」は慎重に使用してください。`,
        `같은 파일을 다시 다운로드하면 디스크에 이미 같은 이름의 파일이 있을 수 있습니다. 처리 방법을 선택할 수 있습니다:<br>
- 일련번호 추가: 다운로드한 파일 이름 뒤에 "(1)"과 같은 일련번호를 추가하여 파일 이름 중복을 방지합니다.<br>
- 기존 파일 덮어쓰기: 디스크에 있는 같은 이름의 파일을 덮어씁니다.<br>
- 수동으로 처리: 브라우저에 "다른 이름으로 저장" 창이 표시되며, 덮어쓰기, 파일 이름 변경, 저장 취소 등 처리 방법을 직접 결정할 수 있습니다.<br>
<br>
"수동으로 처리"는 주의해서 사용하세요:<br>
"다른 이름으로 저장" 창이 표시되는 동안 브라우저가 멈추고 다운로드도 일시 중지됩니다.<br>
또한 다운로드할 파일 중 같은 이름의 파일이 많으면 "다른 이름으로 저장" 창이 자주 표시됩니다.<br>
그러므로 "수동으로 처리" 방식은 주의해서 사용하세요.`,
        `Если вы повторно загружаете один и тот же файл, на диске может уже существовать файл с таким же именем. Вы можете выбрать способ обработки:<br>
- Добавить номер: к имени загружаемого файла добавляется номер, например «(1)», чтобы избежать дублирования имен файлов.<br>
- Перезаписать существующий файл: перезапишется файл с таким же именем на диске.<br>
- Обработать вручную: браузер покажет диалог «Сохранить как», и вы сможете сами решить, как поступить: перезаписать файл, изменить его имя или отменить сохранение.<br>
<br>
Используйте «Обработать вручную» с осторожностью:<br>
Пока открыт диалог «Сохранить как», браузер будет заблокирован, а загрузка приостановлена.<br>
Кроме того, если среди загружаемых файлов много файлов с одинаковыми именами, браузер будет часто показывать диалог «Сохранить как».<br>
Поэтому используйте вариант «Обработать вручную» с осторожностью.`,
    ],
    _添加序号: [
        `添加序号`,
        `新增序號`,
        `Add a serial number`,
        `連番を付ける`,
        `일련번호 추가`,
        `Добавить номер`,
    ],
    _覆盖已有文件: [
        `覆盖已有文件`,
        `覆寫已有檔案`,
        `Overwrite existing file`,
        `既存のファイルを上書き`,
        `기존 파일 덮어쓰기`,
        `Перезаписать существующий файл`,
    ],
    _手动处理: [
        `手动处理`,
        `手動處理`,
        `Handle manually`,
        `手動で処理`,
        `수동으로 처리`,
        `Обработать вручную`,
    ],
};


/***/ }),

/***/ "./src/ts/setting/Form.ts":
/*!********************************!*\
  !*** ./src/ts/setting/Form.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _FormHTML__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./FormHTML */ "./src/ts/setting/FormHTML.ts");
/* harmony import */ var _setting_Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../setting/Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _SaveNamingRule__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./SaveNamingRule */ "./src/ts/setting/SaveNamingRule.ts");
/* harmony import */ var _FormSettings__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./FormSettings */ "./src/ts/setting/FormSettings.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Options__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Options */ "./src/ts/setting/Options.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _Theme__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../Theme */ "./src/ts/Theme.ts");











// 设置表单
class Form {
    constructor() {
        this.form = _Tools__WEBPACK_IMPORTED_MODULE_1__.Tools.useSlot('form', _FormHTML__WEBPACK_IMPORTED_MODULE_2__.formHtml);
        _Theme__WEBPACK_IMPORTED_MODULE_10__.theme.register(this.form);
        _Lang__WEBPACK_IMPORTED_MODULE_7__.lang.register(this.form);
        this.getElements();
        const allOptions = this.form.querySelectorAll('.option');
        _Options__WEBPACK_IMPORTED_MODULE_8__.options.init(allOptions);
        new _SaveNamingRule__WEBPACK_IMPORTED_MODULE_4__.SaveNamingRule(this.form.userSetName);
        new _FormSettings__WEBPACK_IMPORTED_MODULE_5__.FormSettings(this.form);
        this.bindEvents();
        this.showMsgWhenClickBtn();
    }
    form;
    /**所有的美化表单元素 */
    // 每个美化的 input 控件后面必定有一个 span 元素
    // label 和 子选项区域则不一定有
    allBeautifyInput = [];
    /**一些固定格式的帮助元素 */
    tips = [
        {
            wrapID: 'tipCreateFolder',
            wrap: document.createElement('span'),
            settingName: 'tipCreateFolder',
        },
    ];
    getElements() {
        // 获取所有的美化控件和它们对应的 span 元素
        const allCheckBox = this.form.querySelectorAll('input[type="checkbox"]');
        const allRadio = this.form.querySelectorAll('input[type="radio"]');
        const checkboxAndRadio = [allCheckBox, allRadio];
        for (const arr of checkboxAndRadio) {
            arr.forEach((input) => {
                let subOption = null;
                if (input.classList.contains('checkbox_switch')) {
                    subOption = this.form.querySelector(`.subOptionWrap[data-show="${input.name}"]`);
                }
                this.allBeautifyInput.push({
                    input: input,
                    span: input.nextElementSibling,
                    label: this.form.querySelector(`label[for="${input.id}"]`),
                    subOption: subOption,
                });
            });
        }
        // 获取所有在表单上直接显示的提示元素
        for (const item of this.tips) {
            const wrap = this.form.querySelector('#' + item.wrapID);
            if (wrap) {
                item.wrap = wrap;
            }
        }
    }
    bindEvents() {
        // 为美化的表单控件绑定事件
        for (const item of this.allBeautifyInput) {
            const { input, span } = item;
            // 点击美化元素时，点击真实的 input 控件
            span.addEventListener('click', () => {
                input.click();
            });
            // 当美化元素获得焦点，并且用户按下了回车或空格键时，点击真实的 input 控件
            span.addEventListener('keydown', (event) => {
                if ((event.code === 'Enter' || event.code === 'Space') &&
                    event.target === span) {
                    event.stopPropagation();
                    event.preventDefault();
                    input.click();
                }
            });
        }
        // 设置变化或者重置时，重新设置美化状态
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingChange, _utils_Utils__WEBPACK_IMPORTED_MODULE_6__.Utils.debounce(() => {
            this.initFormBeautify();
            this.showTips();
        }, 50));
        // 用户点击“我知道了”按钮之后不再显示对应的提示
        for (const item of this.tips) {
            if (item.wrap) {
                const btn = item.wrap.querySelector('button');
                btn.addEventListener('click', () => {
                    (0,_setting_Settings__WEBPACK_IMPORTED_MODULE_3__.setSetting)(item.settingName, false);
                });
            }
        }
        // 选择背景图片
        {
            const el = this.form.querySelector('#selectBG');
            if (el) {
                el.addEventListener('click', () => {
                    _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('selectBG');
                });
            }
        }
        // 清除背景图片
        {
            const el = this.form.querySelector('#clearBG');
            if (el) {
                el.addEventListener('click', () => {
                    _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('clearBG');
                });
            }
        }
        // 重置设置
        {
            const el = this.form.querySelector('#resetSettings');
            if (el) {
                el.addEventListener('click', () => {
                    const result = window.confirm(_Lang__WEBPACK_IMPORTED_MODULE_7__.lang.transl('_是否重置设置'));
                    if (result) {
                        _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('resetSettings');
                    }
                });
            }
        }
        // 导出设置
        {
            const el = this.form.querySelector('#exportSettings');
            if (el) {
                el.addEventListener('click', () => {
                    _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('exportSettings');
                });
            }
        }
        // 导入设置
        {
            const el = this.form.querySelector('#importSettings');
            if (el) {
                el.addEventListener('click', () => {
                    _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('importSettings');
                });
            }
        }
        // 查看每天下载的文件大小的历史数据
        {
            const totalDownloadHistory = this.form.querySelector('#totalDownloadHistory');
            totalDownloadHistory.addEventListener('click', () => {
                _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('totalDownloadHistory');
            });
        }
        // 显示命名字段提示
        this.form
            .querySelector('.showFileNameTip')
            .addEventListener('click', () => _utils_Utils__WEBPACK_IMPORTED_MODULE_6__.Utils.toggleEl(document.querySelector('.fileNameTip')));
        // 显示日期格式提示
        this.form
            .querySelector('.showDateTip')
            .addEventListener('click', () => _utils_Utils__WEBPACK_IMPORTED_MODULE_6__.Utils.toggleEl(document.querySelector('.dateFormatTip')));
        // 输入框获得焦点时自动选择文本（文件名输入框例外）
        const centerInputs = this.form.querySelectorAll('input[type=text]');
        for (const el of centerInputs) {
            if (el.name !== 'userSetName') {
                el.addEventListener('focus', function () {
                    this.select();
                });
            }
        }
        // 把下拉框的选择项插入到文本框里
        const from = this.form.fileNameSelect;
        const to = this.form.userSetName;
        from.addEventListener('change', () => {
            if (from.value !== 'default') {
                // 把选择项插入到光标位置,并设置新的光标位置
                const position = to.selectionStart;
                to.value =
                    to.value.substring(0, position) +
                        from.value +
                        to.value.substring(position);
                to.selectionStart = position + from.value.length;
                to.selectionEnd = position + from.value.length;
                to.focus();
            }
        });
    }
    // 设置表单里的美化元素的状态
    initFormBeautify() {
        for (const item of this.allBeautifyInput) {
            const { input, span, label, subOption } = item;
            // 重设 label 的高亮状态
            if (label) {
                const method = input.checked ? 'add' : 'remove';
                label.classList[method]('active');
            }
            // 重设子选项区域的显示/隐藏状态
            if (subOption) {
                subOption.style.display = input.checked ? 'inline' : 'none';
            }
        }
    }
    /**点击一些按钮时，通过 msgBox 显示帮助 */
    showMsgWhenClickBtn() {
        const btns = this.form.querySelectorAll('.showMsgBtn');
        btns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const title = btn.dataset.title;
                const msg = btn.dataset.msg;
                _MsgBox__WEBPACK_IMPORTED_MODULE_9__.msgBox.show(_Lang__WEBPACK_IMPORTED_MODULE_7__.lang.transl(msg), {
                    title: _Lang__WEBPACK_IMPORTED_MODULE_7__.lang.transl(title),
                });
            });
        });
    }
    // 是否显示提示
    showTips() {
        for (const item of this.tips) {
            item.wrap.style.display = _setting_Settings__WEBPACK_IMPORTED_MODULE_3__.settings[item.settingName] ? 'block' : 'none';
        }
    }
}
new Form();


/***/ }),

/***/ "./src/ts/setting/FormHTML.html":
/*!**************************************!*\
  !*** ./src/ts/setting/FormHTML.html ***!
  \**************************************/
/***/ ((module) => {

"use strict";
module.exports = "<!-- 每个设置项都有唯一的编号。现在最大的编号是 62 -->\n<form class=\"settingForm\">\n  <p class=\"option\" data-no=\"2\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_文件类型\"></span>\n\n    <input\n      type=\"checkbox\"\n      name=\"image\"\n      id=\"fileType1\"\n      class=\"need_beautify checkbox_common\"\n      checked\n    />\n    <span class=\"beautify_checkbox\"></span>\n    <label\n      for=\"fileType1\"\n      class=\"has_tip\"\n      data-tip=\"__fileType.image__\"\n      data-xztext=\"_图片\"\n    ></label>\n\n    <input\n      type=\"checkbox\"\n      name=\"music\"\n      id=\"fileType2\"\n      class=\"need_beautify checkbox_common\"\n      checked\n    />\n    <span class=\"beautify_checkbox\"></span>\n    <label\n      for=\"fileType2\"\n      class=\"has_tip\"\n      data-tip=\"__fileType.music__\"\n      data-xztext=\"_音乐\"\n    ></label>\n\n    <input\n      type=\"checkbox\"\n      name=\"video\"\n      id=\"fileType3\"\n      class=\"need_beautify checkbox_common\"\n      checked\n    />\n    <span class=\"beautify_checkbox\"></span>\n    <label\n      for=\"fileType3\"\n      class=\"has_tip\"\n      data-tip=\"__fileType.video__\"\n      data-xztext=\"_视频\"\n    ></label>\n\n    <input\n      type=\"checkbox\"\n      name=\"compressed\"\n      id=\"fileType4\"\n      class=\"need_beautify checkbox_common\"\n      checked\n    />\n    <span class=\"beautify_checkbox\"></span>\n    <label\n      for=\"fileType4\"\n      class=\"has_tip\"\n      data-tip=\"__fileType.compressed__\"\n      data-xztext=\"_压缩文件\"\n    ></label>\n\n    <input\n      type=\"checkbox\"\n      name=\"ps\"\n      id=\"fileType5\"\n      class=\"need_beautify checkbox_common\"\n      checked\n    />\n    <span class=\"beautify_checkbox\"></span>\n    <label\n      for=\"fileType5\"\n      class=\"has_tip\"\n      data-tip=\"__fileType.ps__\"\n      data-xztext=\"_PS文件\"\n    ></label>\n\n    <input\n      type=\"checkbox\"\n      name=\"other\"\n      id=\"fileType6\"\n      class=\"need_beautify checkbox_common\"\n      checked\n    />\n    <span class=\"beautify_checkbox\"></span>\n    <label\n      for=\"fileType6\"\n      class=\"has_tip\"\n      data-tip=\"__fileType.other__\"\n      data-xztext=\"_其他\"\n    ></label>\n  </p>\n\n  <p class=\"option\" data-no=\"21\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_费用类型\"></span>\n\n    <input\n      type=\"checkbox\"\n      name=\"free\"\n      id=\"postType1\"\n      class=\"need_beautify checkbox_common\"\n      checked\n    />\n    <span class=\"beautify_checkbox\"></span>\n    <label for=\"postType1\" data-xztext=\"_免费投稿\"></label>\n\n    <input\n      type=\"checkbox\"\n      name=\"pay\"\n      id=\"postType2\"\n      class=\"need_beautify checkbox_common\"\n      checked\n    />\n    <span class=\"beautify_checkbox\"></span>\n    <label for=\"postType2\" data-xztext=\"_付费投稿\"></label>\n  </p>\n\n  <p class=\"option\" data-no=\"9\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_价格范围\"></span>\n    <input\n      type=\"checkbox\"\n      name=\"feeSwitch\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\"></span>\n    <span class=\"subOptionWrap\" data-show=\"feeSwitch\">\n      <input\n        type=\"radio\"\n        name=\"feeRange\"\n        id=\"feeRange0\"\n        class=\"need_beautify radio\"\n        value=\"<=\"\n        checked\n      />\n      <span class=\"beautify_radio\" tabindex=\"0\"></span>\n      <label for=\"feeRange0\">&lt;=</label>\n\n      <input\n        type=\"radio\"\n        name=\"feeRange\"\n        id=\"feeRange2\"\n        class=\"need_beautify radio\"\n        value=\"=\"\n      />\n      <span class=\"beautify_radio\" tabindex=\"0\"></span>\n      <label for=\"feeRange2\">=</label>\n\n      <input\n        type=\"radio\"\n        name=\"feeRange\"\n        id=\"feeRange1\"\n        class=\"need_beautify radio\"\n        value=\">=\"\n        checked\n      />\n      <span class=\"beautify_radio\" tabindex=\"0\"></span>\n      <label for=\"feeRange1\">&gt;=</label>\n\n      <input type=\"text\" name=\"fee\" class=\"setinput_style1 blue\" value=\"500\" />\n      ¥\n    </span>\n  </p>\n\n  <p class=\"option\" data-no=\"7\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_设置id范围提示\">\n      <span data-xztext=\"_id范围\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n    <input\n      type=\"checkbox\"\n      name=\"idRangeSwitch\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\"></span>\n    <span class=\"subOptionWrap\" data-show=\"idRangeSwitch\">\n      <input\n        type=\"radio\"\n        name=\"idRange\"\n        id=\"idRange2\"\n        class=\"need_beautify radio\"\n        value=\"<\"\n        checked\n      />\n      <span class=\"beautify_radio\"></span>\n      <label for=\"idRange2\" data-xztext=\"_小于\"></label>\n      <input\n        type=\"radio\"\n        name=\"idRange\"\n        id=\"idRange1\"\n        class=\"need_beautify radio\"\n        value=\">\"\n      />\n      <span class=\"beautify_radio\"></span>\n      <label for=\"idRange1\" data-xztext=\"_大于\"></label>\n      <input\n        type=\"text\"\n        name=\"idRangeInput\"\n        class=\"setinput_style1 w100 blue\"\n        value=\"0\"\n      />\n    </span>\n  </p>\n\n  <p class=\"option\" data-no=\"10\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_设置投稿时间提示\">\n      <span data-xztext=\"_投稿时间\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n\n    <input\n      type=\"checkbox\"\n      name=\"postDate\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\"></span>\n    <span class=\"subOptionWrap\" data-show=\"postDate\">\n      <input\n        type=\"datetime-local\"\n        name=\"postDateStart\"\n        placeholder=\"yyyy-MM-dd HH:mm\"\n        class=\"setinput_style1 postDate blue\"\n        value=\"\"\n      />\n      &nbsp;-&nbsp;\n      <input\n        type=\"datetime-local\"\n        name=\"postDateEnd\"\n        placeholder=\"yyyy-MM-dd HH:mm\"\n        class=\"setinput_style1 postDate blue\"\n        value=\"\"\n      />\n    </span>\n  </p>\n\n  <p class=\"option\" data-no=\"59\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_图片尺寸的提示\">\n      <span data-xztext=\"_图片尺寸\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n\n    <input\n      type=\"radio\"\n      name=\"imageSize\"\n      id=\"imageSize1\"\n      class=\"need_beautify radio\"\n      value=\"original\"\n      checked\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"imageSize1\" data-xztext=\"_原图\"></label>\n    <input\n      type=\"radio\"\n      name=\"imageSize\"\n      id=\"imageSize2\"\n      class=\"need_beautify radio\"\n      value=\"thumbnail\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"imageSize2\" data-xztext=\"_缩略图\"></label>\n    <label for=\"imageSize2\" class=\"gray\">(1200px)</label>\n  </p>\n\n  <p class=\"option\" data-no=\"22\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_保存投稿中的封面图片\"></span>\n    <input\n      type=\"checkbox\"\n      name=\"savePostCover\"\n      class=\"need_beautify checkbox_switch\"\n      checked\n    />\n    <span class=\"beautify_switch\"></span>\n  </p>\n\n  <p class=\"option\" data-no=\"20\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_保存投稿中的文字\"></span>\n    <input\n      type=\"checkbox\"\n      name=\"saveText\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\"></span>\n    <span class=\"subOptionWrap\" data-show=\"saveText\">\n      <span class=\"mr4\" data-xztext=\"_格式\"></span>\n      <input\n        type=\"radio\"\n        name=\"textFormat\"\n        id=\"textFormat1\"\n        class=\"need_beautify radio\"\n        value=\"txt\"\n        checked\n      />\n      <span class=\"beautify_radio\" tabindex=\"0\"></span>\n      <label for=\"textFormat1\">TXT</label>\n      <input\n        type=\"radio\"\n        name=\"textFormat\"\n        id=\"textFormat2\"\n        class=\"need_beautify radio\"\n        value=\"html\"\n      />\n      <span class=\"beautify_radio\" tabindex=\"0\"></span>\n      <label for=\"textFormat2\" data-xztext=\"_HTML\"></label>\n      <button\n        type=\"button\"\n        class=\"gray textButton showMsgBtn\"\n        data-title=\"_保存投稿中的文字\"\n        data-msg=\"_保存投稿中的文字的说明\"\n        data-xztext=\"_帮助\"\n      ></button>\n    </span>\n  </p>\n\n  <p class=\"option\" data-no=\"19\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_保存投稿中的外部链接\"></span>\n    <input\n      type=\"checkbox\"\n      name=\"saveLink\"\n      class=\"need_beautify checkbox_switch\"\n      checked\n    />\n    <span class=\"beautify_switch\"></span>\n  </p>\n\n  <p class=\"option\" data-no=\"61\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_保存投稿中的评论\"></span>\n    <input\n      type=\"checkbox\"\n      name=\"saveComment\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\"></span>\n  </p>\n\n  <p class=\"option\" data-no=\"23\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_多条文字用逗号分割\">\n      <span data-xztext=\"_投稿标题必须含有文字\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n    <input\n      type=\"checkbox\"\n      name=\"titleMustTextSwitch\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\"></span>\n    <span class=\"subOptionWrap\" data-show=\"titleMustTextSwitch\">\n      <input\n        type=\"text\"\n        name=\"titleMustText\"\n        class=\"setinput_style1 blue fileNameRule\"\n        value=\"\"\n        placeholder=\"text1,text2,text3\"\n      />\n    </span>\n  </p>\n\n  <p class=\"option\" data-no=\"24\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_多条文字用逗号分割\">\n      <span data-xztext=\"_投稿标题不能含有文字\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n    <input\n      type=\"checkbox\"\n      name=\"titleCannotTextSwitch\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\"></span>\n    <span class=\"subOptionWrap\" data-show=\"titleCannotTextSwitch\">\n      <input\n        type=\"text\"\n        name=\"titleCannotText\"\n        class=\"setinput_style1 blue fileNameRule\"\n        value=\"\"\n        placeholder=\"text1,text2,text3\"\n      />\n    </span>\n  </p>\n\n  <p class=\"option\" data-no=\"54\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_文件指的是附件\">\n      <span data-xztext=\"_文件名中必须含有文字\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n    <input\n      type=\"checkbox\"\n      name=\"fileNameIncludeSwitch\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\"></span>\n    <span class=\"subOptionWrap\" data-show=\"fileNameIncludeSwitch\">\n      <span data-xztext=\"_任一\"></span>\n      <input\n        type=\"text\"\n        name=\"fileNameInclude\"\n        class=\"setinput_style1 blue fileNameRule\"\n        value=\"\"\n        placeholder=\"text1,text2,text3\"\n      />\n    </span>\n  </p>\n\n  <p class=\"option\" data-no=\"55\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_文件指的是附件\">\n      <span data-xztext=\"_文件名中不能含有文字\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n    <input\n      type=\"checkbox\"\n      name=\"fileNameExcludeSwitch\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\"></span>\n    <span class=\"subOptionWrap\" data-show=\"fileNameExcludeSwitch\">\n      <span data-xztext=\"_任一\"></span>\n      <input\n        type=\"text\"\n        name=\"fileNameExclude\"\n        class=\"setinput_style1 blue fileNameRule\"\n        value=\"\"\n        placeholder=\"text1,text2,text3\"\n      />\n    </span>\n  </p>\n\n  <slot data-name=\"crawlBtns\" class=\"centerWrap_btns crawlBtns\"></slot>\n  <slot data-name=\"downloadArea\"></slot>\n  <slot data-name=\"progressBar\"></slot>\n\n  <p class=\"option\" data-no=\"13\">\n    <span class=\"settingNameStyle1\">\n      <span data-xztext=\"_图片的命名规则\"></span>\n    </span>\n    <input\n      type=\"text\"\n      name=\"userSetName\"\n      class=\"setinput_style1 blue fileNameRule\"\n      value=\"__defaultNameRule__\"\n    />\n    &nbsp;\n    <select name=\"fileNameSelect\" class=\"beautify_scrollbar\">\n      <option value=\"default\">…</option>\n      <option value=\"{user}\">{user}</option>\n      <option value=\"{creator_id}\">{creator_id}</option>\n      <option value=\"{user_id}\">{user_id}</option>\n      <option value=\"{title}\">{title}</option>\n      <option value=\"{post_id}\">{post_id}</option>\n      <option value=\"{date}\">{date}</option>\n      <option value=\"{task_date}\">{task_date}</option>\n      <option value=\"{index}\">{index}</option>\n      <option value=\"{name}\">{name}</option>\n      <option value=\"{ext}\">{ext}</option>\n      <option value=\"{fee}\">{fee}</option>\n      <option value=\"{tags}\">{tags}</option>\n      <option value=\"{PVA}\">{PVA}</option>\n    </select>\n    &nbsp;\n    <slot data-name=\"saveNamingRule\"></slot>\n    <button\n      class=\"showFileNameTip textButton\"\n      type=\"button\"\n      data-xztext=\"_提示\"\n    ></button>\n  </p>\n  <p class=\"tip tipWithBtn\" id=\"tipCreateFolder\">\n    <span class=\"left\">\n      <span data-xztext=\"_设置文件夹名的提示\"></span>\n      <strong>__defaultNameRule__</strong>\n    </span>\n    <span class=\"right\">\n      <button\n        type=\"button\"\n        class=\"textButton gray\"\n        id=\"tipCreateFolderBtn\"\n        data-xztext=\"_我知道了\"\n      ></button>\n    </span>\n  </p>\n  <p class=\"fileNameTip tip\">\n    <span data-xztext=\"_设置文件夹名的提示\"></span>\n    <strong>__defaultNameRule__</strong>\n    <br />\n    <span data-xztext=\"_命名标记提醒\"></span>\n    <br />\n    <span class=\"blue\">{user}</span>\n    <span data-xztext=\"_命名标记user\"></span>\n    <br />\n    <span class=\"blue\">{user_id}</span>\n    <span data-xztext=\"_命名标记uid\"></span>\n    <br />\n    <span class=\"blue\">{creator_id}</span>\n    <span data-xztext=\"_命名标记creator_id\"></span>\n    <br />\n    <span class=\"blue\">{title}</span>\n    <span data-xztext=\"_命名标记title\"></span>\n    <br />\n    <span class=\"blue\">{post_id}</span>\n    <span data-xztext=\"_命名标记postid\"></span>\n    <br />\n    <span class=\"blue\">{date}</span>\n    <span data-xztext=\"_命名标记date\"></span>\n    <br />\n    <span class=\"blue\">{task_date}</span>\n    <span data-xztext=\"_命名标记taskDate\"></span>\n    <br />\n    <span class=\"blue\">{index}</span>\n    <span data-xztext=\"_命名标记index\"></span>\n    <br />\n    <span class=\"blue\">{name}</span>\n    <span data-xztext=\"_命名标记name\"></span>\n    <br />\n    <span class=\"blue\">{ext}</span>\n    <span data-xztext=\"_命名标记ext\"></span>\n    <br />\n    <span class=\"blue\">{fee}</span>\n    <span data-xztext=\"_命名标记fee\"></span>\n    <br />\n    <span class=\"blue\">{tags}</span>\n    <span data-xztext=\"_命名标记tags\"></span>\n    <br />\n    <span class=\"blue\">{PVA}</span>\n    <span data-xztext=\"_命名标记PVA\"></span>\n  </p>\n\n  <p class=\"option\" data-no=\"33\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_非图片的命名规则\"></span>\n    <input\n      type=\"text\"\n      name=\"nameruleForNonImages\"\n      class=\"setinput_style1 blue nameruleForNonImages\"\n      style=\"width: 300px\"\n      value=\"{user}/{date}-{title}/{name}\"\n    />\n  </p>\n\n  <p class=\"option\" data-no=\"31\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_日期格式\"></span>\n    <input\n      type=\"text\"\n      name=\"dateFormat\"\n      class=\"setinput_style1 blue\"\n      style=\"width: 250px\"\n      value=\"YYYY-MM-DD\"\n    />\n    <button\n      type=\"button\"\n      class=\"gray textButton showDateTip\"\n      data-xztext=\"_提示\"\n    ></button>\n  </p>\n  <p class=\"dateFormatTip tip\" style=\"display: none\">\n    <span data-xztext=\"_日期格式提示\"></span>\n    <br />\n    <span class=\"blue\">YYYY</span> <span>2021</span>\n    <br />\n    <span class=\"blue\">YY</span> <span>21</span>\n    <br />\n    <span class=\"blue\">MM</span> <span>04</span>\n    <br />\n    <span class=\"blue\">MMM</span> <span>Apr</span>\n    <br />\n    <span class=\"blue\">MMMM</span> <span>April</span>\n    <br />\n    <span class=\"blue\">DD</span> <span>30</span>\n    <br />\n    <span class=\"blue\">hh</span> <span>06</span>\n    <br />\n    <span class=\"blue\">mm</span> <span>40</span>\n    <br />\n    <span class=\"blue\">ss</span> <span>08</span>\n    <br />\n  </p>\n\n  <p class=\"option\" data-no=\"46\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_在序号前面填充0的说明\">\n      <span data-xztext=\"_在序号前面填充0\"></span>\n      <span class=\"gray\"> ? </span></span\n    >\n    <input\n      type=\"checkbox\"\n      name=\"zeroPadding\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\" tabindex=\"0\"></span>\n    <span class=\"subOptionWrap\" data-show=\"zeroPadding\">\n      <span data-xztext=\"_序号总长度\"></span>\n      <input\n        type=\"text\"\n        name=\"zeroPaddingLength\"\n        class=\"setinput_style1 blue\"\n        value=\"3\"\n        style=\"width: 30px; min-width: 30px\"\n      />\n    </span>\n  </p>\n\n  <p class=\"option\" data-no=\"17\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_自动下载的提示\">\n      <span data-xztext=\"_自动开始下载\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n    <input\n      type=\"checkbox\"\n      name=\"autoStartDownload\"\n      id=\"setQuietDownload\"\n      class=\"need_beautify checkbox_switch\"\n      checked\n    />\n    <span class=\"beautify_switch\"></span>\n  </p>\n\n  <p class=\"option\" data-no=\"16\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_线程数字\">\n      <span data-xztext=\"_下载线程\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n    <input\n      type=\"text\"\n      name=\"downloadThread\"\n      class=\"has_tip setinput_style1 blue\"\n      data-xztip=\"_线程数字\"\n      value=\"3\"\n    />\n  </p>\n\n  <p class=\"option\" data-no=\"52\">\n    <span\n      class=\"has_tip settingNameStyle1\"\n      data-xztip=\"_下载完成后显示通知的说明\"\n    >\n      <span data-xztext=\"_下载完成后显示通知\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n    <input\n      type=\"checkbox\"\n      name=\"showNotificationAfterDownloadComplete\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\" tabindex=\"0\"></span>\n  </p>\n\n  <p class=\"option\" data-no=\"57\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_抓取间隔的说明\">\n      <span data-xztext=\"_抓取间隔\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n\n    <span data-xztext=\"_间隔时间\"></span>\n    <input\n      type=\"text\"\n      name=\"crawlInterval\"\n      class=\"setinput_style1 blue\"\n      value=\"1\"\n    />\n    <span data-xztext=\"_秒\"></span>\n  </p>\n\n  <p class=\"option\" data-no=\"56\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_下载间隔的说明\">\n      <span data-xztext=\"_下载间隔\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n\n    <span data-xztext=\"_间隔时间\"></span>\n    <input\n      type=\"text\"\n      name=\"downloadInterval\"\n      class=\"setinput_style1 blue\"\n      value=\"1\"\n    />\n    <span data-xztext=\"_秒\"></span>\n  </p>\n\n  <p class=\"option\" data-no=\"62\">\n    <span\n      class=\"settingNameStyle1\"\n      data-xztext=\"_文件名重复时的处理方式\"\n    ></span>\n    <input\n      type=\"radio\"\n      name=\"conflictAction\"\n      id=\"conflictAction1\"\n      class=\"need_beautify radio\"\n      value=\"uniquify\"\n      checked\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"conflictAction1\" data-xztext=\"_添加序号\"></label>\n    <input\n      type=\"radio\"\n      name=\"conflictAction\"\n      id=\"conflictAction2\"\n      class=\"need_beautify radio\"\n      value=\"overwrite\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"conflictAction2\" data-xztext=\"_覆盖已有文件\"></label>\n    <input\n      type=\"radio\"\n      name=\"conflictAction\"\n      id=\"conflictAction3\"\n      class=\"need_beautify radio\"\n      value=\"prompt\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"conflictAction3\" data-xztext=\"_手动处理\"></label>\n    <button\n      type=\"button\"\n      class=\"gray textButton showMsgBtn\"\n      data-title=\"_文件名重复时的处理方式\"\n      data-msg=\"_文件名重复时的处理方式的说明\"\n      data-xztext=\"_帮助\"\n    ></button>\n  </p>\n\n  <p class=\"option\" data-no=\"58\">\n    <span class=\"settingNameStyle1\">\n      <span data-xztext=\"_每天下载的文件大小限制\"></span>\n    </span>\n    <input\n      type=\"checkbox\"\n      name=\"totalDownloadLimitSwitch\"\n      class=\"need_beautify checkbox_switch\"\n      checked\n    />\n    <span class=\"beautify_switch\" tabindex=\"0\"></span>\n\n    <span class=\"subOptionWrap\" data-show=\"totalDownloadLimitSwitch\">\n      <input\n        type=\"text\"\n        name=\"totalDownloadLimit\"\n        class=\"setinput_style1 blue\"\n        value=\"10\"\n      />\n      <span>GiB</span>\n    </span>\n    <button\n      type=\"button\"\n      class=\"gray textButton showMsgBtn\"\n      data-title=\"_每天下载的文件大小限制\"\n      data-msg=\"_每天下载的文件大小限制的说明\"\n      data-xztext=\"_帮助\"\n    ></button>\n    <button\n      class=\"textButton gray\"\n      type=\"button\"\n      id=\"totalDownloadHistory\"\n      data-xztext=\"_查看历史数据\"\n    ></button>\n  </p>\n\n  <p class=\"option\" data-no=\"28\">\n    <span class=\"settingNameStyle1\">\n      <span data-xztext=\"_不下载重复文件\"></span>\n    </span>\n    <input\n      type=\"checkbox\"\n      name=\"deduplication\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\" tabindex=\"0\"></span>\n    <span class=\"subOptionWrap\" data-show=\"deduplication\">\n      <button\n        class=\"textButton gray\"\n        type=\"button\"\n        id=\"exportDownloadRecord\"\n        data-xztext=\"_导出\"\n      ></button>\n      <button\n        class=\"textButton gray\"\n        type=\"button\"\n        id=\"importDownloadRecord\"\n        data-xztext=\"_导入\"\n      ></button>\n      <button\n        class=\"textButton gray\"\n        type=\"button\"\n        id=\"clearDownloadRecord\"\n        data-xztext=\"_清除\"\n      ></button>\n    </span>\n    <button\n      type=\"button\"\n      class=\"gray textButton showMsgBtn\"\n      data-title=\"_不下载重复文件\"\n      data-msg=\"_不下载重复文件的提示\"\n      data-xztext=\"_帮助\"\n    ></button>\n  </p>\n\n  <p class=\"option\" data-no=\"18\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_统一网址格式的说明\">\n      <span data-xztext=\"_统一网址格式\"></span>\n      <span class=\"gray\"> ? </span>\n    </span>\n    <input\n      type=\"checkbox\"\n      name=\"unifiedURL\"\n      class=\"need_beautify checkbox_switch\"\n      checked\n    />\n    <span class=\"beautify_switch\"></span>\n  </p>\n\n  <p class=\"option\" data-no=\"53\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_高亮显示关键字\"></span>\n    <input\n      type=\"checkbox\"\n      name=\"boldKeywords\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\" tabindex=\"0\"></span>\n  </p>\n\n  <p class=\"option\" data-no=\"41\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_背景图片\"> </span>\n    <input\n      type=\"checkbox\"\n      name=\"bgDisplay\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\" tabindex=\"0\"></span>\n\n    <span class=\"subOptionWrap\" data-show=\"bgDisplay\">\n      <button\n        class=\"textButton gray\"\n        type=\"button\"\n        id=\"selectBG\"\n        data-xztext=\"_选择文件\"\n      ></button>\n      <button\n        class=\"textButton gray\"\n        type=\"button\"\n        id=\"clearBG\"\n        data-xztext=\"_清除\"\n      ></button>\n\n      &nbsp;\n      <span data-xztext=\"_对齐方式\"></span>&nbsp;\n      <input\n        type=\"radio\"\n        name=\"bgPositionY\"\n        id=\"bgPosition1\"\n        class=\"need_beautify radio\"\n        value=\"center\"\n        checked\n      />\n      <span class=\"beautify_radio\" tabindex=\"0\"></span>\n      <label for=\"bgPosition1\" data-xztext=\"_居中\"></label>\n      <input\n        type=\"radio\"\n        name=\"bgPositionY\"\n        id=\"bgPosition2\"\n        class=\"need_beautify radio\"\n        value=\"top\"\n      />\n      <span class=\"beautify_radio\" tabindex=\"0\"></span>\n      <label for=\"bgPosition2\" data-xztext=\"_顶部\"></label>\n      <span data-xztext=\"_不透明度\"></span>&nbsp;\n      <input name=\"bgOpacity\" type=\"range\" />\n    </span>\n  </p>\n\n  <p class=\"option\" data-no=\"60\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_颜色主题\"></span>\n    <input\n      type=\"radio\"\n      name=\"theme\"\n      id=\"theme1\"\n      class=\"need_beautify radio\"\n      value=\"auto\"\n      checked\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"theme1\" data-xztext=\"_自动检测\"></label>\n    <input\n      type=\"radio\"\n      name=\"theme\"\n      id=\"theme2\"\n      class=\"need_beautify radio\"\n      value=\"white\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"theme2\">White</label>\n    <input\n      type=\"radio\"\n      name=\"theme\"\n      id=\"theme3\"\n      class=\"need_beautify radio\"\n      value=\"dark\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"theme3\">Dark</label>\n  </p>\n\n  <p class=\"option\" data-no=\"32\">\n    <span class=\"settingNameStyle1\"><span class=\"key\">Language</span></span>\n    <input\n      type=\"radio\"\n      name=\"userSetLang\"\n      id=\"userSetLang1\"\n      class=\"need_beautify radio\"\n      value=\"auto\"\n      checked\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"userSetLang1\" data-xztext=\"_自动检测\"></label>\n    <input\n      type=\"radio\"\n      name=\"userSetLang\"\n      id=\"userSetLang2\"\n      class=\"need_beautify radio\"\n      value=\"zh-cn\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"userSetLang2\">简体中文</label>\n    <input\n      type=\"radio\"\n      name=\"userSetLang\"\n      id=\"userSetLang3\"\n      class=\"need_beautify radio\"\n      value=\"zh-tw\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"userSetLang3\">繁體中文</label>\n    <input\n      type=\"radio\"\n      name=\"userSetLang\"\n      id=\"userSetLang4\"\n      class=\"need_beautify radio\"\n      value=\"ja\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"userSetLang4\">日本語</label>\n    <input\n      type=\"radio\"\n      name=\"userSetLang\"\n      id=\"userSetLang5\"\n      class=\"need_beautify radio\"\n      value=\"en\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"userSetLang5\">English</label>\n    <input\n      type=\"radio\"\n      name=\"userSetLang\"\n      id=\"userSetLang6\"\n      class=\"need_beautify radio\"\n      value=\"ko\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"userSetLang6\">한국어</label>\n    <input\n      type=\"radio\"\n      name=\"userSetLang\"\n      id=\"userSetLang7\"\n      class=\"need_beautify radio\"\n      value=\"ru\"\n    />\n    <span class=\"beautify_radio\" tabindex=\"0\"></span>\n    <label for=\"userSetLang7\">Русский</label>\n  </p>\n\n  <p class=\"option\" data-no=\"37\">\n    <span class=\"settingNameStyle1\" data-xztext=\"_管理设置\"></span>\n    <button\n      class=\"textButton gray\"\n      type=\"button\"\n      id=\"exportSettings\"\n      data-xztext=\"_导出设置\"\n    ></button>\n    <button\n      class=\"textButton gray\"\n      type=\"button\"\n      id=\"importSettings\"\n      data-xztext=\"_导入设置\"\n    ></button>\n    <button\n      class=\"textButton gray\"\n      type=\"button\"\n      id=\"resetSettings\"\n      data-xztext=\"_重置设置\"\n    ></button>\n  </p>\n\n  <p class=\"option\" data-no=\"51\">\n    <span class=\"has_tip settingNameStyle1\" data-xztip=\"_显示高级设置说明\">\n      <span data-xztext=\"_显示高级设置\"></span>\n      <span class=\"gray\"> ? </span></span\n    >\n    <input\n      type=\"checkbox\"\n      name=\"showAdvancedSettings\"\n      class=\"need_beautify checkbox_switch\"\n    />\n    <span class=\"beautify_switch\" tabindex=\"0\"></span>\n  </p>\n</form>\n";

/***/ }),

/***/ "./src/ts/setting/FormHTML.ts":
/*!************************************!*\
  !*** ./src/ts/setting/FormHTML.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   formHtml: () => (/* binding */ formHtml)
/* harmony export */ });
/* harmony import */ var _FormHTML_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./FormHTML.html */ "./src/ts/setting/FormHTML.html");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Config */ "./src/ts/Config.ts");


// 生成包含所有设置项的 HTML，动态值由模板占位标记替换。
const createFormHtml = () => _FormHTML_html__WEBPACK_IMPORTED_MODULE_0__
    .replace(/__fileType\.image__/g, _Config__WEBPACK_IMPORTED_MODULE_1__.Config.fileType.image.join())
    .replace(/__fileType\.music__/g, _Config__WEBPACK_IMPORTED_MODULE_1__.Config.fileType.music.join())
    .replace(/__fileType\.video__/g, _Config__WEBPACK_IMPORTED_MODULE_1__.Config.fileType.video.join())
    .replace(/__fileType\.compressed__/g, _Config__WEBPACK_IMPORTED_MODULE_1__.Config.fileType.compressed.join())
    .replace(/__fileType\.ps__/g, _Config__WEBPACK_IMPORTED_MODULE_1__.Config.fileType.ps.join())
    .replace(/__fileType\.other__/g, _Config__WEBPACK_IMPORTED_MODULE_1__.Config.fileType.other.join())
    .replaceAll(/__defaultNameRule__/g, _Config__WEBPACK_IMPORTED_MODULE_1__.Config.defaultNameRule);
const formHtml = createFormHtml();


/***/ }),

/***/ "./src/ts/setting/FormSettings.ts":
/*!****************************************!*\
  !*** ./src/ts/setting/FormSettings.ts ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FormSettings: () => (/* binding */ FormSettings)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Settings__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _utils_DateFormat__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/DateFormat */ "./src/ts/utils/DateFormat.ts");
/* harmony import */ var _NameRuleManager__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./NameRuleManager */ "./src/ts/setting/NameRuleManager.ts");




class FormSettings {
    constructor(form) {
        this.form = form;
        _NameRuleManager__WEBPACK_IMPORTED_MODULE_3__.nameRuleManager.registerInput(this.form.userSetName);
        this.bindEvents();
        this.restoreFormSettings();
        this.ListenChange();
    }
    form;
    // 没有填写 userSetName 字段，因为这个字段由 nameRuleManager 管理
    inputFileds = {
        checkbox: [
            'image',
            'music',
            'video',
            'compressed',
            'ps',
            'other',
            'free',
            'pay',
            'feeSwitch',
            'idRangeSwitch',
            'postDate',
            'saveLink',
            'saveText',
            'saveComment',
            'autoStartDownload',
            'showAdvancedSettings',
            'bgDisplay',
            'boldKeywords',
            'showNotificationAfterDownloadComplete',
            'zeroPadding',
            'deduplication',
            'savePostCover',
            'unifiedURL',
            'titleMustTextSwitch',
            'titleCannotTextSwitch',
            'fileNameIncludeSwitch',
            'fileNameExcludeSwitch',
            'totalDownloadLimitSwitch',
        ],
        text: [
            'fee',
            'idRangeInput',
            'downloadThread',
            'dateFormat',
            'bgOpacity',
            'zeroPaddingLength',
            'titleMustText',
            'titleCannotText',
            'nameruleForNonImages',
            'fileNameInclude',
            'fileNameExclude',
            'downloadInterval',
            'crawlInterval',
            'totalDownloadLimit',
        ],
        radio: [
            'idRange',
            'feeRange',
            'bgPositionY',
            'userSetLang',
            'imageSize',
            'textFormat',
            'theme',
            'conflictAction',
        ],
        textarea: [],
        datetime: ['postDateStart', 'postDateEnd'],
    };
    restoreTimer = 0;
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingChange, () => {
            window.clearTimeout(this.restoreTimer);
            this.restoreTimer = window.setTimeout(() => {
                this.restoreFormSettings();
            }, 0);
        });
    }
    // 监听所有输入选项的变化
    // 该函数可执行一次，否则事件会重复绑定
    ListenChange() {
        for (const name of this.inputFileds.text) {
            this.saveTextInput(name);
        }
        for (const name of this.inputFileds.textarea) {
            this.saveTextInput(name);
        }
        for (const name of this.inputFileds.datetime) {
            this.saveTextInput(name);
        }
        for (const name of this.inputFileds.radio) {
            this.saveRadio(name);
        }
        for (const name of this.inputFileds.checkbox) {
            this.saveCheckBox(name);
        }
    }
    // 读取设置，恢复到表单里
    restoreFormSettings() {
        for (const name of this.inputFileds.text) {
            this.restoreString(name);
        }
        for (const name of this.inputFileds.radio) {
            this.restoreString(name);
        }
        for (const name of this.inputFileds.textarea) {
            this.restoreString(name);
        }
        for (const name of this.inputFileds.checkbox) {
            this.restoreBoolean(name);
        }
        for (const name of this.inputFileds.datetime) {
            this.restoreDate(name);
        }
    }
    // ---------------------
    // 处理输入框： change 时保存 value
    saveTextInput(name) {
        const el = this.form[name];
        el.addEventListener('change', () => {
            (0,_Settings__WEBPACK_IMPORTED_MODULE_1__.setSetting)(name, el.value);
        });
    }
    // 处理复选框： click 时保存 checked
    saveCheckBox(name) {
        const el = this.form[name];
        el.addEventListener('click', () => {
            (0,_Settings__WEBPACK_IMPORTED_MODULE_1__.setSetting)(name, el.checked);
        });
    }
    // 处理单选框： click 时保存 value
    saveRadio(name) {
        const radios = this.form[name];
        for (const radio of radios) {
            radio.addEventListener('click', () => {
                (0,_Settings__WEBPACK_IMPORTED_MODULE_1__.setSetting)(name, radio.value);
            });
        }
    }
    // 恢复值为 Boolean 的设置项
    restoreBoolean(name) {
        if (_Settings__WEBPACK_IMPORTED_MODULE_1__.settings[name] !== undefined) {
            this.form[name].checked = _Settings__WEBPACK_IMPORTED_MODULE_1__.settings[name];
        }
    }
    // 恢复值为 string 的设置项
    restoreString(name) {
        if (_Settings__WEBPACK_IMPORTED_MODULE_1__.settings[name] !== undefined) {
            this.form[name].value = _Settings__WEBPACK_IMPORTED_MODULE_1__.settings[name].toString();
        }
    }
    // 恢复日期、时间设置项
    restoreDate(name) {
        if (_Settings__WEBPACK_IMPORTED_MODULE_1__.settings[name] !== undefined) {
            // 把时间戳转换成 input 使用的字符串
            const date = _Settings__WEBPACK_IMPORTED_MODULE_1__.settings[name];
            this.form[name].value = _utils_DateFormat__WEBPACK_IMPORTED_MODULE_2__.DateFormat.format(date, 'YYYY-MM-DDThh:mm');
        }
    }
}



/***/ }),

/***/ "./src/ts/setting/NameRuleManager.ts":
/*!*******************************************!*\
  !*** ./src/ts/setting/NameRuleManager.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   nameRuleManager: () => (/* binding */ nameRuleManager)
/* harmony export */ });
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Config */ "./src/ts/Config.ts");
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Settings */ "./src/ts/setting/Settings.ts");




// 管理命名规则
// 在实际使用中，作为 settings.userSetName 的代理
// 其他类必须使用 nameRuleManager.rule 存取器来存取命名规则
class NameRuleManager {
    constructor() {
        this.bindEvents();
    }
    bindEvents() {
        const evts = [
            _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.settingInitialized,
            _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.resetSettingsEnd,
            _EVT__WEBPACK_IMPORTED_MODULE_1__.EVT.list.pageSwitchedTypeChange,
        ];
        evts.forEach((evt) => {
            window.addEventListener(evt, () => {
                this.setInputValue();
            });
        });
    }
    get rule() {
        return _Settings__WEBPACK_IMPORTED_MODULE_3__.settings.userSetName;
    }
    set rule(str) {
        // 检查传递的命名规则的合法性
        // 替换特殊字符
        str = this.handleUserSetName(str) || _Config__WEBPACK_IMPORTED_MODULE_0__.Config.defaultNameRule;
        (0,_Settings__WEBPACK_IMPORTED_MODULE_3__.setSetting)('userSetName', str);
        this.setInputValue();
    }
    // 命名规则输入框的集合
    inputList = [];
    // 注册命名规则输入框
    registerInput(input) {
        this.inputList.push(input);
        this.setInputValue();
        // 保存事件被触发之前的值
        let lastValue = input.value;
        // 给输入框绑定事件
        const evList = ['change', 'focus'];
        // change 事件只对用户手动输入有效
        // 当用户从下拉框添加一个命名标记时，不会触发 change 事件，需要监听 focus 事件
        evList.forEach((evName) => {
            input.addEventListener(evName, () => {
                // 当事件触发时，比较输入框的值是否与事件触发之前发生了变化
                // 如果值没有变化，就什么都不做
                // 对于 change 事件来说，值必然发生了变化，但是 focus 就不一定了
                // 试想：用户修改命名规则为非法的规则，例如输入 111，触发 change 事件之后下载器会提示命名规则非法
                // 然后用户点击输入框（focus 事件）想要修改规则，此时值没有变化，就不应该执行后续代码。如果依然执行后续代码，那么每当用户点击输入框，下载器就会马上显示提示，这导致用户根本没办法在输入框里修改命名规则
                if (input.value === lastValue) {
                    return;
                }
                lastValue = input.value;
                this.rule = input.value;
            });
        });
    }
    // 设置输入框的值为当前命名规则
    setInputValue() {
        const rule = this.rule;
        this.inputList.forEach((input) => {
            input.value = rule;
        });
        if (rule !== _Settings__WEBPACK_IMPORTED_MODULE_3__.settings.userSetName) {
            (0,_Settings__WEBPACK_IMPORTED_MODULE_3__.setSetting)('userSetName', rule);
        }
    }
    // 处理用命名规则的非法字符和非法规则
    // 这里不必处理得非常详尽，因为在生成文件名时，还会对结果进行处理
    // 测试用例：在作品页面内设置下面的命名规则，下载器会自动进行更正
    // /{page_tag}/|/{user}////<//{rank}/{px}/{sl}/{page_tag}///{id}-{user}-{user_id}""-?{tags_transl_only}////
    handleUserSetName(str) {
        // 替换命名规则里可能存在的非法字符
        str = _utils_Utils__WEBPACK_IMPORTED_MODULE_2__.Utils.replaceUnsafeStr(str);
        // replaceUnsafeStr 会把斜线 / 替换成全角的斜线 ／，这里再替换回来，否则就不能建立文件夹了
        str = str.replace(/／/g, '/');
        // 处理连续的 /
        str = str.replace(/\/{2,100}/g, '/');
        // 如果命名规则头部或者尾部是 / 则去掉
        if (str.startsWith('/')) {
            str = str.replace('/', '');
        }
        if (str.endsWith('/')) {
            str = str.substring(0, str.length - 1);
        }
        return str;
    }
}
const nameRuleManager = new NameRuleManager();



/***/ }),

/***/ "./src/ts/setting/Options.ts":
/*!***********************************!*\
  !*** ./src/ts/setting/Options.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   options: () => (/* binding */ options)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Settings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Settings */ "./src/ts/setting/Settings.ts");



// 控制每个设置的隐藏、显示
// 设置页数/个数的提示文本
class Options {
    init(allOption) {
        this.allOption = allOption;
        this.handleShowAdvancedSettings();
        this.bindEvents();
    }
    allOption;
    wantPageEls;
    // 保持显示的选项的 id
    whiteList = [2, 21, 32, 51, 13, 17, 33, 60];
    // 某些页面类型需要隐藏某些选项。当调用 hideOption 方法时，把选项 id 保存起来
    // 优先级高于 whiteList
    hiddenList = [];
    // 90 天内添加的设置项，显示 new 角标
    now = Date.now();
    newRange = 1000 * 60 * 60 * 24 * 90;
    newOptions = [
        {
            // 颜色主题
            id: 60,
            // 2026-04-29
            time: 1777455427080,
        },
        {
            // 保存投稿中的评论
            id: 61,
            // 2026-08-11
            time: 1786406400000,
        },
        {
            // 文件名重复时的处理方式
            id: 62,
            // 2026-09-08
            time: 1788799748741,
        },
    ];
    bindEvents() {
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingChange, (ev) => {
            const data = ev.detail.data;
            if (data.name === 'showAdvancedSettings') {
                this.handleShowAdvancedSettings();
            }
        });
        const list = [
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.pageSwitchedTypeNotChange,
            _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.pageSwitchedTypeChange,
        ];
        list.forEach((ev) => {
            window.addEventListener(ev, () => {
                this.hiddenList = [];
                window.setTimeout(() => {
                    this.handleShowAdvancedSettings();
                });
            });
        });
    }
    handleShowAdvancedSettings() {
        this.showNewIcon();
        for (const option of this.allOption) {
            if (option.dataset.no === undefined) {
                continue;
            }
            const no = Number.parseInt(option.dataset.no);
            // 如果需要隐藏高级设置
            if (!_Settings__WEBPACK_IMPORTED_MODULE_2__.settings.showAdvancedSettings) {
                // 如果在白名单中，并且当前页面不需要隐藏它，那么它就是显示的
                if (this.whiteList.includes(no) && !this.hiddenList.includes(no)) {
                    this.showOption([no]);
                }
                // 如果没有在白名单中，或者当前页面需要隐藏它，就隐藏它
                if (!this.whiteList.includes(no) || this.hiddenList.includes(no)) {
                    option.style.display = 'none';
                }
            }
            else {
                // 如果需要显示高级设置，那么只隐藏当前页面需要隐藏的选项
                if (this.hiddenList.includes(no)) {
                    option.style.display = 'none';
                }
                else {
                    this.showOption([no]);
                }
            }
        }
    }
    /**显示 new 角标 */
    showNewIcon() {
        this.newOptions.forEach((option) => {
            if (this.now - option.time <= this.newRange) {
                const el = this.getOption(option.id);
                el.classList.add('new');
            }
        });
    }
    // 使用编号获取指定选项的元素
    getOption(no) {
        for (const option of this.allOption) {
            if (option.dataset.no === no.toString()) {
                return option;
            }
        }
        throw `Not found this option: ${no}`;
    }
    // 显示或隐藏指定的选项
    setOptionDisplay(no, display) {
        for (const number of no) {
            this.getOption(number).style.display = display;
        }
    }
    // 显示所有选项
    // 在切换不同页面时使用
    showAllOption() {
        for (const el of this.allOption) {
            el.style.display = 'block';
        }
    }
    // 隐藏指定的选项。参数是数组，传递设置项的编号。
    // 注意：由于这个方法会修改 hiddenList，所以它是有副作用的
    // 这个方法只应该在其他类里面使用，在这个类里不要直接调用它
    hideOption(no) {
        this.hiddenList = no;
        this.setOptionDisplay(no, 'none');
    }
    // 显示指定的选项。因为页面无刷新加载，所以一些选项被隐藏后，可能需要再次显示
    showOption(no) {
        this.setOptionDisplay(no, 'block');
    }
    // 设置 “抓取多少作品/页面” 选项的提示和预设值
    setWantPageTip(arg) {
        _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.updateText(this.wantPageEls.text, arg.text);
        this.wantPageEls.wrap.dataset.xztip = arg.tip;
        this.wantPageEls.wrap.dataset.tip = _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.transl(arg.tip);
        // rangTip 可能需要翻译
        if (arg.rangTip.startsWith('_')) {
            _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.updateText(this.wantPageEls.rangTip, arg.rangTip);
        }
        else {
            // 也可能直接传递了字符串，不需要翻译
            _Lang__WEBPACK_IMPORTED_MODULE_1__.lang.updateText(this.wantPageEls.rangTip, '');
            this.wantPageEls.rangTip.textContent = arg.rangTip;
        }
    }
}
const options = new Options();



/***/ }),

/***/ "./src/ts/setting/SaveNamingRule.ts":
/*!******************************************!*\
  !*** ./src/ts/setting/SaveNamingRule.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SaveNamingRule: () => (/* binding */ SaveNamingRule)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _Tools__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Tools */ "./src/ts/Tools.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var _Settings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Settings */ "./src/ts/setting/Settings.ts");
/* harmony import */ var _Toast__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Toast */ "./src/ts/Toast.ts");
/* harmony import */ var _NameRuleManager__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./NameRuleManager */ "./src/ts/setting/NameRuleManager.ts");
/* harmony import */ var _Theme__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Theme */ "./src/ts/Theme.ts");







// 保存和加载命名规则列表
class SaveNamingRule {
    constructor(ruleInput) {
        this.ruleInput = ruleInput;
        _Tools__WEBPACK_IMPORTED_MODULE_1__.Tools.clearSlot('saveNamingRule');
        const wrap = _Tools__WEBPACK_IMPORTED_MODULE_1__.Tools.useSlot('saveNamingRule', this.html);
        _Theme__WEBPACK_IMPORTED_MODULE_6__.theme.register(wrap);
        _Lang__WEBPACK_IMPORTED_MODULE_2__.lang.register(wrap);
        this.saveBtn = wrap.querySelector('button.nameSave');
        this.loadBtn = wrap.querySelector('button.nameLoad');
        this.listWrap = wrap.querySelector('ul.namingRuleList');
        this.createList();
        this.bindEvents();
    }
    limit = 20; // 最大保存数量
    saveBtn;
    loadBtn;
    listWrap;
    ruleInput;
    _show = false; // 是否显示列表
    set show(boolean) {
        this._show = boolean;
        boolean ? this.showListWrap() : this.hideListWrap();
    }
    get show() {
        return this._show;
    }
    bindEvents() {
        this.saveBtn.addEventListener('click', () => {
            this.add(this.ruleInput.value);
        });
        this.loadBtn.addEventListener('click', () => {
            this.show = !this.show;
        });
        this.listWrap.addEventListener('mouseleave', () => {
            this.show = false;
        });
        // 设置发生变化时重新创建列表
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingChange, (ev) => {
            const data = ev.detail.data;
            if (data.name === 'namingRuleList') {
                this.createList();
            }
        });
    }
    add(rule) {
        if (_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.namingRuleList.length === this.limit) {
            this.delete(0);
        }
        // 如果这个规则已存在，不会重复添加它
        if (!_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.namingRuleList.includes(rule)) {
            const list = Array.from(_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.namingRuleList);
            list.push(rule);
            (0,_Settings__WEBPACK_IMPORTED_MODULE_3__.setSetting)('namingRuleList', list);
        }
        _Toast__WEBPACK_IMPORTED_MODULE_4__.toast.success(_Lang__WEBPACK_IMPORTED_MODULE_2__.lang.transl('_已保存命名规则'));
    }
    delete(index) {
        const list = Array.from(_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.namingRuleList);
        list.splice(index, 1);
        (0,_Settings__WEBPACK_IMPORTED_MODULE_3__.setSetting)('namingRuleList', list);
    }
    select(rule) {
        this.ruleInput.value = rule;
        _NameRuleManager__WEBPACK_IMPORTED_MODULE_5__.nameRuleManager.rule = rule;
    }
    createList() {
        const htmlArr = [];
        for (let i = 0; i < _Settings__WEBPACK_IMPORTED_MODULE_3__.settings.namingRuleList.length; i++) {
            const html = `<li>
      <span class="rule">${_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.namingRuleList[i]}</span>
      <button class="delete textButton" type="button" data-index="${i}">×</button>
    </li>`;
            htmlArr.push(html);
        }
        if (_Settings__WEBPACK_IMPORTED_MODULE_3__.settings.namingRuleList.length === 0) {
            htmlArr.push(`<li><i>&nbsp;&nbsp;&nbsp;&nbsp;no data</i></li>`);
        }
        this.listWrap.innerHTML = htmlArr.join('');
        const ruleEls = this.listWrap.querySelectorAll('.rule');
        for (const el of ruleEls) {
            el.addEventListener('click', () => {
                this.select(el.textContent);
                this.show = false;
            });
        }
        const deleteEls = this.listWrap.querySelectorAll('.delete');
        for (const el of deleteEls) {
            el.addEventListener('click', () => {
                const index = parseInt(el.dataset.index);
                this.delete(index);
            });
        }
    }
    showListWrap() {
        this.listWrap.style.display = 'block';
    }
    hideListWrap() {
        this.listWrap.style.display = 'none';
    }
    html = `
  <div class="saveNamingRuleWrap">
  <button class="nameSave textButton has_tip" type="button" data-xztip="_保存命名规则提示" data-xztext="_保存"></button>
  <button class="nameLoad textButton" type="button" data-xztext="_加载"></button>
  <ul class="namingRuleList"></ul>
  </div>`;
}



/***/ }),

/***/ "./src/ts/setting/Settings.ts":
/*!************************************!*\
  !*** ./src/ts/setting/Settings.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   setSetting: () => (/* binding */ setSetting),
/* harmony export */   settings: () => (/* binding */ settings)
/* harmony export */ });
/* harmony import */ var _EVT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../EVT */ "./src/ts/EVT.ts");
/* harmony import */ var _utils_Utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/Utils */ "./src/ts/utils/Utils.ts");
/* harmony import */ var _MsgBox__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../MsgBox */ "./src/ts/MsgBox.ts");
/* harmony import */ var _Config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Config */ "./src/ts/Config.ts");
/* harmony import */ var _Toast__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Toast */ "./src/ts/Toast.ts");
/* harmony import */ var _Lang__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Lang */ "./src/ts/Lang.ts");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! webextension-polyfill */ "./node_modules/webextension-polyfill/dist/browser-polyfill.js");
/* harmony import */ var webextension_polyfill__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(webextension_polyfill__WEBPACK_IMPORTED_MODULE_6__);
// settings 保存了下载器的所有设置项
// 获取设置项的值：
// settings[name]
// 修改设置项的值：
// setSetting(name, value)
// 本模块会触发 3 个事件：
// EVT.list.settingChange
// 当任意一个设置项被赋值时触发（本模块不会区分值是否发生了变化）。这是最常用的事件。
// 事件的参数里会传递这个设置项的名称和值，格式如：
// {name: string, value: any}
// 如果某个模块要监听特定的设置项，应该使用参数的 name 来判断触发事件的设置项是否是自己需要的设置项
// 如果不依赖于特定设置项，则应该考虑使用节流或者防抖来限制事件监听器的执行频率，防止造成严重的性能问题
// EVT.list.settingInitialized
// 当设置初始化完毕后（恢复保存的设置之后）触发。这个事件在生命周期里只会触发一次。
// 过程中，每个设置项都会触发一次 settingChange 事件
// EVT.list.resetSettingsEnd
// 重置设置之后触发
// 导入设置之后触发
// 过程中，每个设置项都会触发一次 settingChange 事件
// 如果打开了多个标签页，每个页面的 settings 数据是互相独立的，在一个页面里修改设置不会影响另一个页面里的设置。
// 但是持久化保存的数据只有一份：最后一次设置变更是在哪个页面发生的，就保存哪个页面的 settings 数据。







class Settings {
    constructor() {
        this.restore();
        this.bindEvents();
    }
    // 默认设置
    defaultSettings = {
        image: true,
        music: true,
        video: true,
        compressed: true,
        ps: true,
        other: true,
        free: true,
        pay: true,
        feeSwitch: false,
        feeRange: '>=',
        fee: 500,
        idRangeSwitch: false,
        idRangeInput: 0,
        idRange: '>',
        postDate: false,
        // 默认的起始时间：2018-01-01
        postDateStart: 1514764800000,
        // 默认的结束时间：2030-01-01
        postDateEnd: 1893456000000,
        saveLink: true,
        saveText: false,
        textFormat: 'txt',
        saveComment: false,
        userSetName: 'fanbox/{user}/{date}-{title}/{index}',
        autoStartDownload: true,
        downloadThread: 2,
        dateFormat: 'YYYY-MM-DD',
        savePostCover: true,
        userSetLang: 'auto',
        tipCreateFolder: true,
        whatIsNewFlag: 'xuejian&saber',
        showAdvancedSettings: false,
        bgDisplay: false,
        bgOpacity: 60,
        bgPositionY: 'center',
        boldKeywords: true,
        namingRuleList: [],
        showNotificationAfterDownloadComplete: false,
        zeroPadding: true,
        zeroPaddingLength: 3,
        deduplication: false,
        showHowToUse: true,
        unifiedURL: true,
        titleMustTextSwitch: false,
        titleMustText: [],
        titleCannotTextSwitch: false,
        titleCannotText: [],
        nameruleForNonImages: 'fanbox/{user}/{date}-{title}/{name}',
        fileNameIncludeSwitch: false,
        fileNameInclude: [],
        fileNameExcludeSwitch: false,
        fileNameExclude: [],
        downloadInterval: 1,
        crawlInterval: 1,
        totalDownloadLimitSwitch: true,
        totalDownloadLimit: 10,
        totalDownloadLimitByte: 10737418240,
        imageSize: 'original',
        theme: 'auto',
        conflictAction: 'uniquify',
    };
    allSettingKeys = Object.keys(this.defaultSettings);
    // 值为浮点数的选项
    floatNumberKey = [
        'downloadInterval',
        'crawlInterval',
        'totalDownloadLimit',
    ];
    // 值为整数的选项不必单独列出
    // 值为数字数组的选项
    numberArrayKeys = [];
    // 值为字符串数组的选项
    stringArrayKeys = [
        'namingRuleList',
        'titleMustText',
        'titleCannotText',
        'fileNameInclude',
        'fileNameExclude',
    ];
    // 以默认设置作为初始设置
    settings = _utils_Utils__WEBPACK_IMPORTED_MODULE_1__.Utils.deepCopy(this.defaultSettings);
    bindEvents() {
        // 当设置发生变化时进行本地存储
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.settingChange, () => {
            this.store();
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.resetSettings, () => {
            this.reset();
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.exportSettings, () => {
            this.exportSettings();
        });
        window.addEventListener(_EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.list.importSettings, () => {
            this.importSettings();
        });
    }
    // 读取恢复设置
    async restore() {
        let restoreData = this.defaultSettings;
        // 首先从 browser.storage 获取配置
        try {
            const result = await webextension_polyfill__WEBPACK_IMPORTED_MODULE_6___default().storage.local.get(_Config__WEBPACK_IMPORTED_MODULE_3__.Config.settingStoreName);
            if (result[_Config__WEBPACK_IMPORTED_MODULE_3__.Config.settingStoreName]) {
                restoreData = result[_Config__WEBPACK_IMPORTED_MODULE_3__.Config.settingStoreName];
            }
            else {
                // 如无数据则尝试从 localStorage 获取配置，因为旧版本的配置储存在 localStorage 中
                const savedSettings = localStorage.getItem(_Config__WEBPACK_IMPORTED_MODULE_3__.Config.settingStoreName);
                if (savedSettings) {
                    restoreData = JSON.parse(savedSettings);
                }
            }
        }
        catch (error) {
            // 读取失败时使用默认设置
            console.error('读取设置失败:', error);
        }
        this.assignSettings(restoreData);
        _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('settingInitialized');
    }
    store = _utils_Utils__WEBPACK_IMPORTED_MODULE_1__.Utils.debounce(() => {
        // browser.storage.local 的储存上限是 5 MiB（5242880 Byte）
        webextension_polyfill__WEBPACK_IMPORTED_MODULE_6___default().storage.local.set({
            [_Config__WEBPACK_IMPORTED_MODULE_3__.Config.settingStoreName]: this.settings,
        });
    }, 50);
    // 接收整个设置项，通过循环将其更新到 settings 上
    // 循环设置而不是整个替换的原因：
    // 1. 进行类型转换，如某些设置项是 number ，但是数据来源里是 string，setSetting 可以把它们转换到正确的类型
    // 2. 某些选项在旧版本里没有，所以不能用旧的设置整个覆盖
    assignSettings(data) {
        const origin = _utils_Utils__WEBPACK_IMPORTED_MODULE_1__.Utils.deepCopy(data);
        for (const [key, value] of Object.entries(origin)) {
            this.setSetting(key, value);
        }
    }
    exportSettings() {
        const blob = _utils_Utils__WEBPACK_IMPORTED_MODULE_1__.Utils.json2Blob(this.settings);
        const url = URL.createObjectURL(blob);
        _utils_Utils__WEBPACK_IMPORTED_MODULE_1__.Utils.downloadFile(url, _Config__WEBPACK_IMPORTED_MODULE_3__.Config.appName + ` Settings.json`);
        _Toast__WEBPACK_IMPORTED_MODULE_4__.toast.success(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_导出成功'));
    }
    async importSettings() {
        const loadedJSON = (await _utils_Utils__WEBPACK_IMPORTED_MODULE_1__.Utils.loadJSONFile().catch((err) => {
            return _MsgBox__WEBPACK_IMPORTED_MODULE_2__.msgBox.error(err);
        }));
        if (!loadedJSON) {
            return;
        }
        // 检查是否存在设置里的属性
        if (loadedJSON.downloadThread === undefined) {
            return _MsgBox__WEBPACK_IMPORTED_MODULE_2__.msgBox.error(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_格式错误'));
        }
        // 开始恢复导入的设置
        this.reset(loadedJSON);
        _Toast__WEBPACK_IMPORTED_MODULE_4__.toast.success(_Lang__WEBPACK_IMPORTED_MODULE_5__.lang.transl('_导入成功'), {
            position: 'center',
        });
    }
    // 重置设置 或者 导入设置
    // 可选参数：传递一份设置数据，用于从配置文件导入，恢复设置
    reset(data) {
        this.assignSettings(data ? data : this.defaultSettings);
        _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('resetSettingsEnd');
    }
    tipError(key) {
        _MsgBox__WEBPACK_IMPORTED_MODULE_2__.msgBox.error(`${key}: Invalid value`);
    }
    // 更改设置项
    // 其他模块应该通过这个方法更改设置
    // 这里面有一些类型转换的代码，主要目的：
    // 1. 兼容旧版本的设置。读取旧版本的设置时，将其转换成新版本的设置。例如某个设置在旧版本里是 string 类型，值为 'a,b,c'。新版本里是 string[] 类型，这里会自动将其转换成 ['a','b','c']
    // 2. 减少额外操作。例如某个设置的类型为 string[]，其他模块可以传入 string 类型的值如 'a,b,c'，而不必先把它转换成 string[]
    setSetting(key, value) {
        if (!this.allSettingKeys.includes(key)) {
            return;
        }
        const keyType = typeof this.defaultSettings[key];
        const valueType = typeof value;
        // 将传入的值转换成选项对应的类型
        if (keyType === 'string' && valueType !== 'string') {
            value = value.toString();
        }
        if (keyType === 'number' && valueType !== 'number') {
            // 时间是需要特殊处理的 number 类型
            if (key === 'postDateStart' || key == 'postDateEnd') {
                if (valueType === 'string') {
                    if (value === '') {
                        // 如果日期是空字符串，则替换为默认值
                        value = this.defaultSettings[key];
                    }
                    else {
                        // 把日期字符串转换成时间戳
                        const date = new Date(value);
                        value = date.getTime();
                    }
                }
            }
            else {
                // 处理普通的 number 类型
                if (this.floatNumberKey.includes(key)) {
                    value = Number.parseFloat(value);
                }
                else {
                    value = Number.parseInt(value);
                }
            }
            if (isNaN(value)) {
                return this.tipError(key);
            }
        }
        if (keyType === 'boolean' && valueType !== 'boolean') {
            value = !!value;
        }
        if (key === 'downloadThread' &&
            value > _Config__WEBPACK_IMPORTED_MODULE_3__.Config.downloadThreadMax) {
            value = _Config__WEBPACK_IMPORTED_MODULE_3__.Config.downloadThreadMax;
        }
        if ((key === 'downloadInterval' || key === 'crawlInterval') &&
            value < 0) {
            value = 0;
        }
        if ((key === 'downloadInterval' || key === 'crawlInterval') &&
            value > 3600) {
            value = 3600;
        }
        // 每天下载的文件大小限制
        if (key === 'totalDownloadLimit') {
            if (value < 0) {
                value = 0;
            }
            // 设置的最大值不得超过 102400 GiB，也就是 100 TB
            if (value > 102400) {
                value = 1024;
            }
            // 将 GiB 转换为 byte
            this.settings.totalDownloadLimitByte =
                value * 1024 * 1024 * 1024;
        }
        // 处理数组类型的值
        if (Array.isArray(this.defaultSettings[key])) {
            if (this.stringArrayKeys.includes(key)) {
                // 字符串转换成 string[]
                if (valueType === 'string') {
                    value = _utils_Utils__WEBPACK_IMPORTED_MODULE_1__.Utils.string2array(value);
                }
            }
            if (this.numberArrayKeys.includes(key)) {
                // 把数组转换成 number[]
                if (Array.isArray(value)) {
                    value = value.map((val) => {
                        if (typeof val !== 'number') {
                            return Number(val);
                        }
                        else {
                            return val;
                        }
                    });
                }
                else {
                    return;
                }
            }
        }
        // 更改设置
        ;
        this.settings[key] = value;
        // 触发设置变化的事件
        _EVT__WEBPACK_IMPORTED_MODULE_0__.EVT.fire('settingChange', { name: key, value: value });
    }
}
const self = new Settings();
const settings = self.settings;
const setSetting = self.setSetting.bind(self);



/***/ }),

/***/ "./src/ts/utils/DateFormat.ts":
/*!************************************!*\
  !*** ./src/ts/utils/DateFormat.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DateFormat: () => (/* binding */ DateFormat)
/* harmony export */ });
// 格式化日期（和时间）
class DateFormat {
    // format 参数可以由以下格式组合：
    /*
    YYYY
    YY
    MM
    MMM
    MMMM
    DD
    hh
    mm
    ss
    */
    // 区分大小写；可以添加空格或其他符号；不要使用上面未包含的格式。
    // 参考资料：
    // https://www.w3.org/TR/NOTE-datetime
    // https://en.wikipedia.org/wiki/Date_format_by_country
    static format(date, format = 'YYYY-MM-DD') {
        // 生成年、月、日、时、分、秒
        const _date = new Date(date);
        const YYYY = _date.getFullYear().toString();
        const YY = YYYY.substring(YYYY.length - 2, YYYY.length);
        const MM = (_date.getMonth() + 1).toString().padStart(2, '0');
        const MMM = this.months[_date.getMonth()];
        const MMMM = this.Months[_date.getMonth()];
        const DD = _date.getDate().toString().padStart(2, '0');
        const hh = _date.getHours().toString().padStart(2, '0');
        const mm = _date.getMinutes().toString().padStart(2, '0');
        const ss = _date.getSeconds().toString().padStart(2, '0');
        // 对格式字符串进行替换
        let r = format;
        r = r.replace('YYYY', YYYY);
        r = r.replace('YY', YY);
        r = r.replace('MMMM', MMMM);
        r = r.replace('MMM', MMM);
        r = r.replace('MM', MM);
        r = r.replace('DD', DD);
        r = r.replace('hh', hh);
        r = r.replace('mm', mm);
        r = r.replace('ss', ss);
        return r;
    }
    static months = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sept',
        'Oct',
        'Nov',
        'Dec',
    ];
    static Months = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
    ];
}



/***/ }),

/***/ "./src/ts/utils/IndexedDB.ts":
/*!***********************************!*\
  !*** ./src/ts/utils/IndexedDB.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IndexedDB: () => (/* binding */ IndexedDB)
/* harmony export */ });
// 封装操作 IndexedDB 的一些公共方法，仅满足本程序使用，并不完善
class IndexedDB {
    db;
    async open(DBName, DBVer, onUpgrade) {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DBName, DBVer);
            request.onupgradeneeded = (ev) => {
                if (onUpgrade) {
                    onUpgrade(request.result);
                }
            };
            request.onsuccess = (ev) => {
                this.db = request.result;
                resolve(request.result);
            };
            request.onerror = (ev) => {
                console.error('open indexDB failed');
                console.trace();
                reject(ev);
            };
        });
    }
    async add(storeNames, data) {
        return new Promise((resolve, reject) => {
            if (this.db === undefined) {
                reject('Database is not defined');
                return;
            }
            const r = this.db
                .transaction(storeNames, 'readwrite')
                .objectStore(storeNames)
                .add(data);
            r.onsuccess = (ev) => {
                resolve(ev);
            };
            r.onerror = (ev) => {
                console.error(`add failed in ${storeNames}`, data);
                console.trace();
                reject(ev);
            };
        });
    }
    async put(storeNames, data) {
        return new Promise((resolve, reject) => {
            if (this.db === undefined) {
                reject('Database is not defined');
                return;
            }
            const r = this.db
                .transaction(storeNames, 'readwrite')
                .objectStore(storeNames)
                .put(data);
            r.onsuccess = (ev) => {
                resolve(ev);
            };
            r.onerror = (ev) => {
                console.error('put failed');
                console.trace();
                reject(ev);
            };
        });
    }
    // 向一个存储库中批量添加数据
    async batchAddData(storeName, dataList, key) {
        return new Promise(async (resolve, reject) => {
            if (dataList.length === 0) {
                resolve();
            }
            // 获取已存在的 key
            const existedKeys = (await this.getAllKeys(storeName));
            // 使用事务
            const tr = this.db?.transaction(storeName, 'readwrite');
            if (!tr) {
                throw new Error(`transaction ${storeName} is undefined`);
            }
            const store = tr.objectStore(storeName);
            tr.oncomplete = () => {
                resolve();
            };
            tr.onerror = (err) => {
                console.error(err);
                reject(err);
            };
            async function insert(data) {
                return new Promise((resolve, reject) => {
                    if (existedKeys.includes(data[key])) {
                        resolve();
                    }
                    else {
                        const request = store.add(data);
                        request.onsuccess = () => {
                            resolve();
                        };
                        request.onerror = (err) => {
                            reject(err);
                        };
                    }
                });
            }
            for (const data of dataList) {
                await insert(data);
            }
        });
    }
    // 如果没有找到对应的记录，则返回 null
    async get(storeNames, key, index) {
        return new Promise((resolve, reject) => {
            if (this.db === undefined) {
                reject('Database is not defined');
                return;
            }
            const store = this.db
                .transaction(storeNames, 'readonly')
                .objectStore(storeNames);
            let r;
            if (index !== undefined) {
                const i = store.index(index);
                r = i.get(key);
            }
            else {
                r = store.get(key);
            }
            r.onsuccess = (ev) => {
                const data = r.result;
                resolve(data ? data : null);
            };
            r.onerror = (ev) => {
                console.error('get failed');
                console.trace();
                reject(ev);
            };
        });
    }
    async getAll(storeNames) {
        return new Promise((resolve, reject) => {
            if (this.db === undefined) {
                reject('Database is not defined');
                return;
            }
            const r = this.db
                .transaction(storeNames, 'readwrite')
                .objectStore(storeNames)
                .getAll();
            r.onsuccess = (ev) => {
                const data = r.result;
                if (data) {
                    resolve(data);
                }
                resolve(data ? data : null);
            };
            r.onerror = (ev) => {
                console.error('getAll failed');
                console.trace();
                reject(ev);
            };
        });
    }
    async getAllKeys(storeNames) {
        return new Promise((resolve, reject) => {
            if (this.db === undefined) {
                reject('Database is not defined');
                return;
            }
            const r = this.db
                .transaction(storeNames, 'readonly')
                .objectStore(storeNames)
                .getAllKeys();
            r.onsuccess = (ev) => {
                const data = r.result;
                resolve(data ? data : null);
            };
            r.onerror = (ev) => {
                console.error('getAllKeys failed');
                console.trace();
                reject(ev);
            };
        });
    }
    async delete(storeNames, key) {
        return new Promise((resolve, reject) => {
            if (this.db === undefined) {
                reject('Database is not defined');
                return;
            }
            const r = this.db
                .transaction(storeNames, 'readwrite')
                .objectStore(storeNames)
                .delete(key);
            r.onsuccess = (ev) => {
                resolve(ev);
            };
            r.onerror = (ev) => {
                console.error('delete failed');
                console.trace();
                reject(ev);
            };
        });
    }
    async clear(storeNames) {
        return new Promise((resolve, reject) => {
            if (this.db === undefined) {
                reject('Database is not defined');
                return;
            }
            const r = this.db
                .transaction(storeNames, 'readwrite')
                .objectStore(storeNames)
                .clear();
            r.onsuccess = (ev) => {
                resolve();
            };
            r.onerror = (ev) => {
                console.error('clear failed');
                console.trace();
                reject(ev);
            };
        });
    }
    async openCursor(storeNames, CB) {
        return new Promise((resolve, reject) => {
            if (this.db === undefined) {
                reject('Database is not defined');
                return;
            }
            const r = this.db
                .transaction(storeNames)
                .objectStore(storeNames)
                .openCursor();
            r.onsuccess = (ev) => {
                CB(r.result);
                resolve(); // 这个 resolve 会在 cb 执行一次之后就触发
            };
            r.onerror = (ev) => {
                console.error('openCursor failed');
                console.trace();
                reject(ev);
            };
        });
    }
}



/***/ }),

/***/ "./src/ts/utils/Utils.ts":
/*!*******************************!*\
  !*** ./src/ts/utils/Utils.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Utils: () => (/* binding */ Utils)
/* harmony export */ });
class Utils {
    // 不安全的字符，这里多数是控制字符，需要替换掉
    static unsafeStr = new RegExp(/[\u0000\u0001-\u001f\u007f-\u009f\u00A0\u00ad\u0600-\u0605\u061c\u06dd\u070f\u08e2\u180e\u2000-\u200f\u202a-\u202f\u205f\u2060-\u2064\u2066-\u206f\ufdd0-\ufdef\ufeff\ufff9-\ufffb\ufffe\uffff]/g);
    // 一些需要替换成全角字符的符号，左边是正则表达式的字符
    static fullWidthDict = new Map([
        ['\\', '＼'],
        ['/', '／'],
        [':', '：'],
        ['?', '？'],
        ['"', '＂'],
        ['<', '＜'],
        ['>', '＞'],
        ['*', '＊'],
        ['|', '｜'],
        ['~', '～'],
    ]);
    /**
     * 移除控制字符，并把一些半角字符替换成全角版本。
     * @param keepPathSeparator 是否保留路径分隔符 /。默认是 false，会把 / 替换成全角版本 ／。如果为 true，则会保留 /，适用于文件夹路径的命名。
     */
    static replaceUnsafeStr(str, keepPathSeparator = false) {
        str = str.replace(this.unsafeStr, '');
        for (const [halfWidth, fullWidth] of this.fullWidthDict) {
            if (keepPathSeparator && halfWidth === '/') {
                continue;
            }
            str = str.replaceAll(halfWidth, fullWidth);
        }
        return str;
    }
    // 对象深拷贝
    static deepCopy(data) {
        if (data === null || typeof data !== 'object') {
            return data;
        }
        const result = (Array.isArray(data) ? [] : {});
        for (const [key, value] of Object.entries(data)) {
            result[key] =
                data === null || typeof data !== 'object' ? value : this.deepCopy(value);
        }
        return result;
    }
    // 字符串分割成数组
    static string2array(str) {
        str = str.replace(/\n/g, ''); // textarea 的值可能会存在换行符
        const temp = str.trim().split(',');
        const result = [];
        for (const str of temp) {
            if (str !== '') {
                result.push(str.trim());
            }
        }
        return result;
    }
    // 依据对象某个属性的值（视为数字）来排序对象数组。默认降序排列
    static sortByProperty(key, order = 'desc') {
        return function (a, b) {
            // 排序的内容有时可能是字符串，需要转换成数字排序
            const value1 = typeof a[key] === 'number' ? a[key] : parseFloat(a[key]);
            const value2 = typeof b[key] === 'number' ? b[key] : parseFloat(b[key]);
            if (value2 < value1) {
                return order === 'desc' ? -1 : 1;
            }
            else if (value2 > value1) {
                return order === 'desc' ? 1 : -1;
            }
            else {
                return 0;
            }
        };
    }
    // 创建 input 元素选择 json 文件
    static async loadJSONFile() {
        return new Promise((resolve, reject) => {
            const i = document.createElement('input');
            i.setAttribute('type', 'file');
            i.setAttribute('accept', 'application/json');
            i.onchange = () => {
                if (i.files && i.files.length > 0) {
                    // 读取文件内容
                    const file = new FileReader();
                    file.readAsText(i.files[0]);
                    file.onload = () => {
                        const str = file.result;
                        let result;
                        try {
                            result = JSON.parse(str);
                            // if((result as any).constructor !== Object){
                            // 允许是对象 {} 或者数组 []
                            if (result === null || typeof result !== 'object') {
                                const msg = 'Data is not an object!';
                                return reject(new Error(msg));
                            }
                            return resolve(result);
                        }
                        catch (error) {
                            const msg = 'JSON parse error!';
                            return reject(new Error(msg));
                        }
                    };
                }
            };
            i.click();
        });
    }
    // 创建 input 元素选择文件
    static async selectFile(accept) {
        return new Promise((resolve, reject) => {
            const i = document.createElement('input');
            i.setAttribute('type', 'file');
            if (accept) {
                i.setAttribute('accept', accept);
            }
            i.onchange = () => {
                if (i.files && i.files.length > 0) {
                    return resolve(i.files);
                }
                else {
                    return reject();
                }
            };
            i.click();
        });
    }
    // 通过创建 a 标签来下载文件
    static downloadFile(url, fileName) {
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        a.click();
        // 如果下载的是 blob URL，在下载开始后吊销它，释放内存。
        // a 标签点击后浏览器会立即读取 blob 数据并开始下载，所以这里延迟一小段时间再吊销
        if (url.startsWith('blob')) {
            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 200);
        }
    }
    // 从 url 中获取指定的查询字段的值
    // 注意：返回值经过 encodeURIComponent 编码！
    static getURLSearchField(url, query) {
        const result = new URL(url).searchParams.get(query);
        if (result !== null) {
            return encodeURIComponent(result);
        }
        else {
            return '';
        }
    }
    /**获取 URL path 中，某个路径名称后面的字符串。适用于符合 RESTful API 风格的路径
     *
     * 注意：传入的是 path，而不是整个 URL
     */
    // 例如：
    // https://www.pixiv.net/users/27482064/following/%E9%83%A8%E5%88%86%E5%96%9C%E6%AC%A2
    // 查询 'users' 返回 '27482064'
    // 因为 location.pathname 传入的字符串是浏览器自动编码过的，所以返回的字符串也是编码过的
    static getURLPathField(path, query) {
        const array = path.split('/');
        const index = array.findIndex((str) => str === query);
        if (index === -1) {
            return '';
        }
        return array[index + 1] || '';
    }
    // 切换 DOM 元素的可见性
    // 第二个参数设置显示时的 display，默认是 block，如果要设置为其他类型，则需要指定第二个参数
    static toggleEl(el, showDisplay = 'block') {
        el.style.display = el.style.display === showDisplay ? 'none' : showDisplay;
    }
    // 动态添加 css 样式
    static addStyle(css) {
        const e = document.createElement('style');
        e.innerHTML = css;
        document.body.append(e);
    }
    // 加载一个图片，当 onload 事件发生之后返回 img 元素
    static async loadImg(url) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.src = url;
            img.onload = function () {
                resolve(img);
            };
            img.onerror = () => {
                reject(new Error(`Load image error! url: ${url}`));
            };
        });
    }
    /**JSON 转换成 Blob 对象。如果数据量可能比较大，则不应该使用这个方法 */
    static json2Blob(data) {
        const str = JSON.stringify(data, null, 2);
        const blob = new Blob([str], { type: 'application/json' });
        return blob;
    }
    /**JSON 转换成 Blob 对象。可以处理更大的数据量 */
    static json2BlobSafe(data) {
        // 在这个数组里储存数组字面量
        let result = [];
        // 添加数组的开始符号
        result.push('[');
        // 循环添加每一项数据
        for (const item of data) {
            result.push(JSON.stringify(item));
            result.push(',');
        }
        // 删除最后一个分隔符，否则会导致格式错误
        result.pop();
        // 添加数组的结束符号
        result.push(']');
        // 创建 blob 对象
        const blob = new Blob(result, { type: 'application/json' });
        result = [];
        return blob;
    }
    /**防抖 */
    static debounce(func, wait) {
        // 默认的定时器 id 不能使用有意义的数字，否则 clearTimeout 可能会错误的清除其他定时器
        let timer = undefined;
        const context = this;
        return function () {
            const args = arguments;
            window.clearTimeout(timer);
            timer = window.setTimeout(func.bind(context, ...args), wait);
        };
    }
    /**节流 */
    static throttle(func, delay) {
        let time = 0;
        const context = this;
        return function () {
            const args = arguments;
            const now = new Date().getTime();
            if (now - time >= delay) {
                time = now;
                return func.apply(context, args);
            }
        };
    }
    /**用 URL 里的后缀名替换 originName 的后缀名
     *
     * 例如传入参数 123.txt, https://.../123.jpg
     *
     * 返回 123.jpg
     */
    static replaceSuffix(originName, url) {
        const nameArray = originName.split('.');
        const urlArray = url.split('.');
        nameArray[nameArray.length - 1] = urlArray[urlArray.length - 1];
        return nameArray.join('.');
    }
    /**获取后缀名 */
    static getSuffix(name) {
        const nameArray = name.split('.');
        return nameArray[nameArray.length - 1];
    }
    static async sleep(time) {
        return new Promise((res) => window.setTimeout(res, time));
    }
    /**把 blob 对象转换为 dataURL（base64 编码的字符串） */
    static blobToDataURL(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = function () {
                resolve(this.result);
            };
            reader.onerror = function () {
                reject(new Error('Failed to convert blob to DataURL'));
            };
            reader.readAsDataURL(blob);
        });
    }
}



/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!***************************!*\
  !*** ./src/ts/content.ts ***!
  \***************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _UnifiedURL__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./UnifiedURL */ "./src/ts/UnifiedURL.ts");
/* harmony import */ var _ListenPageSwitch__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ListenPageSwitch */ "./src/ts/ListenPageSwitch.ts");
/* harmony import */ var _PageType__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./PageType */ "./src/ts/PageType.ts");
/* harmony import */ var _CenterPanel__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./CenterPanel */ "./src/ts/CenterPanel.ts");
/* harmony import */ var _setting_Form__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./setting/Form */ "./src/ts/setting/Form.ts");
/* harmony import */ var _InitPage__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./InitPage */ "./src/ts/InitPage.ts");
/* harmony import */ var _QuickCrawl__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./QuickCrawl */ "./src/ts/QuickCrawl.ts");
/* harmony import */ var _Tip__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Tip */ "./src/ts/Tip.ts");
/* harmony import */ var _Tip__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_Tip__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _OutputPanel__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./OutputPanel */ "./src/ts/OutputPanel.ts");
/* harmony import */ var _download_DownloadControl__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./download/DownloadControl */ "./src/ts/download/DownloadControl.ts");
/* harmony import */ var _download_ShowStatusOnTitle__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./download/ShowStatusOnTitle */ "./src/ts/download/ShowStatusOnTitle.ts");
/* harmony import */ var _download_Resume__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./download/Resume */ "./src/ts/download/Resume.ts");
/* harmony import */ var _ShowNotification__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./ShowNotification */ "./src/ts/ShowNotification.ts");
/* harmony import */ var _ShowHowToUse__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./ShowHowToUse */ "./src/ts/ShowHowToUse.ts");
/* harmony import */ var _ShowWhatIsNew__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./ShowWhatIsNew */ "./src/ts/ShowWhatIsNew.ts");
/* harmony import */ var _CheckUnsupportBrowser__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./CheckUnsupportBrowser */ "./src/ts/CheckUnsupportBrowser.ts");
/*
 * project: Pixiv Fanbox Downloader
 * author:  xuejianxianzun; 雪见仙尊
 * license: GPL-3.0-or-later; http://www.gnu.org/licenses/gpl-3.0.txt
 * Github： https://github.com/xuejianxianzun/PixivFanboxDownloader
 * Releases: https://github.com/xuejianxianzun/PixivFanboxDownloader/releases
 * Wiki:    https://github.com/xuejianxianzun/PixivFanboxDownloader/wiki
 * E-mail:  xuejianxianzun@gmail.com
 * QQ group:  853021998
 */

















})();

/******/ })()
;
//# sourceMappingURL=content.js.map