import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「劇場の楽屋の鏡」の演出データ。
 * 鏡 kagami → isho → daihon → keshou の interact 連鎖、zone 発火の暗転、人影 joyu / kagamionna、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakuya-kagami-3tph",
  title: "劇場の楽屋の鏡",
  intro: [
    "千秋楽の翌日の劇場。",
    "遠くで、舞台の、軋む音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.06, 0.04, 0.045], density: 0.02 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "千秋楽の翌日、無人の楽屋。忘れ物を、回収する。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagami", label: "鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "鏡に、楽屋の人影が、七人。振り返ると、誰もいない。鏡の中だけ、満員。", duration: 5 },
        { type: "objective", text: "衣装掛けを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "isho", label: "衣装掛けを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "isho" }, volume: 0.6 },
        { type: "subtitle", text: "衣装掛けの全てが、あなたの寸法。最後の一着は、まだ、温かい。", duration: 5 },
        { type: "objective", text: "台本を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "daihon", label: "台本を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daihon" }, volume: 0.6 },
        { type: "subtitle", text: "台本の最終頁。あなたの役の台詞は、「鏡に、入れ」。ト書きは、「悲鳴」。", duration: 5 },
        { type: "objective", text: "化粧台のランプを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keshou", label: "化粧台のランプを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "keshou" }, volume: 0.6 },
        { type: "subtitle", text: "ランプが、一つずつ、切れる。切れるたび、鏡の中の人影が、一歩、前に出る。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "楽屋のランプが、全て、落ちる。鏡の中だけが、舞台照明のように、明るい。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "joyu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "化粧台に、衣装の女優。鏡へ向かい、口紅を、塗り続けている。鏡に、顔が、映っていない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "joyu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "joyu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kagamionna", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鏡の中から、あなたと同じ顔の、人影。鏡面を、ゆっくり、割って、這い出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kagamionna", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kagamionna", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "gk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鏡の中から、ガラスの割れる音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kagamionna", visible: true },
        { type: "move", target: "kagamionna", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kagamionna", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kagamionna" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kagamionna" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "劇場の楽屋の鏡",
          text: "「幕」\n翌朝、楽屋の鏡に、あなたの全身の跡が、残っていた。千秋楽の記録には、あなたの名前が、「出演」として、追加されていた。",
        },
      ],
    })),
  ],
};
