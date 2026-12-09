import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「動く歩道」の演出データ。
 * 通路灯 group hall、赤灯 group end、距離表示 dist1〜4、搭乗口案内 gate（interact）、清掃員 cleaner / passenger。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kuko-walk-7egw",
  title: "動く歩道",
  intro: [
    "終電後の空港ターミナル。",
    "動く歩道は止まらない。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 16] },
  fog: { color: [0.04, 0.04, 0.06], density: 0.012 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "終電後の空港ターミナル。出口へ向かう通路の動く歩道は、なぜか、止まらない。", duration: 5 },
        { type: "objective", text: "出口へ向かう" },
      ],
    },
    {
      id: "d1",
      when: { type: "look", target: "dist1", maxAngleDeg: 35, maxDistance: 10 },
      actions: [
        { type: "subtitle", text: "出口まで、200メートル。……もうすぐ、のはず。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "d2",
      when: { type: "look", target: "dist3", maxAngleDeg: 35, maxDistance: 10 },
      requires: ["d1"],
      actions: [
        { type: "subtitle", text: "出口まで、340メートル。歩いているのに、距離が、増えている。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "gate",
      when: { type: "interact", target: "gate", label: "案内を見る", maxDistance: 3 },
      requires: ["d1"],
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.5 },
        { type: "subtitle", text: "搭乗口13、最終便、搭乗中。……あなたの名前が、呼ばれている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "cleaner",
      when: { type: "zone", center: [0, 1.6, 18], radius: 4 },
      actions: [
        { type: "visible", target: "cleaner", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "通路の脇に、清掃員が立っている。モップが、動いていない。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "cl-gone",
      when: { type: "lookAway", target: "cleaner", minAngleDeg: 75 },
      requires: ["cleaner"],
      actions: [
        { type: "visible", target: "cleaner", visible: false },
        { type: "sound", sound: "slam", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "振り向くと、清掃員は、いない。床が、濡れている。", duration: 5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 80 },
      unless: ["d1"],
      actions: [
        { type: "sound", sound: "chime", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "館内放送。「お客様のお呼び出しを申し上げます」", duration: 5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 155 },
      actions: [
        { type: "lights", group: "hall", on: false },
        { type: "lights", group: "end", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "visible", target: "passenger", visible: true },
        { type: "face", target: "passenger" },
        { type: "subtitle", text: "ターミナルの照明が消え、出口だけが赤く光った。出口の前に、旅行鞄の人が、立っている。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "引き返す" },
      ],
    },
    {
      id: "belt",
      when: { type: "time", at: 205 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "face", target: "passenger" },
        { type: "sound", sound: "rumble", at: "player", volume: 0.9 },
        { type: "shake", intensity: 0.06, duration: 1.5 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "動く歩道が、急に、加速した。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "passenger", maxAngleDeg: 22, maxDistance: 22 },
      requiresAny: ["dark"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "passenger" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "passenger" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "動く歩道",
          text: "翌朝、航空会社は言った。「13番ゲートの最終便は、搭乗者全員が、まだ、お乗りです」。\n搭乗者名簿の末尾に、あなたの名前が、追記されていた。",
        },
      ],
    })),
  ],
};
