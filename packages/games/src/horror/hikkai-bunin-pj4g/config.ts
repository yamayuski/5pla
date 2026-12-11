import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「避難所の体育館の点呼」の演出データ。
 * interact 連鎖、zone 発火、人影 hinansha / hinansha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hikkai-bunin-pj4g",
  title: "避難所の体育館の点呼",
  intro: [
    "夜の避難所の体育館。",
    "遠くで、寝言と、咳。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7.0] },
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
        { type: "subtitle", text: "災害の夜の体育館。名簿と、避難者を、照らし合わせる。", duration: 5 },
        { type: "objective", text: "名簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "meibo", label: "名簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "meibo" }, volume: 0.6 },
        { type: "subtitle", text: "数え直す。やはり、毛布は五十。名簿の四十九人目の欄に、あなたの筆跡。", duration: 5 },
        { type: "objective", text: "毛布の列を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "moufu", label: "毛布の列を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "moufu" }, volume: 0.6 },
        { type: "subtitle", text: "毛布の一つが、人の形に膨らんでいる。中から、寝息。起きる気配は、ない。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "stove2", label: "ストーブを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "stove2" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの火が、青くなる。誰も、燃料を、足していないのに。", duration: 5 },
        { type: "objective", text: "舞台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "butai", label: "舞台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "butai" }, volume: 0.6 },
        { type: "subtitle", text: "舞台の緞帳が、少し、開いている。奥に、整然と、並べられた、靴。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ストーブの火が、ぱち、と跳ねる。寝息が、一つ、多い。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hinansha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "毛布の列の中に、一人だけ、起き上がっている人影。顔まで、毛布を、被ったまま、こちらを、向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "hinansha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "hinansha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "hinansha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての毛布が、一斉にめくれる。毛布の下には、誰もいない。声だけが、一斉に、名前を呼ぶ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "hinansha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "hinansha2", visible: false },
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
        { type: "lights", group: "hn", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "体育館の扉が、一枚ずつ、内側から、閉まっていく。点呼の声が、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hn", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "hinansha2", visible: true },
        { type: "move", target: "hinansha2", to: [0.0, 0.0, 6.3], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "hinansha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinansha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "hinansha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "避難所の体育館の点呼",
          text: "「五十人、揃いました」\n翌朝、避難所の名簿は、五十人になっていた。五十人目の名前は、書き足されたのではなく、最初から、そこに、あった。",
        },
      ],
    })),
  ],
};
