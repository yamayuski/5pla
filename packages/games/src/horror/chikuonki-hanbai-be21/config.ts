import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「レコード盤の溝」の演出データ。
 * interact 連鎖、zone 発火、人影 kyaku7 / kyaku8、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "chikuonki-hanbai-be21",
  title: "レコード盤の溝",
  intro: [
    "閉店後の喫茶店。",
    "針音が、続く。",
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
        { type: "subtitle", text: "閉店後の喫茶店。レコードの再生を、確認する。", duration: 5 },
        { type: "objective", text: "プレーヤーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "player2", label: "プレーヤーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "player2" }, volume: 0.6 },
        { type: "subtitle", text: "針を落とす。流れたのは、数秒前の、自分の呼吸と、足音。", duration: 5 },
        { type: "objective", text: "レコード棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "rack2", label: "レコード棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "rack2" }, volume: 0.6 },
        { type: "subtitle", text: "レコード棚の盤。ジャケットが全て、この店の写真。写っている客が、一人ずつ、増えている。", duration: 5 },
        { type: "objective", text: "スピーカーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "speaker", label: "スピーカーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "speaker" }, volume: 0.6 },
        { type: "subtitle", text: "スピーカーから、背後の物音。次に再生されるのは、次の一歩。", duration: 5 },
        { type: "objective", text: "カウンターを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "counter3", label: "カウンターを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "counter3" }, volume: 0.6 },
        { type: "subtitle", text: "カウンターの冷めたコーヒー。カップの縁に、口紅の跡。ちょうど、今、付いた。", duration: 5 },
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
        { type: "subtitle", text: "レコードが、ぷつ、ぷつ、と、針音を立てる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kyaku7", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "カウンターの端に、背の高い客。コーヒーを、啜る音が、スピーカーから、遅れて、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kyaku7", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kyaku7", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kyaku8", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのスピーカーから、あなたの悲鳴の再生が、爆音で、流れる。客が、振り返る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kyaku8", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kyaku8", visible: false },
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
        { type: "lights", group: "cs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "針が、溝の最後まで来る。曲の終わりの無音が、店中に満ち、扉が、閉まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "cs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kyaku8", visible: true },
        { type: "move", target: "kyaku8", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kyaku8", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku8" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kyaku8" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "レコード盤の溝",
          text: "「おかわり、いかが」\n翌朝、レコードに、新しい一曲。録音されたのは、あなたの、最期の呼吸だった。",
        },
      ],
    })),
  ],
};
