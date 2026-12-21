import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「夜間郵便の区分室」の演出データ。
 * 区分機 sorter → tray → ledger → slot の interact 連鎖、zone 発火のベルト、人影 clerk / sender、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "yubin-kubunki-o697",
  title: "夜間郵便の区分室",
  intro: [
    "夜の郵便局。",
    "ベルトコンベアの低い唸り。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.012 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜の郵便局。区分機が止まった。誤配の封筒を、手作業で、戻す。", duration: 5 },
        { type: "objective", text: "区分機を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "sorter", label: "区分機を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "sorter" }, volume: 0.6 },
        { type: "subtitle", text: "区分機から、封筒が一通、流れてくる。宛名は、空白。裏の差出人欄に、あなたの住所。", duration: 5 },
        { type: "objective", text: "誤配ケースを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tray", label: "誤配ケースを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tray" }, volume: 0.6 },
        { type: "subtitle", text: "ケースの封筒、全部、あなたの住所。消印は、明日から、一年先まで。", duration: 5 },
        { type: "objective", text: "台帳を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "ledger", label: "台帳を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "ledger" }, volume: 0.6 },
        { type: "subtitle", text: "台帳の備考。「配達不能　受取人、本日、不在となる」。受取人の欄は、今、書き足された。", duration: 5 },
        { type: "objective", text: "投函口を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "slot", label: "投函口を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "slot" }, volume: 0.6 },
        { type: "subtitle", text: "投函口から、封筒が、内側へ、吸い込まれる。かわりに、向こうから、指が、一本。", duration: 5 },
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
        { type: "subtitle", text: "区分機が、全部、同時に、動き出す。ベルトの封筒が、こちらへ、流れる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "clerk", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "投函口の前に、制服の人影。封筒の束を、胸に、抱えている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "clerk", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "clerk", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "sender", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ベルトの終点に、封筒の山。その後ろから、顔のない人影が、一通ずつ、拾いながら、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "sender", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "sender", visible: false },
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
        { type: "lights", group: "post", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ベルトの音が、急に、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "post", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "sender", visible: true },
        { type: "move", target: "sender", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "sender", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sender" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "sender" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "夜間郵便の区分室",
          text: "「配達完了」\n翌朝、あなたの家のポストに、あなたの字の、差出人不明の封筒が届いていた。中には、昨夜の消印の、あなたの顔写真。",
        },
      ],
    })),
  ],
};
