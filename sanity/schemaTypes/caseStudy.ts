import { defineType, defineField } from "sanity";

export const caseStudy = defineType({
  name: "caseStudy",
  title: "Case study",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "customer", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "customer", type: "string", validation: (r) => r.required() }),
    defineField({ name: "industry", type: "string" }),
    defineField({ name: "logo", type: "image" }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({ name: "metric", type: "string", description: "Headline result, e.g. 63%" }),
    defineField({ name: "metricLabel", type: "string", description: "e.g. fewer incidents" }),
    defineField({
      name: "results",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "value", type: "string" },
            { name: "label", type: "string" },
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        },
      ],
    }),
    defineField({ name: "body", type: "blockContent" }),
    defineField({ name: "publishedAt", type: "datetime", initialValue: () => new Date().toISOString() }),
  ],
  preview: { select: { title: "customer", subtitle: "title" } },
});
