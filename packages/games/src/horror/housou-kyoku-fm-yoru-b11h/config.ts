import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「コミュニティFMの深夜放送」の演出データ。
 * interact 連鎖、zone 発火、人影 guest / guest2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "housou-kyoku-fm-yoru-b11h",
  title: "コミュニティFMの深夜放送",
  intro: [
    "深夜のコミュニティFM局。",
    "遠くで、機材の唸り。",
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
        { type: "subtitle", text: "深夜のコミュニティFM。生放送を、一人で回す。", duration: 5 },
        { type: "objective", text: "ミキサーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mixer", label: "ミキサーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mixer" }, volume: 0.6 },
        { type: "subtitle", text: "リクエストのハガキが、全て、同じ曲名。「あなたの声」。ペンネームは、全部、あなた。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mic", label: "マイクを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "mic" }, volume: 0.6 },
        { type: "subtitle", text: "ミキサーの針が、無音なのに、振れている。誰かが、囁いている。", duration: 5 },
        { type: "objective", text: "リクエスト箱を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "request", label: "リクエスト箱を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "request" }, volume: 0.6 },
        { type: "subtitle", text: "マイクの前に、置いた覚えのない、コーヒーカップ。まだ、湯気。", duration: 5 },
        { type: "objective", text: "ON AIRランプを見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "onair", label: "ON AIRランプを見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "onair" }, volume: 0.6 },
        { type: "subtitle", text: "ON AIRランプが、消えたはずなのに、点灯している。放送が、続いている。", duration: 5 },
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
        { type: "subtitle", text: "ヘッドホンに、拍手の音。放送中の曲は、まだ、かかっていない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "guest", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ガラス窓の向こうの副調整室に、人影。ヘッドホンを着け、あなたと、同じ動きで、マイクに、向かっている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "guest", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "guest", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "guest2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ON AIRランプが、全灯する。スタジオの壁から、無数の手が、拍手をしながら、現れる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "guest2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "guest2", visible: false },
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
        { type: "lights", group: "fm", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "副調整室の窓が、ゆっくり、曇る。ヘッドホンから、あなたの、悲鳴の録音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "fm", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "guest2", visible: true },
        { type: "move", target: "guest2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "guest2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guest2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "guest2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "コミュニティFMの深夜放送",
          text: "「以上、お相手は、あなたでした」\n翌朝、FM局の録音データから、あなたの声が、数分、聞こえた。リスナーは、全員、同じ番組を、聴いていた。",
        },
      ],
    })),
  ],
};
