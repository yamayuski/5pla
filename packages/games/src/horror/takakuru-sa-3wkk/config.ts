import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「サービスエリアの仮眠室」の演出データ。
 * 案内 annai → jihan5 → bed7 → mado10 の interact 連鎖、zone 発火のクラクション、人影 untenshu / untenshu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "takakuru-sa-3wkk",
  title: "サービスエリアの仮眠室",
  intro: [
    "深夜の高速道路。",
    "遠くで、トラックが、ゆっくり、通り過ぎる。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.03, 0.04, 0.05], density: 0.03 },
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
        { type: "subtitle", text: "深夜の高速道路。仮眠を、取る。", duration: 5 },
        { type: "objective", text: "案内モニターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "annai", label: "案内モニターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "static", at: { node: "annai" }, volume: 0.6 },
        { type: "subtitle", text: "案内モニターの「駐車台数」が、一台、増えている。出た車は、一台も、ない。", duration: 5 },
        { type: "objective", text: "自販機を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "jihan5", label: "自販機を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "jihan5" }, volume: 0.6 },
        { type: "subtitle", text: "自販機の全ボタンが「売切」。取り出し口に、缶コーヒーが、一本。温かい。", duration: 5 },
        { type: "objective", text: "ベッドを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bed7", label: "ベッドを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "bed7" }, volume: 0.6 },
        { type: "subtitle", text: "ベッドの毛布に、人の形の窪み。あなたが、寝ていた場所に、誰かが、寝ている。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado10", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "mado10" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外、全てのトラックのヘッドライトが、点く。光は、全て、この部屋を、向く。", duration: 5 },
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
        { type: "subtitle", text: "駐車場から、クラクションが、一斉に、鳴る。壁が、振動で、震える。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "untenshu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外のトラックの運転席に、人影。ハンドルを握ったまま、首だけが、こちらへ、回っている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "untenshu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "untenshu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "untenshu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "暗い窓に、逆さまの顔。トラックの屋根から、這い降りてきた何かが、窓を、爪で、なぞる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "untenshu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "untenshu2", visible: false },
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
        { type: "lights", group: "ta", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ライトの前を、何かが、横切る。窓が、叩かれる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "ta", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "untenshu2", visible: true },
        { type: "move", target: "untenshu2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "untenshu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "untenshu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "サービスエリアの仮眠室",
          text: "「次のSAまで、0km」\n翌朝、仮眠室のベッドは、空だった。駐車場には、持ち主のいない大型トラックが、また一台、増えていた。",
        },
      ],
    })),
  ],
};
