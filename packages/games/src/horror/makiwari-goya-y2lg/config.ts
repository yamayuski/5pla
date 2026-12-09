import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「薪の数」の演出データ。
 * 照明 group shed、薪の段 row-*、人影 woodcutter / hand、扉 shed-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "makiwari-goya-y2lg",
  title: "薪の数",
  intro: [
    "山荘の裏の薪小屋。朝までの薪を、取りに出た。",
    "薪は、取り出しても、積み直しても、数が合わない。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 8] },
  fog: { color: [0.04, 0.03, 0.03], density: 0.016 },
  ambient: { intensity: 0.15, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "creak", at: "player", volume: 0.2 },
        { type: "subtitle", text: "山荘の裏の薪小屋。朝までの薪を、十本、運ぶ。", duration: 5 },
        { type: "objective", text: "薪を取り出して運ぶ（E）" },
      ],
    },
    {
      id: "c",
      when: { type: "interact", target: "count", label: "薪の段を数える", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "四段。両側にそれぞれ、四段のはず。……右側だけ、五段ある。", duration: 5 },
      ],
    },
    {
      id: "take1",
      when: { type: "interact", target: "pile-sign", label: "薪を取る", maxDistance: 3 },
      requires: ["c"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "pile-sign" }, volume: 0.5 },
        { type: "subtitle", text: "三本取った。積み直すと、段が、また増えた。", duration: 4 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "wc",
      when: { type: "time", at: 70 },
      actions: [
        { type: "visible", target: "woodcutter", visible: true },
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "切り株の向こうに、薪を割る人が立っている。斧の音がしない。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "wc-gone",
      when: { type: "lookAway", target: "woodcutter", minAngleDeg: 65 },
      requires: ["wc"],
      actions: [
        { type: "visible", target: "woodcutter", visible: false },
        { type: "sound", sound: "thud", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "振り返ると、いない。切り株の上に、薪が、一本、立てて置かれている。", duration: 5 },
      ],
    },
    {
      id: "hand",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "hand", visible: true },
        { type: "sound", sound: "rattle", at: { node: "pile-sign" }, volume: 0.5 },
        { type: "subtitle", text: "薪の隙間から、小さな手が、こちらに、伸びている。", duration: 4 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "take2",
      when: { type: "interact", target: "pile-sign", label: "もう一度、薪を取る", maxDistance: 3 },
      requires: ["take1", "hand"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "pile-sign" }, volume: 0.7 },
        { type: "visible", target: "hand", visible: false },
        { type: "heartbeat", bpm: 100 },
        { type: "subtitle", text: "薪を引いた拍子に、その奥の暗がりで、何本もの手が、動いた。", duration: 5 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 165 },
      actions: [
        { type: "lights", group: "shed", on: false },
        { type: "door", door: "shed-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "shed-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "入口の戸が、閉まった。灯りが消える。", duration: 4 },
        { type: "heartbeat", bpm: 112 },
        { type: "objective", text: "入口の戸を確かめる" },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "shed", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "woodcutter", visible: true },
        { type: "subtitle", text: "切り株の前に、薪割りの人が、斧を持って立っている。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
      ],
    },
    {
      id: "door",
      when: { type: "interact", target: "note", label: "出口を探す", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "move", target: "woodcutter", to: [0, 0, 5], duration: 1.0 },
        { type: "sound", sound: "thud", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "戸は、外から押さえられている。背後で、斧が、振りかぶられる音。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["door", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "woodcutter", to: [0, 0, 5], duration: 1.5 },
        { type: "sound", sound: "thud", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "woodcutter", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["door", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "woodcutter" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "woodcutter" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "薪の数",
          text: "朝、山荘の薪棚には、薪が、昨日より、ちょうど十本、多く積まれていた。\nどの薪にも、人の指の形をした、握り跡があった。",
        },
      ],
    })),
  ],
};
