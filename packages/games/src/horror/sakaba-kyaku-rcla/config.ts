import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「路地裏の立ち飲み屋の閉店作業」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku7 / kyaku8、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sakaba-kyaku-rcla",
  title: "路地裏の立ち飲み屋の閉店作業",
  intro: [
    "閉店後の路地裏の立ち飲み屋。",
    "遠くで、冷蔵庫の唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 4.5] },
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
        { type: "subtitle", text: "閉店後の立ち飲み屋。グラスを、洗う。", duration: 5 },
        { type: "objective", text: "カウンターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "bar", label: "カウンターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bar" }, volume: 0.6 },
        { type: "subtitle", text: "伝票の合計欄に、数字がない。ただ、「あなたの、これまでの、すべて」。", duration: 5 },
        { type: "objective", text: "ボトル棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bottle", label: "ボトル棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bottle" }, volume: 0.6 },
        { type: "subtitle", text: "洗ったグラスが、洗うたび、一つずつ、汚れている。口紅の跡。", duration: 5 },
        { type: "objective", text: "グラスを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "glass", label: "グラスを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "glass" }, volume: 0.6 },
        { type: "subtitle", text: "ツケ帳の最初のページ。四十年前から、名前は、ずっと、同じ人。あなたと、同じ名前。", duration: 5 },
        { type: "objective", text: "ツケ帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tsuke", label: "ツケ帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tsuke" }, volume: 0.6 },
        { type: "subtitle", text: "ボトル棚の鏡に、カウンターの端の客。振り向くと、席は、空。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 4.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "BGMが、突然、止まる。冷蔵庫の唸りだけが、残る。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku7", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カウンターの端の席に、背中を丸めた客。グラスを、両手で、包んだまま、首だけが、ゆっくり、こちらを向く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku7", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku7", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku8", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのボトルが、一斉に、床に落ちて割れる。端の客が、振り向く。顔が、あなたの、昨日の、酔った顔。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku8", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku8", visible: false },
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
        { type: "lights", group: "sk2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "カウンターの端から、グラスを、置く音。もう一杯、と、小さな、声。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku8", visible: true },
        { type: "move", target: "kyaku8", to: [0.0, 0.0, 4.05], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku8", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku8" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku8" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "路地裏の立ち飲み屋の閉店作業",
          text: "「もう一杯、いただけますか」\n翌朝、立ち飲み屋の鍵は、開いたままだった。カウンターの端の席に、グラスが一つ。飲みかけで、あなたの顔が、映っていた。",
        },
      ],
    })),
  ],
};
