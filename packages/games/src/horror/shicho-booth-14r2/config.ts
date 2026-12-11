import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「視聴ブースの十二番」の演出データ。
 * interact 連鎖、zone 発火、人影 ningyo7 / ningyo8、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shicho-booth-14r2",
  title: "視聴ブースの十二番",
  intro: [
    "夜の図書館。",
    "遠くで、空調の唸り。",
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
        { type: "subtitle", text: "閉館前の図書館。視聴ブースを、一つずつ点検する。", duration: 5 },
        { type: "objective", text: "十二番ブースを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "booth12", label: "十二番ブースを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "breath", at: { node: "booth12" }, volume: 0.6 },
        { type: "subtitle", text: "ブースの椅子が、温かい。ヘッドホンの片側が、濡れている。", duration: 5 },
        { type: "objective", text: "CDラックを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "cdrack", label: "CDラックを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "cdrack" }, volume: 0.6 },
        { type: "subtitle", text: "CDラックの背表紙が、全て同じ題名。「あなたの帰り道」。", duration: 5 },
        { type: "objective", text: "再生機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "player", label: "再生機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "player" }, volume: 0.6 },
        { type: "subtitle", text: "再生機の時間表示が、巻き戻っていく。録音されていたのは、さっきの自分の足音。", duration: 5 },
        { type: "objective", text: "返却台を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "henkyaku", label: "返却台を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "henkyaku" }, volume: 0.6 },
        { type: "subtitle", text: "返却台の貸出票。借りた人の欄に、あなたの名前。返却期限は、昨日。", duration: 5 },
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
        { type: "subtitle", text: "ヘッドホンの奥から、微かな、寝息。誰も、座っていないのに。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "ningyo7", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "十二番ブースの椅子に、人影。ヘッドホンを着け、あなたに背を向けたまま、あなたの足音に、拍子を合わせている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "ningyo7", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "ningyo7", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "ningyo8", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのブースのヘッドホンから、一斉に、あなたの足音が、再生される。十二番の椅子が、ゆっくり、回る。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "ningyo8", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "ningyo8", visible: false },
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
        { type: "lights", group: "sb", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "十二番ブースの扉が、ひとりでに閉まる。出口の方から、鍵の回る音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sb", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "ningyo8", visible: true },
        { type: "move", target: "ningyo8", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "ningyo8", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ningyo8" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "ningyo8" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "視聴ブースの十二番",
          text: "「もう一度、聴く？」\n翌朝、十二番ブースの再生履歴の最後は、あなたの悲鳴だった。",
        },
      ],
    })),
  ],
};
