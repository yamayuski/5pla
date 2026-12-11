import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「市民プールの更衣室ロッカー」の演出データ。
 * ロッカー locker6 → bench6 → dryer4 → pool9 の interact 連鎖、zone 発火の叩く音、人影 mizu / mizu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "pool-kouishitsu-dtt2",
  title: "市民プールの更衣室ロッカー",
  intro: [
    "閉館後のプールの更衣室。",
    "塩素の匂いと、遠くの水音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.1, 0.12], density: 0.035 },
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
        { type: "subtitle", text: "閉館後の更衣室。忘れ物を回収する。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "locker6", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "locker6" }, volume: 0.6 },
        { type: "subtitle", text: "ロッカーの隙間から、水が、床に伝う。扉の番号札が、どれも、同じ番号。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "bench6", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "bench6" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの上に、濡れたタオルと、小さな水着。畳まれた形のまま、温かい。", duration: 5 },
        { type: "objective", text: "ドライヤーを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "dryer4", label: "ドライヤーを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "dryer4" }, volume: 0.6 },
        { type: "subtitle", text: "ドライヤーが、風を出して、止まる。吹き出した温風は、髪の匂い。", duration: 5 },
        { type: "objective", text: "プールの扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "pool9", label: "プールの扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "pool9" }, volume: 0.6 },
        { type: "subtitle", text: "扉の窓から見えるプールの水面に、全てのコースロープが、あなたへ向けて、揃って、並ぶ。", duration: 5 },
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
        { type: "subtitle", text: "全てのロッカーの中から、水の跳ねる音。内側から、扉を、叩く音。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "mizu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "シャワー室の奥に、びしょ濡れの子どもの影。排水口の前で、しゃがんで、髪を、ほどいている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "mizu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "mizu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "mizu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "プールの扉が開き、水を滴らせながら、長い髪の何かが、這い込んでくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "mizu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "mizu2", visible: false },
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
        { type: "lights", group: "pr", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "床の水が、足首まで、じわりと、満ちてくる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "pr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "mizu2", visible: true },
        { type: "move", target: "mizu2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "mizu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "mizu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "市民プールの更衣室ロッカー",
          text: "「閉館後は立入禁止」\n翌朝、更衣室のロッカーの一つに、あなたの鍵が掛かっていた。扉の隙間から、水が、床へ流れ出していた。",
        },
      ],
    })),
  ],
};
