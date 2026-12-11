import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「消防署の指令室の119」の演出データ。
 * 受付台 uketsuke → shirei → musen7 → shako の interact 連鎖、zone 発火の電話、人影 tsuuhousha / shoubou、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shoubousho-shireishitsu-plyi",
  title: "消防署の指令室の119",
  intro: [
    "夜間の消防署の指令室。",
    "遠くで、ホースの水の音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.045, 0.05, 0.055], density: 0.03 },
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
        { type: "subtitle", text: "夜間の消防署。通報の記録を、整理する。", duration: 5 },
        { type: "objective", text: "受付台を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "uketsuke", label: "受付台を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "uketsuke" }, volume: 0.6 },
        { type: "subtitle", text: "通報履歴の最新。住所、この署。内容「火事です。まだ、燃えています」。通報時刻、今。", duration: 5 },
        { type: "objective", text: "指令盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "shirei", label: "指令盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "shirei" }, volume: 0.6 },
        { type: "subtitle", text: "指令盤の出動先が、全て、この署。出動中の隊員数、あなたの名前の数。", duration: 5 },
        { type: "objective", text: "無線を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musen7", label: "無線を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musen7" }, volume: 0.6 },
        { type: "subtitle", text: "無線から、隊員の声。「現場、確認。要救助者、一名。名前、あなた」。", duration: 5 },
        { type: "objective", text: "車庫の扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shako", label: "車庫の扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "shako" }, volume: 0.6 },
        { type: "subtitle", text: "車庫の扉の隙間から、煙。熱が、足元に伝わる。サイレンが、車庫の中で、鳴り始める。", duration: 5 },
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
        { type: "subtitle", text: "指令室の全ての電話が、同時に、鳴る。壁が、じんわり、熱を持つ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "tsuuhousha", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "窓の外の消防車の陰に、受話器を持った、人影。口が、動いている。声は、指令室の、受話器から、聞こえる。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "tsuuhousha", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "tsuuhousha", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "shoubou", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "車庫の扉が、中から開き、防火服の隊員が、整列して、歩いてくる。顔のマスクの奥は、真っ黒。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "shoubou", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "shoubou", visible: false },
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
        { type: "lights", group: "sk3", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "車庫から、ブーツの足音が、整列して近づく。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sk3", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "shoubou", visible: true },
        { type: "move", target: "shoubou", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "shoubou", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shoubou" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "shoubou" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "消防署の指令室の119",
          text: "「要救助者、確保」\n翌朝、消防署の出動記録に、一件、足されていた。現場、この署。要救助者、あなた。結果、搬送、なし。",
        },
      ],
    })),
  ],
};
