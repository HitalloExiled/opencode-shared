"use strict";
/**
 * `opencode-shared/gui-psychoscript`
 *
 * The Psychoscript (CommonJS) kit for the plugins' GUI windows: the
 * multi-select filter control (with the opaque popover surface), the shared
 * states, the status chip, the scroll math/controller and the i18n helpers.
 * Every label arrives translated — the plugin owns the copy tables.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./i18n"), exports);
__exportStar(require("./scroll"), exports);
__exportStar(require("./states"), exports);
__exportStar(require("./chip"), exports);
__exportStar(require("./multi-select"), exports);
