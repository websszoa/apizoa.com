declare module "*.mdx" {
  import type { ComponentType } from "react";

  export const metadata: {
    slug: string;
    type: "notice" | "blog" | "changelog" | "newsletter";
    title: string;
    description: string;
    date: string;
  };

  const MDXContent: ComponentType;
  export default MDXContent;
}
