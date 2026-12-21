import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「税関の押収品倉庫」の演出データ。
 * interact 連鎖、zone 発火、人影 ryokousha / ryokousha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "zeikan-oshuu-cc9c",
  title: "税関の押収品倉庫",
  intro: [
    "空港税関の押収品倉庫。",
    "遠くで、滑走路の、離陸音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "空港の税関。押収品倉庫の、棚卸しをする。", duration: 5 },
        { type: "objective", text: "木箱を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kibako", label: "木箱を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "kibako" }, volume: 0.6 },
        { type: "subtitle", text: "木箱の中から、微かに、息の音。台帳には、「植物標本」とだけ。", duration: 5 },
        { type: "objective", text: "押収台帳を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "daichou", label: "押収台帳を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daichou" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の押収者の欄。あなたの名前。押収日は、明日。", duration: 5 },
        { type: "objective", text: "X線装置を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "xsen", label: "X線装置を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "xsen" }, volume: 0.6 },
        { type: "subtitle", text: "X線に映る箱の中身は、人の骨格。膝を、抱えて、座っている。", duration: 5 },
        { type: "objective", text: "鑑定台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kantei", label: "鑑定台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kantei" }, volume: 0.6 },
        { type: "subtitle", text: "鑑定台の上に、パスポート。顔写真は、あなた。入国印は、今夜。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "倉庫の隅から、スーツケースの車輪が、転がる音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ryokousha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の間に、旅行者。スーツケースを、握りしめたまま、中に、入りたそうに、蓋を、叩いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ryokousha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ryokousha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ryokousha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての木箱の蓋が、跳ね上がる。中から、無数の手が、這い出し、あなたの足首を、掴んだ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ryokousha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ryokousha2", visible: false },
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
        { type: "lights", group: "zk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車輪の音が、棚の間を、ぐるぐると、回り始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "zk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ryokousha2", visible: true },
        { type: "move", target: "ryokousha2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ryokousha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryokousha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ryokousha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "税関の押収品倉庫",
          text: "「申告は、ありますか？」\n翌朝、押収品の台帳に、新しい一行。品名は、人間一名。申告者の欄には、あなたの名前があった。",
        },
      ],
    })),
  ],
};
