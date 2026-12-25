import {
  Button,
  Link as MuiLink,
  Tab,
  Tabs,
  Typography,
} from '@mui/material'
import {
  ArrowLeft,
  CalendarDays,
  CreditCard,
  Globe2,
  Mail,
  MapPin,
  Package,
  Phone,
  ReceiptText,
  ShoppingBag,
} from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { customers, vendors } from '../data/accounts'
import { deliveryAddresses } from '../data/deliveryAddresses'
import DeliveryAddressList from '../components/DeliveryAddressList'
import StatusBadge from '../components/StatusBadge'
import type { AccountBase, DirectoryKind } from '../types/masterdata'

interface DetailPageProps {
  kind: DirectoryKind
}

interface PropertyProps {
  label: string
  children: ReactNode
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

function DetailPage({ kind }: DetailPageProps) {
  const { id } = useParams()
  const isCustomer = kind === 'customers'
  const customerAccount = isCustomer
    ? customers.find((record) => record.id === id)
    : undefined
  const vendorAccount = isCustomer
    ? undefined
    : vendors.find((record) => record.id === id)
  const account = customerAccount ?? vendorAccount
  const [activeTab, setActiveTab] = useState(0)
  const title = isCustomer ? 'Customer' : 'Vendor'
  const listingPath = `/${kind}`
  const linkedAccountType = isCustomer ? 'customer' : 'vendor'
  const linkedAddresses = deliveryAddresses.filter(
    (deliveryAddress) =>
      deliveryAddress.accountType === linkedAccountType &&
      deliveryAddress.accountId === id,
  )

  if (!account) {
    return (
      <section className="not-found-panel">
        <Button
          className="back-link"
          component={RouterLink}
          startIcon={<ArrowLeft aria-hidden="true" size={16} />}
          to={listingPath}
        >
          Back to {kind}
        </Button>
        <Typography component="h1" className="page-title">Account not found</Typography>
        <Typography component="p" className="page-description">
          This {title.toLocaleLowerCase()} record is not in the example dataset.
        </Typography>
      </section>
    )
  }

  const location = [
    account.address.street,
    `${account.address.city}, ${account.address.region} ${account.address.postalCode}`,
    account.address.country
  ]

  return (
    <div className="detail-page">
      <Button
        className="back-link"
        component={RouterLink}
        startIcon={<ArrowLeft aria-hidden="true" size={16} />}
        to={listingPath}
      >
        All {kind}
      </Button>

      <section className="detail-heading">
        <div className="detail-heading-main">
          <span className="detail-monogram" aria-hidden="true">
            {initials(account.name)}
          </span>
          <div>
            <div className="detail-identity">
              <Typography component="h1" className="page-title">{account.name}</Typography>
              <StatusBadge status={account.status} />
            </div>
            <div className="detail-meta">
              <span className="account-code">{account.code}</span>
              <span className="meta-divider" aria-hidden="true" />
              <span>{title} since {formatDate(account.createdAt)}</span>
            </div>
          </div>
        </div>
        <div className="detail-updated">
          <CalendarDays aria-hidden="true" size={16} />
          <span>Last activity {formatDate(account.lastActivity)}</span>
        </div>
      </section>

      <Tabs
        aria-label={`${title} information`}
        className="account-tabs"
        onChange={(_, value: number) => setActiveTab(value)}
        value={activeTab}
      >
        <Tab
          aria-controls="account-overview-panel"
          className="account-tab"
          id="account-overview-tab"
          label="Overview"
        />
        <Tab
          aria-controls="account-delivery-addresses-panel"
          className="account-tab"
          id="account-delivery-addresses-tab"
          label={(
            <span className="tab-label">
              Delivery addresses
              <span className="tab-count">{linkedAddresses.length}</span>
            </span>
          )}
        />
      </Tabs>

      <div
        aria-labelledby="account-overview-tab"
        className="account-tab-panel"
        id="account-overview-panel"
        role="tabpanel"
        hidden={activeTab !== 0}
      >
        <div className="detail-columns">
          <div className="detail-main-column">
            <section className="detail-section">
              <div className="detail-section-heading">
                <span className="detail-section-icon"><ShoppingBag aria-hidden="true" size={17} /></span>
                <div>
                  <Typography component="h2" className="detail-section-title">Account profile</Typography>
                  <Typography component="p" className="detail-section-description">
                    Commercial details and relationship information
                  </Typography>
                </div>
              </div>
              <div className="property-grid">
                {customerAccount ? (
                  <>
                    <Property label="Customer segment">{customerAccount.segment}</Property>
                    <Property label="Annual spend">
                      {currency.format(customerAccount.annualSpend)}
                    </Property>
                    <Property label="Outstanding balance">
                      {currency.format(customerAccount.outstandingBalance)}
                    </Property>
                    <Property label="Open orders">
                      {customerAccount.openOrders}
                    </Property>
                  </>
                ) : vendorAccount ? (
                  <>
                    <Property label="Vendor category">{vendorAccount.category}</Property>
                    <Property label="Year-to-date spend">
                      {currency.format(vendorAccount.spendYearToDate)}
                    </Property>
                    <Property label="Typical lead time">
                      {vendorAccount.leadTimeDays} days
                    </Property>
                    <Property label="Active SKUs">
                      {vendorAccount.activeSkus}
                    </Property>
                  </>
                ) : null}
                <Property label="Payment terms">{account.paymentTerms}</Property>
                <Property label="Relationship started">{formatDate(account.createdAt)}</Property>
              </div>
            </section>

            <section className="detail-section">
              <div className="detail-section-heading">
                <span className="detail-section-icon"><MapPin aria-hidden="true" size={17} /></span>
                <div>
                  <Typography component="h2" className="detail-section-title">Billing address</Typography>
                  <Typography component="p" className="detail-section-description">
                    Invoices and account statements are sent here
                  </Typography>
                </div>
              </div>
              <address className="business-address">
                {location.map((line) => <span key={line}>{line}</span>)}
              </address>
            </section>
          </div>

          <aside className="detail-side-column">
            <section className="contact-panel">
              <Typography component="h2" className="contact-panel-title">Primary contact</Typography>
              <div className="contact-person">
                <span className="contact-avatar" aria-hidden="true">{initials(account.contactName)}</span>
                <div>
                  <strong>{account.contactName}</strong>
                  <span>{title} contact</span>
                </div>
              </div>
              <ContactLink
                icon={<Mail aria-hidden="true" size={16} />}
                href={`mailto:${account.email}`}
                label={account.email}
              />
              <ContactLink
                icon={<Phone aria-hidden="true" size={16} />}
                href={`tel:${account.phone.replace(/[^\d+]/g, '')}`}
                label={account.phone}
              />
              <ContactLink
                icon={<Globe2 aria-hidden="true" size={16} />}
                href={`https://${account.website}`}
                label={account.website}
                external
              />
            </section>

            <section className="relationship-panel">
              <div className="relationship-panel-heading">
                {isCustomer
                  ? <ReceiptText aria-hidden="true" size={18} />
                  : <Package aria-hidden="true" size={18} />}
                <Typography component="h2" className="contact-panel-title">
                  {isCustomer ? 'Order relationship' : 'Supply relationship'}
                </Typography>
              </div>
              <Typography component="p" className="relationship-description">
                {isCustomer
                  ? 'A consistent partner in the Harbor Supply network.'
                  : 'A valued partner across the Northwest supply network.'}
              </Typography>
              <div className="relationship-footer">
                <CreditCard aria-hidden="true" size={15} />
                <span>{account.paymentTerms}</span>
              </div>
            </section>
          </aside>
        </div>
      </div>

      <div
        aria-labelledby="account-delivery-addresses-tab"
        className="account-tab-panel"
        id="account-delivery-addresses-panel"
        role="tabpanel"
        hidden={activeTab !== 1}
      >
        <section className="detail-section linked-address-section">
          <div className="detail-section-heading">
            <span className="detail-section-icon"><MapPin aria-hidden="true" size={17} /></span>
            <div>
              <Typography component="h2" className="detail-section-title">
                Delivery addresses
              </Typography>
              <Typography component="p" className="detail-section-description">
                Receiving locations linked to {account.name}
              </Typography>
            </div>
          </div>
          <DeliveryAddressList addresses={linkedAddresses} />
        </section>
      </div>
    </div>
  )
}

function Property({ label, children }: PropertyProps) {
  return (
    <div className="property">
      <Typography component="span" className="property-label">{label}</Typography>
      <Typography component="span" className="property-value">{children}</Typography>
    </div>
  )
}

interface ContactLinkProps {
  icon: ReactNode
  href: string
  label: string
  external?: boolean
}

function ContactLink({ icon, href, label, external = false }: ContactLinkProps) {
  return (
    <div className="contact-link-row">
      <span className="contact-link-icon">{icon}</span>
      <MuiLink
        href={href}
        rel={external ? 'noreferrer' : undefined}
        target={external ? '_blank' : undefined}
      >
        {label}
      </MuiLink>
    </div>
  )
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toLocaleUpperCase()
}

function formatDate(value: AccountBase['createdAt']) {
  const date = new Date(`${value}T12:00:00`)
  return Number.isNaN(date.getTime()) ? value : dateFormat.format(date)
}

export default DetailPage
