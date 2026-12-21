import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「質屋の預かり札」の演出データ。
 * interact 連鎖、zone 発火、人影 shichi-hito / shichi-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shichiya-azukari-fuda-tqrh",
  title: "質屋の預かり札",
  intro: [
    "閉店後の質屋。",
    "時計の秒針。",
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
        { type: "subtitle", text: "質屋の閉店後。流れ品を、確かめる。", duration: 5 },
        { type: "objective", text: "帳簿を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "chobo", label: "帳簿を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "chobo" }, volume: 0.6 },
        { type: "subtitle", text: "帳簿に、「預かり品　一点」。品名の欄だけ、空白。", duration: 5 },
        { type: "objective", text: "懐中時計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tokei", label: "懐中時計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "heartbeat", at: { node: "tokei" }, volume: 0.6 },
        { type: "subtitle", text: "懐中時計が、あなたの脈拍と、同じ速さで、動いている。", duration: 5 },
        { type: "objective", text: "指輪を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "yubiwa", label: "指輪を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "yubiwa" }, volume: 0.6 },
        { type: "subtitle", text: "指輪の内側に、あなたの、誕生日の刻印。", duration: 5 },
        { type: "objective", text: "預かり札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "fuda", label: "預かり札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "fuda" }, volume: 0.6 },
        { type: "subtitle", text: "預かり札の番号が、さっきから、一つずつ、減っている。ゼロに、近づく。", duration: 5 },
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
        { type: "subtitle", text: "帳簿の頁が、ひとりでに、めくれた。あなたの名前が、載っている。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shichi-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の影に、客が、立っている。預けたはずの品を、探すように、両手を、前へ。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shichi-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shichi-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shichi-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "棚の品が、一斉に、持ち主の名を、呼ぶ。客の手が、あなたの首から、何かを、外そうとする。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shichi-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shichi-hito2", visible: false },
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
        { type: "lights", group: "sy", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鉄格子の戸が、降りる。棚の品が、すべて、こちらを向く。流れの期限が、切れる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sy", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shichi-hito2", visible: true },
        { type: "move", target: "shichi-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shichi-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shichi-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shichi-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "質屋の預かり札",
          text: "「ながれました」\n翌朝、質屋の棚に、新しい品が、一つ。預かり札に、あなたの名前と、「声」と、書かれていた。",
        },
      ],
    })),
  ],
};
