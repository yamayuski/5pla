import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「配信中」の演出データ。
 * 灯り group room / pc / closet、モニターの看板 c-0〜c-3（切り替え表示）、押し入れの扉 closet-door と看板 closet-sign、人影 hide。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "haishin-hs6z",
  title: "配信中",
  intro: [
    "深夜二時。いつものように、一人で生配信を始めた。",
    "コメント欄だけが、部屋の様子を知っている。",
  ],
  spawn: { position: [0, 1.6, 0.8], lookAt: [0, 1.4, 7] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.2 },
        { type: "subtitle", text: "配信開始。視聴者は、まだ三人。", duration: 4 },
        { type: "objective", text: "配信を続ける（モニターの様子を見る）" },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 35 },
      actions: [
        { type: "visible", target: "c-0", visible: false },
        { type: "visible", target: "c-1", visible: true },
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "コメント「後ろのドア開いてない？」……後ろに、ドアは押し入れしかない。", duration: 5 },
        { type: "door", door: "closet-door", state: "unlock" },
        { type: "door", door: "closet-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "closet-door" }, volume: 0.5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "close1",
      when: { type: "interact", target: "closet-sign", label: "押し入れを閉める", maxDistance: 3 },
      requires: ["c1"],
      unless: ["reopen"],
      actions: [
        { type: "door", door: "closet-door", state: "close" },
        { type: "sound", sound: "thud", at: { node: "closet-door" }, volume: 0.5 },
        { type: "subtitle", text: "閉めた。コメント欄が、一瞬だけ静かになった。", duration: 5 },
      ],
    },
    {
      id: "reopen",
      when: { type: "time", at: 90 },
      actions: [
        { type: "visible", target: "c-1", visible: false },
        { type: "visible", target: "c-2", visible: true },
        { type: "door", door: "closet-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "closet-door" }, volume: 0.7 },
        { type: "sound", sound: "chime", at: "player", volume: 0.4 },
        { type: "subtitle", text: "コメント「閉めて閉めて」「カメラに映ってる」同接が、勝手に増えていく。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "close2",
      when: { type: "interact", target: "closet-sign", label: "押し入れを閉める", maxDistance: 3 },
      requires: ["reopen"],
      unless: ["black"],
      actions: [
        { type: "door", door: "closet-door", state: "close" },
        { type: "sound", sound: "thud", at: { node: "closet-door" }, volume: 0.5 },
        { type: "subtitle", text: "閉めた手に、内側から押し返す力があった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "black",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "room", on: false },
        { type: "lights", group: "pc", on: true },
        { type: "flicker", duration: 0.8 },
        { type: "sound", sound: "buzz", at: "player", volume: 0.5 },
        { type: "shake", intensity: 0.02, duration: 1.2 },
        { type: "subtitle", text: "部屋の照明が落ちた。モニターだけが、青く光っている。", duration: 5 },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "objective", text: "押し入れの扉を、押さえる" },
      ],
    },
    {
      id: "c3",
      when: { type: "after", trigger: "black", delay: 4 },
      actions: [
        { type: "visible", target: "c-2", visible: false },
        { type: "visible", target: "c-3", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "同接が、一人になった。コメントは、ひとつだけ。「うしろ」", duration: 5 },
      ],
    },
    {
      id: "open3",
      when: { type: "after", trigger: "c3", delay: 14 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "closet-door", state: "open" },
        { type: "lights", group: "closet", on: true },
        { type: "visible", target: "hide", visible: true },
        { type: "sound", sound: "creak", at: { node: "closet-door" }, volume: 0.9 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "押し入れの戸が、ゆっくり開く。中の人は、最初から、こちらを向いている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hide", maxAngleDeg: 24, maxDistance: 12 },
      requiresAny: ["open3"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hide" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 315 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hide" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "配信中",
          text: "アーカイブには、画面の端で押し入れが少しずつ開いていく様子が残っていた。\n配信者の部屋に、押し入れはない。",
        },
      ],
    })),
  ],
};
