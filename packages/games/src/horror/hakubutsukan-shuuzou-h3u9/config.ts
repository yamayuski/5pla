import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「自然史博物館の収蔵庫」の演出データ。
 * interact 連鎖、zone 発火、人影 kenkyuin2 / kenkyuin3、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "hakubutsukan-shuuzou-h3u9",
  title: "自然史博物館の収蔵庫",
  intro: [
    "閉館後の博物館の収蔵庫。",
    "遠くで、空調の止まる音。",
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
        { type: "subtitle", text: "閉館後の博物館。収蔵庫の標本を、棚卸しする。", duration: 5 },
        { type: "objective", text: "標本棚を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "hyouhon", label: "標本棚を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "hyouhon" }, volume: 0.6 },
        { type: "subtitle", text: "瓶の中の標本が、数えるたび、向きを変える。全て、あなたの方へ。", duration: 5 },
        { type: "objective", text: "ホルマリン瓶を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bin2", label: "ホルマリン瓶を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "bin2" }, volume: 0.6 },
        { type: "subtitle", text: "棚卸し台帳の標本番号が、一つ、ずれている。最後の番号に、あなたの、体重。", duration: 5 },
        { type: "objective", text: "骨格標本を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kokkaku", label: "骨格標本を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kokkaku" }, volume: 0.6 },
        { type: "subtitle", text: "骨格標本の指が、一本、動いた。今、ほんの少し、こちらを、指した。", duration: 5 },
        { type: "objective", text: "棚卸し台帳を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tanaoroshi", label: "棚卸し台帳を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "tanaoroshi" }, volume: 0.6 },
        { type: "subtitle", text: "標本棚の奥に、見覚えのない、新しい瓶。ラベルは、あなたの、名前。", duration: 5 },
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
        { type: "subtitle", text: "収蔵庫の空調が、止まる。ホルマリンの匂いが、急に、濃くなる。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kenkyuin2", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "標本棚の隙間に、白衣の学芸員。瓶を抱いたまま、中の標本と、同じ方向に、首を傾けている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kenkyuin2", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kenkyuin2", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kenkyuin3", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "全てのホルマリン瓶が、一斉に、割れる。標本が、這い出し、骨格が、がたがたと、組み上がって、立つ。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kenkyuin3", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kenkyuin3", visible: false },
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
        { type: "lights", group: "hs", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "棚の向こうから、ガラスの瓶を、ゆっくり、擦る音。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "hs", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kenkyuin3", visible: true },
        { type: "move", target: "kenkyuin3", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kenkyuin3", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenkyuin3" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kenkyuin3" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "自然史博物館の収蔵庫",
          text: "「標本番号、最後」\n翌朝、収蔵庫の棚に、新しい瓶が一つ、増えていた。ラベルには、あなたの名前と、採集日の、今夜の日付。",
        },
      ],
    })),
  ],
};
