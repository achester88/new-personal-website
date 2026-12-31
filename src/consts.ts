// Global site configuration for achester88 (migrated to Naptie/tylant)
import * as config from "astro:env/client";
import STATS from "../content/snapshot/article-stats.json";
import COMMENTS from "../content/snapshot/article-comments.json";

type Comment = (typeof COMMENTS)[number];

export const kEnableBackend = false;
export const kEnableClick = true && kEnableBackend;
export const kEnableComment = true && kEnableBackend;
export const kEnableReaction = true && kEnableBackend;

export const kEnableSearch = true;
export const kEnableArchive = true;
export const kEnablePrinting = true && kEnableArchive;

export const kSiteTitle: string = config.SITE_TITLE || "achester88";
export const kSiteLogo: string = kSiteTitle;
export const kSiteIndexTitle: string = config.SITE_INDEX_TITLE || kSiteTitle;
export const kSiteDescription: string =
  config.SITE_DESCRIPTION || "Personal website of Anthony Chester — blog posts, Rust projects, and experiments.";
export const kSiteAuthor = "Anthony Chester";
export const kAuthorEmail = "anthonychester71@gmail.com";
export const kGithubUrl = "https://github.com/achester88";
export const kRepoUrl = "https://github.com/achester88/personal-website";

export const kBaiduVeriCode: string | undefined =
  config.BAIDU_VERIFICATION_CODE;

export const kUrlBase = (config.URL_BASE || "").replace(/\/$/, "");

export const kArticleStats = STATS;

export const kCommentInfo = (() => {
  const map = new Map<string, Comment[]>();
  for (const comment of COMMENTS) {
    const { articleId } = comment;
    if (!map.has(articleId)) {
      map.set(articleId, []);
    }
    map.get(articleId)?.push(comment);
  }
  return map;
})();

export const kCommentList = COMMENTS;

export const kFriendLinks = [
  {
    name: "mcserver.anthonychester.dev",
    url: "https://mcserver.anthonychester.dev",
    desc: "Companion Minecraft server link preserved from the previous site.",
  },
];

export const kServers = (() => {
  const servers = (config.BACKEND_ADDR || "")
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  if (kEnableBackend && servers.length === 0) {
    throw new Error(
      "kServers is empty, please set BACKEND_ADDR in .env, or disable kEnableBackend in consts.ts"
    );
  }
  return servers;
})();
