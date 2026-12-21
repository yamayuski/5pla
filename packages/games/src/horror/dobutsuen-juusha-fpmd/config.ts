import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「獣舎の飼育日誌」の演出データ。
 * 檻 cage → feeder → diary → trough の interact 連鎖、zone 発火の閉鎖音、人影 keeper / beast、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "dobutsuen-juusha-fpmd",
  title: "獣舎の飼育日誌",
  intro: [
    "閉園後の動物園。",
    "遠くで、獣の寝息。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 7] },
  fog: { color: [0.05, 0.05, 0.04], density: 0.02 },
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
        { type: "subtitle", text: "閉園後の獣舎。巡回の鍵を持って、一周する。", duration: 5 },
        { type: "objective", text: "檻を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "cage", label: "檻を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "cage" }, volume: 0.6 },
        { type: "subtitle", text: "檻の中に、寝藁が、新しい。獣の匂い。名札には、あなたの、名前。", duration: 5 },
        { type: "objective", text: "給餌台を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "feeder", label: "給餌台を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "feeder" }, volume: 0.6 },
        { type: "subtitle", text: "給餌台の肉の重さが、毎晩、同じ。今夜の分は、人ひとり分。", duration: 5 },
        { type: "objective", text: "飼育日誌を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "diary", label: "飼育日誌を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "diary" }, volume: 0.6 },
        { type: "subtitle", text: "日誌の最終行。「今夜も落ち着いている。巡回者が来るまでは」。", duration: 5 },
        { type: "objective", text: "水槽を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "trough", label: "水槽を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "trough" }, volume: 0.6 },
        { type: "subtitle", text: "水槽の水面に、背後の、大きな影が、映っている。振り向くと、いない。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "遠くの檻が、順に、閉まる音。鍵は、あなたが、持っているはず。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "keeper", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "飼育員の制服。給餌台の脇で、動かない。バケツの中身は、見えない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "keeper", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "keeper", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "beast", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "檻の闇から、四つ足の影。鉄格子を、すり抜けて、近づく。目だけが、あなたの高さ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "beast", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "beast", visible: false },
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
        { type: "lights", group: "zoo", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "獣の低い唸りが、通路に、満ちる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "zoo", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "beast", visible: true },
        { type: "move", target: "beast", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "beast", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "beast" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "beast" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "獣舎の飼育日誌",
          text: "「飼育日誌　補記」\n翌朝の日誌に、新しい行が加わった。「昨夜、新入り一頭。よく食べた」。檻の名札は、あなたの名前のままだった。",
        },
      ],
    })),
  ],
};
