/**
 * All shared CSS in one string. A plugin renders `<style>{SHARED_CSS}</style>`
 * once per panel: the app loads a single bundle, so components ship their
 * styles as strings instead of importing .css files.
 */

import { SCROLL_CSS } from "./scroll";
import { LIST_CSS } from "./list";
import { STATES_CSS } from "./states";
import { CHIP_CSS } from "./chip";
import { DATE_INPUT_CSS } from "./date-input";
import { SERVER_SELECT_CSS } from "./server-select";
import { OVERLAY_MODAL_CSS } from "./overlay-modal";

export const SHARED_CSS = `${SCROLL_CSS}${LIST_CSS}${STATES_CSS}${CHIP_CSS}${DATE_INPUT_CSS}${SERVER_SELECT_CSS}${OVERLAY_MODAL_CSS}`;
