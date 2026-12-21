import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「自転車屋の整備場」の演出データ。
 * 預かり票 azukarihyo → stand → pump4 → kougu の interact 連鎖、zone 発火のベル、人影 jitensha-hito / jitensha-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuuzen-kouba-cf1p",
  title: "自転車屋の整備場",
  intro: [
    "閉店後の自転車の整備場。",
    "遠くで、自転車のベルの音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.055, 0.055, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "閉店後の自転車屋の整備場。預かり車の、最終チェック。", duration: 5 },
        { type: "objective", text: "預かり票を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "azukarihyo", label: "預かり票を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "azukarihyo" }, volume: 0.6 },
        { type: "subtitle", text: "預かり票の束。全ての持ち主の欄が、あなたの名前。預かった日は、全て、今日。", duration: 5 },
        { type: "objective", text: "スタンドを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "stand", label: "スタンドを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "stand" }, volume: 0.6 },
        { type: "subtitle", text: "スタンドの自転車のベルが、順番に、一台ずつ、鳴る。最後の一台は、あなたの愛車。", duration: 5 },
        { type: "objective", text: "空気入れを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "pump4", label: "空気入れを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "pump4" }, volume: 0.6 },
        { type: "subtitle", text: "空気入れが、ひとりでに、動く。タイヤが、息をするように、膨らむ、縮む。", duration: 5 },
        { type: "objective", text: "工具棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "kougu", label: "工具棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kougu" }, volume: 0.6 },
        { type: "subtitle", text: "工具棚のスパナが、全て、こちらへ、向く。車輪が、からからと、回り出す。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "整備場の全ての車輪が、一斉に、回り出す。ベルが、波のように、鳴り響く。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jitensha-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "整備場の奥に、自転車を押す人影。ライトを点けたまま、ずっと、同じ場所を、行ったり来たりしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jitensha-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jitensha-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jitensha-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "工具棚の暗がりから、ベルを鳴らしながら、自転車ごと、人影が、突っ込んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jitensha-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jitensha-hito2", visible: false },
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
        { type: "lights", group: "sk4", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ベルの音が、背後に、回り込む。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk4", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jitensha-hito2", visible: true },
        { type: "move", target: "jitensha-hito2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jitensha-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jitensha-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jitensha-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "自転車屋の整備場",
          text: "「お預かりしました」\n翌朝、整備場のスタンドに、愛車が一台、増えていた。預かり票の持ち主の欄に、あなたの署名があった。",
        },
      ],
    })),
  ],
};
