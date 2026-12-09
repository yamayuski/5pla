import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「最後の一球」の演出データ。
 * 打席の tee（調べて打つ）、照明塔 group flood（z=30/48/60）、打席灯 group bay、奥の人影 shade（z=46）。
 * 打つたびに人影が近づき、三球目には打ったはずの球が打席に返ってくる。フック：swing / ballBack。
 */
const SCARES = ["scare-hit", "scare-timeout"];

const hit = (n: number, req: string[], text: string, acts: Array<Record<string, unknown>>) => ({
  id: `hit-${n}`,
  when: { type: "interact" as const, target: "tee", label: "ボールを打つ", maxDistance: 2.4 },
  ...(req.length ? { requiresAny: req } : {}),
  unless: [`auto-${n}`, ...SCARES],
  actions: [{ type: "custom" as const, name: "swing" }, ...(acts as never[]), { type: "subtitle" as const, text, duration: 6 }],
});

export const config: HorrorConfig = {
  slug: "driving-range-m7qa",
  title: "最後の一球",
  intro: [
    "閉店間際のゴルフ練習場。残りのボールは、あと三球だけ。",
    "打席の掲示。「最後の一球まで、ご利用ください」。他の客は、もう誰もいない。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.0, 20] },
  fog: { color: [0.02, 0.025, 0.03], density: 0.012 },
  ambient: { intensity: 0.08, color: [0.8, 0.9, 1] },
  flashlight: { enabled: false, intensity: 0.5, angleDeg: 42, range: 16, color: [1, 0.97, 0.9] },
  walkSpeed: 0.09,
  droneLevel: 0.04,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "buzz", at: [-7.5, 8, 30], volume: 0.3 },
        { type: "subtitle", text: "照明塔の白い光。ボールを置いて、打つ。ネットまで、人影はない。", duration: 5 },
        { type: "objective", text: "ティーのボールを打つ（E）" },
      ],
    },
    hit(1, ["intro"], "ボールは闇の中へ消えた。着弾の音は、聞こえなかった。", [{ type: "heartbeat", bpm: 70 }]),
    { id: "auto-1", when: { type: "time", at: 40 }, unless: ["hit-1", ...SCARES], actions: [{ type: "custom", name: "swing" }, { type: "subtitle", text: "誰も振っていないのに、ボールが飛んだ。風切り音だけが残る。", duration: 5 }] },
    {
      id: "shade-show",
      when: { type: "time", at: 85 },
      actions: [
        { type: "visible", target: "shade", visible: true },
        { type: "flicker", duration: 0.4 },
        { type: "subtitle", text: "二百ヤードの標示の横に、人が立っている。ボールを拾いに来た客にしては、微動だにしない。", duration: 6 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    hit(2, ["hit-1", "auto-1"], "二球目。人影が、すこし近づいた気がする。ボールは、あの人の足元のあたりに落ちたはずだ。", [{ type: "move", target: "shade", to: [0, 0, 36], duration: 0.4 }, { type: "heartbeat", bpm: 90 }]),
    { id: "auto-2", when: { type: "time", at: 125 }, requiresAny: ["hit-1", "auto-1"], unless: ["hit-2", ...SCARES], actions: [{ type: "custom", name: "swing" }, { type: "move", target: "shade", to: [0, 0, 36], duration: 0.4 }, { type: "subtitle", text: "二球目が、勝手に飛んだ。人影が、十メートル近づいている。", duration: 5 }] },
    {
      id: "flood-1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "lights", group: "flood", on: false },
        { type: "sound", sound: "thud", at: [-7.5, 8, 48], volume: 0.8 },
        { type: "subtitle", text: "照明塔が全部落ちた。ライトを点けても、人影が立つ辺りの闇だけが、濃い。", duration: 5 },
        { type: "flashlight", state: "on" },
        { type: "drone", level: 0.2 },
      ],
    },
    hit(3, ["hit-2", "auto-2"], "三球目。カン、と乾いた音で、何かが跳ね返り、真後ろの壁にぶつかった。……自分のボールだ。", [{ type: "custom", name: "ballBack" }, { type: "move", target: "shade", to: [0, 0, 22], duration: 0.5 }, { type: "heartbeat", bpm: 110 }]),
    { id: "auto-3", when: { type: "time", at: 185 }, requiresAny: ["hit-2", "auto-2"], unless: ["hit-3", ...SCARES], actions: [{ type: "custom", name: "ballBack" }, { type: "move", target: "shade", to: [0, 0, 22], duration: 0.5 }, { type: "subtitle", text: "背後の壁で、ボールが跳ねた。三球目が、打ち返された。", duration: 5 }] },
    // ---- 逃げ道が塞がる ----
    {
      id: "closing",
      when: { type: "time", at: 215 },
      actions: [
        { type: "lights", group: "bay", on: false },
        { type: "sound", sound: "static", at: [0, 3, 3], volume: 0.9 },
        { type: "sound", sound: "whisper", at: [0, 3, 3], volume: 0.9 },
        { type: "fog", density: 0.05, duration: 5 },
        { type: "shake", intensity: 0.015, duration: 0.8 },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 112 },
        { type: "subtitle", text: "場内放送「ご利用ありがとうございました。本日の営業は、終了しました。……打席の、お客様。お帰りは、あちらです」", duration: 7 },
      ],
    },
    {
      id: "shade-run",
      when: { type: "after", trigger: "closing", delay: 9 },
      actions: [
        { type: "move", target: "shade", to: [0, 0, 6], duration: 18 },
        { type: "sound", sound: "footsteps", at: { node: "shade" }, volume: 1 },
        { type: "heartbeat", bpm: 130 },
        { type: "subtitle", text: "人影が、全速力で、打席へ走ってくる。足音は、芝を踏んでいるのに、重い。", duration: 6 },
      ],
    },
    // ---- ジャンプスケア ----
    {
      id: "scare-hit",
      when: { type: "look", target: "shade", maxAngleDeg: 15, maxDistance: 12 },
      requires: ["shade-run"],
      unless: SCARES,
      actions: [{ type: "jumpscare", figure: "shade" }],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [{ type: "visible", target: "shade", visible: true }, { type: "jumpscare", figure: "shade" }],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "最後の一球",
          text: "翌朝、練習場のボールかごには、昨夜まで無かったはずの、泥のついた一球が余っていた。\n打席の掲示の「最後の一球」の文字の横に、小さな手形が一つ、残っていた。",
        },
      ],
    })),
  ],
};
