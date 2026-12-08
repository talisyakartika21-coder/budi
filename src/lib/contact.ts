import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Nama wajib diisi").max(100, "Nama maksimal 100 karakter"),
  email: z.string().trim().email("Format email tidak valid").max(255, "Email terlalu panjang"),
  subject: z.string().trim().min(1, "Subjek wajib diisi").max(150, "Subjek maksimal 150 karakter"),
  message: z
    .string()
    .trim()
    .min(10, "Pesan minimal 10 karakter")
    .max(2000, "Pesan maksimal 2000 karakter"),
});

export type ContactInput = z.infer<typeof contactSchema>;
