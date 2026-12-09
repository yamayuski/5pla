import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コンテナヤード」の演出データ。
 * ヤード照明 group yard、クレーン警告灯 group beacon、最後の灯り group last、番号看板 cn1〜5（interact）、人影 w1〜w3 / boss。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "container-t5ug",
  title: "コンテナヤード",
  intro: [
    "港のコンテナヤード。夜間巡回で、コンテナの施錠と番号を確認して回る。",
    "積み上がったコンテナが、夜空を、切り取っている。",
  ],
  spawn: { position: [0, 1.6, 0.5], lookAt: [0, 1.4, 12] },
  fog: { color: [0.03, 0.04, 0.04], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.3 },
        { type: "subtitle", text: "港の夜間巡回。コンテナの番号と施錠を、順に確認する。", duration: 5 },
        { type: "objective", text: "コンテナの番号を、順に確認する" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "cn1", label: "番号を確認する", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "204815-3。台帳どおり。……中から、金属を、爪で擦る音。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "cn2", label: "番号を確認する", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "204815-4。……さっきの番号と、一桁しか違わない。のに、前の番号の方が、思い出せない。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "w1",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "w1", visible: true },
        { type: "subtitle", text: "通路の先に、作業員が立っている。反射ベストが、暗闇で、白く、浮いている。", duration: 5 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "w1-gone",
      when: { type: "lookAway", target: "w1", minAngleDeg: 65 },
      requires: ["w1"],
      actions: [
        { type: "visible", target: "w1", visible: false },
        { type: "visible", target: "w2", visible: true },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "コンテナの扉が、ひとつ、内側から、叩かれた。", duration: 5 },
      ],
    },
    {
      id: "c3",
      when: { type: "interact", target: "cn3", label: "番号を確認する", maxDistance: 3 },
      requires: ["c2"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "subtitle", text: "204815-5。番号の書体が、手書きに、変わっている。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "c4",
      when: { type: "interact", target: "cn4", label: "番号を確認する", maxDistance: 3 },
      requires: ["c3"],
      actions: [
        { type: "sound", sound: "thud", at: "player", volume: 0.3 },
        { type: "lights", group: "yard", on: false },
        { type: "lights", group: "beacon", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "204815-6。クレーンの警告灯が回り出した。ヤードの照明が、全部、落ちた。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "最後の一基を確かめる" },
      ],
    },
    {
      id: "auto-dark",
      when: { type: "time", at: 140 },
      unless: ["c4"],
      actions: [
        { type: "lights", group: "yard", on: false },
        { type: "lights", group: "beacon", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "クレーンが、勝手に、動き出した。ヤードの照明が、落ちる。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 110 },
      ],
    },
    {
      id: "c5",
      when: { type: "interact", target: "cn5", label: "番号を確認する", maxDistance: 3 },
      requiresAny: ["c4", "auto-dark"],
      unless: SCARES,
      actions: [
        { type: "lights", group: "last", on: true },
        { type: "visible", target: "boss", visible: true },
        { type: "face", target: "boss" },
        { type: "sound", sound: "whisper", at: { node: "boss" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "最後の一基。番号は、あなたの生年月日。扉の前に、現場監督のような人が、立っている。", duration: 5 },
      ],
    },
    {
      id: "c5-auto",
      when: { type: "time", at: 205 },
      unless: ["c5", "scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "last", on: true },
        { type: "visible", target: "boss", visible: true },
        { type: "face", target: "boss" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "最後のコンテナの前に灯りが点いた。誰かが、立っている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "boss", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["c5", "c5-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "boss" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "boss" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コンテナヤード",
          text: "翌朝、荷役の記録には、あなたの生年月日の番号の、コンテナが、一基、積まれていた。\n積み荷は、「人」。重量は、あなたの体重と、同じだった。",
        },
      ],
    })),
  ],
};
