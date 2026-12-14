import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜釣りの堤防の足音」の演出データ。
 * interact 連鎖、zone 発火、人影 it-hito / it-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "irigawa-karaage-w4-7ley",
  title: "夜釣りの堤防の足音",
  intro: [
    "夜の堤防。",
    "波の、寄せる、音。",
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
        { type: "subtitle", text: "夜釣り。堤防の先まで、歩く。", duration: 5 },
        { type: "objective", text: "釣り竿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tsurizao", label: "釣り竿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "tsurizao" }, volume: 0.6 },
        { type: "subtitle", text: "引き上げた糸の先に、長靴が、片方。ぐっしょり、重い。", duration: 5 },
        { type: "objective", text: "クーラーボックスを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cooler", label: "クーラーボックスを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "cooler" }, volume: 0.6 },
        { type: "subtitle", text: "クーラーボックスの中から、こつこつ、と、蓋を叩く音。", duration: 5 },
        { type: "objective", text: "常夜灯を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "jouyatou", label: "常夜灯を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "jouyatou" }, volume: 0.6 },
        { type: "subtitle", text: "常夜灯が、一つ、消える。暗闇の中の海面に、無数の、白い、顔。", duration: 5 },
        { type: "objective", text: "係留ロープを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "rope", label: "係留ロープを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "rope" }, volume: 0.6 },
        { type: "subtitle", text: "係留ロープが、ひとりでに、引かれる。海へ、ぴんと、張る。", duration: 5 },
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
        { type: "subtitle", text: "竿が、大きく、しなる。重い。人の、体重のように。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "it-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "堤防の先端、レインコートの人影。竿を持たず、海に向かって、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "it-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "it-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "it-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "海面から、びしょ濡れの人影が、堤防を、駆け上がる。釣り糸が、あなたの足に、絡む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "it-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "it-hito2", visible: false },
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
        { type: "lights", group: "it", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "堤防の根元の灯りが、消える。波音が、足音に、変わり、背後に、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "it", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "it-hito2", visible: true },
        { type: "move", target: "it-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "it-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "it-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "it-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜釣りの堤防の足音",
          text: "「釣れた、釣れた」\n翌朝、漁師が、堤防に、あなたの釣り竿だけを、見つける。糸の先は、海へ、のびている。",
        },
      ],
    })),
  ],
};
