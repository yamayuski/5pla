import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「音楽室の合唱練習」の演出データ。
 * デッキ deck9 → piano9 → shikidai → shouzou9 の interact 連鎖、zone 発火の合唱、人影 gasshou / gasshou2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "gakki-oto-shitsu-k0qi",
  title: "音楽室の合唱練習",
  intro: [
    "放課後の音楽室。",
    "廊下から、遠く、吹奏楽の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.08, 0.07, 0.05], density: 0.025 },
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
        { type: "subtitle", text: "放課後の音楽室。録音テープを確認する。", duration: 5 },
        { type: "objective", text: "カセットデッキを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "deck9", label: "カセットデッキを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "deck9" }, volume: 0.6 },
        { type: "subtitle", text: "再生した合唱。三十人の声に、あなたの声が、混ざっている。歌詞は、あなたの、名前。", duration: 5 },
        { type: "objective", text: "ピアノを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "piano9", label: "ピアノを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "chime", at: { node: "piano9" }, volume: 0.6 },
        { type: "subtitle", text: "ピアノの鍵盤が、ひとりでに、沈む。弾かれる旋律は、さっきの合唱の続き。", duration: 5 },
        { type: "objective", text: "指揮台を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "shikidai", label: "指揮台を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "shikidai" }, volume: 0.6 },
        { type: "subtitle", text: "指揮台の楽譜の最終小節。「全員で　繰り返し」。繰り返し記号が、あなたの足元へ、続く。", duration: 5 },
        { type: "objective", text: "肖像画を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shouzou9", label: "肖像画を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "shouzou9" }, volume: 0.6 },
        { type: "subtitle", text: "作曲家の肖像画の目が、全て、潰れている。額縁から、墨が、垂れる。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 5], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ひな壇の全員が、一斉に、息を吸う音。次の瞬間、大音量の、合唱が、始まる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gasshou", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ひな壇の最上段に、制服の生徒たち。全員、口を開けたまま、目だけで、あなたを追う。声は、ない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gasshou", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gasshou", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gasshou2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "ピアノの蓋が、勝手に開き、白い手が、鍵盤の奥から、這い出る。旋律が、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gasshou2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gasshou2", visible: false },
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
        { type: "lights", group: "on", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ピアノの下から、歌いながら、何かが、近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "on", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gasshou2", visible: true },
        { type: "move", target: "gasshou2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gasshou2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gasshou2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gasshou2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "音楽室の合唱練習",
          text: "「全員で　繰り返し」\n翌朝のコンクール録音には、三十一人の合唱が、収められていた。最後の一人の声が、あなたの声だった。",
        },
      ],
    })),
  ],
};
