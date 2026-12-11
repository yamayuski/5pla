import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「鍾乳洞の受付小屋」の演出データ。
 * カウンター counter2 → ticketbox → dounai → tetsutobira の interact 連鎖、zone 発火の放送、人影 kanko / kanko2、出口 exit-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "shounyudo-uketsuke-jf5x",
  title: "鍾乳洞の受付小屋",
  intro: [
    "観光鍾乳洞の閉園後。",
    "遠くで、水の滴る音。",
  ],
  spawn: { position: [0, 1.6, 0.9], lookAt: [0, 1.3, 5] },
  fog: { color: [0.04, 0.045, 0.04], density: 0.04 },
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
        { type: "subtitle", text: "観光鍾乳洞の閉園後。入洞者数を、数える。", duration: 5 },
        { type: "objective", text: "入洞カウンターを見る" },
      ],
    },
    {
      id: "s0",
      when: { type: "interact", target: "counter2", label: "入洞カウンターを見る", maxDistance: 3 },
      requires: ["intro"],
      actions: [
        { type: "sound", sound: "buzz", at: { node: "counter2" }, volume: 0.6 },
        { type: "subtitle", text: "入洞者数が、出洞者数を、十二人、上回っている。差は、毎秒、広がる。", duration: 5 },
        { type: "objective", text: "チケット箱を見る" },
        { type: "heartbeat", bpm: 76 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s1",
      when: { type: "interact", target: "ticketbox", label: "チケット箱を見る", maxDistance: 3 },
      requires: ["s0"],
      actions: [
        { type: "sound", sound: "rattle", at: { node: "ticketbox" }, volume: 0.6 },
        { type: "subtitle", text: "チケット箱の半券が、全て、今日の日付。購入者の署名が、同じ筆跡。", duration: 5 },
        { type: "objective", text: "洞内マイクを見る" },
        { type: "heartbeat", bpm: 90 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s2",
      when: { type: "interact", target: "dounai", label: "洞内マイクを見る", maxDistance: 3 },
      requires: ["s1"],
      actions: [
        { type: "sound", sound: "static", at: { node: "dounai" }, volume: 0.6 },
        { type: "subtitle", text: "洞内マイクから、ガイドの声。「足元に、お気をつけください」。反響が、いつまでも続く。", duration: 5 },
        { type: "objective", text: "鉄扉を見る" },
        { type: "heartbeat", bpm: 100 },
        { type: "flicker", duration: 0.4 },
      ],
    },
    {
      id: "s3",
      when: { type: "interact", target: "tetsutobira", label: "鉄扉を見る", maxDistance: 3 },
      requires: ["s2"],
      actions: [
        { type: "sound", sound: "thud", at: { node: "tetsutobira" }, volume: 0.6 },
        { type: "subtitle", text: "鉄扉が、内側から、叩かれる。足音が、二度、聞こえた。一度は、進む音。一度は、戻る音。", duration: 5 },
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
        { type: "subtitle", text: "洞内の放送が、一斉に、流れる。「皆様、そろそろ、出口です」。", duration: 5 },
        { type: "heartbeat", bpm: 104 },
      ],
    },
    {
      id: "a1",
      when: { type: "time", at: 110 },
      actions: [
        { type: "visible", target: "kanko", visible: true },
        { type: "sound", sound: "footsteps", at: "behind", volume: 0.4 },
        { type: "subtitle", text: "鉄扉の格子の向こうに、観光客の列。全員、洞内用の黄色いヘルメットで、同じ向きに、前を向いている。", duration: 4 },
        { type: "heartbeat", bpm: 98 },
      ],
    },
    {
      id: "a1-gone",
      when: { type: "lookAway", target: "kanko", minAngleDeg: 70 },
      requires: ["a1"],
      actions: [
        { type: "visible", target: "kanko", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "b1",
      when: { type: "time", at: 150 },
      actions: [
        { type: "visible", target: "kanko2", visible: true },
        { type: "flicker", duration: 0.5 },
        { type: "subtitle", text: "鉄扉が、きしみ、開く。出てきた観光客の全員が、一つ前の人の背中を、掴んでいる。先頭は、あなた。", duration: 5 },
        { type: "heartbeat", bpm: 108 },
      ],
    },
    {
      id: "b1-gone",
      when: { type: "lookAway", target: "kanko2", minAngleDeg: 70 },
      requires: ["b1"],
      actions: [
        { type: "visible", target: "kanko2", visible: false },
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
        { type: "lights", group: "sj", on: false },
        { type: "drone", level: 0.3 },
        { type: "heartbeat", bpm: 116 },
        { type: "subtitle", text: "鉄扉の向こうの足音が、全て、止まる。", duration: 5 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "lights",
      when: { type: "after", trigger: "lock", delay: 3 },
      actions: [
        { type: "lights", group: "sj", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "kanko2", visible: true },
        { type: "move", target: "kanko2", to: [0.0, 0.0, 5.0], duration: 6 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "kanko2", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["lock"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanko2" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 325 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "kanko2" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "鍾乳洞の受付小屋",
          text: "「足元に、お気をつけください」\n翌朝、入洞者数は、一人、増えていた。出洞者数は、変わらなかった。ヘルメットの名札には、あなたの名前があった。",
        },
      ],
    })),
  ],
};
