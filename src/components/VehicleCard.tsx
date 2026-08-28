import { Fuel, Gauge, MessageCircle, Settings2 } from "lucide-react";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { formatMileage, formatPrice, type Vehicle } from "@/lib/vehicles";
import ActionLink from "./ActionLink";

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const title = `${vehicle.make} ${vehicle.model}${vehicle.variant ? ` ${vehicle.variant}` : ""}`;
  const message =
    `Hello Auto Care, I'd like to enquire about the ${title}` +
    ` (${vehicle.year}, ${formatMileage(vehicle.mileage)}, ${vehicle.fuel}, ${vehicle.transmission}) listed at ${formatPrice(vehicle.price)}.`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-shell">
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-ink-soft to-shell" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white">
          {vehicle.status === "available" ? "Available" : vehicle.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold tracking-tight">
          {title}
        </h3>
        <p className="mt-1 text-sm text-muted">{vehicle.year} · {vehicle.fuel}</p>

        <dl className="mt-4 grid grid-cols-3 gap-3 border-y border-black/[0.06] py-3 text-xs">
          <div>
            <dt className="text-muted">Mileage</dt>
            <dd className="mt-1 flex items-center gap-1 font-semibold">
              <Gauge className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {vehicle.mileage.toLocaleString("en-GB")}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Fuel</dt>
            <dd className="mt-1 flex items-center gap-1 font-semibold">
              <Fuel className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {vehicle.fuel}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Gearbox</dt>
            <dd className="mt-1 flex items-center gap-1 font-semibold">
              <Settings2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {vehicle.transmission}
            </dd>
          </div>
        </dl>

        <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-accent">
          {formatPrice(vehicle.price)}
        </p>

        <ActionLink
          href={generateWhatsAppLink(message)}
          event="cta_sales"
          label={`Vehicle: ${title}`}
          className="btn btn-ink mt-5 w-full px-4 py-3 text-sm"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Enquire on WhatsApp
        </ActionLink>
      </div>
    </article>
  );
}
