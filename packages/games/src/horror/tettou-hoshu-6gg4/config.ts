import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「送電鉄塔の保守員」の演出データ。
 * 無線機 radio / 碍子 insulator / 点検表 checklist / はしご ladder の interact 連鎖、zone 発火の揺れ、人影 partner / cable、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tettou-hoshu-6gg4",
  title: "送電鉄塔の保守員",
  intro: [
    "山中の送電鉄塔。夜間の点検。",
    "足場の金網の下で、風が唸っている。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 7] },
  fog: { color: [0.04, 0.05, 0.08], density: 0.014 },
  ambient: { intensity: 0.14, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "山中の送電鉄塔。夜間の点検。足場の、金網の下で、風が、唸っている。", duration: 5 },
        { type: "objective", text: "無線機を確かめる" },
      ],
    },
    {
      id: "r1",
      when: { type: "interact", target: "radio", label: "無線機を確かめる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "radio" }, volume: 0.6 },
        { type: "subtitle", text: "「こちら、上の足場。異常なし」。まだ、何も、言っていない。「あなたの、後ろの、碍子から、見てください」", duration: 5 },
        { type: "objective", text: "碍子を見る" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "i1",
      when: { type: "interact", target: "insulator", label: "碍子を見る", maxDistance: 3 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "insulator" }, volume: 0.7 },
        { type: "subtitle", text: "碍子が、鳴っている。人の声。無線の、同僚の声と、同じ。「見ましたか」", duration: 5 },
        { type: "objective", text: "点検表を見る" },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "checklist", label: "点検表を見る", maxDistance: 3 },
      requires: ["i1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "checklist" }, volume: 0.5 },
        { type: "subtitle", text: "今夜の点検者の、欄。二人。もう一人の名前は、あなた。署名は、まだ、していない。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 9], radius: 2.2 },
      requires: ["r1"],
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.5 },
        { type: "subtitle", text: "足場が、ゆっくり、上へ、持ち上がるような、揺れ。ケーブルが、軋む。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "shake", intensity: 0.03, duration: 2 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "partner", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "上の足場に、黄色い作業服の人影。無線機を、持たずに、口だけ、動かしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "partner", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "partner", visible: false },
        { type: "sound", sound: "static", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "ladder", label: "はしごを見る", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "ladder" }, volume: 0.7 },
        { type: "subtitle", text: "はしごが、下に、伸びている。上から、手袋が、一つ、落ちてきた。あなたの、サイズ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "k1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "cable", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "梁の陰に、背の高い、黒い影。足が、なく、ケーブルと、つながっている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "k1-gone",
      when: { type: "lookAway", target: "cable", minAngleDeg: 70 },
      requires: ["k1"],
      actions: [
        { type: "visible", target: "cable", visible: false },
        { type: "sound", sound: "buzz", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 172 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "tower", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "無線が、切れた。碍子が、全部、一斉に、鳴り出した。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "tower", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "cable", visible: true },
        { type: "move", target: "cable", to: [3.5, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "cable", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cable" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "cable" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "送電鉄塔の保守員",
          text: "「点検、完了です。ご苦労様でした」\n翌朝、鉄塔の点検記録には、二人分の署名があった。二人目の筆跡は、あなたのものだった。",
        },
      ],
    })),
  ],
};
