import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「屋形船の宴の後」の演出データ。
 * interact 連鎖、zone 発火、人影 yakata-kyaku / yakata-kyaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sumidagawa-yakata-bune-fs78",
  title: "屋形船の宴の後",
  intro: [
    "夜の川の屋形船。",
    "波と、三味線の、残響。",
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
        { type: "subtitle", text: "宴会のあとの屋形船。膳を、片づける。", duration: 5 },
        { type: "objective", text: "お膳を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ozen", label: "お膳を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ozen" }, volume: 0.6 },
        { type: "subtitle", text: "座布団が、二枚、余る。座っていた客の形に、濡れた、くぼみ。", duration: 5 },
        { type: "objective", text: "提灯を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "chochin", label: "提灯を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "chochin" }, volume: 0.6 },
        { type: "subtitle", text: "提灯の灯りが、障子に、影を、映す。人数が、船の人数より、多い。", duration: 5 },
        { type: "objective", text: "座布団を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "zabuton", label: "座布団を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "zabuton" }, volume: 0.6 },
        { type: "subtitle", text: "障子の外で、とん、とん、と、船べりを、叩く。外は、川の、真ん中。", duration: 5 },
        { type: "objective", text: "窓障子を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shoji", label: "窓障子を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shoji" }, volume: 0.6 },
        { type: "subtitle", text: "お膳の鯛の目が、動く。こちらを、見ている。", duration: 5 },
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
        { type: "subtitle", text: "お膳の盃に、酒が、満たされている。誰も、注いでいない。ゆっくり、波打った。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "yakata-kyaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座敷の端、酔いつぶれたような、背中。起き上がらない。背中の上の方に、髪が、濡れて、張りついている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "yakata-kyaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "yakata-kyaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "yakata-kyaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "障子が、一斉に、開く。川の水が、座敷に、流れ込み、ずぶ濡れの客が、全員、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "yakata-kyaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "yakata-kyaku2", visible: false },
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
        { type: "lights", group: "yb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "船が、止まる。座敷の障子が、すべて、外から、押される。畳が、濡れ始める。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "yakata-kyaku2", visible: true },
        { type: "move", target: "yakata-kyaku2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "yakata-kyaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yakata-kyaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "yakata-kyaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "屋形船の宴の後",
          text: "「まだ、宴は、おわらない」\n翌朝、屋形船の座敷には、お膳が、二十一。一つだけ、あなたの前に、置かれていた。",
        },
      ],
    })),
  ],
};
