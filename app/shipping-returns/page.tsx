import type { Metadata } from "next";
import { ProsePage } from "@/components/content/prose-page";
import { SHIPPING_METHODS } from "@/data/commerce";
import { formatIDR } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Demo delivery options, estimated fees and return terms for ATELIER N°8.",
};

const ZONES = [
  ["jabodetabek", "Jabodetabek"],
  ["java", "Rest of Java"],
  ["outer", "Other islands"],
] as const;

export default function ShippingReturnsPage() {
  return (
    <ProsePage
      title="Shipping & returns"
      intro="How delivery and returns would work. Every fee and time here is a demo estimate, and no parcel is ever sent."
      sections={[
        {
          title: "Delivery options",
          body: (
            <>
              <p>
                Choose a method at checkout. The fee updates with your province and city, and is shown
                before you continue.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full min-w-130 text-left text-[0.9375rem] tabular-nums">
                  <caption className="sr-only">Estimated delivery fees and times by area</caption>
                  <thead>
                    <tr className="border-b border-ink/30 text-ink">
                      <th scope="col" className="py-3 pr-4 font-medium">
                        Method
                      </th>
                      {ZONES.map(([id, label]) => (
                        <th key={id} scope="col" className="py-3 pr-4 font-medium">
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SHIPPING_METHODS.map((method) => (
                      <tr key={method.id} className="border-b align-top">
                        <th scope="row" className="py-4 pr-4 font-normal text-ink">
                          {method.name}
                        </th>
                        {ZONES.map(([zone]) => (
                          <td key={zone} className="py-4 pr-4">
                            {method.estimate[zone] ? (
                              <>
                                <span className="block text-ink">{formatIDR(method.fee[zone])}</span>
                                {method.estimate[zone]}
                              </>
                            ) : (
                              "Not available"
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ),
        },
        {
          title: "Packaging",
          body: (
            <p>
              Pieces travel in a rigid ivory box, wrapped in unbleached cotton you can reuse as a
              garment or shoe bag. Fragrance is sealed separately. Prices are left off the packing
              slip, so any order can go straight to someone else.
            </p>
          ),
        },
        {
          title: "Returns",
          body: (
            <>
              <p>You would have 14 days from delivery to return a piece for a refund, provided it is:</p>
              <ul>
                <li>unworn, unwashed and unaltered;</li>
                <li>in its original packaging, with labels attached;</li>
                <li>not a fragrance that has been opened, or pierced jewellery.</li>
              </ul>
              <p>Refunds would go to the original payment method within seven working days.</p>
            </>
          ),
        },
        {
          title: "Exchanges",
          body: (
            <p>
              Sizes can be exchanged once per order at no cost, while stock lasts. Numbered editions
              can be returned but not exchanged, because each one is allocated to a single order.
            </p>
          ),
        },
        {
          title: "Damaged or missing parcels",
          body: (
            <p>
              Every delivery would be insured until it is signed for. If something arrived damaged,
              you would write to us within three days with a photograph, and we would repair, replace
              or refund it.
            </p>
          ),
        },
      ]}
    />
  );
}
