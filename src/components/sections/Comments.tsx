import { AnimatePresence, motion } from "framer-motion";
import { ImagePlus, LogOut, MessageCircle, Send, ShieldCheck, Trash2, UserRound, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger, viewportOnce } from "@/components/space/motion";
import { useOwner } from "@/hooks/use-owner";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import {
  type Comment,
  deleteComment,
  fetchComments,
  isAvatarSizeAllowed,
  postComment,
  relativeTime,
  resizeImageToDataUrl,
} from "@/lib/comments";

const inputCls =
  "w-full rounded-xl border border-input bg-deep/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-all focus:border-primary focus:glow";

export function Comments() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [avatar, setAvatar] = useState<string | undefined>();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const owner = useOwner();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showOwnerLogin, setShowOwnerLogin] = useState(false);

  const remove = async (c: Comment) => {
    if (deletingId) return;
    if (!window.confirm(`Hapus komentar dari ${c.name}?`)) return;
    setDeletingId(c.id);
    try {
      await deleteComment(c.id);
      setComments((prev) => prev.filter((x) => x.id !== c.id));
      toast.success("Komentar dihapus.");
    } catch {
      toast.error("Komentar gagal dihapus.");
    } finally {
      setDeletingId(null);
    }
  };

  const ownerSignIn = async () => {
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) toast.error("Gagal masuk, coba lagi ya.");
  };

  const ownerSignOut = async () => {
    await supabase.auth.signOut();
    setShowOwnerLogin(false);
    toast.success("Kamu sudah keluar.");
  };

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const list = await fetchComments();
        if (active) setComments(list);
      } catch {
        if (active) toast.error("Komentar gagal dimuat, coba refresh halaman.");
      } finally {
        if (active) {
          setNow(Date.now());
          setLoading(false);
        }
      }
    };
    void refresh();
    // Perbarui waktu & ambil komentar baru dari pengunjung lain tiap 30 detik.
    const id = window.setInterval(() => void refresh(), 30_000);
    return () => {
      active = false;
      window.clearInterval(id);
    };
  }, []);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("File harus berupa gambar.");
      return;
    }
    if (!isAvatarSizeAllowed(file.size)) {
      toast.error("Ukuran foto maksimal 5MB.");
      return;
    }
    try {
      setAvatar(await resizeImageToDataUrl(file));
    } catch {
      toast.error("Foto tidak bisa dibaca, coba gambar lain.");
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const body = text.trim();
    if (body.length < 2) {
      setError("Komentar belum diisi.");
      return;
    }
    if (body.length > 500) {
      setError("Komentar maksimal 500 karakter.");
      return;
    }
    setSending(true);
    try {
      const created = await postComment({ name, text: body, ...(avatar ? { avatar } : {}) });
      setComments((prev) => [created, ...prev.filter((c) => c.id !== created.id)]);
      setNow(Date.now());
      toast.success("Komentar terkirim! Makasih ya 🚀");
      setText("");
      setAvatar(undefined);
      setError(null);
    } catch {
      toast.error("Komentar gagal dikirim, coba lagi ya.");
    } finally {
      setSending(false);
    }
  };

  return (
    <motion.div variants={stagger(0.15)} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* Form komentar */}
      <motion.form variants={fadeUp} onSubmit={submit} className="glass-card h-fit space-y-4 rounded-3xl p-6 md:p-7" noValidate>
        <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
          <MessageCircle className="h-5 w-5 text-primary-glow" /> Tinggalkan Komentar
        </h3>
        <input className={inputCls} placeholder="Nama (opsional)" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} aria-label="Nama" />
        <div>
          <textarea
            className={`${inputCls} min-h-28 resize-none`}
            placeholder="Tulis komentar kamu di sini..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={500}
            aria-label="Komentar"
            aria-invalid={!!error}
          />
          {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
        </div>
        <div>
          <p className="mb-2 text-xs text-muted-foreground">Foto Profil (opsional)</p>
          <div className="flex items-center gap-3">
            <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full border border-primary/40 bg-deep">
              {avatar ? <img src={avatar} alt="Preview foto profil" className="h-full w-full object-cover" /> : <UserRound className="h-6 w-6 text-muted-foreground" />}
            </div>
            <Button type="button" variant="orbit" size="sm" className="h-10 px-4" onClick={() => fileRef.current?.click()}>
              <ImagePlus /> {avatar ? "Ganti foto" : "Upload foto"}
            </Button>
            {avatar && (
              <button type="button" onClick={() => setAvatar(undefined)} className="text-muted-foreground hover:text-destructive" aria-label="Hapus foto">
                <X className="h-4 w-4" />
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">Maksimal 5MB · JPG, PNG, WEBP</p>
        </div>
        <Button type="submit" disabled={sending} className="h-12 w-full rounded-xl glow hover:glow-strong">
          <Send /> {sending ? "Mengirim..." : "Kirim Komentar"}
        </Button>
      </motion.form>

      {/* Daftar komentar */}
      <motion.div variants={fadeUp} className="glass-card rounded-3xl p-6 md:p-7">
        <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
          <MessageCircle className="h-5 w-5 text-primary-glow" /> Komentar ({comments.length})
        </h3>
        <div className="mt-5 max-h-[520px] space-y-3 overflow-y-auto pr-1">
          {loading && <p className="text-sm text-muted-foreground">Memuat komentar...</p>}
          {!loading && comments.length === 0 && (
            <p className="text-sm text-muted-foreground">Belum ada komentar. Jadilah yang pertama! ✨</p>
          )}
          <AnimatePresence initial={false}>
            {comments.map((c, i) => (
              <motion.article
                key={c.id}
                layout
                initial={{ opacity: 0, y: -16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: Math.min(i, 6) * 0.04 } }}
                exit={{ opacity: 0 }}
                className="flex gap-3 rounded-2xl border border-border bg-deep/60 p-4 transition-colors hover:border-primary/40"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-primary/40 bg-primary/10">
                  {c.avatar ? <img src={c.avatar} alt={`Foto ${c.name}`} className="h-full w-full object-cover" /> : <UserRound className="h-5 w-5 text-primary-glow" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="truncate text-sm font-semibold">{c.name}</p>
                    <div className="flex shrink-0 items-center gap-2">
                      <time className="font-mono text-[11px] text-muted-foreground" dateTime={new Date(c.createdAt).toISOString()}>
                        {relativeTime(c.createdAt, now)}
                      </time>
                      {owner.isOwner && (
                        <button
                          type="button"
                          onClick={() => void remove(c)}
                          disabled={deletingId === c.id}
                          className="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/15 hover:text-destructive disabled:opacity-50"
                          aria-label={`Hapus komentar dari ${c.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-1 whitespace-pre-line break-words text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Akses pemilik web */}
        <div className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">
          {owner.signedIn ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5">
                {owner.isOwner ? (
                  <>
                    <ShieldCheck className="h-4 w-4 text-primary-glow" /> Mode pemilik aktif
                  </>
                ) : (
                  <>Akun {owner.email} bukan akun pemilik.</>
                )}
              </span>
              <button type="button" onClick={() => void ownerSignOut()} className="flex items-center gap-1 hover:text-foreground">
                <LogOut className="h-3.5 w-3.5" /> Keluar
              </button>
            </div>
          ) : showOwnerLogin ? (
            <button
              type="button"
              onClick={() => void ownerSignIn()}
              className="inline-flex h-10 items-center gap-2.5 rounded-full border border-[#8E918F] bg-[#131314] pl-3 pr-3 text-sm font-medium text-[#E3E3E3]"
            >
              <svg aria-hidden="true" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
              Masuk dengan Google
            </button>
          ) : (
            <button type="button" onClick={() => setShowOwnerLogin(true)} className="hover:text-foreground">
              Pemilik web? Masuk
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
