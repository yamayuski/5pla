import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「旧トンネルの照明」の演出データ。
 * interact 連鎖、zone 発火、人影 roufu / roufu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tonneru-hikari-kazoe-azbp",
  title: "旧トンネルの照明",
  intro: [
    "廃線の旧トンネル。",
    "遠くで、水の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "廃線の旧トンネル。歩いて、抜ける。", duration: 5 },
        { type: "objective", text: "壁の照明を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "shomei", label: "壁の照明を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shomei" }, volume: 0.6 },
        { type: "subtitle", text: "壁の照明が、一つずつ、後ろから、消えていく。残りの灯は、十二。", duration: 5 },
        { type: "objective", text: "枕木を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "makura", label: "枕木を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "step", at: { node: "makura" }, volume: 0.6 },
        { type: "subtitle", text: "枕木の間に、足跡。向かってくる方向に、並んでいる。", duration: 5 },
        { type: "objective", text: "避難所の扉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hinan", label: "避難所の扉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "hinan" }, volume: 0.6 },
        { type: "subtitle", text: "避難所の扉を、内側から、叩く。数は、あなたの歩数と、同じ。", duration: 5 },
        { type: "objective", text: "距離標を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kyori", label: "距離標を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kyori" }, volume: 0.6 },
        { type: "subtitle", text: "距離標の「六百メートル」が、「五百」に変わる。距離が、勝手に、縮む。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "後ろの照明が、一つ、ぱち、と消えた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "roufu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "トンネルの奥に、作業服の人影。ヘルメットのランプが、闇の中で、こちらを、ゆっくり、照らしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "roufu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "roufu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "roufu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての照明が、一斉に点く。トンネルの壁一面に、びっしり、人が、立っている。全員が、こちらを向く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "roufu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "roufu2", visible: false },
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
        { type: "lights", group: "tn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "残りの照明が、一つずつ、消える。闇が、足元から、押し寄せる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "roufu2", visible: true },
        { type: "move", target: "roufu2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "roufu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "roufu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "roufu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "旧トンネルの照明",
          text: "「出口は、そっちじゃない」\n翌朝、旧トンネルの壁の照明は、全て消えていた。距離標の数字は、「ゼロ」。足元に、あなたの靴だけ、残っていた。",
        },
      ],
    })),
  ],
};
