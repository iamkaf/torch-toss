import { Capability, Readiness, beforeAll, describe, expect, pos, test } from "@teakit/test";
import type { ItemId, TeaKitTestContext } from "@teakit/test";

const launch = pos(0.5, 70, 0.5);
const landing = pos(0, 70, 2);

describe.configure({
  timeout: "6m",
  readiness: [Readiness.World, Readiness.Player],
  capabilities: [
    Capability.ClientInput,
    Capability.ClientScreenshot,
    Capability.PlayerUseItem,
    Capability.PlayerInventory,
    Capability.RuntimeSummary,
    Capability.RuntimeTiming,
    Capability.ServerCommands,
    Capability.WorldBlock,
    Capability.WorldEntities,
    Capability.WorldTime,
  ],
});

// A server ignores item use from a player who joined less than 60 ticks ago, until the client reports
// that it has loaded. Waiting those ticks out keeps an early throw from vanishing.
beforeAll(async (ctx) => {
  const start = await gameTime(ctx);
  while ((await gameTime(ctx)) < start + 61) await ctx.runtime.wait(100);
});

test("places every supported torch where it lands", async (ctx) => {
  const version = (await ctx.runtime.summary()).minecraftVersion ?? "0";
  await prepare(ctx);

  try {
    const torches = [
      ["torchtoss:throwable_torch", "minecraft:torch"],
      ["torchtoss:throwable_soul_torch", "minecraft:soul_torch"],
      ["torchtoss:throwable_redstone_torch", "minecraft:redstone_torch"],
      ...(atLeast(version, "26.1") ? [["torchtoss:throwable_copper_torch", "minecraft:copper_torch"] as const] : []),
    ] as const;

    for (const [throwable, placed] of torches) {
      await ctx.commands.run(`/setblock ${landing.x} ${landing.y} ${landing.z} minecraft:air`);
      await ctx.player.teleport(launch);
      await holdAfterMoving(ctx, throwable);
      await ctx.player.lookAt(pos(0.5, 70, 2.5));
      await ctx.player.useItem();
      await expect(async () => (await ctx.world.block(landing)).id)
        .toEventuallyEqual(placed, { timeout: "5s", interval: 100 });
    }

    await ctx.client.screenshot(`torchtoss-throwables-${version}`);
  } finally {
    await cleanup(ctx);
  }
});

test("a thrown torch kills a nearby mob", async (ctx) => {
  await cleanup(ctx);
  try {
    await assertMobHit(ctx);
  } finally {
    await cleanup(ctx);
  }
});

async function gameTime(ctx: TeaKitTestContext): Promise<number> {
  const time = (await ctx.world.time()).gameTime;
  if (time === undefined) throw new Error("The runtime did not report the world's game time");
  return time;
}

async function prepare(ctx: TeaKitTestContext) {
  await cleanup(ctx);
  await ctx.commands.batch([
    "/gamemode creative @s",
    "/clear @s",
    "/fill -2 69 0 4 69 12 minecraft:stone replace",
    "/fill -2 70 0 4 75 12 minecraft:air replace",
    "/tp @s 0.5 70 0.5",
  ]);
}

async function assertMobHit(ctx: TeaKitTestContext) {
  const type = "minecraft:cow";
  const arenaY = 200;
  const arena = pos(0.5, arenaY, 8.5);

  await ctx.commands.batch([
    "/gamemode creative @s",
    `/fill -2 ${arenaY - 1} 6 2 ${arenaY - 1} 10 minecraft:stone replace`,
    `/fill -2 ${arenaY} 6 2 ${arenaY + 5} 10 minecraft:air replace`,
    `/summon ${type} ${arena.x} ${arena.y} ${arena.z} {NoAI:1b,Health:1.0f}`,
  ]);

  const mobs = ctx.entities.query({ type, origin: arena, radius: 16 });
  await mobs.waitForCount(1, { timeout: "3s" });
  await ctx.player.teleport(pos(0.5, arenaY, 7));
  await holdAfterMoving(ctx, "torchtoss:throwable_torch");
  await ctx.player.lookAt(pos(0.5, arenaY + 0.5, 8.5));

  await ctx.player.useItem();
  await ctx.runtime.wait(650);
  await mobs.waitForCount(0, { timeout: "7s" });
}

async function cleanup(ctx: TeaKitTestContext) {
  for (const type of ["minecraft:item", "minecraft:snowball", "minecraft:cow"] as const) {
    await ctx.entities.query({ type, origin: pos(0, 100, 0), radius: 160 }).removeAll();
  }
  await ctx.commands.batch([
    "/clear @s",
    "/fill -2 69 0 4 75 12 minecraft:air replace",
    "/fill -2 199 6 2 205 10 minecraft:air replace",
  ]);
}

/**
 * Swaps in a different item after a teleport and waits until the client holds it. The server sends
 * packets in order, so the client has moved too, and lookAt aims from the new spot, not the old one.
 */
async function holdAfterMoving(ctx: TeaKitTestContext, item: ItemId) {
  await ctx.commands.run(replaceMainHand(item));
  await ctx.player.inventory().waitForItem(item, { selected: true, timeout: "5s" });
}

function replaceMainHand(item: ItemId): string {
  return `/item replace entity @s weapon.mainhand with ${item}`;
}

function atLeast(actual: string, expected: string): boolean {
  return compareVersions(actual, expected) >= 0;
}

function compareVersions(left: string, right: string): number {
  const a = left.split(/[.-]/).map((part) => Number.parseInt(part, 10) || 0);
  const b = right.split(/[.-]/).map((part) => Number.parseInt(part, 10) || 0);
  for (let index = 0; index < Math.max(a.length, b.length); index += 1) {
    const difference = (a[index] ?? 0) - (b[index] ?? 0);
    if (difference !== 0) return difference;
  }
  return 0;
}
