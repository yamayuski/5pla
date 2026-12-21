import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古着屋の試着室」の演出データ。
 * ラック rack → curtain → nefuda → mirror3 の interact 連鎖、zone 発火のハンガー音、人影 manekin / kyaku4、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "furugi-koshitsu-tog8",
  title: "古着屋の試着室",
  intro: [
    "閉店後の古着屋。",
    "ハンガーの、触れ合う音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6] },
  fog: { color: [0.05, 0.045, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "閉店後の古着屋。返品された服を、ラックに戻す。", duration: 5 },
        { type: "objective", text: "ラックを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "rack", label: "ラックを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rack" }, volume: 0.6 },
        { type: "subtitle", text: "ハンガーの服が、全て、今夜のあなたの、服装。サイズだけ、少しずつ、違う。", duration: 5 },
        { type: "objective", text: "試着室を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "curtain", label: "試着室を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "curtain" }, volume: 0.6 },
        { type: "subtitle", text: "試着室のカーテンの下に、足。裸足で、爪先が、こちらに、向いている。", duration: 5 },
        { type: "objective", text: "値札を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "nefuda", label: "値札を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "nefuda" }, volume: 0.6 },
        { type: "subtitle", text: "値札の「前の持ち主」欄。あなたの名前。価格は、「命」。", duration: 5 },
        { type: "objective", text: "姿見を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mirror3", label: "姿見を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mirror3" }, volume: 0.6 },
        { type: "subtitle", text: "姿見に映る店内。試着室の前に、並ぶ客が、増えていく。", duration: 5 },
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
        { type: "subtitle", text: "ハンガーが、一本ずつ、カチカチと鳴る。照明が、ラックの列ごとに、落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "manekin", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ハンガーラックの陰に、立っている客。ラックの服と、同じ服を着ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "manekin", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "manekin", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku4", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "姿見の中の自分が、先に、動き出す。映る人影は、鏡から、一歩、出た。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku4", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku4", visible: false },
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
        { type: "lights", group: "fg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "試着室のカーテンが、ゆっくり、開く音がする。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku4", visible: true },
        { type: "move", target: "kyaku4", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku4", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku4" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku4" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古着屋の試着室",
          text: "「一点もの入荷」\n翌朝、古着屋の棚に、見覚えのあるコートが、掛かっていた。値札には、あなたの名前と、「一点もの」。袖には、まだ、体温が、残っていた。",
        },
      ],
    })),
  ],
};
