import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「廃業した映画館の看板描き」の演出データ。
 * interact 連鎖、zone 発火、人影 gaku / gaku2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaishakujo-bon-fofn",
  title: "廃業した映画館の看板描き",
  intro: [
    "廃業する映画館。",
    "遠くで、フィルムの回る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.0] },
  fog: { color: [0.05, 0.05, 0.045], density: 0.03 },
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
        { type: "subtitle", text: "廃業する映画館。看板を、片付ける。", duration: 5 },
        { type: "objective", text: "手描き看板を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kanban", label: "手描き看板を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "kanban" }, volume: 0.6 },
        { type: "subtitle", text: "看板の最後の上映作。題名は、あなたが生まれた日の日付。「あなたの人生　近日」。", duration: 5 },
        { type: "objective", text: "ポスター棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "poster", label: "ポスター棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "poster" }, volume: 0.6 },
        { type: "subtitle", text: "ポスターの出演者が、全て、あなたの顔。公開日は、明日。", duration: 5 },
        { type: "objective", text: "売店カウンターを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "baiten", label: "売店カウンターを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "baiten" }, volume: 0.6 },
        { type: "subtitle", text: "売店のポップコーンが、まだ、温かい。誰かが、作ったばかり。", duration: 5 },
        { type: "objective", text: "映写室の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "eishashitsu", label: "映写室の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "eishashitsu" }, volume: 0.6 },
        { type: "subtitle", text: "映写室の扉の隙間から、光と、フィルムの音。無人のはず。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "映写室から、フィルムの回る音。観客のざわめき。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gaku", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ロビーの座席に、一人の観客。スクリーンのない壁を、じっと、見つめている。笑って、泣いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gaku", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gaku", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gaku2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "映写室から、映写機の光が、突然、あなたを、照らす。スクリーンの中の、あなたの影が、立ち上がる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gaku2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gaku2", visible: false },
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
        { type: "lights", group: "ka2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "映写機の音が、止まる。劇場の扉が、ゆっくり、開く。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ka2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gaku2", visible: true },
        { type: "move", target: "gaku2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gaku2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gaku2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gaku2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "廃業した映画館の看板描き",
          text: "「上映を、はじめます」\n翌朝、廃業した映画館に、新しい看板。「近日公開　あなたの最期」。主演の欄には、あなたの名前があった。",
        },
      ],
    })),
  ],
};
