import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「運転シミュレータの最終課題」の演出データ。
 * interact 連鎖、zone 発火、人影 shashou / shashou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "untenshimyu-saishu-hdk1",
  title: "運転シミュレータの最終課題",
  intro: [
    "夜の運転訓練センター。",
    "遠くで、警笛の音源が、鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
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
        { type: "subtitle", text: "夜の訓練センター。運転シミュレータに、乗る。", duration: 5 },
        { type: "objective", text: "運転台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "unten", label: "運転台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "unten" }, volume: 0.6 },
        { type: "subtitle", text: "速度計の針が、ゼロのまま、動かない。窓の外の景色は、進んでいる。", duration: 5 },
        { type: "objective", text: "速度計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "sokudo", label: "速度計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "sokudo" }, volume: 0.6 },
        { type: "subtitle", text: "ブレーキを引く。画面の乗客が、一人、増える。引くほど、増える。", duration: 5 },
        { type: "objective", text: "ブレーキを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "brake", label: "ブレーキを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "brake" }, volume: 0.6 },
        { type: "subtitle", text: "指令表の次の停車駅。全て、知らない駅名。最後は、「あなたの家」。", duration: 5 },
        { type: "objective", text: "指令表を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shirei", label: "指令表を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shirei" }, volume: 0.6 },
        { type: "subtitle", text: "画面の車内の吊り革に、あなたと同じ服の人。背中を、向けている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "画面の中の車内で、乗客が、一斉に、こちらを、見た。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shashou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "運転台の後ろに、車掌の制服。画面の中の乗客を、一人ずつ、指差して、数えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shashou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shashou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shashou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "画面の中の乗客が、全員、画面の外を、向く。ガラスを、内側から、叩き割って、乗客が、溢れ出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shashou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shashou2", visible: false },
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
        { type: "lights", group: "un", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "画面の中の車掌が、こちらに、近づく。「次は、終点です」と、告げた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "un", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shashou2", visible: true },
        { type: "move", target: "shashou2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shashou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shashou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shashou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "運転シミュレータの最終課題",
          text: "「ご乗車、ありがとうございました」\n翌朝、シミュレータは、起動したまま、残っていた。画面の中の運転席に、人が、座っていた。",
        },
      ],
    })),
  ],
};
