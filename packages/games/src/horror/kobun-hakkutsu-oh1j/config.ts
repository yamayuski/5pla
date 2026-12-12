import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「古墳の発掘トレンチ」の演出データ。
 * interact 連鎖、zone 発火、人影 shisha / shisha2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kobun-hakkutsu-oh1j",
  title: "古墳の発掘トレンチ",
  intro: [
    "夜の発掘現場。",
    "風に、ブルーシートが、鳴る。",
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
        { type: "subtitle", text: "夜の古墳の発掘現場。仮設テントから、見回りに出る。", duration: 5 },
        { type: "objective", text: "石室の蓋を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "gaigi", label: "石室の蓋を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "gaigi" }, volume: 0.6 },
        { type: "subtitle", text: "石室の蓋が、昨日より、指一本分、ずれている。隙間から、冷たい風。", duration: 5 },
        { type: "objective", text: "出土品の箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hako5", label: "出土品の箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "hako5" }, volume: 0.6 },
        { type: "subtitle", text: "出土品の箱の勾玉が、減っている。数えたら、一つだけ、足りない。", duration: 5 },
        { type: "objective", text: "測量ポールを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "pole", label: "測量ポールを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "pole" }, volume: 0.6 },
        { type: "subtitle", text: "測量ポールの影が、石室に向かって伸びる。光の向きとは、逆に。", duration: 5 },
        { type: "objective", text: "土嚢を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "donou", label: "土嚢を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "donou" }, volume: 0.6 },
        { type: "subtitle", text: "土嚢が、崩れている。崩れた土に、爪の跡が、内側から、外へ。", duration: 5 },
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
        { type: "subtitle", text: "土の中から、こつ、こつ、と、石を叩く音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "shisha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "トレンチの底に、白い布を纏った人影。蓋の隙間に、手を差し入れ、中から、何かを引き戻そうとしている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "shisha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "shisha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shisha2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "石室の蓋が、轟音とともに弾け飛ぶ。無数の白い手が、トレンチの縁を、掴む。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shisha2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shisha2", visible: false },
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
        { type: "lights", group: "kh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "トレンチの梯子が、外される。縁の向こうに、足音が、ぐるりと回る。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shisha2", visible: true },
        { type: "move", target: "shisha2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shisha2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shisha2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shisha2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "古墳の発掘トレンチ",
          text: "「返してくれ」\n翌朝、調査員は、石室の蓋の下から、新しい副葬品を、見つけた。あなたの腕時計だった。",
        },
      ],
    })),
  ],
};
