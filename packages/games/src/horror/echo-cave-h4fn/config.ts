import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「反響」の演出データ。
 * 声を出す石 yell-1〜3（調べる）、入口のランタン group lantern、落石の門 rockfall、奥の地底湖の手前の child。
 * 声を出すたびに返事が増えていく。ライトは最初から点灯（暗闇は ambient をほぼゼロにして表現）。
 */
const SCARES = ["scare-hit", "scare-timeout"];

const yell = (n: number, id: string, text: string, acts: Array<Record<string, unknown>>) => ({
  id,
  when: { type: "interact" as const, target: `yell-${n}`, label: "声を出す", maxDistance: 2.2 },
  ...(n > 1 ? { requiresAny: [`yell-${n - 1}`, `yell-${n - 1}-auto`] } : {}),
  unless: [`yell-${n}-auto`, ...SCARES],
  actions: [
    { type: "sound" as const, sound: "whisper" as const, at: "behind" as const, volume: 0.5 },
    ...(acts as never[]),
    { type: "subtitle" as const, text, duration: 6 },
  ],
});
const yellAuto = (n: number, at: number, text: string) => ({
  id: `yell-${n}-auto`,
  when: { type: "time" as const, at },
  ...(n > 1 ? { requiresAny: [`yell-${n - 1}`, `yell-${n - 1}-auto`] } : {}),
  unless: [`yell-${n}`, ...SCARES],
  actions: [
    { type: "sound" as const, sound: "whisper" as const, at: "behind" as const, volume: 0.6 },
    { type: "subtitle" as const, text, duration: 6 },
  ],
});

export const config: HorrorConfig = {
  slug: "echo-cave-h4fn",
  title: "反響",
  intro: [
    "観光客が引き払ったあとの鍾乳洞。最終の見学が終わる前に、奥へ入りすぎてしまった。",
    "案内板に、小さく書いてある。「声を出すと反響します」。",
  ],
  spawn: { position: [0, 1.6, 1.2], lookAt: [0, 1.4, 14] },
  fog: { color: [0.02, 0.02, 0.025], density: 0.035 },
  ambient: { intensity: 0.03, color: [0.7, 0.75, 0.9] },
  flashlight: { enabled: true, intensity: 0.7, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.07,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "drip", at: "player", volume: 0.5 },
        { type: "subtitle", text: "水の滴る音が、洞内のあちこちで遅れて返ってくる。出口の係員を探そう。", duration: 5 },
        { type: "objective", text: "奥へ進み、道中の石で声を出して係員を呼ぶ（E）" },
      ],
    },
    yell(1, "yell-1", "「おーい」……「おーい」……「おーい」。反響は三回返ってきた。最後の一回だけ、声が少し高い。", [{ type: "heartbeat", bpm: 74 }]),
    yellAuto(1, 55, "遠くから「おーい」と呼ぶ声。自分の声ではない。反響のはずなのに、いつもより一拍遅れて返ってくる。"),
    yell(2, "yell-2", "「誰かいますか」……「ここにいます」。反響が、違う言葉で返ってきた。", [{ type: "heartbeat", bpm: 88 }, { type: "drone", level: 0.15 }]),
    yellAuto(2, 120, "「ここにいます」。誰も何も言っていないのに、洞内の奥から、はっきりした声が響いた。"),
    yell(3, "yell-3", "「だれ」……「うしろ」。声は、岩壁のすぐ裏から返ってきた。", [{ type: "heartbeat", bpm: 100 }]),
    yellAuto(3, 180, "「うしろ」。囁きが、耳元をかすめて、洞の奥へ抜けていった。"),
    {
      id: "lantern-out",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "lantern", on: false },
        { type: "flashlight", state: "dim" },
        { type: "sound", sound: "drip", at: "behind", volume: 0.8 },
        { type: "subtitle", text: "入口のランタンの灯りが、遠くでふっと消えた。ライトが、すこし暗くなる。", duration: 5 },
      ],
    },
    // ---- 逃げ道が塞がる ----
    {
      id: "rockfall",
      when: { type: "time", at: 205 },
      actions: [
        { type: "door", door: "rockfall", state: "slam" },
        { type: "door", door: "rockfall", state: "lock" },
        { type: "sound", sound: "rumble", at: [0, 1, 3], volume: 1 },
        { type: "sound", sound: "slam", at: [0, 1, 3], volume: 0.9 },
        { type: "shake", intensity: 0.04, duration: 1.5 },
        { type: "flashlight", state: "on" },
        { type: "fog", density: 0.07, duration: 5 },
        { type: "drone", level: 0.35 },
        { type: "heartbeat", bpm: 108 },
        { type: "subtitle", text: "背後で天井が崩れる轟音。来た道が、岩でふさがった。奥へ進むしかない。", duration: 6 },
        { type: "objective", text: "奥の地底湖の方へ進む" },
      ],
    },
    {
      id: "child-show",
      when: { type: "after", trigger: "rockfall", delay: 10 },
      actions: [
        { type: "visible", target: "child", visible: true },
        { type: "sound", sound: "giggle", at: { node: "child" }, volume: 0.8 },
        { type: "heartbeat", bpm: 125 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "ライトの先、道のまんなかに、白い服の小さな子が立っている。さっきの「おーい」の声は、この子だ。", duration: 7 },
      ],
    },
    {
      id: "child-near",
      when: { type: "lookAway", target: "child", minAngleDeg: 60 },
      requires: ["child-show"],
      unless: SCARES,
      actions: [
        { type: "move", target: "child", to: [0, 0, 14], duration: 0.3 },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "child", maxAngleDeg: 18, maxDistance: 7 },
      requires: ["child-show"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "child" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 320 },
      unless: SCARES,
      actions: [{ type: "visible", target: "child", visible: true }, { type: "jumpscare", figure: "child" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "反響",
          text: "翌朝、洞内の係員が最終見学の人数を数え直した。入洞は一人。退洞は一人。\nだが、洞の奥からは、いまも「おーい」と呼ぶ声が、人の数だけ返ってくる。",
        },
      ],
    })),
  ],
};
