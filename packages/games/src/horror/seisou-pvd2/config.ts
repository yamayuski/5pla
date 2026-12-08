import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「清掃チェック表」の演出データ。
 * フロア照明 group floor/back、足跡 foot-1〜4、人影 cleaner、エレベーター扉 elevator。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seisou-pvd2",
  title: "清掃チェック表",
  intro: [
    "夜間清掃の仕事は、今日はこのフロア一つだけ。",
    "チェック表の項目は、床の足跡を消すこと。",
  ],
  spawn: { position: [0, 1.6, 2.0], lookAt: [0, 1.5, 10] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "エレベーターが閉まる。フロアの清掃は、あなた一人の担当だ。", duration: 5 },
        { type: "objective", text: "床の足跡を拭く（E）" },
      ],
    },
    {
      id: "wipe1",
      when: { type: "interact", target: "foot-1", label: "足跡を拭く", maxDistance: 3 },
      actions: [
        { type: "visible", target: "foot-1", visible: false },
        { type: "sound", sound: "step", at: { node: "foot-1" }, volume: 0.4 },
        { type: "subtitle", text: "乾いた泥の跡。拭いて、チェック表に印をつける。", duration: 5 },
        { type: "visible", target: "foot-2", visible: true },
      ],
    },
    {
      id: "wipe2",
      when: { type: "interact", target: "foot-2", label: "足跡を拭く", maxDistance: 3 },
      requires: ["wipe1"],
      actions: [
        { type: "visible", target: "foot-2", visible: false },
        { type: "subtitle", text: "拭いたそばから、さっきの場所に新しい跡。……近づいている。", duration: 4 },
        { type: "visible", target: "foot-3", visible: true },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "far-light",
      when: { type: "time", at: 75 },
      actions: [
        { type: "lights", group: "back", on: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の照明が一つ、落ちた。", duration: 3 },
      ],
    },
    {
      id: "wipe3",
      when: { type: "interact", target: "foot-3", label: "足跡を拭く", maxDistance: 3 },
      requires: ["wipe2"],
      actions: [
        { type: "visible", target: "foot-3", visible: false },
        { type: "visible", target: "foot-4", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "足跡は、どれもこちらへ向かって続いている。つま先が、あなたの方を向いている。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "cleaner-show",
      when: { type: "time", at: 130 },
      actions: [
        { type: "lights", group: "back", on: true },
        { type: "visible", target: "cleaner", visible: true },
        { type: "subtitle", text: "奥に、もう一人の清掃員。壁を向いて、モップをかけている。……担当はあなた一人のはず。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "cleaner-gone",
      when: { type: "lookAway", target: "cleaner", minAngleDeg: 70 },
      requires: ["cleaner-show"],
      actions: [
        { type: "visible", target: "cleaner", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "背後で、モップが床を擦る音。", duration: 4 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 185 },
      actions: [
        { type: "door", door: "elevator", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "elevator" }, volume: 0.8 },
        { type: "lights", group: "floor", on: false },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "エレベーターの呼び出し灯が、消えた。", duration: 4 },
      ],
    },
    {
      id: "restore",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "floor", on: true },
        { type: "flicker", duration: 0.5 },
        { type: "visible", target: "cleaner", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "チェック表の「足跡」が、０／０から、１／１に変わっている。清掃員が、ゆっくりこちらを向く。", duration: 5 },
        { type: "heartbeat", bpm: 135 },
      ],
    },
    {
      id: "check-read",
      when: { type: "interact", target: "check", label: "チェック表を見る", maxDistance: 3 },
      requires: ["lock"],
      actions: [
        { type: "subtitle", text: "『最後の一か所：あなたの足元』。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cleaner", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["restore"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cleaner" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 300 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cleaner" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "清掃チェック表",
          text: "翌朝のチェック表には、清掃員全員の署名の下に、もう一人分の署名が加わっていた。\nそのフロアの床には、毎晩、同じ足跡が拭かれずに残る。",
        },
      ],
    })),
  ],
};
