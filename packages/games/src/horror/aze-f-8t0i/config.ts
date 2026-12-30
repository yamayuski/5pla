import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「あぜ道では立ち止まるな」の演出データ。
 * interact 連鎖、zone 発火、人影 az-hito / az-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "aze-f-8t0i",
  title: "あぜ道では立ち止まるな",
  intro: [
    "夜明け前の水田。",
    "蛙の声、遠い用水の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.5] },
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
        { type: "subtitle", text: "夜明け前の水見回り。懐中電灯だけを頼りに、あぜ道を歩き出す。", duration: 5 },
        { type: "objective", text: "水門を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "suimon", label: "水門を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "suimon" }, volume: 0.6 },
        { type: "subtitle", text: "水門の奥から、ごぼり、と、泡が上がる。", duration: 5 },
        { type: "objective", text: "案山子を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kakashi", label: "案山子を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "kakashi" }, volume: 0.6 },
        { type: "subtitle", text: "案山子の笠が、風もないのに、ずれる。", duration: 5 },
        { type: "objective", text: "軽トラを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "keitora", label: "軽トラを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "keitora" }, volume: 0.6 },
        { type: "subtitle", text: "軽トラのクラクションが、一度だけ、鳴る。", duration: 5 },
        { type: "objective", text: "排水桝を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "yuusen", label: "排水桝を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "yuusen" }, volume: 0.6 },
        { type: "subtitle", text: "排水桝の蓋が、がたん、と、持ち上がる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "足を止めた瞬間、背後で、もうひとつの足音だけが、歩き続ける。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "az-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "あぜ道の先。笠をかぶった人影が、泥に腰まで浸かって、あなたの足が止まるのだけを、待っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "az-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "az-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "az-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "水面が盛り上がり、泥まみれの人影が、這い上がって、あなたの足首を、強く握る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "az-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "az-hito2", visible: false },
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
        { type: "lights", group: "az", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "来た道が、水に沈む。あぜ道が、一本しか、残らない。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "az", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "az-hito2", visible: true },
        { type: "move", target: "az-hito2", to: [0.0, 0.0, 5.8500000000000005], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "az-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "az-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "az-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "あぜ道では立ち止まるな",
          text: "「お疲れさま、ずっと、歩いてたね」\n翌朝、あぜ道の途中に、泥だらけの靴が、一足、揃えてある。",
        },
      ],
    })),
  ],
};
