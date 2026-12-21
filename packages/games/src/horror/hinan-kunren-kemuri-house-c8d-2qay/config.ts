import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「煙体験ハウスの避難」の演出データ。
 * interact 連鎖、zone 発火、人影 hk-hito / hk-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hinan-kunren-kemuri-house-c8d-2qay",
  title: "煙体験ハウスの避難",
  intro: [
    "防災センター。",
    "換気ファンの音。",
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
        { type: "subtitle", text: "防災センターの煙体験。避難訓練の、はじまり。", duration: 5 },
        { type: "objective", text: "誘導灯を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "yuudou", label: "誘導灯を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "yuudou" }, volume: 0.6 },
        { type: "subtitle", text: "誘導灯の緑が、一瞬、赤に変わる。矢印の向きが、さっきと、逆。", duration: 5 },
        { type: "objective", text: "ハンカチ入れを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "handk", label: "ハンカチ入れを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "handk" }, volume: 0.6 },
        { type: "subtitle", text: "ハンカチ入れ。中に、湿ったハンカチ。端に、黒い手形。", duration: 5 },
        { type: "objective", text: "消火器を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shouka", label: "消火器を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shouka" }, volume: 0.6 },
        { type: "subtitle", text: "煙の中で、咳き込む声。あなたの、すぐ隣。あなたの、声。", duration: 5 },
        { type: "objective", text: "避難経路図を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "keiro", label: "避難経路図を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "keiro" }, volume: 0.6 },
        { type: "subtitle", text: "消火器のピンが、抜けている。誰が、抜いたのか。", duration: 5 },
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
        { type: "subtitle", text: "ピー。「これは訓練です」アナウンス。そのあとに、「これは、訓練では」と続いて、切れた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hk-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "煙の向こうの人影。ハンカチを、口に当てて、うずくまっている。避難しているのではなく、待っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hk-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hk-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hk-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "煙が、一気に濃くなる。人影が、這ってくる。口から、真っ黒な煙を、はいて、あなたの足首を、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hk-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hk-hito2", visible: false },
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
        { type: "lights", group: "hk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "非常ベルが、鳴り響く。出口のドアが、煙の向こうで、閉まる。誘導灯が、すべて、赤になる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hk-hito2", visible: true },
        { type: "move", target: "hk-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hk-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hk-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hk-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "煙体験ハウスの避難",
          text: "「訓練、終了です」\n翌朝、体験ハウスの記録。入場者、三名。退出者、二名。煙の中に、まだ、誰かが、いる。",
        },
      ],
    })),
  ],
};
