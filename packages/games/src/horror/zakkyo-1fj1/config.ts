import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「テナント一覧」の演出データ。
 * 廊下灯 group corr、案内板 board0〜3（切り替え）、非常階段の看板 stair-sign（interact）と扉 stair-door、人影 tenant / stairman。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "zakkyo-1fj1",
  title: "テナント一覧",
  intro: [
    "古い雑居ビルの四階。貸事務所の内見の帰り、エレベーターが止まった。",
    "非常階段で、一階まで降りるしかない。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.016 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.3 },
        { type: "subtitle", text: "四階の貸事務所の内見の帰り、エレベーターが止まった。階段で降りる。", duration: 5 },
        { type: "objective", text: "非常階段で一階まで降りる" },
      ],
    },
    {
      id: "board-look",
      when: { type: "look", target: "board0", maxAngleDeg: 35, maxDistance: 5 },
      actions: [
        { type: "subtitle", text: "案内板。四階建て。……のはず。", duration: 5 },
      ],
    },
    {
      id: "stair1",
      when: { type: "interact", target: "stair-sign", label: "非常階段に出る", maxDistance: 3 },
      unless: ["stair2"],
      actions: [
        { type: "door", door: "stair-door", state: "unlock" },
        { type: "door", door: "stair-door", state: "open" },
        { type: "sound", sound: "creak", at: { node: "stair-door" }, volume: 0.5 },
        { type: "subtitle", text: "階段を降りて、廊下に出る。案内板が、変わっている。五階が、増えた。", duration: 5 },
        { type: "visible", target: "board0", visible: false },
        { type: "visible", target: "board1", visible: true },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "stair2",
      when: { type: "interact", target: "stair-sign", label: "非常階段に出る", maxDistance: 3 },
      requires: ["stair1"],
      unless: ["stair3"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "stair-door" }, volume: 0.5 },
        { type: "subtitle", text: "降りた。……六階。案内板の店名は、すべて「？？」。", duration: 5 },
        { type: "visible", target: "board1", visible: false },
        { type: "visible", target: "board2", visible: true },
        { type: "heartbeat", bpm: 92 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "auto1",
      when: { type: "time", at: 60 },
      unless: ["stair1"],
      actions: [
        { type: "subtitle", text: "エレベーターの階数表示が、勝手に「5」「6」「7」と、上がっていく。", duration: 5 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "tenant-on",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tenant", visible: true },
        { type: "sound", sound: "step", at: { node: "tenant" }, volume: 0.4 },
        { type: "subtitle", text: "廊下の途中に、人が立っている。このビルには、もう、テナントはいないはず。", duration: 5 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "tenant-gone",
      when: { type: "lookAway", target: "tenant", minAngleDeg: 65 },
      requires: ["tenant-on"],
      actions: [
        { type: "visible", target: "tenant", visible: false },
        { type: "sound", sound: "knock", at: "behind", volume: 0.7 },
      ],
    },
    {
      id: "stair3",
      when: { type: "time", at: 160 },
      actions: [
        { type: "visible", target: "board1", visible: false },
        { type: "visible", target: "board2", visible: false },
        { type: "visible", target: "board3", visible: true },
        { type: "lights", group: "corr", on: false },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "案内板が「13F あなた」に変わった。蛍光灯が落ちる。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 116 },
        { type: "objective", text: "非常階段の扉を開ける" },
      ],
    },
    {
      id: "stair-final",
      when: { type: "interact", target: "stair-sign", label: "非常階段に出る", maxDistance: 3 },
      requires: ["stair3"],
      unless: SCARES,
      actions: [
        { type: "door", door: "stair-door", state: "unlock" },
        { type: "door", door: "stair-door", state: "open" },
        { type: "visible", target: "stairman", visible: true },
        { type: "face", target: "stairman" },
        { type: "sound", sound: "creak", at: { node: "stair-door" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "扉を開けた。階段の踊り場に、誰かが、背を向けて、降りてくるのを待っている。", duration: 5 },
      ],
    },
    {
      id: "stair-auto",
      when: { type: "after", trigger: "stair3", delay: 30 },
      unless: ["stair-final", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "stair-door", state: "unlock" },
        { type: "door", door: "stair-door", state: "open" },
        { type: "visible", target: "stairman", visible: true },
        { type: "face", target: "stairman" },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "非常階段の扉が、ひとりでに開いた。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "stairman", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["stair-final", "stair-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stairman" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "stairman" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "テナント一覧",
          text: "翌朝、ビルの管理人は言った。このビルは、四階建てだ、と。\n非常階段の踊り場には、十三階分の靴跡が、残っていた。",
        },
      ],
    })),
  ],
};
