import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「アーケード放送の迷子」の演出データ。
 * 原稿 genko → mic3 → hosotaku → mado9 の interact 連鎖、zone 発火の自分の声、人影 maigo / haha3、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shoutengai-hoso-4ndc",
  title: "アーケード放送の迷子",
  intro: [
    "閉店後の商店街。",
    "アーケードの奥で、シャッターの鳴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.035, 0.03], density: 0.03 },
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
        { type: "subtitle", text: "閉店後の商店街。最終アナウンスを、流す時間。", duration: 5 },
        { type: "objective", text: "原稿を読む" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "genko", label: "原稿を読む", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "genko" }, volume: 0.6 },
        { type: "subtitle", text: "原稿の宛名は、あなたの名前。「お母さまが、お待ちです」。日付は、三十年前。", duration: 5 },
        { type: "objective", text: "マイクを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "mic3", label: "マイクを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "static", at: { node: "mic3" }, volume: 0.6 },
        { type: "subtitle", text: "マイクの電源は、切れている。なのに、あなたの声が、アーケード中に、響いている。", duration: 5 },
        { type: "objective", text: "放送卓を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "hosotaku", label: "放送卓を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hosotaku" }, volume: 0.6 },
        { type: "subtitle", text: "卓の再生ボタンが、押されたまま。流れているのは、子どもの、泣き声。", duration: 5 },
        { type: "objective", text: "窓を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "mado9", label: "窓を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "mado9" }, volume: 0.6 },
        { type: "subtitle", text: "窓の外、アーケードの全店のシャッターが、一枚ずつ、下りていく。", duration: 5 },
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
        { type: "subtitle", text: "スピーカーから、迷子の名前が、あなたの声で、延々と、読み上げられる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "maigo", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ガラス窓の外のアーケードに、小さな子が、一人。手を引く大人は、いない。口が「ここだよ」と、動く。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "maigo", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "maigo", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "haha3", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "窓ガラスの向こうから、探し回る母親が、顔を押しつけてくる。名前を呼ぶ声が、スピーカーから、響く。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "haha3", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "haha3", visible: false },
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
        { type: "lights", group: "sh", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "窓の外の足音が、放送室の扉に、集まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sh", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "haha3", visible: true },
        { type: "move", target: "haha3", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "haha3", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haha3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "haha3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "アーケード放送の迷子",
          text: "「お母さまが、お待ちです」\n翌朝、商店街の迷子センターに、あなたの小さな靴が、届けられていた。持ち主は、三十年、見つかっていない。",
        },
      ],
    })),
  ],
};
