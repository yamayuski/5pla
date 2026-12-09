import type { HorrorConfig } from "@5pla/horror-kit/types";

/**
 * 「内見」の演出データ。
 * 廊下の照明 group hall、納戸の照明 group rc、人影 agent / tenant（最初は非表示）、扉 room-a/b/c と ldk-door。
 */
const SCARES = ["scare-hit", "scare-timeout"];

export const config: HorrorConfig = {
  slug: "naiken-f34x",
  title: "内見",
  intro: [
    "中古マンションの空き部屋を、内見に来た。担当者は「下で待っています」と言って去った。",
    "間取り図は2LDK。扉は、三つのはず。",
  ],
  spawn: { position: [0, 1.6, 1.0], lookAt: [0, 1.5, 12] },
  fog: { color: [0.03, 0.03, 0.03], density: 0.016 },
  ambient: { intensity: 0.1, color: [0.8, 0.85, 0.9] },
  flashlight: { enabled: true, intensity: 0.9, angleDeg: 38, range: 14, color: [1, 0.96, 0.88] },
  walkSpeed: 0.085,
  droneLevel: 0.05,
  triggers: [
    {
      id: "intro",
      when: { type: "time", at: 1 },
      actions: [
        { type: "sound", sound: "static", at: "player", volume: 0.3 },
        { type: "subtitle", text: "担当「ごゆっくりどうぞ。私は下で待っていますので」", duration: 5 },
        { type: "objective", text: "部屋を一通り見て回る" },
      ],
    },
    {
      id: "plan-look",
      when: { type: "look", target: "plan", maxAngleDeg: 30, maxDistance: 5 },
      actions: [
        { type: "subtitle", text: "間取り図：洋室A、洋室B、LDK。扉は、三つのはず。", duration: 5 },
      ],
    },
    {
      id: "open-a",
      when: { type: "interact", target: "sign-a", label: "洋室Aを見る", maxDistance: 3 },
      actions: [
        { type: "door", door: "room-a", state: "unlock" },
        { type: "door", door: "room-a", state: "open" },
        { type: "sound", sound: "creak", at: { node: "room-a" }, volume: 0.6 },
        { type: "subtitle", text: "がらんとした六畳間。押入れの戸が、指一本ぶん開いている。", duration: 5 },
      ],
    },
    {
      id: "open-b",
      when: { type: "interact", target: "sign-b", label: "洋室Bを見る", maxDistance: 3 },
      actions: [
        { type: "door", door: "room-b", state: "unlock" },
        { type: "door", door: "room-b", state: "open" },
        { type: "sound", sound: "creak", at: { node: "room-b" }, volume: 0.6 },
        { type: "subtitle", text: "床に、ベッドの跡だけが四角く残っている。……足の側が、削れている。", duration: 5 },
      ],
    },
    {
      id: "count-doors",
      when: { type: "time", at: 50 },
      actions: [
        { type: "subtitle", text: "廊下の右側、奥にもう一枚扉がある。間取り図には、ない。", duration: 5 },
        { type: "sound", sound: "knock", at: { node: "room-c" }, volume: 0.6 },
        { type: "heartbeat", bpm: 76 },
      ],
    },
    {
      id: "knock2",
      when: { type: "time", at: 100 },
      actions: [
        { type: "sound", sound: "knock", at: { node: "room-c" }, volume: 0.8 },
        { type: "flicker", duration: 0.5 },
        { type: "lights", group: "hall", on: false },
        { type: "subtitle", text: "コン、コン。……内側から、こちらの数に合わせて叩かれた。", duration: 5 },
      ],
    },
    {
      id: "lights-back",
      when: { type: "after", trigger: "knock2", delay: 2.5 },
      actions: [
        { type: "lights", group: "hall", on: true },
        { type: "flicker", duration: 0.7 },
        { type: "sound", sound: "step", at: "behind", volume: 0.5 },
        { type: "visible", target: "agent", visible: true },
        { type: "subtitle", text: "廊下の奥に、担当者が立っている。……下で待っているはずなのに。", duration: 5 },
        { type: "heartbeat", bpm: 90 },
      ],
    },
    {
      id: "agent-gone",
      when: { type: "lookAway", target: "agent", minAngleDeg: 60 },
      requires: ["lights-back"],
      actions: [
        { type: "visible", target: "agent", visible: false },
        { type: "sound", sound: "whisper", at: "behind", volume: 0.5 },
      ],
    },
    {
      id: "lock",
      when: { type: "time", at: 160 },
      actions: [
        { type: "door", door: "room-a", state: "close" },
        { type: "door", door: "room-b", state: "close" },
        { type: "sound", sound: "slam", at: "behind", volume: 0.8 },
        { type: "shake", intensity: 0.03, duration: 1.5 },
        { type: "subtitle", text: "玄関の方で、鍵の回る音。", duration: 4 },
        { type: "drone", level: 0.25 },
        { type: "heartbeat", bpm: 110 },
        { type: "objective", text: "納戸の扉を確かめる" },
      ],
    },
    {
      id: "open-c",
      when: { type: "interact", target: "sign-c", label: "扉を開ける", maxDistance: 3 },
      requires: ["lock"],
      unless: SCARES,
      actions: [
        { type: "door", door: "room-c", state: "unlock" },
        { type: "door", door: "room-c", state: "open" },
        { type: "lights", group: "rc", on: true },
        { type: "visible", target: "tenant", visible: true },
        { type: "sound", sound: "creak", at: { node: "room-c" }, volume: 0.8 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "四畳ほどの部屋。壁に向かって、誰かが立っている。", duration: 5 },
      ],
    },
    {
      id: "open-c-auto",
      when: { type: "after", trigger: "lock", delay: 32 },
      unless: ["open-c", "scare-hit", "scare-timeout"],
      actions: [
        { type: "door", door: "room-c", state: "unlock" },
        { type: "door", door: "room-c", state: "open" },
        { type: "lights", group: "rc", on: true },
        { type: "visible", target: "tenant", visible: true },
        { type: "sound", sound: "creak", at: { node: "room-c" }, volume: 0.8 },
        { type: "heartbeat", bpm: 135 },
        { type: "objective", text: "" },
        { type: "subtitle", text: "扉が、内側から開いた。壁を向いて立つ人影の肩が、ゆっくり回りはじめる。", duration: 5 },
      ],
    },
    {
      id: "scare-hit",
      when: { type: "look", target: "tenant", maxAngleDeg: 20, maxDistance: 14 },
      requiresAny: ["open-c", "open-c-auto"],
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tenant" },
      ],
    },
    {
      id: "scare-timeout",
      when: { type: "time", at: 330 },
      unless: SCARES,
      actions: [
        { type: "jumpscare", figure: "tenant" },
      ],
    },
    ...SCARES.map((id) => ({
      id: `end-${id}`,
      when: { type: "after" as const, trigger: id, delay: 2.4 },
      actions: [
        {
          type: "end" as const,
          title: "内見",
          text: "不動産会社の記録では、その部屋は「内見の予約なし」。\n翌日、新しい間取り図には扉が四つ、描き足されていた。",
        },
      ],
    })),
  ],
};
