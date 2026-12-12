import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「更衣室の鏡の列」の演出データ。
 * interact 連鎖、zone 発火、人影 jibun / jibun2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "kouiishitsu-mirror-509l",
  title: "更衣室の鏡の列",
  intro: [
    "閉館後の更衣室。",
    "遠くで、水の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 6.0] },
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
        { type: "subtitle", text: "閉館後の更衣室。鏡の前から、戸締まりを始める。", duration: 5 },
        { type: "objective", text: "壁一面の鏡を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kagami", label: "壁一面の鏡を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "whisper", at: { node: "kagami" }, volume: 0.6 },
        { type: "subtitle", text: "鏡の中のあなたが、先に、振り向いた。こちらは、まだ、動いていない。", duration: 5 },
        { type: "objective", text: "ロッカーを見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "locker2", label: "ロッカーを見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "locker2" }, volume: 0.6 },
        { type: "subtitle", text: "ロッカーが、一つ、開いている。中に、あなたの服。きれいに、畳まれて。", duration: 5 },
        { type: "objective", text: "ベンチを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "bench3", label: "ベンチを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "drip", at: { node: "bench3" }, volume: 0.6 },
        { type: "subtitle", text: "ベンチの上に、濡れた足跡。鏡の方へ、戻っていく。", duration: 5 },
        { type: "objective", text: "シャワー室を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "shower2", label: "シャワー室を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "rumble", at: { node: "shower2" }, volume: 0.6 },
        { type: "subtitle", text: "シャワーが、勝手に、出る。湯気の向こうで、人影が、髪を、洗っている。", duration: 5 },
        { type: "objective", text: "" },
        { type: "heartbeat", bpm: 108 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "z1",
      when: { type: "zone", center: [0, 0, 6.0], radius: 2.0 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鏡の中の自分だけが、一拍、遅れて、頷いた。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "jibun", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "シャワー室の前に、あなた自身が、立っている。濡れた髪。こちらを、微笑んで、見ている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "jibun", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "jibun", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "jibun2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鏡が全て、内側から、割れる。映っていたはずのあなたが、鏡の破片とともに、飛び出してくる。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "jibun2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "jibun2", visible: false },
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
        { type: "lights", group: "kg", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "更衣室の鍵が、内側から、かかる。鏡に映る出口の扉だけが、開いている。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "kg", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "jibun2", visible: true },
        { type: "move", target: "jibun2", to: [0.0, 0.0, 5.4], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "jibun2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jibun2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "jibun2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "更衣室の鏡の列",
          text: "「交代しよう」\n翌朝、更衣室の鏡の中に、あなたが、出口を探して、立っていた。",
        },
      ],
    })),
  ],
};
