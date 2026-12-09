import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「氷の下」の演出データ。
 * 岸の灯り group shore、テント灯り group tent、穴の看板 hole1〜3（interact）、氷の下の人影 under1〜3、氷上の人影 walker / tentman。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "wakasagi-b9ke",
  title: "氷の下",
  intro: [
    "結氷した湖でワカサギ釣り。夕方から、ひとりでテントを張った。",
    "氷の厚さは十五センチ。大丈夫なはず。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 14] },
  fog: { color: [0.04, 0.05, 0.07], density: 0.014 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.25 },
        { type: "subtitle", text: "結氷した湖でワカサギ釣り。氷の上は、遠くまで、ひとけがない。", duration: 5 },
        { type: "objective", text: "釣り穴から糸を垂らす" },
      ],
    },
    {
      id: "h1",
      when: { type: "interact", target: "hole3", label: "穴をのぞく", maxDistance: 3 },
      unless: ["h2"],
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.5 },
        { type: "visible", target: "under3", visible: true },
        { type: "subtitle", text: "穴の中。水の底が、青黒い。……何かが、糸を、引いている。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "crack",
      when: { type: "time", at: 60 },
      actions: [
        { type: "sound", sound: "thud", at: "behind", volume: 0.7 },
        { type: "shake", intensity: 0.02, duration: 1.2 },
        { type: "subtitle", text: "ピシッ、と氷が鳴った。足元の、ずっと、下の方から。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "walker",
      when: { type: "time", at: 95 },
      actions: [
        { type: "visible", target: "walker", visible: true },
        { type: "subtitle", text: "氷の上に、誰かが歩いている。釣り竿も、持たずに、まっすぐ、こちらへ。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "walker-gone",
      when: { type: "lookAway", target: "walker", minAngleDeg: 65 },
      requires: ["walker"],
      actions: [
        { type: "visible", target: "walker", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.7 },
        { type: "visible", target: "under1", visible: true },
        { type: "visible", target: "under2", visible: true },
        { type: "subtitle", text: "消えた。……氷の下に、顔が、二つ。こちらを、見上げている。", duration: 5 },
      ],
    },
    {
      id: "h2",
      when: { type: "interact", target: "hole1", label: "穴をのぞく", maxDistance: 3 },
      requires: ["h1"],
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.6 },
        { type: "subtitle", text: "穴を覗くと、水面に、自分の顔と、その後ろの、もう一つの顔が映った。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "crack2",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "shore", on: false },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "sound", sound: "thud", at: "player", volume: 0.9 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "氷が、大きく割れた。岸の灯りが、遠のく。足元の氷が、青白く、透けている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "テントへ逃げ込む" },
      ],
    },
    {
      id: "tent",
      when: { type: "zone", center: [0, 1.5, 13.0], radius: 2.8 },
      requires: ["crack2"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "tent", on: true },
        { type: "visible", target: "tentman", visible: true },
        { type: "sound", sound: "creak", at: "player", volume: 0.7 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "テントの中に、人が、いる。濡れた服で、釣り座に、座っている。……氷の下の顔と、同じだ。", duration: 5 },
        { type: "face", target: "tentman" },
      ],
    },
    {
      id: "tent-auto",
      when: { type: "time", at: 205 },
      unless: ["tent", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "tent", on: true },
        { type: "visible", target: "tentman", visible: true },
        { type: "face", target: "tentman" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "テントの灯りが点いた。中に、誰かが座っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tentman", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["tent", "tent-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tentman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tentman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "氷の下",
          text: "翌朝、結氷した湖の氷には、直径三十センチの穴が、四つ空いていた。\n釣り座には、濡れた足跡だけが、テントの内側から、湖の中へ、続いていた。",
        },
      ],
    })),
  ],
};
