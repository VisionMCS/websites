import { useState, type FormEvent } from "react";
import { site } from "../content";
import { getSDK } from "../services/sdk";

// Signup is routed through the commerce SDK. With the default prototype SDK no
// request is made and we show the honest prototype note (newsletter.note) plus a
// local confirmation. A real backend SDK resolves with ok:true to complete it.
// 订阅通过电商 SDK 触发：默认原型实现不发送任何请求，仅本地提示；接入后端 SDK 后即真正生效。
export function Newsletter() {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "done" | "failed"
  >("idle");

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!value.trim() || status === "submitting") return;
    setStatus("submitting");
    const result = await getSDK().subscribe(value);
    setStatus(result.ok ? "done" : "failed");
  }

  return (
    <section className="newsletter section" aria-labelledby="newsletter-title">
      <div className="container newsletter-inner">
        <div className="newsletter-copy">
          <h2 id="newsletter-title">{site.newsletter.title}</h2>
          <p>{site.newsletter.description}</p>
        </div>
        <form className="newsletter-form" onSubmit={(event) => void submit(event)}>
          <label className="visually-hidden" htmlFor="newsletter-email">
            {site.ui.emailLabel}
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={value}
            placeholder={site.newsletter.placeholder}
            onChange={(event) => setValue(event.target.value)}
          />
          <button
            className="button-primary"
            type="submit"
            disabled={status === "submitting"}
          >
            {status === "submitting"
              ? site.ui.newsletterSubmitting
              : site.newsletter.button}
          </button>
        </form>
        {status === "done" ? (
          <p className="newsletter-status" role="status">
            ✓ {site.ui.newsletterSubscribed}
          </p>
        ) : status === "failed" ? (
          <p className="newsletter-status newsletter-status-error" role="status">
            {site.ui.newsletterFailed}
          </p>
        ) : (
          <p className="newsletter-note">{site.newsletter.note}</p>
        )}
      </div>
    </section>
  );
}
