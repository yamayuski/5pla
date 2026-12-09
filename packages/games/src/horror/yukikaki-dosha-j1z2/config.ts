import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「除雪車の詰所」の演出データ。
 * ストーブ stove → radio → window → shiftboard の interact 連鎖、zone 発火の消火、人影 driver / snow、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yukikaki-dosha-j1z2",
  title: "除雪車の詰所",
  intro: [
    "豪雪の夜の詰所。",
    "風と雪の、唸る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.05, 0.05, 0.07], density: 0.02 },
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
        { type: "subtitle", text: "豪雪の夜の除雪基地。出動の連絡を、待っている。", duration: 5 },
        { type: "objective", text: "ストーブを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "stove", label: "ストーブを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "stove" }, volume: 0.6 },
        { type: "subtitle", text: "ストーブの火が、窓の方へ、傾いている。何かに、吸われるように。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "radio", label: "無線機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "radio" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、雪の音に混じって、呼び出し。「三号車、応答せよ」。三号車は、あなたの、担当。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "window", label: "窓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "window" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外の雪の上に、足跡の列。詰所の周りを、何周も、回っている。数が、増えている。", duration: 5 },
        { type: "objective", text: "勤務表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shiftboard", label: "勤務表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shiftboard" }, volume: 0.6 },
        { type: "subtitle", text: "勤務表の今夜の欄。「待機　三名」。あなたの他の二名の名は、雪に濡れて、読めない。", duration: 5 },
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
        { type: "subtitle", text: "ストーブの火が、ふっと、消える。窓ガラスが、内側から、凍りつく。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "driver", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓際の椅子に、防寒着の運転手。凍ったまま、窓の外を、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "driver", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "driver", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "snow", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓の外から、雪まみれの人影が、ガラスを、すり抜ける。足跡は、全部、あなたの靴。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "snow", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "snow", visible: false },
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
        { type: "lights", group: "hut", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "吹雪の音が、急に、止む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hut", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "snow", visible: true },
        { type: "move", target: "snow", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "snow", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "snow" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "snow" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "除雪車の詰所",
          text: "「除雪完了」\n翌朝、除雪基地の詰所は、屋根まで雪に埋まっていた。窓の内側には、三名分の、凍った手形が、並んでいた。",
        },
      ],
    })),
  ],
};
