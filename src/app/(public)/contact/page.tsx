"use client";

import { useState, useRef, type FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { submitContact } from "./_actions/submit";

export default function ContactPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (form: FormData) => {
    const errs: Record<string, string> = {};
    if (!form.get("name")) errs.name = "お名前は必須です";
    const email = form.get("email") as string;
    if (!email) errs.email = "メールアドレスは必須です";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "正しいメールアドレスを入力してください";
    if (!form.get("message")) errs.message = "お問い合わせ内容は必須です";
    return errs;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    const result = await submitContact(form);
    setIsSubmitting(false);
    if (result.error) {
      setErrors({ form: result.error });
      return;
    }
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="font-mincho text-2xl tracking-[0.2em] text-sumi">
            送信完了
          </h1>
          <div className="gold-separator" />
          <p className="text-sm tracking-wider text-sumi/60">
            お問い合わせいただきありがとうございます。
          </p>
          <p className="mt-2 text-sm tracking-wider text-sumi/60">
            内容を確認の上、担当者よりご連絡いたします。
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="washi-bg py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h1 className="font-mincho text-3xl tracking-[0.3em] text-sumi md:text-4xl">お問い合わせ</h1>
          <div className="gold-separator" />
          <p className="mt-4 text-xs tracking-wider text-sumi/50">
            下記フォームよりお気軽にお問い合わせください
          </p>
        </div>
      </section>

      <section ref={ref} className="py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto max-w-xl px-6 lg:px-8"
        >
          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            {errors.form && (
              <p className="text-center text-xs text-shu">{errors.form}</p>
            )}

            {/* Name */}
            <div>
              <label className="mb-2 block text-xs tracking-[0.15em] text-sumi/60">
                お名前 <span className="text-shu">*</span>
              </label>
              <input
                type="text"
                name="name"
                className="w-full border-b border-sumi/20 bg-transparent px-0 py-3 text-sm tracking-wider text-sumi outline-none transition-colors focus:border-shu"
              />
              {errors.name && <p className="mt-1 text-xs text-shu">{errors.name}</p>}
            </div>

            {/* Furigana */}
            <div>
              <label className="mb-2 block text-xs tracking-[0.15em] text-sumi/60">フリガナ</label>
              <input
                type="text"
                name="furigana"
                className="w-full border-b border-sumi/20 bg-transparent px-0 py-3 text-sm tracking-wider text-sumi outline-none transition-colors focus:border-shu"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-xs tracking-[0.15em] text-sumi/60">
                メールアドレス <span className="text-shu">*</span>
              </label>
              <input
                type="email"
                name="email"
                className="w-full border-b border-sumi/20 bg-transparent px-0 py-3 text-sm tracking-wider text-sumi outline-none transition-colors focus:border-shu"
              />
              {errors.email && <p className="mt-1 text-xs text-shu">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-xs tracking-[0.15em] text-sumi/60">お電話番号</label>
              <input
                type="tel"
                name="phone"
                className="w-full border-b border-sumi/20 bg-transparent px-0 py-3 text-sm tracking-wider text-sumi outline-none transition-colors focus:border-shu"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-xs tracking-[0.15em] text-sumi/60">お問い合わせ種別</label>
              <select
                name="category"
                className="w-full border-b border-sumi/20 bg-transparent px-0 py-3 text-sm tracking-wider text-sumi outline-none transition-colors focus:border-shu"
              >
                <option value="">選択してください</option>
                <option value="general">一般的なお問い合わせ</option>
                <option value="service">サービスについて</option>
                <option value="partnership">提携・協業について</option>
                <option value="media">取材・メディアについて</option>
                <option value="other">その他</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="mb-2 block text-xs tracking-[0.15em] text-sumi/60">
                お問い合わせ内容 <span className="text-shu">*</span>
              </label>
              <textarea
                name="message"
                rows={6}
                className="w-full border-b border-sumi/20 bg-transparent px-0 py-3 text-sm leading-relaxed tracking-wider text-sumi outline-none transition-colors focus:border-shu"
              />
              {errors.message && <p className="mt-1 text-xs text-shu">{errors.message}</p>}
            </div>

            {/* Submit */}
            <div className="pt-4 text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-block bg-shu px-12 py-3 text-xs tracking-[0.3em] text-shironeri transition-colors hover:bg-shu/80 disabled:opacity-50"
              >
                {isSubmitting ? "送信中..." : "送信する"}
              </button>
            </div>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
