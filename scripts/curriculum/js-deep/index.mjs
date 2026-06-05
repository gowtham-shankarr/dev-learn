import { PART1_INTRO } from "./part1-intro.mjs";
import { PART1_FUNDAMENTALS } from "./part1-fundamentals.mjs";
import { PART1_FLOW } from "./part1-flow.mjs";
import { PART1_OBJECTS } from "./part1-objects.mjs";
import { PART2_ASYNC } from "./part2-async.mjs";
import { PART3_DOM } from "./part3-dom.mjs";
import { PART4_OPERATORS_MISC } from "./part4-operators-misc.mjs";
import { PART5_OBJECTS_ADVANCED } from "./part5-objects-advanced.mjs";
import { PART6_PROTOTYPES_CLASSES } from "./part6-prototypes-classes.mjs";
import { PART7_MODULES_ADVANCED } from "./part7-modules-advanced.mjs";
import { PART8_EVENTS_BROWSER } from "./part8-events-browser.mjs";
import { PART9_NETWORK_STORAGE } from "./part9-network-storage.mjs";
import { PART10_REGEXP_SHADOW } from "./part10-regexp-shadow.mjs";

/** Part 1: intro, fundamentals, flow, objects */
export const PART1_DEEP = {
  ...PART1_INTRO,
  ...PART1_FUNDAMENTALS,
  ...PART1_FLOW,
  ...PART1_OBJECTS,
};

/** Async, this, classes, array methods, event loop */
export const PART2_DEEP = {
  ...PART2_ASYNC,
};

/** DOM, events, forms, fetch (core) */
export const PART3_DEEP = {
  ...PART3_DOM,
};

/** Operators, debugging, code quality */
export const PART4_DEEP = { ...PART4_OPERATORS_MISC };

/** Advanced objects, collections, memory */
export const PART5_DEEP = { ...PART5_OBJECTS_ADVANCED };

/** Prototypes, classes, promises extended, generators */
export const PART6_DEEP = { ...PART6_PROTOTYPES_CLASSES };

/** Modules, language advanced, DOM traversal */
export const PART7_DEEP = { ...PART7_MODULES_ADVANCED };

/** Browser events, forms, lifecycle, binary */
export const PART8_DEEP = { ...PART8_EVENTS_BROWSER };

/** Network, storage, animations, web components intro */
export const PART9_DEEP = { ...PART9_NETWORK_STORAGE };

/** Shadow DOM, RegExp */
export const PART10_DEEP = { ...PART10_REGEXP_SHADOW };
