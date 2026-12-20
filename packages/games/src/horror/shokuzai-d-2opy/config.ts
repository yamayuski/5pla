import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃病院のカルテ庫」の演出データ。
 * interact 連鎖、zone 発火、人影 sz-hito / sz-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shokuzai-d-2opy",
  title: "廃病院のカルテ庫",
  intro: [
    "廃病院の地下。",
    "水の滴り、換気口の風。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "解体前の廃病院。カルテ庫の破棄作業を、手伝う。", duration: 5 },
        { type: "objective", text: "カルテ棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "karute", label: "カルテ棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "karute" }, volume: 0.6 },
        { type: "subtitle", text: "棚が、ごろごろと、動く。", duration: 5 },
        { type: "objective", text: "移動棚ハンドルを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "handle", label: "移動棚ハンドルを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "handle" }, volume: 0.6 },
        { type: "subtitle", text: "紙が、ぱさと、落ちる。", duration: 5 },
        { type: "objective", text: "検索端末を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "tanmatsu", label: "検索端末を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tanmatsu" }, volume: 0.6 },
        { type: "subtitle", text: "端末が、ぴっと、鳴る。", duration: 5 },
        { type: "objective", text: "台車を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "daisha", label: "台車を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "daisha" }, volume: 0.6 },
        { type: "subtitle", text: "台車が、きいと、軋む。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "検索端末の最終検索。患者番号、あなたの生年月日と、同じ。最終受診日は、今夜。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sz-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の奥の闇。患者衣の人影が、移動棚の間に、挟まれ、あなたのカルテを、顔の前に、広げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sz-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sz-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sz-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "移動棚が、轟音で、閉じ、患者衣の人影が、棚の隙間から、あなたの顔へ、乗り出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sz-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sz-hito2", visible: false },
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
        { type: "lights", group: "sz", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "搬出口が、閉まる。カルテ庫の灯りが、奥から、順に、消えていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sz", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sz-hito2", visible: true },
        { type: "move", target: "sz-hito2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sz-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sz-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sz-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃病院のカルテ庫",
          text: "「次の方、どうぞ」\n翌朝、破棄済みの山の一番上に、あなたの名前の、新しいカルテ。診察欄は、満ちている。",
        },
      ],
    })),
  ],
};
