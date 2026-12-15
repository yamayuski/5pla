import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「音楽準備室の調律」の演出データ。
 * interact 連鎖、zone 発火、人影 kg-hito / kg-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouhai-gakki-n4-10in",
  title: "音楽準備室の調律",
  intro: [
    "夜の音楽準備室。",
    "遠い、廊下の足音。",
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
        { type: "subtitle", text: "調律の手伝いで、夜の音楽準備室に入る。", duration: 5 },
        { type: "objective", text: "ピアノを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "piano", label: "ピアノを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "piano" }, volume: 0.6 },
        { type: "subtitle", text: "楽譜棚から、一冊、抜け落ちる。最後の小節に、あなたの名前。", duration: 5 },
        { type: "objective", text: "楽譜棚を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "gakufu", label: "楽譜棚を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "gakufu" }, volume: 0.6 },
        { type: "subtitle", text: "音叉を鳴らすと、返ってくる、あなたの、声。", duration: 5 },
        { type: "objective", text: "音叉を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "onsa", label: "音叉を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "creak", at: { node: "onsa" }, volume: 0.6 },
        { type: "subtitle", text: "肖像画の目が、鍵盤の、ほうを向いている。", duration: 5 },
        { type: "objective", text: "肖像画を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shouzou", label: "肖像画を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "shouzou" }, volume: 0.6 },
        { type: "subtitle", text: "ピアノが、勝手に、弾き出す。曲は、子守歌。", duration: 5 },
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
        { type: "subtitle", text: "鍵盤のひとつが、押していないのに、人の、うめき声を、出す。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kg-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "肖像画の下、黒い人影。ピアノの前に、座って、鍵盤に、手を置いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kg-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kg-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kg-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ピアノの蓋が、勢いよく閉まる。人影の長い指が、あなたの喉を、鍵盤のように、叩く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kg-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kg-hito2", visible: false },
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
        { type: "lights", group: "kg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "準備室の扉が、鍵盤の音とともに、閉まる。音が、部屋じゅうの壁から、聞こえる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kg-hito2", visible: true },
        { type: "move", target: "kg-hito2", to: [0.0, 0.0, 4.5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kg-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kg-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kg-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "音楽準備室の調律",
          text: "「調律は、完了しました」\n翌朝、音楽準備室。ピアノの最後の鍵盤は、あなたの声で、鳴る。",
        },
      ],
    })),
  ],
};
