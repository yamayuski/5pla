import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「打ちっぱなしの二百ヤード」の演出データ。
 * interact 連鎖、zone 発火、人影 gf-hito / gf-hito2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "uchippanashi-dasseki-h3m-s33m",
  title: "打ちっぱなしの二百ヤード",
  intro: [
    "夜のゴルフ練習場。",
    "ボールを打つ、遠い音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 8.0] },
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
        { type: "subtitle", text: "夜の練習場。最後のカゴを、打つ。", duration: 5 },
        { type: "objective", text: "打席マットを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "mat", label: "打席マットを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "mat" }, volume: 0.6 },
        { type: "subtitle", text: "供給機から出るボール。全部に、うっすら、人の歯形。", duration: 5 },
        { type: "objective", text: "自動供給機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "kyoukyuu", label: "自動供給機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kyoukyuu" }, volume: 0.6 },
        { type: "subtitle", text: "距離看板。二百ヤードの看板の下に、ボールが、山積み。全部、こちらを向いて、止まっている。", duration: 5 },
        { type: "objective", text: "距離看板を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kyori", label: "距離看板を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "step", at: { node: "kyori" }, volume: 0.6 },
        { type: "subtitle", text: "ネットの向こうから、ボールが、一つ、足もとに、ころころ、戻ってくる。", duration: 5 },
        { type: "objective", text: "ネットの支柱を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shichuu", label: "ネットの支柱を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "shichuu" }, volume: 0.6 },
        { type: "subtitle", text: "暗闇から、拍手。ナイスショット、と、小さな声。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 8.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "かーん。打ったボールが、ネットに当たらず、闇の奥で、何かに、当たった音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "gf-hito", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "暗い芝の向こう、遠い距離看板の下に、人影。クラブを構え、こちらへ向けて、打つ素振り。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "gf-hito", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "gf-hito", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "gf-hito2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "風を切る音。次の瞬間、人影が、目の前。クラブが、あなたの頭の高さで、止まる。顔は、ボールの白。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "gf-hito2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "gf-hito2", visible: false },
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
        { type: "lights", group: "gf", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "照明が、手前から順に、落ちる。打席の出口に、ボールが、積み上がって、壁になる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "gf", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "gf-hito2", visible: true },
        { type: "move", target: "gf-hito2", to: [0.0, 0.0, 7.2], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "gf-hito2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gf-hito2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "gf-hito2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "打ちっぱなしの二百ヤード",
          text: "「ナイスショット」\n翌朝、練習場の芝に、ボールが、びっしり。全部、白い人の顔が描かれて、あなたの打席の方を、向いていた。",
        },
      ],
    })),
  ],
};
