import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「水道検針の夕暮れ」の演出データ。
 * interact 連鎖、zone 発火、人影 ushiro-m / ushiro-m2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "suidousen-chuu-l1fz",
  title: "水道検針の夕暮れ",
  intro: [
    "夕暮れの団地。",
    "どこかで、水の流れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夕暮れの団地。水道の検針を、して回る。", duration: 5 },
        { type: "objective", text: "メーターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meter3", label: "メーターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meter3" }, volume: 0.6 },
        { type: "subtitle", text: "メーターの針が、逆に、回っている。逆回しで、減っていくのは、数字ではなく、住人。", duration: 5 },
        { type: "objective", text: "配管を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "haikan", label: "配管を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "haikan" }, volume: 0.6 },
        { type: "subtitle", text: "配管を、伝って、水音。壁の中を、何かが、這い上がってくる。", duration: 5 },
        { type: "objective", text: "検針票を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kenshin", label: "検針票を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kenshin" }, volume: 0.6 },
        { type: "subtitle", text: "検針票の使用量が、全て、「一人分」。次の欄に、あなたの、名前。", duration: 5 },
        { type: "objective", text: "郵便受けを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "post2", label: "郵便受けを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "post2" }, volume: 0.6 },
        { type: "subtitle", text: "郵便受けから、水が、滴る。取り出した検針票は、びしょ濡れ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "どこかの部屋で、蛇口を、開ける音。水が、流れ続けている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ushiro-m", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "検針ボックスの陰に、作業着の人影。濡れたメーターを、抱えて、こちらを、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ushiro-m", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ushiro-m", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ushiro-m2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのメーターの蓋が、開く。蛇口から、黒い水が、噴き出し、水の中から、無数の腕が、伸びる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ushiro-m2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ushiro-m2", visible: false },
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
        { type: "lights", group: "sd", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "配管の水音が、四方から、迫る。ボックスの扉が、水圧で、閉まっていく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sd", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ushiro-m2", visible: true },
        { type: "move", target: "ushiro-m2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ushiro-m2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ushiro-m2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ushiro-m2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "水道検針の夕暮れ",
          text: "「つかい、すぎ」\n翌朝、団地の検針表に、あなたの使用量が、記録されていた。測定不能の、大きな数字で。",
        },
      ],
    })),
  ],
};
