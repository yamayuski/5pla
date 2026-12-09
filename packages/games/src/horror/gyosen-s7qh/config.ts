import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「漁船」の演出データ。
 * 船室灯 group cabin、機関室灯 group engine、ハッチ hatch、無線機 radio、人影 captain / crew。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gyosen-s7qh",
  title: "漁船",
  intro: [
    "夜の漁に出た、小さな漁船に同乗した。",
    "霧が出てきて、エンジンが、止まった。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.4, 6] },
  fog: { color: [0.04, 0.05, 0.06], density: 0.02 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.4 },
        { type: "subtitle", text: "夜の漁の最中。エンジンが突然、止まった。船長は「見てくる」と言って、甲板に出た。", duration: 5 },
        { type: "objective", text: "船室で、船長が戻るのを待つ" },
      ],
    },
    {
      id: "radio",
      when: { type: "look", target: "radio", maxAngleDeg: 35, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "無線機は、雑音だけ。……雑音の中に、波の音とは違う、足音がある。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "horn",
      when: { type: "time", at: 45 },
      actions: [
        { type: "sound", sound: "bell", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "霧笛が、鳴った。三回。この船に、霧笛は、ついていない。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "knock",
      when: { type: "time", at: 85 },
      actions: [
        { type: "sound", sound: "knock", at: "player", volume: 0.7 },
        { type: "subtitle", text: "コン、コン。窓の外側から、叩く音。……いや、床下から。船底から。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "captain",
      when: { type: "time", at: 115 },
      actions: [
        { type: "visible", target: "captain", visible: true },
        { type: "subtitle", text: "窓の外に、船長が立っている。濡れた背中を向けたまま、動かない。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "captain-gone",
      when: { type: "lookAway", target: "captain", minAngleDeg: 65 },
      requires: ["captain"],
      actions: [
        { type: "visible", target: "captain", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "振り向くと、いなかった。床に、海水が、染み出している。", duration: 5 },
      ],
    },
    {
      id: "water",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "cabin", on: false },
        { type: "lights", group: "engine", on: true },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "sound", sound: "rumble", at: "player", volume: 0.7 },
        { type: "subtitle", text: "船が、大きく傾いた。船室の灯りが落ち、機関室から、赤い光が、漏れている。", duration: 5 },
        { type: "door", door: "hatch", state: "unlock" },
        { type: "door", door: "hatch", state: "open" },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 118 },
        { type: "objective", text: "機関室を確かめる" },
      ],
    },
    {
      id: "engine",
      when: { type: "zone", center: [0, 1.5, 7.5], radius: 2.6 },
      requires: ["water"],
      unless: SCARES,
      actions: [
        { type: "visible", target: "crew", visible: true },
        { type: "face", target: "crew" },
        { type: "sound", sound: "whisper", at: { node: "crew" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "機関室の奥に、びしょ濡れの船員が立っている。船は、この人数では、出ていない。", duration: 5 },
      ],
    },
    {
      id: "engine-auto",
      when: { type: "time", at: 205 },
      unless: ["engine", "scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "crew", visible: true },
        { type: "face", target: "crew" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "機関室の奥で、誰かが、こちらを向いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "crew", maxAngleDeg: 22, maxDistance: 14 },
      requiresAny: ["engine", "engine-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "crew" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "crew" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "漁船",
          text: "翌朝、漁船は、無人のまま、港の沖で漂流しているのが見つかった。\n船長の名は、五年前の遭難者名簿にあった。乗組員は、三人と記録されていた。",
        },
      ],
    })),
  ],
};
