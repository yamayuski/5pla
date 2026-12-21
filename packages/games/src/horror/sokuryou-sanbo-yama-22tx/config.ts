import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「測量の見通し」の演出データ。
 * interact 連鎖、zone 発火、人影 soku-hito / soku-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "sokuryou-sanbo-yama-22tx",
  title: "測量の見通し",
  intro: [
    "山の夜。",
    "風が、三脚を、鳴らす。",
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
        { type: "subtitle", text: "山の測量小屋。標識を、のぞく。", duration: 5 },
        { type: "objective", text: "望遠鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "boenkyo", label: "望遠鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "boenkyo" }, volume: 0.6 },
        { type: "subtitle", text: "測量図の測点が、ひとつ、増えている。小屋のすぐ外に、印が、ある。", duration: 5 },
        { type: "objective", text: "測量図を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sokuzu", label: "測量図を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sokuzu" }, volume: 0.6 },
        { type: "subtitle", text: "標尺が、立てかけた位置から、窓際へ、移動している。目盛りの数字が、全部、ゼロ。", duration: 5 },
        { type: "objective", text: "標尺を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hyoushaku", label: "標尺を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "hyoushaku" }, volume: 0.6 },
        { type: "subtitle", text: "無線に、雑音。「見えてますか」と、窓の外の声。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "musen", label: "無線を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "musen" }, volume: 0.6 },
        { type: "subtitle", text: "望遠鏡の倍率が、勝手に、上がる。人影が、顔の近くまで、迫る。", duration: 5 },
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
        { type: "subtitle", text: "接眼レンズの向こう、遠い標識の横に、人が、立っている。さっきは、いなかった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "soku-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "望遠鏡の先で見た人影が、小屋の窓の外に、立っている。標尺を、持っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "soku-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "soku-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "soku-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "望遠鏡の視界が、真っ黒に。レンズを、内側から、誰かの目が、のぞき返す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "soku-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "soku-hito2", visible: false },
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
        { type: "lights", group: "sb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の灯が、消える。望遠鏡が、ひとりでに、窓の外から、こちらへ、向く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "soku-hito2", visible: true },
        { type: "move", target: "soku-hito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "soku-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "soku-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "soku-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "測量の見通し",
          text: "「みえてるよ」\n翌朝、測量図の新しい測点に、あなたの名前が、記されていた。標尺が、小屋の前に、立っていた。",
        },
      ],
    })),
  ],
};
