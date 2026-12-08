import { createClient } from "contentful";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
});

export const fetchProjects = async () => {
  try {
    const response = await client.getEntries({ content_type: "project" });

    return response.items.map((item) => {
      const f = item.fields;

      console.log(f.title, Object.keys(f), f.shortDescription);

      return {
        id: item.sys.id,
        title: f.title,
        role: f.role,
        category: f.category,
        tech: f.tech || [],

        imageUrl: f.image?.fields?.file?.url
          ? `https:${f.image.fields.file.url}`
          : "/placeholder.png",

        image2Url: f.image2?.fields?.file?.url
          ? `https:${f.image2.fields.file.url}`
          : null,
        image2Subtitle: f.image2Subtitle || null,

        image3Url: f.image3?.fields?.file?.url
          ? `https:${f.image3.fields.file.url}`
          : null,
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
