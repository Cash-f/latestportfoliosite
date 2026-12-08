import { createClient } from "contentful";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
});

const fileUrl = (asset) =>
  asset?.fields?.file?.url ? `https:${asset.fields.file.url}` : null;

// "Cel Shader Development" becomes "cel-shader-development"
const slugify = (text = "") =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const fetchProjects = async () => {
  try {
    const response = await client.getEntries({ content_type: "project" });

    return response.items.map((item) => {
      const f = item.fields;

      return {
        id: item.sys.id,
        slug: slugify(f.title) || item.sys.id,
        title: f.title,
        role: f.role,
        category: f.category,
        tech: f.tech || [],

        imageUrl: fileUrl(f.image) || "/placeholder.png",

        image2Url: fileUrl(f.image2),
        image2Subtitle: f.image2Subtitle || null,

        image3Url: fileUrl(f.image3),
        image3Subtitle: f.image3Subtitle || null,

        longDescription: f.longDescription,
        shortDescription: f.shortDescription || null,

        features: f.features
          ? Array.isArray(f.features)
            ? f.features
            : f.features.split("\n").filter((line) => line.trim() !== "")
          : [],

        challenges: f.challenges,

        links: f.links || null,
      };
    });
  } catch (error) {
    console.error("Contentful Error:", error);
    return [];
  }
};
