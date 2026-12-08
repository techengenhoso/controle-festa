import { Section } from "../../../shared/ui/Section"
import { formatCurrency } from "../../../shared/utils/currency"
import { getRemainingMinimum, sumConsumptionsByTab } from "../../party/model/selectors"
import type { Party, Tab } from "../../party/model/types"

type BalancesPageProps = {
  party: Party
  balanceTabs: Tab[]
  totals: { consumed: number; minimum: number; tickets: number }
}

export function BalancesPage({ party, balanceTabs, totals }: BalancesPageProps) {
  return (
    <Section title="Saldos">
      {balanceTabs.length === 0 ? (
        <div className="empty-state">
          <p>não existe nenhuma comanda ativa</p>
        </div>
      ) : (
        <>
          <div className="totals">
            <div className="balance-row totals-header">
              <h2>Total</h2>
              <strong className="amount-due">
                {formatCurrency(totals.consumed + totals.minimum + totals.tickets)}
              </strong>
            </div>
            <strong className="balance-row">
              <span>Consumação pendente</span>
              <span>{formatCurrency(totals.minimum)}</span>
            </strong>
            <strong className="balance-row">
              <span>Ingresso embutido</span>
              <span>{formatCurrency(totals.tickets)}</span>
            </strong>
            <strong className="balance-row">
              <span>Valor consumido</span>
              <span>{formatCurrency(totals.consumed)}</span>
            </strong>
          </div>

          <div className="grid-list">
            {balanceTabs.map(tab => {
              const consumed = sumConsumptionsByTab(party, tab.id)
              const remaining = getRemainingMinimum(party, tab)

              return (
                <article className="card balance-card" key={tab.id}>
                  <h3 className="balance-tab-name">{tab.code}</h3>
                  <div className="balance-payment">
                    <strong className="amount-due">
                      {formatCurrency(consumed + remaining + tab.ticketPrice)}
                    </strong>
                    <small>a pagar</small>
                  </div>
                  <dl className="balance-summary">
                    <div className="balance-row">
                      <dt>Consumação pendente</dt>
                      <dd>{formatCurrency(remaining)}</dd>
                    </div>
                    <div className="balance-row">
                      <dt>Ingresso embutido</dt>
                      <dd>{formatCurrency(tab.ticketPrice)}</dd>
                    </div>
                    <div className="balance-row">
                      <dt>Valor consumido</dt>
                      <dd>{formatCurrency(consumed)}</dd>
                    </div>
                  </dl>
                </article>
              )
            })}
          </div>
        </>
      )}
    </Section>
  )
}
