import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「最終のぞみの十六号車」の演出データ。
 * 座席 seat → rack → display → conductor の interact 連鎖、zone 発火の停車、人影 passenger / attendant、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shinkansen-sharyo-vqqn",
  title: "最終のぞみの十六号車",
  intro: [
    "終電の新幹線。",
    "レールの継ぎ目の音。",
  ],
  spawn: { position: [0, 1.6, 0.6], lookAt: [0, 1.3, 7] },
  fog: { color: [0.03, 0.04, 0.06], density: 0.012 },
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
        { type: "subtitle", text: "終電の新幹線。目覚めると、車内は、ほとんど、空。", duration: 5 },
        { type: "objective", text: "座席を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "seat", label: "座席を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "seat" }, volume: 0.6 },
        { type: "subtitle", text: "あなたの席の切符。区間は、「東京→東京」。発車時刻は、明日の日付。", duration: 5 },
        { type: "objective", text: "網棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "rack", label: "網棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "rack" }, volume: 0.6 },
        { type: "subtitle", text: "網棚の荷物が、全部、あなたと、同じ鞄。中身は、同じ、今日の弁当。", duration: 5 },
        { type: "objective", text: "車内表示を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "display", label: "車内表示を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "slam", at: { node: "display" }, volume: 0.6 },
        { type: "subtitle", text: "次の停車駅は、「ここ」。到着までの時間が、減らずに、増えていく。", duration: 5 },
        { type: "objective", text: "車掌室を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "conductor", label: "車掌室を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "conductor" }, volume: 0.6 },
        { type: "subtitle", text: "車掌室の扉の窓に、手の跡。内側から、無数。「検札です」と、声がする。", duration: 5 },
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
        { type: "subtitle", text: "車内の揺れが、止まる。窓の外の、夜景も、止まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "passenger", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "座席の背もたれの上から、乗客の頭が、少しだけ、覗いている。髪は、濡れている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "passenger", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "passenger", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "attendant", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "車両の端から、ワゴンを押した影が、近づく。ワゴンの上は、空っぽ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "attendant", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "attendant", visible: false },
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
        { type: "lights", group: "car", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車内放送。「ただいま、停車中です」。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "car", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "attendant", visible: true },
        { type: "move", target: "attendant", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "attendant", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "attendant" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "attendant" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "最終のぞみの十六号車",
          text: "「ご乗車ありがとうございました」\n翌朝、車両基地の点検で、十五両編成に、存在しない十六号車の座席から、あなたの忘れ物の切符が、見つかった。",
        },
      ],
    })),
  ],
};
