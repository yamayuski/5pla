import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「高速SAの仮眠所」の演出データ。
 * チェア chair → vending → board → blanket の interact 連鎖、zone 発火の静寂、人影 sleeper / driver、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sa-kamin-twk8",
  title: "高速SAの仮眠所",
  intro: [
    "深夜のサービスエリア。",
    "遠くを、トラックが通る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.03, 0.03, 0.06], density: 0.014 },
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
        { type: "subtitle", text: "深夜の高速SAの仮眠室。目覚めると、あなた以外の全員が、寝ている。", duration: 5 },
        { type: "objective", text: "チェアを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "chair", label: "チェアを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "chair" }, volume: 0.6 },
        { type: "subtitle", text: "あなたのチェアの、隣に、全部、同じ寝息。呼吸の間隔が、すべて、揃っている。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "vending", label: "自販機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "vending" }, volume: 0.6 },
        { type: "subtitle", text: "自販機に、全部、「あったか〜い」。ボタンを押していないのに、缶が、一つ、落ちる。", duration: 5 },
        { type: "objective", text: "案内板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "board", label: "案内板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "board" }, volume: 0.6 },
        { type: "subtitle", text: "案内板の、次のSAまで、距離。「０ｋｍ」。ここで降りた人の、名札が、並んでいる。", duration: 5 },
        { type: "objective", text: "毛布を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "blanket", label: "毛布を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "blanket" }, volume: 0.6 },
        { type: "subtitle", text: "毛布の中に、人の形の、窪み。まだ、温かい。窪みの数は、チェアの数と同じ。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "寝息が、一斉に、止まる。静寂のなか、全員の、頭が、こちらを向く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "sleeper", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥のチェアに、毛布をかぶった人影。足先だけが、床に、つくほど、長い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "sleeper", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "sleeper", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "driver", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "毛布の山が、起き上がる。運転手の制帽の下は、真っ黒な、空洞。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "driver", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "driver", visible: false },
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
        { type: "lights", group: "sa", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "館内放送。「間もなく、出発の時間です」。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sa", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "driver", visible: true },
        { type: "move", target: "driver", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "driver", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "高速SAの仮眠所",
          text: "「ご乗車ありがとうございました」\n翌朝、深夜バスの乗客名簿に、一人分の、空席が、あった。仮眠室のチェアの、一つに、あなたの上着だけが、掛かっていた。",
        },
      ],
    })),
  ],
};
