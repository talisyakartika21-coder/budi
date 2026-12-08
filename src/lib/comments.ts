import { supabase } from "@/integrations/supabase/client";

export type Comment = {
  id: string;
  name: string;
  text: string;
  avatar?: string;
  createdAt: number;
};

export const MAX_AVATAR_BYTES = 5 * 1024 * 1024;
export const DEFAULT_NAME = "Pengunjung";

export function isAvatarSizeAllowed(bytes: number): boolean {
  return bytes <= MAX_AVATAR_BYTES;
}

export function normalizeName(name: string): string {
  const trimmed = name.trim();
  return trimmed.length > 0 ? trimmed.slice(0, 60) : DEFAULT_NAME;
}

export function relativeTime(timestamp: number, now: number): string {
  const diff = Math.max(0, now - timestamp);
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

/** Kecilkan foto jadi avatar persegi agar ringan disimpan. */
export function resizeImageToDataUrl(file: File, size = 128): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read-failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("decode-failed"));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("no-canvas"));
        const side = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

type CommentRow = { id: string; name: string; body: string; avatar: string | null; created_at: string };

function toComment(r: CommentRow): Comment {
  return { id: r.id, name: r.name, text: r.body, createdAt: new Date(r.created_at).getTime(), ...(r.avatar ? { avatar: r.avatar } : {}) };
}

/** Ambil semua komentar (terbaru dulu) dari database — terlihat oleh semua pengunjung. */
export async function fetchComments(): Promise<Comment[]> {
  const { data, error } = await supabase
    .from("visitor_comments")
    .select("id, name, body, avatar, created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw error;
  return (data ?? []).map(toComment);
}

export async function postComment(input: { name: string; text: string; avatar?: string }): Promise<Comment> {
  const { data, error } = await supabase
    .from("visitor_comments")
    .insert({ name: normalizeName(input.name), body: input.text, avatar: input.avatar ?? null })
    .select("id, name, body, avatar, created_at")
    .single();
  if (error) throw error;
  return toComment(data);
}

/** Hapus komentar — hanya berhasil untuk pemilik web (dicek oleh database). */
export async function deleteComment(id: string): Promise<void> {
  const { data, error } = await supabase.from("visitor_comments").delete().eq("id", id).select("id");
  if (error) throw error;
  if (!data || data.length === 0) throw new Error("not-allowed");
}
