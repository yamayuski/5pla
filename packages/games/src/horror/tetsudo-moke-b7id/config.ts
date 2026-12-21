import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鉄道模型室のジオラマ」の演出データ。
 * コントローラー controller / 駅 station / ジオラマ layout の interact 連鎖、人影 doll / uncle、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "tetsudo-moke-b7id",
  title: "鉄道模型室のジオラマ",
  intro: [
    "亡くなった叔父の鉄道模型室。",
    "ジオラマの豆電球が、小さく、またたいている。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.2, 7] },
  fog: { color: [0.06, 0.05, 0.05], density: 0.01 },
  ambient: { intensity: 0.22, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.3 },
        { type: "subtitle", text: "亡くなった叔父の鉄道模型室。遺品整理で、ジオラマの電源を落とす前に、状態を確かめる。", duration: 5 },
        { type: "objective", text: "コントローラーを見る" },
      ],
    },
    {
      id: "c1",
      when: { type: "interact", target: "controller", label: "電源を入れる", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "controller" }, volume: 0.5 },
        { type: "subtitle", text: "列車が走り出した。町の窓の灯りが、あなたの動きと、同じ順で、点いては、消える。", duration: 5 },
        { type: "objective", text: "駅を確かめる" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "station", label: "ミニチュアの駅を見る", maxDistance: 3 },
      requires: ["c1"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "station" }, volume: 0.5 },
        { type: "subtitle", text: "ホームの人形が、一体、こちらを向いている。……さっきは、列車のほうを向いていた。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 86 },
      ],
    },
    {
      id: "d1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "doll", visible: true },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ジオラマの奥に、人の大きさの人形。模型と、全く同じ服装で、立っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "d1-gone",
      when: { type: "lookAway", target: "doll", minAngleDeg: 70 },
      requires: ["d1"],
      actions: [
        { type: "visible", target: "doll", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "l1",
      when: { type: "interact", target: "layout", label: "ジオラマを見渡す", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "layout" }, volume: 0.6 },
        { type: "subtitle", text: "小さな部屋の窓に、あなたと同じ背格好の人形が、窓辺に立っている。部屋の模様も、いま、いるこの部屋と、同じ。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "u1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "uncle", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "壁際の椅子に、叔父。笑ったまま、ジオラマに、手を伸ばしている。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "u1-gone",
      when: { type: "lookAway", target: "uncle", minAngleDeg: 70 },
      requires: ["u1"],
      actions: [
        { type: "visible", target: "uncle", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "lights", group: "moke", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ジオラマの町の灯りが、全部、あなたの方を向いた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "moke", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "doll", visible: true },
        { type: "move", target: "doll", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "doll", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "doll" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "doll" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鉄道模型室のジオラマ",
          text: "「出発進行」\n翌朝、ジオラマの小さな駅のホームに、あなたと同じ服を着た人形が、一体、増えていた。",
        },
      ],
    })),
  ],
};
