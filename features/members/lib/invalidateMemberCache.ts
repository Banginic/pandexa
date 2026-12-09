import { TAGS } from "@/constants/tags";
import { redisDel, redisIncr } from "@/lib/redis";

export async function invalidateMemberCache(slug?: string) {
  const operations = [redisIncr(`${TAGS.member}:version`)];

  if (slug) {
    operations.push(redisDel(`${TAGS.member}:${slug}`));
  }

  await Promise.all(operations);
}
