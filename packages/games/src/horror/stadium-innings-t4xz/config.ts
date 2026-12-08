import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「延長戦」の演出データ。
 * スコアボード scoreboard / scoreboard-b / scoreboard-c（回の表示）、ナイター照明 group flood、野手の人影 field1〜6、
 * 本塁の打者 batter。プレイヤーは三塁側ベンチ。フックなし（すべてトリガー）。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "stadium-innings-t4xz",
  title: "延長戦",
  intro: [
    "町内の草野球の帰り、忘れたグラブを取りに、夜の球場に戻ってきた。",
    "ナイター照明は、まだ点いている。スコアボードには、誰も試合をしていないのに「第1回」。",
  ],
  spawn: { position: [-7.2, 1.6, -1.2], lookAt: [0, 1.4, 20] },
  fog: { color: [0.02, 0.025, 0.03], density: 0.012 },
  ambient: { intensity: 0.1, color: [0.8, 0.9, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 42, range: 16, color: [1, 0.97, 0.9] },
  walkSpeed: 0.09,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: [0, 13, 38], volume: 0.3 },
        { type: "subtitle", text: "照明塔の羽音。ベンチに置き忘れたはずのグラブが、見当たらない。", duration: 5 },
        { type: "objective", text: "グラブを探しながらグラウンドを見渡す" },
      ],
    },
    {
      id: "rules-read",
      when: { type: "look", target: "rules", maxAngleDeg: 25, maxDistance: 5 },
      actions: [{ type: "subtitle", text: "「試合は九回まで。十回以降は、参加しないこと」。町内会の掲示にしては妙に古い字だ。", duration: 5 }],
    },
    // ---- 小さな異変 ----
    {
      id: "field-1",
      when: { type: "time", at: 40 },
      actions: [
        { type: "visible", target: "field1", visible: true },
        { type: "visible", target: "field3", visible: true },
        { type: "sound", sound: "bell", at: [0, 6, 52], volume: 0.6 },
        { type: "subtitle", text: "カン、と金属音。マウンドと二塁の後ろに、白いユニフォームの人影が立っている。無人のはずなのに、守備位置に就いている。", duration: 7 },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "field-seen",
      when: { type: "look", target: "field1", maxAngleDeg: 18, maxDistance: 30 },
      requires: ["field-1"],
      actions: [{ type: "heartbeat", bpm: 84 }],
    },
    {
      id: "field-swap",
      when: { type: "lookAway", target: "field1", minAngleDeg: 70 },
      requires: ["field-seen"],
      actions: [
        { type: "visible", target: "field2", visible: true },
        { type: "visible", target: "field4", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "目を離した間に、一塁と三塁にも、人が立っていた。", duration: 4 },
      ],
    },
    {
      id: "score-9",
      when: { type: "time", at: 100 },
      actions: [
        { type: "visible", target: "scoreboard", visible: false },
        { type: "visible", target: "scoreboard-b", visible: true },
        { type: "sound", sound: "bell", at: [0, 6, 52], volume: 0.8 },
        { type: "subtitle", text: "スコアボードが「第9回 裏」に進んでいる。相手の得点は、いつの間にか「9」。味方の欄は、ゼロのまま。", duration: 6 },
        { type: "heartbeat", bpm: 88 },
      ],
    },
    {
      id: "flood-1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "flood", on: false },
        { type: "sound", sound: "thud", at: [0, 13, 38], volume: 0.9 },
        { type: "visible", target: "field5", visible: true },
        { type: "flashlight", state: "on" },
        { type: "subtitle", text: "照明塔が一斉に落ちた。暗闇の中で、守備の人影たちが、こちらへ向きを変える気配がした。", duration: 6 },
        { type: "drone", level: 0.2 },
      ],
    },
    {
      id: "flood-2",
      when: { type: "after", trigger: "flood-1", delay: 3 },
      actions: [{ type: "lights", group: "flood", on: true }, { type: "flicker", duration: 1 }, { type: "face", target: "field1" }, { type: "face", target: "field2" }, { type: "face", target: "field3" }, { type: "face", target: "field4" }, { type: "face", target: "field5" }],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "extra",
      when: { type: "time", at: 205 },
      actions: [
        { type: "visible", target: "scoreboard-b", visible: false },
        { type: "visible", target: "scoreboard-c", visible: true },
        { type: "visible", target: "field6", visible: true },
        { type: "sound", sound: "bell", at: [0, 6, 52], volume: 1 },
        { type: "sound", sound: "static", at: [0, 6, 52], volume: 0.7 },
        { type: "lights", group: "flood", on: false },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.06, duration: 5 },
        { type: "shake", intensity: 0.02, duration: 0.8 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 110 },
        { type: "subtitle", text: "スコアボードが「第13回 裏」になった。球場の照明がすべて落ち、場内放送が告げる。「次の打者、あなた」", duration: 7 },
      ],
    },
    {
      id: "batter-show",
      when: { type: "after", trigger: "extra", delay: 8 },
      actions: [
        { type: "visible", target: "batter", visible: true },
        { type: "move", target: "batter", to: [-3, 0, 0], duration: 18 },
        { type: "sound", sound: "breath", at: { node: "batter" }, volume: 0.9 },
        { type: "sound", sound: "footsteps", at: { node: "batter" }, volume: 0.9 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "本塁の打席に、バットを引きずった人影が立つ。ゆっくりと、ベンチの方へ歩いてくる。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "batter", maxAngleDeg: 22, maxDistance: 10 },
      requires: ["batter-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "batter" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "batter", visible: true }, { type: "jumpscare", figure: "batter" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "延長戦",
          text: "翌朝、グラウンド整備の職員は、本塁から一塁、二塁、三塁まで、九人分の足跡が一周しているのを見た。\n試合は十三回に入ったまま、その日のスコアボードは、誰にも消せなかった。",
        },
      ],
    })),
  ],
};
