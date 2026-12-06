import { EnquiryLink } from "@/components/site/Chrome";
import { emailFor, phoneFor } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { cta } from "@/components/site/copy/cta";
import s from "./Cta.module.css";

/** Kontaktai: the closing accent. A full-screen, centred, hero-sized
 *  two-tone line whose words brighten one after another with the scroll
 *  (`data-words`, scrubbed), the question last. Under it the direct ways to
 *  act (the enquiry, and a call where the site has a phone: Lithuanian
 *  only) and one line of real contacts. Nothing else on the screen: no
 *  slab, no light. The footer follows. */
export function Cta({ locale = "lt" }: { locale?: Locale } = {}) {
  const c = cta[locale];
  const email = emailFor(locale);
  const phone = phoneFor(locale);
  return (
    <section id="kontaktai" className={`sec ${s.sec}`} data-tone="dark" aria-labelledby="kontaktai-h">
      <div className={`wrap ${s.inner}`}>
        <h2 id="kontaktai-h" className={`t-hero ${s.title}`} data-words>
          <span className={s.line}>{c.lineA}</span>
          <span className={`dim ${s.line}`}>{c.lineB}</span>
        </h2>
        <div className={`actions ${s.actions}`} data-in>
          <EnquiryLink className="btn btn-primary btn-lg" />
          {phone && (
            <a className={`btn btn-ghost btn-lg tnum ${s.tel}`} href={`tel:${phone.href}`} aria-label={`${c.callLabel} ${phone.text}`}>
              {phone.text}
            </a>
          )}
        </div>
        <p className={s.meta} data-in>
          <a href={`mailto:${email}`}>{email}</a>
          {phone && (
            <>
              <span className={s.dot} aria-hidden="true">
                ·
              </span>
              <a className="tnum" href={`tel:${phone.href}`}>
                {phone.text}
              </a>
            </>
          )}
          <span className={s.dot} aria-hidden="true">
            ·
          </span>
          <span>{c.city}</span>
        </p>
      </div>
    </section>
  );
}
