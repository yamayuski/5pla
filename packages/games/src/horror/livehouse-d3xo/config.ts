import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「リハーサル」の演出データ。
 * フロア灯 group floor、赤スポット group stage、白スポット group stage2、アンプの看板 amp（interact）、人影 audience1〜4 / vocal。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "livehouse-d3xo",
  title: "リハーサル",
  intro: [
    "終演後のライブハウス。後片付けの当番で、残っている。",
    "ステージのアンプを、落とせば終わり。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 14] },
  fog: { color: [0.03, 0.03, 0.04], density: 0.012 },
  ambient: { intensity: 0.08, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.2 },
        { type: "subtitle", text: "終演後のライブハウス。スタッフはもう帰った。機材の電源を落とす当番。", duration: 5 },
        { type: "objective", text: "ステージのアンプの電源を落とす" },
      ],
    },
    {
      id: "setlist",
      when: { type: "look", target: "setlist", maxAngleDeg: 35, maxDistance: 6 },
      actions: [
        { type: "subtitle", text: "セットリスト。一曲目の欄に、題名は、書かれていない。『葬送』とだけ。", duration: 5 },
      ],
    },
    {
      id: "amp",
      when: { type: "interact", target: "amp", label: "アンプの電源を切る", maxDistance: 3 },
      unless: ["rehearsal"],
      actions: [
        { type: "sound", sound: "buzz", at: "player", volume: 0.6 },
        { type: "subtitle", text: "電源を切った。……ステージから、ギターの音が、鳴り続けている。", duration: 5 },
        { type: "heartbeat", bpm: 78 },
      ],
    },
    {
      id: "rehearsal",
      when: { type: "time", at: 45 },
      actions: [
        { type: "lights", group: "stage", on: true },
        { type: "sound", sound: "rumble", at: "player", volume: 0.45 },
        { type: "sound", sound: "static", at: "behind", volume: 0.3 },
        { type: "subtitle", text: "無人のステージに、赤いスポット。ドラムのスティックが、ひとりでに、カウントを刻む。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "aud1",
      when: { type: "time", at: 85 },
      actions: [
        { type: "visible", target: "audience1", visible: true },
        { type: "visible", target: "audience2", visible: true },
        { type: "subtitle", text: "フロアに、観客が立っている。ステージの方を、向いている。さっきまで、いなかった。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "aud-gone",
      when: { type: "lookAway", target: "audience1", minAngleDeg: 65 },
      requires: ["aud1"],
      actions: [
        { type: "visible", target: "audience1", visible: false },
        { type: "visible", target: "audience3", visible: true },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "観客が、増えている。全員、こちらに背を向けている。", duration: 5 },
      ],
    },
    {
      id: "song",
      when: { type: "time", at: 130 },
      actions: [
        { type: "sound", sound: "whisper", at: "player", volume: 0.6 },
        { type: "sound", sound: "bell", at: "player", volume: 0.4 },
        { type: "visible", target: "audience4", visible: true },
        { type: "subtitle", text: "聞き覚えのない曲。歌詞が、聞こえる。……あなたの、本名。", duration: 5 },
        { type: "heartbeat", bpm: 106 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "cut",
      when: { type: "time", at: 170 },
      actions: [
        { type: "lights", group: "floor", on: false },
        { type: "lights", group: "stage", on: false },
        { type: "lights", group: "stage2", on: true },
        { type: "sound", sound: "slam", at: "behind", volume: 0.9 },
        { type: "shake", intensity: 0.04, duration: 2 },
        { type: "face", target: "audience2" },
        { type: "face", target: "audience3" },
        { type: "face", target: "audience4" },
        { type: "subtitle", text: "白いスポットが、あなたを、照らした。観客が、全員、振り向く。", duration: 5 },
        { type: "drone", level: 0.28 },
        { type: "flashlight", state: "on" },
        { type: "heartbeat", bpm: 120 },
        { type: "objective", text: "ステージの方を、見る" },
      ],
    },
    {
      id: "vocal",
      when: { type: "time", at: 200 },
      unless: ["scare-hit", "scare-timeout"],
      actions: [
        { type: "visible", target: "vocal", visible: true },
        { type: "face", target: "vocal" },
        { type: "sound", sound: "whisper", at: { node: "vocal" }, volume: 0.8 },
        { type: "heartbeat", bpm: 140 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ステージの中央に、歌っていた人が、立っている。マイクは、あなたの方を、向いている。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "vocal", maxAngleDeg: 22, maxDistance: 16 },
      requiresAny: ["vocal"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "vocal" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 322 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "vocal" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "リハーサル",
          text: "翌日、ライブハウスの音響の録音には、無人の夜に収録された、四分間の、未発表曲が残っていた。\n歌詞は、あなたの、名前だけで、できていた。",
        },
      ],
    })),
  ],
};
