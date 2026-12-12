import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「法務局の閲覧室」の演出データ。
 * interact 連鎖、zone 発火、人影 kakari-h / kakari-h2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "touki-etsuran-shitsu-o30v",
  title: "法務局の閲覧室",
  intro: [
    "夜の法務局。",
    "紙をめくる、かすかな音。",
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
        { type: "subtitle", text: "夜の法務局。閲覧室の書類を、整理する。", duration: 5 },
        { type: "objective", text: "登記簿棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "touki", label: "登記簿棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "touki" }, volume: 0.6 },
        { type: "subtitle", text: "登記簿の所有者欄。さっきまでの名前が、消えている。代わりに、あなたの住所が、にじんでいる。", duration: 5 },
        { type: "objective", text: "閲覧机を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "etsuran", label: "閲覧机を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "etsuran" }, volume: 0.6 },
        { type: "subtitle", text: "閲覧机の台帳。閲覧者の記録は、今夜だけ、同じ名前が、何十回も。", duration: 5 },
        { type: "objective", text: "複写機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "fukusha", label: "複写機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "fukusha" }, volume: 0.6 },
        { type: "subtitle", text: "複写機から、紙が、止まらない。全て、あなたの家の、図面。", duration: 5 },
        { type: "objective", text: "受付票を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "uketsuke2", label: "受付票を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "uketsuke2" }, volume: 0.6 },
        { type: "subtitle", text: "受付票の「閲覧目的」欄。「所有者の確認」。筆跡は、あなたの、もの。", duration: 5 },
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
        { type: "subtitle", text: "書庫の奥で、ばさ、と、書類が、落ちる音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kakari-h", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "閲覧室の奥、書庫の通路に、背広の人影。登記簿を、胸に抱え、こちらの名前を、小声で、読み上げている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kakari-h", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kakari-h", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kakari-h2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "書庫の棚が、全て、倒れる。崩れる登記簿の山から、無数の手が、あなたの名前を、指さしている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kakari-h2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kakari-h2", visible: false },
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
        { type: "lights", group: "tk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "書庫の自動ドアが、全て、ロックされる。閲覧室の灯りが、奥から、順に、消える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kakari-h2", visible: true },
        { type: "move", target: "kakari-h2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kakari-h2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakari-h2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kakari-h2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "法務局の閲覧室",
          text: "「所有者は、あなた」\n翌朝、登記簿に、新しい記載があった。「あなたの家　住人　不明の複数名」。",
        },
      ],
    })),
  ],
};
