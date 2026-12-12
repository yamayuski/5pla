import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「墓守の小屋」の演出データ。
 * interact 連鎖、zone 発火、人影 ishi-h / ishi-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hakamori-goya-ban-7wnq",
  title: "墓守の小屋",
  intro: [
    "夜の墓地。",
    "遠くで、砂利を踏む音。",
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
        { type: "subtitle", text: "夜の墓地。管理小屋で、見回りの準備をする。", duration: 5 },
        { type: "objective", text: "墓地台帳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "daichou", label: "墓地台帳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "daichou" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の墓石の数が、一基、増えている。新しい区画は、小屋の、真下。", duration: 5 },
        { type: "objective", text: "線香を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "senkou", label: "線香を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "senkou" }, volume: 0.6 },
        { type: "subtitle", text: "線香が、ひとりでに、灯る。煙が、あなたの方へ、たなびく。", duration: 5 },
        { type: "objective", text: "鍵束を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kagi", label: "鍵束を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kagi" }, volume: 0.6 },
        { type: "subtitle", text: "鍵束が、一本、足りない。足りない鍵は、小屋の内側の鍵。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado6", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "mado6" }, volume: 0.6 },
        { type: "subtitle", text: "窓に、手の跡。内側から。小屋の中の、誰かが、触れた跡。", duration: 5 },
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
        { type: "subtitle", text: "窓の外で、砂利を、踏む音。一歩、一歩、小屋に、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ishi-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外、墓石の列の間に、喪服の人影。一基ずつ、墓石に、手を、触れながら、歩いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ishi-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ishi-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ishi-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "墓石が、一斉に、倒れる。地面から、無数の腕が、生え、窓を、割り、あなたの名前を、叫ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ishi-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ishi-h2", visible: false },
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
        { type: "lights", group: "hm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "墓地の灯りが、遠くから、順に、消える。小屋の戸が、墓石の重みで、動かなくなる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ishi-h2", visible: true },
        { type: "move", target: "ishi-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ishi-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ishi-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ishi-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "墓守の小屋",
          text: "「ここが、あなたの墓」\n翌朝、墓地の台帳に、新しい区画が、一つ増えていた。墓石には、あなたの、名前が、彫られていた。",
        },
      ],
    })),
  ],
};
