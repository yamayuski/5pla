import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「恒温培養器の観察記録」の演出データ。
 * 観察日誌 notebook / 培養器 incubator-a / 顕微鏡 scope の interact 連鎖、人影 sitter / postdoc、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "baiyoki-lab-abcn",
  title: "恒温培養器の観察記録",
  intro: [
    "大学の研究室の夜間観察当番。",
    "培養器の緑の表示だけが、動いている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 8] },
  fog: { color: [0.06, 0.07, 0.07], density: 0.01 },
  ambient: { intensity: 0.24, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "大学の研究室の夜間観察当番。培養器の温度と、観察日誌の記録を確かめる。", duration: 5 },
        { type: "objective", text: "観察日誌を開く" },
      ],
    },
    {
      id: "n1",
      when: { type: "interact", target: "notebook", label: "観察日誌を開く", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "notebook" }, volume: 0.5 },
        { type: "subtitle", text: "記録者欄に、あなたの名前が、七日ぶん。初日の日付は、一週間前。ここに来たのは、今夜が初めて。", duration: 5 },
        { type: "objective", text: "培養器を確かめる" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "i1",
      when: { type: "interact", target: "incubator-a", label: "培養器を確かめる", maxDistance: 3 },
      requires: ["n1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "incubator-a" }, volume: 0.5 },
        { type: "subtitle", text: "温度は三十七度。ガラス越しの培養皿のコロニーが、人の指紋のような渦を描いている。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "s1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "sitter", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "培養器の前に、人影。白衣の背中が、ガラスに、映っていない。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "s1-gone",
      when: { type: "lookAway", target: "sitter", minAngleDeg: 70 },
      requires: ["s1"],
      actions: [
        { type: "visible", target: "sitter", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "m1",
      when: { type: "interact", target: "scope", label: "顕微鏡をのぞく", maxDistance: 3 },
      requires: ["i1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "scope" }, volume: 0.6 },
        { type: "subtitle", text: "視野いっぱいに、目。……こちらを、のぞき返している。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "postdoc", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "奥の実験台に、研究員。培養皿を、並べている。数は、あなたの観察日数と、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "postdoc", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "postdoc", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "lab", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "培養器の扉が、全部、内側から、開いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "lab", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "postdoc", visible: true },
        { type: "move", target: "postdoc", to: [3, 0, 6], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "postdoc", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "postdoc" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "postdoc" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "恒温培養器の観察記録",
          text: "「観察、お疲れさまでした。次は、あなたの番です」\n翌朝、培養器の日誌の最終行には、被験体として、あなたの名前が、記録されていた。",
        },
      ],
    })),
  ],
};
