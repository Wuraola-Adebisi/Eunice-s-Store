type Prefill = { email?: string; name?: string };

export default function DetailsFields({ prefill, onEmailBlur }: { prefill: Prefill; onEmailBlur: () => void }) {
  return (
    <div className="checkout-form-section">
      <h2>Your details</h2>
      <div className="checkout-fields">
        <label>Full name<input name="name" autoComplete="name" required maxLength={120} defaultValue={prefill.name} key={`n${prefill.name ?? ""}`} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} defaultValue={prefill.email} key={`e${prefill.email ?? ""}`} onBlur={onEmailBlur} /><small className="checkout-hint">Your receipt and delivery code are emailed here.</small></label>
        <label className="field-wide">Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength={40} /></label>
        <p className="field-wide checkout-optin-note">Your receipt and delivery code go to this email. We will also send news of new arrivals and offers now and then, and you can unsubscribe from those any time.</p>
      </div>
    </div>
  );
}
