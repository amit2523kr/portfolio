import { Send } from "lucide-react";

export function ContactForm() {
  return (
    <form
      className="contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const subject = encodeURIComponent(String(data.get("subject") || "Portfolio inquiry"));
        const body = encodeURIComponent(
          `Hi Amit,\n\n${String(data.get("message") || "")}\n\nFrom: ${String(
            data.get("name") || "",
          )}`,
        );
        window.location.href = `mailto:amitkr2523@gmail.com?subject=${subject}&body=${body}`;
      }}
    >
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input name="name" type="text" placeholder="Your name" required />
        </label>
        <label>
          <span>Subject</span>
          <input name="subject" type="text" placeholder="Project, role, or collaboration" required />
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" rows={5} placeholder="Tell me what you are building..." required />
      </label>
      <button type="submit" className="primary-button">
        <Send size={18} />
        Send Message
      </button>
    </form>
  );
}
