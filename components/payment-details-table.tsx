import type { ChargeLine, FeeRow } from '@/data/payment-details'

function ChargesCell({ charges, note }: { charges: ChargeLine[]; note?: string }) {
  const groups = Array.from(new Set(charges.map((c) => c.group)))
  const hasGroups = groups.some(Boolean)

  return (
    <div className="flex flex-col gap-2">
      {hasGroups ? (
        groups.map((group) => (
          <div key={group ?? 'default'} className="flex flex-col gap-1">
            {group && (
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {group}
              </p>
            )}
            <ul className="flex flex-col gap-1">
              {charges
                .filter((c) => c.group === group)
                .map((charge) => (
                  <li
                    key={`${group ?? ''}-${charge.label ?? ''}-${charge.value}`}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-sm"
                  >
                    {charge.label && <span className="text-foreground/80">{charge.label}</span>}
                    <span className="font-semibold tabular-nums text-foreground">{charge.value}</span>
                  </li>
                ))}
            </ul>
          </div>
        ))
      ) : (
        <ul className="flex flex-col gap-1">
          {charges.map((charge) => (
            <li
              key={`${charge.label ?? ''}-${charge.value}`}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-sm"
            >
              {charge.label ? (
                <>
                  <span className="text-foreground/80">{charge.label}</span>
                  <span className="font-semibold tabular-nums text-foreground">{charge.value}</span>
                </>
              ) : (
                <span className="font-semibold tabular-nums text-foreground">{charge.value}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      {note && (
        <p className="border-t border-border/70 pt-1.5 text-xs font-medium text-bronze">{note}</p>
      )}
    </div>
  )
}

export function PaymentDetailsTable({
  rows,
  caption,
}: {
  rows: FeeRow[]
  caption: string
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-border bg-primary text-primary-foreground">
              <th scope="col" className="w-16 px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]">
                S.No.
              </th>
              <th scope="col" className="w-[18%] px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]">
                Fee Details
              </th>
              <th scope="col" className="w-[24%] px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]">
                Applicability
              </th>
              <th scope="col" className="w-[24%] px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]">
                Applicable Government Orders
              </th>
              <th scope="col" className="px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]">
                Charges
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr
                key={row.sNo}
                className="align-top transition-colors even:bg-muted/40 hover:bg-muted/60"
              >
                <td className="px-4 py-4 font-semibold tabular-nums text-muted-foreground">
                  {row.sNo}.
                </td>
                <td className="px-4 py-4 font-medium text-foreground">
                  <div className="flex flex-col gap-1">
                    {row.feeDetail.map((detail) => (
                      <span key={detail}>{detail}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4 text-foreground/80">
                  <div className="flex flex-col gap-1">
                    {row.applicability.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4 text-foreground/80">
                  <div className="flex flex-col gap-1">
                    {row.orders.map((order) => (
                      <span key={order}>{order}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <ChargesCell charges={row.charges} note={row.note} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
