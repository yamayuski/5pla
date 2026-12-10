import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「自転車屋の修理場」の演出データ。
 * 整備札 fuda → pump → kogu → azukari の interact 連鎖、zone 発火のベル、人影 jitensha / sennin、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shuuri-factory-w2s1",
  title: "自転車屋の修理場",
  intro: [
    "閉店後の自転車修理場。",
    "遠くで、自転車の、ベルが鳴る。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.045, 0.04, 0.035], density: 0.03 },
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
        { type: "subtitle", text: "閉店後の自転車修理場。預かり自転車を、確認する。", duration: 5 },
        { type: "objective", text: "整備札を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "fuda", label: "整備札を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "fuda" }, volume: 0.6 },
        { type: "subtitle", text: "整備札の日付。全て、昨日。持ち主の欄は、全て、故人の名前。", duration: 5 },
        { type: "objective", text: "空気入れを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "pump", label: "空気入れを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "pump" }, volume: 0.6 },
        { type: "subtitle", text: "空気入れを押すと、タイヤではなく、人の息が、入る音。", duration: 5 },
        { type: "objective", text: "工具台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kogu", label: "工具台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kogu" }, volume: 0.6 },
        { type: "subtitle", text: "工具台のスパナが、一本ずつ、棚へ、向きを変える。全部、あなたの方へ。", duration: 5 },
        { type: "objective", text: "預かり棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "azukari", label: "預かり棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "bell", at: { node: "azukari" }, volume: 0.6 },
        { type: "subtitle", text: "預かり棚の自転車が、一斉に、ベルを、鳴らす。サドルに、濡れた手形。", duration: 5 },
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
        { type: "subtitle", text: "棚の自転車が、一斉に、ベルを鳴らす。照明が、車輪の回転に合わせ、明滅する。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jitensha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "預かり棚の前に、ずぶ濡れの自転車の少年。倒れた自転車の車輪を、ずっと、回している。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jitensha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jitensha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sennin", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暗がりから、無数の自転車の影。その上に、跨った人影が、ペダルを、軋ませて、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sennin", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sennin", visible: false },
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
        { type: "lights", group: "sf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車輪の回る音が、暗闇から、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sennin", visible: true },
        { type: "move", target: "sennin", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sennin", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sennin" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sennin" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "自転車屋の修理場",
          text: "「整備、完了」\n翌朝、修理場の預かり棚に、新しい自転車が、一台。整備札の持ち主の欄には、あなたの名前が、書かれていた。",
        },
      ],
    })),
  ],
};
