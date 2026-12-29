import type {MetadataRoute} from "next";
import {siteConfig} from "@/lib/site-config";
export default function robots():MetadataRoute.Robots {
  const { origin, indexable } = siteConfig();
  return indexable
    ? { rules: { userAgent:"*", allow:"/", disallow:["/api/","/admin/"] }, sitemap: new URL("/sitemap.xml",origin).href }
    : { rules: { userAgent:"*", disallow:"/" } };
}
