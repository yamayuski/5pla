import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「堆積」の演出データ。
 * 部屋の灯り group room、仏壇の灯り group altar、荷物の山 pile1〜3（interact）、人影 peek / ghost。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gomi-oz1s",
  title: "堆積",
  intro: [
    "亡くなった祖母の家。遺品整理に来たが、荷物が天井まで積み上がっている。",
    "人ひとりが通れるだけの獣道を、奥へ。",
  ],
  spawn: { position: [0, 1.6, 0.8], lookAt: [0, 1.5, 12] },
  fog: { color: [0.04, 0.03, 0.02], density: 0.03 },
  ambient: { intensity: 0.14, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.25 },
        { type: "subtitle", text: "祖母の家。住人はもう、いない。荷物をかきわけて、仏間へ行く。", duration: 5 },
        { type: "objective", text: "獣道を進み、奥の仏間の様子を見る" },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "pile1-hint", label: "山を掘る", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.5 },
        { type: "subtitle", text: "古い写真が埋まっている。全員の顔の部分が、爪でひっかかれている。", duration: 5 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "peek-on",
      when: { type: "time", at: 60 },
      actions: [
        { type: "visible", target: "peek", visible: true },
        { type: "sound", sound: "giggle", at: { node: "peek" }, volume: 0.3 },
        { type: "subtitle", text: "荷物の山の隙間から、誰かがこちらを覗いている。……目だけが、白い。", duration: 5 },
        { type: "heartbeat", bpm: 82 },
      ],
    },
    {
      id: "peek-gone",
      when: { type: "lookAway", target: "peek", minAngleDeg: 65 },
      requires: ["peek-on"],
      actions: [
        { type: "visible", target: "peek", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.7 },
        { type: "subtitle", text: "背後で、荷物の崩れる音。", duration: 5 },
      ],
    },
    {
      id: "p2",
      when: { type: "interact", target: "pile2-hint", label: "山を掘る", maxDistance: 3 },
      requires: ["p1"],
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.5 },
        { type: "subtitle", text: "携帯電話。画面に、不在着信が百件。すべて、同じ番号。「自分の」番号だ。", duration: 5 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "collapse",
      when: { type: "time", at: 130 },
      actions: [
        { type: "shake", intensity: 0.05, duration: 2 },
        { type: "sound", sound: "thud", at: "behind", volume: 0.9 },
        { type: "subtitle", text: "背後の荷物の山が、崩れた。来た道が、埋まった。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "lights", group: "room", on: false },
        { type: "heartbeat", bpm: 110 },
        { type: "objective", text: "奥の仏間へ進むしかない" },
      ],
    },
    {
      id: "p3",
      when: { type: "interact", target: "pile3-hint", label: "山を掘る", maxDistance: 3 },
      requires: ["collapse"],
      actions: [
        { type: "sound", sound: "rattle", at: "player", volume: 0.6 },
        { type: "subtitle", text: "積み重なった遺影の奥に、白い手がある。……手は、動いている。", duration: 5 },
        { type: "heartbeat", bpm: 125 },
      ],
    },
    {
      id: "altar-on",
      when: { type: "time", at: 190 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "lights", group: "altar", on: true },
        { type: "visible", target: "ghost", visible: true },
        { type: "sound", sound: "creak", at: { node: "butsudan" }, volume: 0.7 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "仏間に、火が灯った。座布団の上に、背を向けた人が、座っている。", duration: 5 },
        { type: "face", target: "ghost" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ghost", maxAngleDeg: 24, maxDistance: 18 },
      requiresAny: ["altar-on"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ghost" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ghost" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "堆積",
          text: "遺品整理の業者が最後に見つけたのは、仏間の、積まれた荷物の一番下の座布団だった。\n座布団は、まだ、温かかった。",
        },
      ],
    })),
  ],
};
