import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コインシャワーの三番」の演出データ。
 * コイン投入機 coin の interact、個室 stall-3 の look、人影 silhouette / driver、出口 exit-door、霧。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "coin-shower-sw3e",
  title: "コインシャワーの三番",
  intro: [
    "深夜のトラックステーション。",
    "コインシャワーで、疲れを流す。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 8] },
  fog: { color: [0.07, 0.08, 0.08], density: 0.014 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.4 },
        { type: "subtitle", text: "深夜のトラックステーション。長距離運転の疲れを、コインシャワーで流す。", duration: 5 },
        { type: "objective", text: "コインを入れる" },
      ],
    },
    {
      id: "coin",
      when: { type: "interact", target: "coin", label: "コインを入れる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "coin" }, volume: 0.5 },
        { type: "sound", sound: "drip", at: { node: "stall-3" }, volume: 0.8 },
        { type: "subtitle", text: "ガチャン。……一番の札が空きのまま、三番のシャワーが勝手に流れ始めた。", duration: 5 },
        { type: "objective", text: "三番を確かめる" },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "s3",
      when: { type: "look", target: "stall-3", maxAngleDeg: 30, maxDistance: 8 },
      requires: ["coin"],
      actions: [
        { type: "visible", target: "silhouette", visible: true },
        { type: "subtitle", text: "三番の曇りガラスに、人影。うつむいて、動かない。", duration: 5 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "s3-gone",
      when: { type: "lookAway", target: "silhouette", minAngleDeg: 70 },
      requires: ["s3"],
      actions: [
        { type: "visible", target: "silhouette", visible: false },
        { type: "sound", sound: "drip", at: "behind", volume: 0.6 },
        { type: "subtitle", text: "お湯の音が、背後に回り込んだ。", duration: 5 },
      ],
    },
    {
      id: "d1",
      when: { type: "time", at: 105 },
      actions: [
        { type: "visible", target: "driver", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "個室の前に、タオルを巻いた男。髪から、滴が、止まらず落ちている。", duration: 4 },
        { type: "heartbeat", bpm: 96 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "driver", minAngleDeg: 70 },
      requires: ["d1"],
      actions: [
        { type: "visible", target: "driver", visible: false },
        { type: "sound", sound: "knock", at: { node: "stall-1" }, volume: 0.7 },
        { type: "subtitle", text: "一番の戸を、内側から叩く音。", duration: 5 },
      ],
    },
    {
      id: "fog",
      when: { type: "time", at: 135 },
      actions: [
        { type: "fog", density: 0.05, duration: 6 },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "蒸気が、足元から立ち昇る。", duration: 5 },
        { type: "heartbeat", bpm: 102 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "lights", group: "shower", on: false },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "三つの個室の水音が、一斉に、止んだ。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "shower", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "driver", visible: true },
        { type: "move", target: "driver", to: [0, 0, 4], duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "driver", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "driver" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コインシャワーの三番",
          text: "「お湯、止まらないんだ」\n翌朝、シャワー室の三番だけ、床が濡れていた。\n使用履歴は、十年前から、毎晩、一人ぶんだけ続いていた。",
        },
      ],
    })),
  ],
};
