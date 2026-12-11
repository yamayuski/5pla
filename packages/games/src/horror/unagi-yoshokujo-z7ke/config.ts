import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「うなぎ養殖場の水音」の演出データ。
 * interact 連鎖、zone 発火、人影 ikebito / ikebito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "unagi-yoshokujo-z7ke",
  title: "うなぎ養殖場の水音",
  intro: [
    "夜の養殖ハウス。",
    "遠くで、水の跳ねる音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "夜の養殖ハウス。池の水温を、確認する。", duration: 5 },
        { type: "objective", text: "養殖池を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "ike3", label: "養殖池を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "ike3" }, volume: 0.6 },
        { type: "subtitle", text: "水温計が、二十八度を指したまま、止まる。池の底に、白い顔のようなものが、揺れている。", duration: 5 },
        { type: "objective", text: "水温計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "suion", label: "水温計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suion" }, volume: 0.6 },
        { type: "subtitle", text: "池の波紋が、一定の間隔で、足元に届く。あなたの歩幅と、同じ間隔で。", duration: 5 },
        { type: "objective", text: "餌の袋を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "esa", label: "餌の袋を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "esa" }, volume: 0.6 },
        { type: "subtitle", text: "餌の袋が、空になっている。袋の底に、髪の毛が、貼りついている。", duration: 5 },
        { type: "objective", text: "ポンプを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "pump", label: "ポンプを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "pump" }, volume: 0.6 },
        { type: "subtitle", text: "ポンプが止まる。静寂の中、池の底から、息を吐くような、泡の音。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "池の水面が、ざわりと、揺れる。魚の跳ねる音とは、違う、重い音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ikebito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "池のふちに、ずぶ濡れの人影。水面を見つめて、しゃがんでいる。足元の水たまりは、あなたの方へ、伸びている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ikebito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ikebito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ikebito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全ての池から、黒く細長いものが、無数に跳ね上がる。足首を、ぬるりと、何かが、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ikebito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ikebito2", visible: false },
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
        { type: "lights", group: "ug", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ハウスの出入口に、水が、じわじわと、満ちてくる。足首まで。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ug", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ikebito2", visible: true },
        { type: "move", target: "ikebito2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ikebito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ikebito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ikebito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "うなぎ養殖場の水音",
          text: "「ぬるぬる」\n翌朝、池の中に、見慣れない一匹が、いた。長い、長い、あなたの髪に、そっくりだった。",
        },
      ],
    })),
  ],
};
