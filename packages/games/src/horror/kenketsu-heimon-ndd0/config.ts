import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「献血ルームの問診」の演出データ。
 * 受付 reception → form → bed → bag の interact 連鎖、zone 発火の呼出表示、人影 nurse / donor、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kenketsu-heimon-ndd0",
  title: "献血ルームの問診",
  intro: [
    "夜間の献血ルーム。",
    "消毒液の匂いと、冷蔵庫の唸り。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 7] },
  fog: { color: [0.05, 0.05, 0.06], density: 0.011 },
  ambient: { intensity: 0.25, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "breath", at: "player", volume: 0.3 },
        { type: "subtitle", text: "夜間の献血ルーム。受付の、問診票に、記入する。", duration: 5 },
        { type: "objective", text: "受付を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "reception", label: "受付を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "reception" }, volume: 0.6 },
        { type: "subtitle", text: "問診票の、一問目。「最近、海外へ、行きましたか」。二問目。「最近、人を、見送りましたか」。", duration: 5 },
        { type: "objective", text: "問診票を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "form", label: "問診票を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "form" }, volume: 0.6 },
        { type: "subtitle", text: "三問目。「その人の、血は、まだ、温かかったですか」。ペンが、勝手に、はい、に、丸をつける。", duration: 5 },
        { type: "objective", text: "ベッドを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bed", label: "ベッドを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "bed" }, volume: 0.6 },
        { type: "subtitle", text: "ベッドの、シーツに、人型の、血のしみ。バッグの、ラベルが、あなたの、血液型。", duration: 5 },
        { type: "objective", text: "血液バッグを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "bag", label: "血液バッグを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bag" }, volume: 0.6 },
        { type: "subtitle", text: "バッグの、日付は、昨日。採血者の欄。あなたの名前。まだ、採血は、していない。", duration: 5 },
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
        { type: "subtitle", text: "待合の、呼出音。「お待ちの方、〇名」が、「一名」に、変わった。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nurse", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "奥の廊下に、白衣の人影。マスクの上の目が、全部、黒い。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nurse", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nurse", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "donor", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ベッドの上に、横たわっていた、人影が、起き上がる。腕から、管が、床へ、伸びている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "donor", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "donor", visible: false },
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
        { type: "lights", group: "donor", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "採血管の、中の血が、逆流して、ベッドへ、向かう。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "donor", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "donor", visible: true },
        { type: "move", target: "donor", to: [2.5, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "donor", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "donor" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 326 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "donor" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "献血ルームの問診",
          text: "「ご協力ありがとうございました」\n翌朝、血液センターの検査記録に、あなたの血液型の、一人分が、足りなくなっていた。ベッドのシーツは、まだ、温かかった。",
        },
      ],
    })),
  ],
};
