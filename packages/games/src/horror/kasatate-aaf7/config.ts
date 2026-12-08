import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「傘立ての十三番」の演出データ。
 * 照明 group lobby/corr/meet、傘立て stand、人影 g1〜3 / host、扉 hall-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kasatate-aaf7",
  title: "傘立ての十三番",
  intro: [
    "雨の夜、町内会の集会に遅れてしまった。",
    "傘は、傘立てに預ける決まりだ。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 6] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "rumble", at: "player", volume: 0.2 },
        { type: "subtitle", text: "雨音。町内会の集会に、遅れて着いた。", duration: 5 },
        { type: "objective", text: "傘を預けて集会室へ向かう" },
      ],
    },
    {
      id: "stand",
      when: { type: "interact", target: "stand", label: "傘を預ける", maxDistance: 3 },
      actions: [
        { type: "sound", sound: "rattle", at: { node: "stand" }, volume: 0.5 },
        { type: "subtitle", text: "札は十三番。……もう、ビニール傘が一本、刺さっている。あなたのと、同じ柄。", duration: 5 },
        { type: "heartbeat", bpm: 72 },
      ],
    },
    {
      id: "stand2",
      when: { type: "interact", target: "notice", label: "掲示を読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "『傘は一本ずつ。一本多い方は、お帰りください』。", duration: 5 },
      ],
    },
    {
      id: "corr",
      when: { type: "zone", center: [0, 1.5, 9], radius: 2.5 },
      actions: [
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "廊下に濡れた足跡。集会室へ向かって、一人分。……全部、素足だ。", duration: 5 },
        { type: "heartbeat", bpm: 84 },
      ],
    },
    {
      id: "knock",
      when: { type: "time", at: 95 },
      actions: [
        { type: "sound", sound: "knock", at: { node: "hall-door" }, volume: 0.5 },
        { type: "subtitle", text: "扉の向こうから、拍手の音。", duration: 3 },
      ],
    },
    {
      id: "open",
      when: { type: "time", at: 125 },
      actions: [
        { type: "door", door: "hall-door", state: "unlock" },
        { type: "door", door: "hall-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "hall-door" }, volume: 0.6 },
        { type: "lights", group: "meet", on: true },
        { type: "visible", target: "g1", visible: true },
        { type: "visible", target: "g2", visible: true },
        { type: "visible", target: "g3", visible: true },
        { type: "subtitle", text: "扉が開いた。席に、三人。全員、背を向けて、傘を膝に置いている。", duration: 5 },
        { type: "heartbeat", bpm: 98 },
        { type: "objective", text: "集会室へ入る" },
      ],
    },
    {
      id: "g-gone",
      when: { type: "lookAway", target: "g1", minAngleDeg: 75 },
      requires: ["open"],
      actions: [
        { type: "visible", target: "g1", visible: false },
        { type: "visible", target: "g2", visible: false },
        { type: "sound", sound: "rattle", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "見ていない間に、二つの席が空いた。", duration: 4 },
        { type: "heartbeat", bpm: 105 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 185 },
      actions: [
        { type: "door", door: "hall-door", state: "close" },
        { type: "sound", sound: "slam", at: { node: "hall-door" }, volume: 0.8 },
        { type: "lights", group: "corr", on: false },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "drone", level: 0.25 },
        { type: "subtitle", text: "後ろの扉が閉まった。廊下の灯りが消えた。", duration: 4 },
        { type: "heartbeat", bpm: 115 },
      ],
    },
    {
      id: "host-show",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "visible", target: "host", visible: true },
        { type: "visible", target: "g1", visible: true },
        { type: "visible", target: "g2", visible: true },
        { type: "subtitle", text: "壇上の司会が、こちらを向いて、手を差し出している。「十三番の傘を」。", duration: 5 },
        { type: "heartbeat", bpm: 128 },
      ],
    },
    {
      id: "give",
      when: { type: "interact", target: "stand", label: "傘を差し出す", maxDistance: 3 },
      requires: ["host-show"],
      unless: SCARES,
      actions: [
        { type: "sound", sound: "rattle", at: { node: "stand" }, volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "傘を持った手を、強く、引かれた。", duration: 5 },
      ],
    },
    {
      id: "auto-give",
      when: { type: "after", trigger: "host-show", delay: 34 },
      unless: ["give", "scare-hit", "scare-timeout"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.9 },
        { type: "heartbeat", bpm: 142 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "host", maxAngleDeg: 25, maxDistance: 14 },
      requiresAny: ["give", "auto-give"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "host" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "host" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "傘立ての十三番",
          text: "翌朝、公民館の傘立てには、傘が十三本と、水たまりが一つ、残されていた。\n札の十三番には、濡れた手形が一つ、押されていた。",
        },
      ],
    })),
  ],
};
