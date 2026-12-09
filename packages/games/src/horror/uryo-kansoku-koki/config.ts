import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「雨量計の目盛り」の演出データ。
 * 照明 group hut/field、転倒ます bucket、雨量表示 gauge、人影 hiker / dripper、扉 hut-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "uryo-kansoku-koki",
  title: "雨量計の目盛り",
  intro: [
    "山の中の雨量観測所。一晩かけて、雨量計の値を読み取る。",
    "今夜は、晴れの予報だ。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 6] },
  fog: { color: [0.04, 0.04, 0.05], density: 0.012 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.3 },
        { type: "subtitle", text: "山の雨量観測所。今夜は、晴れの予報。", duration: 5 },
        { type: "objective", text: "雨量計の値を、記録する" },
      ],
    },
    {
      id: "g1",
      when: { type: "interact", target: "gauge", label: "値を読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "０．０mm。転倒ますは、０回。……なのに、屋外から、カタン、カタンと、音。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "tip",
      when: { type: "time", at: 40 },
      actions: [
        { type: "sound", sound: "drip", at: { node: "bucket" }, volume: 0.6 },
        { type: "subtitle", text: "カタン。屋外の転倒ますが、ひとりでに、傾いた。", duration: 4 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "chart",
      when: { type: "interact", target: "chart", label: "記録紙を見る", maxDistance: 3 },
      requires: ["g1"],
      actions: [
        { type: "subtitle", text: "０時から、細い線が、ひたすら右に、上がっている。降っていないはずの雨の線。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "tip2",
      when: { type: "time", at: 85 },
      actions: [
        { type: "sound", sound: "drip", at: { node: "bucket" }, volume: 0.8 },
        { type: "sound", sound: "drip", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カタン、カタン。音が、鼓動より、少しだけ、速い。", duration: 5 },
        { type: "heartbeat", bpm: 92 },
      ],
    },
    {
      id: "hiker",
      when: { type: "time", at: 120 },
      actions: [
        { type: "visible", target: "hiker", visible: true },
        { type: "lights", group: "field", on: true },
        { type: "subtitle", text: "観測場の端に、雨具を着た人が立っている。濡れて、こちらを見ている。", duration: 5 },
        { type: "heartbeat", bpm: 100 },
      ],
    },
    {
      id: "hiker-gone",
      when: { type: "lookAway", target: "hiker", minAngleDeg: 65 },
      requires: ["hiker"],
      actions: [
        { type: "visible", target: "hiker", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "g2",
      when: { type: "interact", target: "gauge", label: "値を読む", maxDistance: 3 },
      requires: ["g1"],
      actions: [
        { type: "subtitle", text: "３２．８mm。……読んだ、その瞬間、窓の外が、ざあ、と、白くなった。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "dark",
      when: { type: "time", at: 160 },
      actions: [
        { type: "lights", group: "hut", on: false },
        { type: "sound", sound: "rumble", at: "player", volume: 0.8 },
        { type: "sound", sound: "drip", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.02, duration: 2 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "屋根を叩く、雨の音。灯りが、消えた。", duration: 5 },
        { type: "heartbeat", bpm: 115 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "dark", delay: 5 },
      actions: [
        { type: "lights", group: "hut", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "door", door: "hut-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "hut-door" }, volume: 0.8 },
        { type: "visible", target: "dripper", visible: true },
        { type: "subtitle", text: "戸が閉まった。記録計の前に、全身が濡れた人が、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 128 },
        { type: "objective", text: "記録紙を確認する" },
      ],
    },
    {
      id: "record",
      when: { type: "interact", target: "chart", label: "記録紙を確認する", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "move", target: "dripper", to: [-1.0, 0, 3.5], duration: 0.8 },
        { type: "sound", sound: "drip", at: "behind", volume: 1.0 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "記録紙に、あなたの字で、「異常あり」。……そのすぐ後ろで、水が、滴る。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["record", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "dripper", to: [-1.0, 0, 3.5], duration: 1.5 },
        { type: "sound", sound: "drip", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "dripper", maxAngleDeg: 25, maxDistance: 12 },
      requiresAny: ["record", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dripper" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "dripper" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "雨量計の目盛り",
          text: "翌朝、観測所の雨量計は、「六時間降水量　三二・八ミリ」と記録していた。\n晴天だった気象庁のデータには、記録はない。小屋の床だけが、水浸しだった。",
        },
      ],
    })),
  ],
};
