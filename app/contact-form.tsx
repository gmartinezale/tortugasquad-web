'use client';

export default function ContactForm() {
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <input
        type="text"
        placeholder="Tu nombre"
        className="text-foreground placeholder:text-foreground/50 rounded-lg border-2 border-brand-navy bg-surface px-4 py-3 text-sm focus:outline-none focus:ring-2 ring-primary"
        required
      />
      <input
        type="email"
        placeholder="Tu email"
        className="text-foreground placeholder:text-foreground/50 rounded-lg border-2 border-brand-navy bg-surface px-4 py-3 text-sm focus:outline-none focus:ring-2 ring-primary"
        required
      />
      <textarea
        placeholder="Tu mensaje"
        rows={4}
        className="text-foreground placeholder:text-foreground/50 rounded-lg border-2 border-brand-navy bg-surface px-4 py-3 text-sm focus:outline-none focus:ring-2 ring-primary"
        required
      />
      <button
        type="submit"
        className="bg-accent text-accent-fg rounded-full px-8 py-3 text-sm font-bold transition-transform hover:scale-105"
      >
        Enviar mensaje
      </button>
    </form>
  );
}
