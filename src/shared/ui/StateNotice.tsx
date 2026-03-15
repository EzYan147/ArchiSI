type StateNoticeProps = {
  title: string;
  message: string;
  tone?: "loading" | "error";
};

export function StateNotice({ title, message, tone = "loading" }: StateNoticeProps) {
  return (
    <section className={`state-notice state-notice--${tone}`}>
      <div className="eyebrow">{tone === "loading" ? "Loading" : "Error"}</div>
      <h3 className="state-notice__title">{title}</h3>
      <p className="muted">{message}</p>
    </section>
  );
}
