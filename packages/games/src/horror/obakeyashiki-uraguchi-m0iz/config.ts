import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「お化け屋敷の裏方通路」の演出データ。
 * interact 連鎖、zone 発火、人影 bakemono / bakemono2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "obakeyashiki-uraguchi-m0iz",
  title: "お化け屋敷の裏方通路",
  intro: [
    "閉園後の遊園地。",
    "遠くで、観覧車の軋み。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "閉園後の遊園地。お化け屋敷の、裏方を点検する。", duration: 5 },
        { type: "objective", text: "操作盤を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sosa", label: "操作盤を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "sosa" }, volume: 0.6 },
        { type: "subtitle", text: "操作盤の全スイッチが、オフ。なのに、「作動中」のランプが、一つ、赤い。", duration: 5 },
        { type: "objective", text: "人形庫を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ningyoko", label: "人形庫を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ningyoko" }, volume: 0.6 },
        { type: "subtitle", text: "人形庫の人形が、一体、足りない。床に、人の足跡が、続いている。", duration: 5 },
        { type: "objective", text: "非常口を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hijoguchi", label: "非常口を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hijoguchi" }, volume: 0.6 },
        { type: "subtitle", text: "非常口の誘導灯が、消える。一つだけ、「出口」の文字が、逆さまに、点灯する。", duration: 5 },
        { type: "objective", text: "衣装棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "isho2", label: "衣装棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "isho2" }, volume: 0.6 },
        { type: "subtitle", text: "衣装棚の衣装が、どれも、濡れている。中の一着の、背に、あなたの名札。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "表の通路で、仕掛けの作動音。誰も、スイッチを、入れていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "bakemono", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "通路の曲がり角に、お化け役の衣装の人影。仕掛けではない。顔の辺りが、動いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "bakemono", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "bakemono", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "bakemono2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "仕掛けの人形が、全て起動する。本物の悲鳴が、通路中に、響く。それは、あなたの、声だった。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "bakemono2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "bakemono2", visible: false },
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
        { type: "lights", group: "ob", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "通路の照明が、全て落ちる。仕掛けの作動音が、あなたの周囲だけ、集まってくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ob", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "bakemono2", visible: true },
        { type: "move", target: "bakemono2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "bakemono2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bakemono2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "bakemono2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "お化け屋敷の裏方通路",
          text: "「本物、でした」\n翌朝、お化け屋敷に、新しい展示が増えていた。あなたそっくりの人形は、悲鳴を上げ続けていた。",
        },
      ],
    })),
  ],
};
