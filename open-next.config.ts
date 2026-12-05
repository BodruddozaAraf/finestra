import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import kvNextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/kv-next-tag-cache";

/**
 * Cloudflare build settings. Pages and Sanity reads are cached in KV (free, no
 * card on the account; R2 is the alternative if the account ever has one), and
 * the "sanity" tag that the publish webhook expires lives in KV too. A change
 * the shop publishes shows within about a minute.
 */
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  tagCache: kvNextTagCache,
});
