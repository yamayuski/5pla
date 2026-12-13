import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「雷観測小屋の記録」の演出データ。
 * interact 連鎖、zone 発火、人影 rai-kage / rai-kage2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "rai-kansoku-goya-jmyc",
  title: "雷観測小屋の記録",
  intro: [
    "雷の山頂。",
    "遠雷。",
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
        { type: "subtitle", text: "雷の山頂。落雷を、記録する。", duration: 5 },
        { type: "objective", text: "記録計を見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "kirokukei", label: "記録計を見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "kirokukei" }, volume: 0.6 },
        { type: "subtitle", text: "記録計の針が、振り切れる。記録紙に、人の手の形の、波形。", duration: 5 },
        { type: "objective", text: "避雷針盤を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "hiraishin", label: "避雷針盤を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "hiraishin" }, volume: 0.6 },
        { type: "subtitle", text: "避雷針盤のランプが、ひとつずつ、消えていく。避雷針が、折れた、と、言っている。", duration: 5 },
        { type: "objective", text: "無線機を見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "musenki", label: "無線機を見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "musenki" }, volume: 0.6 },
        { type: "subtitle", text: "無線機から、雨音と、息づかい。小声で、あなたの名前を、呼ぶ。", duration: 5 },
        { type: "objective", text: "観測日誌を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "nisshi", label: "観測日誌を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "knock", at: { node: "nisshi" }, volume: 0.6 },
        { type: "subtitle", text: "日誌に、見覚えのない筆跡。「窓の外、また、一人」。", duration: 5 },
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
        { type: "subtitle", text: "稲光。数えるまもなく、雷鳴が、足元から、響いた。ゼロ秒。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "rai-kage", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "稲光の窓に、黒い人影の、輪郭。閃光のたび、位置が、近づく。足音は、聞こえない。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "rai-kage", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "rai-kage", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "rai-kage2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "稲光が、止まらない。閃光ごとに、窓一面の人影が、一歩ずつ、小屋に、近づく。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "rai-kage2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "rai-kage2", visible: false },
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
        { type: "lights", group: "rk", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "小屋の電源が、落ちる。稲光だけが、部屋を、照らす。光るたび、人影が、壁際に、増える。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "rk", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "rai-kage2", visible: true },
        { type: "move", target: "rai-kage2", to: [0.0, 0.0, 4.95], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "rai-kage2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rai-kage2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "rai-kage2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "雷観測小屋の記録",
          text: "「ひかった、ね」\n翌朝、観測小屋の記録紙には、雷の波形に混じって、あなたの心拍の、波形が、残っていた。",
        },
      ],
    })),
  ],
};
