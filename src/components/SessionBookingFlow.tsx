import { useEffect, useState } from "react";
import { services } from "@wix/bookings";
import { eventTimeSlots } from "@wix/bookings";
import { book, navigateToCheckout, BookResultType, type SelectedSlot } from "../lib/bookingDriver";

interface Props {
  serviceSlug: string;
  appId: string;
  initialDate?: string;
}

interface Slot {
  eventId: string;
  localStartDate: string;
  localEndDate: string;
  timezone: string;
}

const formatSlot = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" }) +
  " · " +
  new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

export default function SessionBookingFlow({ serviceSlug, appId, initialDate }: Props) {
  const [service, setService] = useState<any>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selected, setSelected] = useState<Slot | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "" });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const result = await services
          .queryServices()
          .eq("mainSlug.name", serviceSlug)
          .eq("appId", appId)
          .limit(1)
          .find();
        const svc = result.items?.[0];
        setService(svc);
        if (!svc?._id) {
          setStatus("error");
          return;
        }
        const serviceId: string = svc._id;
        const from = new Date();
        const to = new Date();
        to.setMonth(to.getMonth() + 18);
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/London";
        const pad = (n: number) => String(n).padStart(2, "0");
        const localDateString = (d: Date) =>
          `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

        const availability = await eventTimeSlots.listEventTimeSlots({
          serviceIds: [serviceId],
          fromLocalDate: localDateString(from),
          toLocalDate: localDateString(to),
          timeZone: tz,
          includeNonBookable: false,
          cursorPaging: { limit: 100 },
        });

        const parsed: Slot[] = (availability.timeSlots ?? [])
          .filter((s: any) => s.localStartDate && s.eventInfo?.eventId)
          .map((s: any) => ({
            eventId: s.eventInfo.eventId,
            localStartDate: s.localStartDate,
            localEndDate: s.localEndDate,
            timezone: availability.timeZone ?? tz,
          }))
          .sort((a, b) => a.localStartDate.localeCompare(b.localStartDate));

        setSlots(parsed);
        if (initialDate) {
          const match = parsed.find((s) => s.localStartDate.startsWith(initialDate));
          if (match) setSelected(match);
        }
        setStatus("ready");
      } catch (err) {
        console.error("[bookings] failed to load availability:", err);
        setStatus("error");
      }
    })();
  }, [serviceSlug, appId, initialDate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !service) return;
    setSubmitStatus("submitting");
    setErrorMessage("");
    try {
      const slotArg: SelectedSlot = {
        serviceType: "CLASS",
        serviceId: service._id,
        localStartDate: selected.localStartDate,
        localEndDate: selected.localEndDate,
        timezone: selected.timezone,
        eventId: selected.eventId,
      };
      const result = await book({
        service,
        slot: slotArg,
        formSubmission: {
          first_name: form.firstName,
          last_name: form.lastName,
          email: form.email,
          phone: form.phone,
        },
        timezone: selected.timezone,
      });
      if (result.type === BookResultType.CheckoutRequired) {
        await navigateToCheckout(
          result.cartId,
          `${window.location.origin}/sessions?booked=1`,
        );
      } else {
        setSubmitStatus("done");
      }
    } catch (err: any) {
      console.error("[bookings] book() failed:", err);
      setErrorMessage(err?.message ?? "Something went wrong. Please try again.");
      setSubmitStatus("error");
    }
  };

  if (status === "loading") {
    return <p className="text-text-muted">Checking the tide schedule…</p>;
  }
  if (status === "error" || !service) {
    return (
      <p className="text-text-muted">
        Booking is temporarily unavailable. Please email{" "}
        <a href="mailto:hello@tidepoolmeditation.co.uk" className="underline">hello@tidepoolmeditation.co.uk</a>.
      </p>
    );
  }

  if (submitStatus === "done") {
    return (
      <div className="bg-surface border border-border rounded p-8" role="status">
        <p className="font-display text-headline-sm text-primary mb-2">You're booked.</p>
        <p className="text-text-muted">
          {selected && formatSlot(selected.localStartDate)} — we'll send the meeting point and what to bring
          before your session.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {slots.length === 0 ? (
        <p className="text-text-muted">No sessions currently on the schedule — check back shortly.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3" role="group" aria-label="Choose a session">
          {slots.map((s) => (
            <button
              key={s.eventId}
              type="button"
              onClick={() => setSelected(s)}
              aria-pressed={selected?.eventId === s.eventId}
              className="text-left border rounded p-4 transition-colors min-h-[44px]"
              style={{
                borderColor: selected?.eventId === s.eventId ? "var(--color-primary)" : "var(--color-border)",
                background: selected?.eventId === s.eventId ? "var(--color-primary)" : "var(--color-surface)",
                color: selected?.eventId === s.eventId ? "var(--color-on-dark)" : "var(--color-text)",
              }}
            >
              <span className="block text-label uppercase">{formatSlot(s.localStartDate)}</span>
            </button>
          ))}
        </div>
      )}

      {selected && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 border-t border-border pt-8">
          <p className="font-display text-headline-sm text-primary">
            Booking: {formatSlot(selected.localStartDate)}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              required
              placeholder="First name"
              value={form.firstName}
              onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
              className="min-h-[44px] bg-surface border border-border focus:border-primary rounded p-3 text-text"
            />
            <input
              required
              placeholder="Last name"
              value={form.lastName}
              onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
              className="min-h-[44px] bg-surface border border-border focus:border-primary rounded p-3 text-text"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="min-h-[44px] bg-surface border border-border focus:border-primary rounded p-3 text-text"
            />
            <input
              placeholder="Phone (optional)"
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              className="min-h-[44px] bg-surface border border-border focus:border-primary rounded p-3 text-text"
            />
          </div>
          <button type="submit" disabled={submitStatus === "submitting"} className="btn btn-primary self-start">
            {submitStatus === "submitting" ? "Booking…" : "Confirm booking"}
          </button>
          {submitStatus === "error" && (
            <p role="alert" style={{ color: "#ba1a1a" }}>{errorMessage}</p>
          )}
        </form>
      )}
    </div>
  );
}
