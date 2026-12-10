import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「ホームセンターの閉店放送」の演出データ。
 * 園芸棚 garden → tools2 → mirror2 → reji の interact 連鎖、zone 発火のチャイム消灯、人影 kyaku3 / tencho、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "home-center-heiten-q3ri",
  title: "ホームセンターの閉店放送",
  intro: [
    "閉店後のホームセンター。",
    "蛍光灯の唸りと、チャイム。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.05, 0.05, 0.05], density: 0.015 },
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
        { type: "subtitle", text: "閉店後の売り場。戸締まりを確認する。", duration: 5 },
        { type: "objective", text: "園芸棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "garden", label: "園芸棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "garden" }, volume: 0.6 },
        { type: "subtitle", text: "園芸棚の苗が、全部、こちらに、向いている。昨日より、背が高い。", duration: 5 },
        { type: "objective", text: "工具棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tools2", label: "工具棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tools2" }, volume: 0.6 },
        { type: "subtitle", text: "工具棚の釘や鎹が、一列に、並べ直されている。人の形に。", duration: 5 },
        { type: "objective", text: "鏡を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "mirror2", label: "鏡を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mirror2" }, volume: 0.6 },
        { type: "subtitle", text: "鏡コーナー。映る売り場には、客が、大勢。振り返ると、誰もいない。", duration: 5 },
        { type: "objective", text: "レジを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "reji", label: "レジを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "reji" }, volume: 0.6 },
        { type: "subtitle", text: "レジのレシート。購入品は、あなたの、今夜の行動。全部。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 7], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "閉店のチャイムが、反響する。蛍光灯が、棚の列ごとに、落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku3", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "棚の間に、買い物かごを下げた客。閉店したのに、ゆっくり、商品を、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku3", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku3", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "tencho", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "レジの奥から、エプロンの店長が、笑ったまま、棚の列を、歩いてくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "tencho", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "tencho", visible: false },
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
        { type: "lights", group: "hcl", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "店内放送が、あなたの名前を、呼ぶ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hcl", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "tencho", visible: true },
        { type: "move", target: "tencho", to: [0.0, 0.0, 6.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tencho", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tencho" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tencho" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "ホームセンターの閉店放送",
          text: "「ご来店ありがとうございました」\n翌朝、開店前のレジに、あなたの名前の取り置き札が、置かれていた。会計は、済んでいなかった。",
        },
      ],
    })),
  ],
};
