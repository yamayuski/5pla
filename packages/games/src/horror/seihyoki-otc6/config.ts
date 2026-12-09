import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「製氷機の音」の演出データ。
 * 廊下灯 group corr、製氷機 ice-machine、客室扉 door-1〜5、人影 guest / housekeeper。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "seihyoki-otc6",
  title: "製氷機の音",
  intro: [
    "出張先のビジネスホテル。夜中に、喉が渇いて、廊下に出た。",
    "製氷機の音が、遠くで、鳴っている。",
  ],
  spawn: { position: [0, 1.6, 1.5], lookAt: [0, 1.5, 15] },
  fog: { color: [0.05, 0.04, 0.04], density: 0.012 },
  ambient: { intensity: 0.2, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: false, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "chime", at: "player", volume: 0.2 },
        { type: "subtitle", text: "出張先のビジネスホテル。夜中に、喉が渇いて、廊下に出た。", duration: 5 },
        { type: "objective", text: "廊下の突き当たりの製氷機まで行く" },
      ],
    },
    {
      id: "note",
      when: { type: "interact", target: "note", label: "注意書きを読む", maxDistance: 3 },
      actions: [
        { type: "subtitle", text: "『本日の宿泊客：一名』。……この階に、泊まっているのは、あなただけ。", duration: 5 },
      ],
    },
    {
      id: "ice1",
      when: { type: "time", at: 30 },
      actions: [
        { type: "sound", sound: "drip", at: { node: "ice-machine" }, volume: 0.6 },
        { type: "subtitle", text: "ガラガラ。製氷機の氷が、一回、落ちた。", duration: 3 },
        { type: "heartbeat", bpm: 70 },
      ],
    },
    {
      id: "p1",
      when: { type: "interact", target: "plate-1", label: "部屋番号を見る", maxDistance: 3 },
      requires: ["ice1"],
      actions: [
        { type: "subtitle", text: "501。この階の、あなたの部屋は、どれだった？", duration: 4 },
      ],
    },
    {
      id: "ice2",
      when: { type: "time", at: 70 },
      actions: [
        { type: "sound", sound: "drip", at: { node: "ice-machine" }, volume: 0.7 },
        { type: "sound", sound: "knock", at: { node: "door-1" }, volume: 0.5 },
        { type: "subtitle", text: "ガラガラ。氷が落ちる。……すぐ近くの客室の扉が、内側から、コン、と叩かれた。", duration: 5 },
        { type: "heartbeat", bpm: 80 },
      ],
    },
    {
      id: "ice3",
      when: { type: "time", at: 105 },
      actions: [
        { type: "sound", sound: "drip", at: { node: "ice-machine" }, volume: 0.8 },
        { type: "sound", sound: "knock", at: { node: "door-3" }, volume: 0.6 },
        { type: "visible", target: "guest", visible: true },
        { type: "subtitle", text: "ガラガラ。次は、三つ先の部屋。廊下の奥に、浴衣の客が、立っている。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "guest-gone",
      when: { type: "lookAway", target: "guest", minAngleDeg: 65 },
      requires: ["guest"],
      actions: [
        { type: "visible", target: "guest", visible: false },
        { type: "sound", sound: "step", at: "behind", volume: 0.4 },
      ],
    },
    {
      id: "ice4",
      when: { type: "time", at: 145 },
      actions: [
        { type: "sound", sound: "drip", at: { node: "ice-machine" }, volume: 0.9 },
        { type: "lights", group: "corr", on: false },
        { type: "sound", sound: "knock", at: { node: "door-5" }, volume: 0.7 },
        { type: "drone", level: 0.3 },
        { type: "subtitle", text: "ガラガラ。氷の落ちる音が、一部屋ごとに、あなたの方へ近づく。廊下の灯りが落ちた。", duration: 5 },
        { type: "heartbeat", bpm: 105 },
      ],
    },
    {
      id: "dark-on",
      when: { type: "after", trigger: "ice4", delay: 5 },
      actions: [
        { type: "lights", group: "corr", on: true },
        { type: "flicker", duration: 0.6 },
        { type: "visible", target: "housekeeper", visible: true },
        { type: "subtitle", text: "製氷機の前に、客室係が、背を向けて立っている。氷を、ずっと、すくっている。", duration: 5 },
        { type: "heartbeat", bpm: 122 },
        { type: "objective", text: "自分の部屋へ戻る" },
      ],
    },
    {
      id: "door",
      when: { type: "interact", target: "plate-5", label: "自分の部屋の扉を確かめる", maxDistance: 3 },
      requires: ["dark-on"],
      unless: SCARES,
      actions: [
        { type: "door", door: "door-5", state: "unlock" },
        { type: "door", door: "door-5", state: "open" },
        { type: "sound", sound: "slam", at: { node: "door-5" }, volume: 0.9 },
        { type: "move", target: "housekeeper", to: [0, 0, 10], duration: 1.0 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "部屋の扉は、開かない。背後で、氷が、ざあっと、落ちる音。", duration: 5 },
      ],
    },
    {
      id: "auto",
      when: { type: "after", trigger: "dark-on", delay: 34 },
      unless: ["door", "scare-hit", "scare-timeout"],
      actions: [
        { type: "move", target: "housekeeper", to: [0, 0, 10], duration: 1.5 },
        { type: "sound", sound: "drip", at: "behind", volume: 1.0 },
        { type: "heartbeat", bpm: 148 },
        { type: "objective", text: "" },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "housekeeper", maxAngleDeg: 25, maxDistance: 18 },
      requiresAny: ["door", "auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "housekeeper" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "housekeeper" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "製氷機の音",
          text: "翌朝、チェックアウトのとき、フロントは言った。「この階は、改装中で、宿泊客はいません」\n製氷機の製氷皿には、氷ではなく、あなたの部屋の鍵が、凍りついていた。",
        },
      ],
    })),
  ],
};
