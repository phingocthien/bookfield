import * as z from "zod";

export const uploadFormSchema = z.object({
  pdfFile: z.any().refine((file) => file instanceof File, "PDF file is required"),
  coverImage: z.any().optional(),
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  voice: z.string().min(1, "Voice is required"),
});

export type UploadFormValues = z.infer<typeof uploadFormSchema>;
