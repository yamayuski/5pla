import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「堰の水番」の演出データ。
 * interact 連鎖、zone 発火、人影 nagare-hito / nagare-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seki-mizuban-wp7o",
  title: "堰の水番",
  intro: [
    "豪雨の夜の管理小屋。",
    "遠くで、土砂の崩れる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5.5] },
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
        { type: "subtitle", text: "豪雨の夜。堰の水位を、監視する。", duration: 5 },
        { type: "objective", text: "操作レバーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "lever", label: "操作レバーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "lever" }, volume: 0.6 },
        { type: "subtitle", text: "水位計が、警戒水位を、超える。ゲートの前に、何かが、堰き止められている。", duration: 5 },
        { type: "objective", text: "水位計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suii2", label: "水位計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "suii2" }, volume: 0.6 },
        { type: "subtitle", text: "サイレンのスイッチが、勝手に、入る。音が、人の悲鳴に、聞こえる。", duration: 5 },
        { type: "objective", text: "警報サイレンを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "siren", label: "警報サイレンを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "siren" }, volume: 0.6 },
        { type: "subtitle", text: "操作レバーの握りが、濡れている。握り跡に、ぬるりと、細い指の跡。", duration: 5 },
        { type: "objective", text: "懐中電灯棚を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "dentou", label: "懐中電灯棚を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "dentou" }, volume: 0.6 },
        { type: "subtitle", text: "懐中電灯棚の電灯が、全て、点灯。全て、窓の外を、向いている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "濁流の音に、混じって、堰の鉄柵を、叩く音。ごん、ごん、と、一定の間隔で。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "nagare-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の堰に、引っかかった人影。流れに、髪を、なびかせたまま、ゆっくりと、こちらへ、這い上がる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "nagare-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "nagare-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "nagare-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓が、濁流と共に、砕ける。流れてきた無数の人影が、あなたの足を、掴んで、引き込む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "nagare-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "nagare-hito2", visible: false },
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
        { type: "lights", group: "sm2", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の電気が、落ちる。堰の水位が、窓まで、上がる。濁流の中から、手が、のびる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sm2", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "nagare-hito2", visible: true },
        { type: "move", target: "nagare-hito2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "nagare-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nagare-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "nagare-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "堰の水番",
          text: "「あけて」\n翌朝、水が引いた堰のゲートには、数十人分の、布切れが、引っかかっていた。",
        },
      ],
    })),
  ],
};
