import { SUBMIT_FORM_URL } from "@/data/content";

/** Chỉ hiện khi SUBMIT_FORM_URL trong content.ts có link. */
export function SubmitLink({ className = "btn btn-gold" }: { className?: string }) {
  if (!SUBMIT_FORM_URL) return null;
  return (
    <a href={SUBMIT_FORM_URL} target="_blank" rel="noopener noreferrer" className={className}>
      Gửi lời chúc
    </a>
  );
}
