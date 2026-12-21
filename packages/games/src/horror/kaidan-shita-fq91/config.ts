import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「階段下の物置」の演出データ。
 * 段ボール box-a/b/c の interact 連鎖、人影 child / parent、出口 exit-door、時刻トリガーの足音 f1。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kaidan-shita-fq91",
  title: "階段下の物置",
  intro: [
    "実家の階段下の物置。",
    "埃と、昔の匂い。頭上を、階段の裏が、斜めに走る。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.3, 8] },
  fog: { color: [0.06, 0.05, 0.04], density: 0.018 },
  ambient: { intensity: 0.18, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "footsteps", at: "player", volume: 0.3 },
        { type: "subtitle", text: "実家の階段下の物置。母に頼まれた、昔の扇風機を探しに入る。頭上を、階段が、斜めに塞いでいる。", duration: 5 },
        { type: "objective", text: "奥へ進む" },
      ],
    },
    {
      id: "a1",
      when: { type: "interact", target: "box-a", label: "段ボールをどける", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "box-a" }, volume: 0.5 },
        { type: "subtitle", text: "昔の通知表の束。名前の欄が、あなたの字で、まだ書いていない学年まで、埋まっている。", duration: 5 },
        { type: "objective", text: "次の段ボールへ" },
        { type: "heartbeat", bpm: 74 },
      ],
    },
    {
      id: "f1",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.5 },
        { type: "subtitle", text: "頭上で、階段を上る足音。あなたが一歩進むたび、同じ歩調で。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "b1",
      when: { type: "interact", target: "box-b", label: "次の段ボールをどける", maxDistance: 3 },
      requires: ["a1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "box-b" }, volume: 0.6 },
        { type: "subtitle", text: "奥が、さっきより、一段、深い。段ボールの影が、長く伸びている。", duration: 5 },
        { type: "flicker", duration: 0.4 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "c1",
      when: { type: "time", at: 98 },
      actions: [
        { type: "visible", target: "child", visible: true },
        { type: "sound", sound: "giggle", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "物置の奥に、子供の影。膝を抱えて、扇風機の前に、座っている。", duration: 4 },
        { type: "heartbeat", bpm: 94 },
      ],
    },
    {
      id: "c1-gone",
      when: { type: "lookAway", target: "child", minAngleDeg: 70 },
      requires: ["c1"],
      actions: [
        { type: "visible", target: "child", visible: false },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "c2",
      when: { type: "interact", target: "box-c", label: "最後の段ボールをどける", maxDistance: 3 },
      requires: ["b1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "box-c" }, volume: 0.7 },
        { type: "subtitle", text: "扇風機の羽根に、赤いリボン。ひとりでに、ゆっくり、回り始める。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
        { type: "flicker", duration: 0.5 },
      ],
    },
    {
      id: "p1",
      when: { type: "time", at: 140 },
      actions: [
        { type: "visible", target: "parent", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "入口に、母の影。「見つかった？」。声は、頭上の階段のほうから、聞こえる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "p1-gone",
      when: { type: "lookAway", target: "parent", minAngleDeg: 70 },
      requires: ["p1"],
      actions: [
        { type: "visible", target: "parent", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 168 },
      actions: [
        { type: "door", door: "exit-door", state: "lock" },
        { type: "sound", sound: "slam", at: { node: "exit-door" }, volume: 0.8 },
        { type: "shake", intensity: 0.05, duration: 1.5 },
        { type: "lights", group: "closet", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "物置の戸が、外から、閉められた。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "closet", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "child", visible: true },
        { type: "move", target: "child", to: [0, 0, 5], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "child", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "child" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "child" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "階段下の物置",
          text: "「やっと、見つけてくれた」\n翌朝、実家の物置の段ボールの最後に、あなたの幼い頃の名前で書かれた、新しい通知表が、入っていた。",
        },
      ],
    })),
  ],
};
