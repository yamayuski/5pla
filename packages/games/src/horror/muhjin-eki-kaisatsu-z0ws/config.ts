import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「無人駅の改札と時刻表」の演出データ。
 * 時刻表 jikokuhyo → tokei5 → kippu → ratchi の interact 連鎖、zone 発火のアナウンス、人影 matsu / matsu2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "muhjin-eki-kaisatsu-z0ws",
  title: "無人駅の改札と時刻表",
  intro: [
    "無人駅の待合室。",
    "遠くで、虫の声。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.04, 0.035], density: 0.03 },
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
        { type: "subtitle", text: "無人駅の待合室。始発を、待つ。", duration: 5 },
        { type: "objective", text: "時刻表を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "jikokuhyo", label: "時刻表を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "jikokuhyo" }, volume: 0.6 },
        { type: "subtitle", text: "時刻表の始発が、「5:13」に変わっている。さっきまで「5:12」だった。", duration: 5 },
        { type: "objective", text: "駅の時計を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "tokei5", label: "駅の時計を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "tokei5" }, volume: 0.6 },
        { type: "subtitle", text: "時計の針が、逆回り。進んでいるのは、分刻みの、秒針だけ。", duration: 5 },
        { type: "objective", text: "券売機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "kippu", label: "券売機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "kippu" }, volume: 0.6 },
        { type: "subtitle", text: "券売機の行先ボタンが、全て、同じ駅名。釣り銭口から、あなたの定期券が、出る。", duration: 5 },
        { type: "objective", text: "改札を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "ratchi", label: "改札を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ratchi" }, volume: 0.6 },
        { type: "subtitle", text: "改札のラッチが、自動で、開閉する。通ったはずの人は、誰も、見えない。", duration: 5 },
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
        { type: "subtitle", text: "ホームのアナウンスが、鳴る。「まもなく、電車が、参ります」。電車は、来ない。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "matsu", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "ホームのベンチに、待つ人。始発を待って、長い、長い時間が、過ぎたような、背中。首が、少しずつ、こちらへ、回る。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "matsu", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "matsu", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "matsu2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "改札のラッチの向こう、無数の待つ人が、列を作る。先頭の人が、定期券を、あなたに差し出す。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "matsu2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "matsu2", visible: false },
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
        { type: "lights", group: "me", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "ベンチの待つ人が、立ち上がる音がした。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "me", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "matsu2", visible: true },
        { type: "move", target: "matsu2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "matsu2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "matsu2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "matsu2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "無人駅の改札と時刻表",
          text: "「まもなく、電車が参ります」\n翌朝、無人駅の待合室のベンチに、あなたの荷物だけが残されていた。始発は、「5:13」のままだった。",
        },
      ],
    })),
  ],
};
