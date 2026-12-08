import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「行き先階」の演出データ。
 * かごの階数ボタン panel（調べる＝押す）、扉 cab-door、階ごとに重ねた廊下（フック showA / showB / showC / hideAll、灯り group la / lb / lc）、
 * 人影 far4 / near / inside、かごの灯り group cab。フック：ride。press-N は押下、arrive-N は到着。
 */
const SCARES = ["scare-hit", "scare-timeout"];

const press = (id: string, any: string[], auto: string, label: string) => ({
  id,
  when: { type: "interact" as const, target: "panel", label, maxDistance: 2.2 },
  requiresAny: any,
  unless: [auto, ...SCARES],
  actions: [
    { type: "door" as const, door: "cab-door", state: "close" as const },
    { type: "custom" as const, name: "hideAll" },
    { type: "custom" as const, name: "ride" },
    { type: "shake" as const, intensity: 0.015, duration: 4 },
    { type: "sound" as const, sound: "chime" as const, at: { node: "panel" }, volume: 0.5 },
  ],
});

export const config: HorrorConfig = {
  slug: "elevator-floors-c3rj",
  title: "行き先階",
  intro: [
    "古い雑居ビルの、小さなエレベーター。最上階から一階へ降りたいだけだ。",
    "ボタンには「1」「4」「13」「B1」。どれが、いまの階だろう。",
  ],
  spawn: { position: [0, 1.6, -0.7], lookAt: [-1, 1.3, -0.5] },
  fog: { color: [0.02, 0.02, 0.025], density: 0.012 },
  ambient: { intensity: 0.1, color: [1, 0.95, 0.85] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 45, range: 8, color: [1, 0.97, 0.9] },
  walkSpeed: 0.055,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "扉の向こうは、まだ暗い。階数ボタンの「1」を押そう。", duration: 5 },
        { type: "objective", text: "「1」を押して一階へ降りる（E）" },
      ],
    },
    press("press-1", ["intro"], "auto-1", "「1」を押す"),
    { id: "auto-1", when: { type: "time", at: 45 }, unless: ["press-1"], actions: [{ type: "door", door: "cab-door", state: "close" }, { type: "custom", name: "ride" }, { type: "sound", sound: "chime", at: { node: "panel" }, volume: 0.5 }] },
    {
      id: "arrive-a",
      when: { type: "after", trigger: "press-1", delay: 5 },
      actions: [
        { type: "custom", name: "showA" },
        { type: "lights", group: "la", on: true },
        { type: "door", door: "cab-door", state: "open" },
        { type: "visible", target: "far4", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "subtitle", text: "チン。扉が開いた先の表示は「4F」。押したのは「1」のはず。廊下の奥に、背を向けた人が立っている。", duration: 7 },
        { type: "heartbeat", bpm: 76 },
        { type: "objective", text: "もう一度「1」を押す" },
      ],
    },
    {
      id: "arrive-a2",
      when: { type: "after", trigger: "auto-1", delay: 5 },
      actions: [
        { type: "custom", name: "showA" },
        { type: "lights", group: "la", on: true },
        { type: "door", door: "cab-door", state: "open" },
        { type: "visible", target: "far4", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "subtitle", text: "チン。扉が開いた先の表示は「4F」。廊下の奥に、背を向けた人が立っている。", duration: 7 },
        { type: "heartbeat", bpm: 76 },
        { type: "objective", text: "もう一度「1」を押す" },
      ],
    },
    {
      id: "far4-turn",
      when: { type: "lookAway", target: "far4", minAngleDeg: 70 },
      requiresAny: ["arrive-a", "arrive-a2"],
      actions: [{ type: "move", target: "far4", to: [0, 0, 3.5], duration: 0.3 }, { type: "sound", sound: "step", at: "behind", volume: 0.5 }],
    },
    press("press-2", ["arrive-a", "arrive-a2"], "auto-2", "もう一度「1」を押す"),
    { id: "auto-2", when: { type: "time", at: 105 }, requiresAny: ["arrive-a", "arrive-a2"], unless: ["press-2"], actions: [{ type: "door", door: "cab-door", state: "close" }, { type: "custom", name: "hideAll" }, { type: "custom", name: "ride" }, { type: "sound", sound: "chime", at: { node: "panel" }, volume: 0.5 }] },
    {
      id: "arrive-b",
      when: { type: "after", trigger: "auto-2", delay: 5 },
      actions: [
        { type: "visible", target: "far4", visible: false },
        { type: "lights", group: "la", on: false },
        { type: "custom", name: "showB" },
        { type: "lights", group: "lb", on: true },
        { type: "door", door: "cab-door", state: "open" },
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "subtitle", text: "次の階の表示は「13F」。廊下が赤い。壁のドアというドアが、すべて半開きになっている。", duration: 7 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 88 },
        { type: "objective", text: "三たび「1」を押す" },
      ],
    },
    {
      id: "arrive-b2",
      when: { type: "after", trigger: "press-2", delay: 5 },
      actions: [
        { type: "visible", target: "far4", visible: false },
        { type: "lights", group: "la", on: false },
        { type: "custom", name: "showB" },
        { type: "lights", group: "lb", on: true },
        { type: "door", door: "cab-door", state: "open" },
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "subtitle", text: "次の階の表示は「13F」。廊下が赤い。ドアというドアが、すべて半開きになっている。", duration: 7 },
        { type: "drone", level: 0.2 },
        { type: "heartbeat", bpm: 88 },
        { type: "objective", text: "三たび「1」を押す" },
      ],
    },
    press("press-3", ["arrive-b", "arrive-b2"], "auto-3", "三たび「1」を押す"),
    { id: "auto-3", when: { type: "time", at: 170 }, requiresAny: ["arrive-b", "arrive-b2"], unless: ["press-3"], actions: [{ type: "door", door: "cab-door", state: "close" }, { type: "custom", name: "hideAll" }, { type: "custom", name: "ride" }, { type: "sound", sound: "chime", at: { node: "panel" }, volume: 0.5 }] },
    {
      id: "arrive-c",
      when: { type: "after", trigger: "auto-3", delay: 5 },
      actions: [
        { type: "lights", group: "lb", on: false },
        { type: "custom", name: "showC" },
        { type: "lights", group: "lc", on: true },
        { type: "visible", target: "near", visible: true },
        { type: "door", door: "cab-door", state: "open" },
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "subtitle", text: "表示は「B1」。コンクリートの廊下。扉のすぐ前に、誰かがこちらを向いて立っている。", duration: 7 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "arrive-c2",
      when: { type: "after", trigger: "press-3", delay: 5 },
      actions: [
        { type: "lights", group: "lb", on: false },
        { type: "custom", name: "showC" },
        { type: "lights", group: "lc", on: true },
        { type: "visible", target: "near", visible: true },
        { type: "door", door: "cab-door", state: "open" },
        { type: "sound", sound: "chime", at: "player", volume: 0.7 },
        { type: "subtitle", text: "表示は「B1」。扉のすぐ前に、誰かがこちらを向いて立っている。", duration: 7 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "close-in",
      when: { type: "time", at: 230 },
      actions: [
        { type: "door", door: "cab-door", state: "slam" },
        { type: "door", door: "cab-door", state: "lock" },
        { type: "custom", name: "hideAll" },
        { type: "visible", target: "near", visible: false },
        { type: "lights", group: "lc", on: false },
        { type: "lights", group: "cab", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.05, duration: 4 },
        { type: "sound", sound: "slam", at: { node: "cab-door" }, volume: 0.9 },
        { type: "shake", intensity: 0.025, duration: 1 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "扉が閉まり、かごの灯りが消えた。ボタンはどれも反応しない。……このかごの中に、もう一人いる。", duration: 7 },
      ],
    },
    {
      id: "inside-show",
      when: { type: "after", trigger: "close-in", delay: 8 },
      actions: [
        { type: "visible", target: "inside", visible: true },
        { type: "sound", sound: "breath", at: { node: "inside" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "背後の隅で、衣擦れの音。さっき廊下に立っていた人が、かごの中にいる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "inside", maxAngleDeg: 28, maxDistance: 6 },
      requires: ["inside-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "inside" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "inside", visible: true }, { type: "jumpscare", figure: "inside" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "行き先階",
          text: "翌朝、ビルの保守点検員は、エレベーターが存在しない階に止まったまま、ボタンが全部押されていることに気づいた。\n押されていない階は、一つだけ。「1」だった。",
        },
      ],
    })),
  ],
};
