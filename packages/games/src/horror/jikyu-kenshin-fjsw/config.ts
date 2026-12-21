import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「簡易郵便局の貯金端末」の演出データ。
 * 端末 tanmatsu → tsucho → madoguchi3 → post の interact 連鎖、zone 発火のシャッター、人影 obaa2 / kyokucho、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "jikyu-kenshin-fjsw",
  title: "簡易郵便局の貯金端末",
  intro: [
    "夜の簡易郵便局。",
    "遠くで、犬が、吠える。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.05, 0.045, 0.04], density: 0.015 },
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
        { type: "subtitle", text: "過疎の集落。簡易郵便局で、閉局の締め処理をする。", duration: 5 },
        { type: "objective", text: "貯金端末を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "tanmatsu", label: "貯金端末を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tanmatsu" }, volume: 0.6 },
        { type: "subtitle", text: "残高照会に、見知らぬ名義の口座が、並ぶ。全て、昨夜、解約済み。", duration: 5 },
        { type: "objective", text: "通帳棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tsucho", label: "通帳棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "tsucho" }, volume: 0.6 },
        { type: "subtitle", text: "通帳棚の通帳が、全て、あなたの名前。最終行の摘要は、「生前贈与」。", duration: 5 },
        { type: "objective", text: "窓口を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "madoguchi3", label: "窓口を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "madoguchi3" }, volume: 0.6 },
        { type: "subtitle", text: "窓口の整理券が、勝手に、出る。呼出番号は、今夜の、死者の人数。", duration: 5 },
        { type: "objective", text: "ポストを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "post", label: "ポストを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "post" }, volume: 0.6 },
        { type: "subtitle", text: "ポストの投函口から、手紙が、あふれる。全部、あなた宛。差出人は、あなた。", duration: 5 },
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
        { type: "subtitle", text: "シャッターの下りる音が、背後で、鳴る。灯りが、窓口の方から、順に、落ちる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "obaa2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓口の前に、老婆。通帳を握りしめて、順番を、待っている。局は、もう、閉まっているのに。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "obaa2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "obaa2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyokucho", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓口の奥から、局長の人影。判子を、鳴らしながら、ゆっくり、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyokucho", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyokucho", visible: false },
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
        { type: "lights", group: "yk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "窓口の奥から、判子を、押す音が、続く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "yk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyokucho", visible: true },
        { type: "move", target: "kyokucho", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyokucho", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyokucho" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyokucho" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "簡易郵便局の貯金端末",
          text: "「確かに、お預かりしました」\n翌朝、過疎の集落の郵便局の口座が、一つ増えていた。名義は、あなた。残高は、ゼロ。最終取引は、「命」。",
        },
      ],
    })),
  ],
};
