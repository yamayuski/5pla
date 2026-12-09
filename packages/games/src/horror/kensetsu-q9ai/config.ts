import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「十階の鉄骨」の演出データ。
 * 作業灯 group work、エレベーター前の灯り group end、点検札 tag1〜4（interact）、人影 w1〜w4 / foreman。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kensetsu-q9ai",
  title: "十階の鉄骨",
  intro: [
    "建設中の高層ビルの十階。壁のない鉄骨のフロアを、夜警で見回る。",
    "足場の向こうに、遠く、街の灯りが見える。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 14] },
  fog: { color: [0.04, 0.04, 0.06], density: 0.01 },
  ambient: { intensity: 0.12, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "建設中の高層ビルの十階。壁のない鉄骨のフロアを、夜警で見回る。", duration: 5 },
        { type: "objective", text: "点検札を順に確かめる" },
      ],
    },
    {
      id: "t1",
      when: { type: "interact", target: "tag1", label: "点検札を確かめる", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "一枚目の札。前日の署名が、すべて、あなたの名前。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 50 },
      actions: [
        { type: "visible", target: "w1", visible: true },
        { type: "subtitle", text: "資材の陰から、ヘルメットが、のぞいている。作業員は、夕方で帰ったはず。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "w1", minAngleDeg: 65 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "w1", visible: false },
        { type: "visible", target: "w2", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "別の資材の陰に、ヘルメットが、移っている。", duration: 5 },
      ],
    },
    {
      id: "t2",
      when: { type: "interact", target: "tag2", label: "点検札を確かめる", maxDistance: 3 },
      requires: ["t1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "二枚目の札。署名の日付が、全部、明日。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "wind",
      when: { type: "time", at: 100 },
      actions: [
        { type: "shake", intensity: 0.03, duration: 2 },
        { type: "sound", sound: "rumble", at: "player", volume: 0.6 },
        { type: "subtitle", text: "強い風が、鉄骨のフロアを、吹き抜けた。足場が、揺れている。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "t3",
      when: { type: "interact", target: "tag3", label: "点検札を確かめる", maxDistance: 3 },
      requires: ["t2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "visible", target: "w3", visible: true },
        { type: "visible", target: "w4", visible: true },
        { type: "subtitle", text: "三枚目の札。……ヘルメットの人影が、四つ。全員、フロアの端に、立って、下を、見ている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "work", on: false },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "face", target: "w1" },
        { type: "face", target: "w2" },
        { type: "face", target: "w3" },
        { type: "face", target: "w4" },
        { type: "subtitle", text: "作業灯が全部消えた。足場の向こうの街の灯りだけが、遠くに、見える。人影が、全員、こちらを向いた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "仮設エレベーターへ" },
      ],
    },
    {
      id: "t4",
      when: { type: "interact", target: "tag4", label: "最後の点検札を確かめる", maxDistance: 3 },
      requiresAny: ["t3", "dark"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "end", on: true },
        { type: "visible", target: "foreman", visible: true },
        { type: "face", target: "foreman" },
        { type: "sound", sound: "whisper", at: { node: "foreman" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "四枚目の札に、あなたの名前の死亡欄。……エレベーターの前に、現場監督が、立っている。", duration: 5 },
      ],
    },
    {
      id: "t4-auto",
      when: { type: "time", at: 205 },
      unless: ["t4", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "end", on: true },
        { type: "visible", target: "foreman", visible: true },
        { type: "face", target: "foreman" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "エレベーターの前に、赤い灯りが点いた。誰かが、立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "foreman", maxAngleDeg: 22, maxDistance: 18 },
      requiresAny: ["t4", "t4-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "foreman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "foreman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "十階の鉄骨",
          text: "翌朝、現場の安全日誌には、昨夜は、夜警を置かなかった、と書かれていた。\n十階の端の足場には、あなたのヘルメットが、揃えて、置かれていた。",
        },
      ],
    })),
  ],
};
