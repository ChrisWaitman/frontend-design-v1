import { Button, Link as MuiLink, Tab, Tabs, Typography } from '@mui/material'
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
import { customers, vendors } from './data/accounts'
import { deliveryAddresses } from '../delivery-addresses/data/deliveryAddresses'
import { DeliveryAddressList } from '../delivery-addresses/DeliveryAddressList'
import {
  customerSalesInvoices,
  InvoiceList,
  vendorInvoices,
} from '../../invoicing'
import { StatusBadge } from './StatusBadge'
import type { AccountBase, DirectoryKind } from '../types'
import { masterdataClassNames as cx } from '../styles'
import {
  backButtonSx,
  contactLinkSx,
  contactPanelTitleSx,
  detailPageTitleSx,
  pageDescriptionSx,
  relationshipHeadingSx,
  sectionDescriptionSx,
  sectionTitleSx,
} from '../sx'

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

const accountTabSx = {
  minHeight: 42,
  px: 1.75,
  color: 'text.secondary',
  fontSize: 11,
  fontWeight: 650,
  textTransform: 'none',
  '&.Mui-selected': { color: 'text.primary' },
}

export function DetailPage({ kind }: DetailPageProps) {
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
  const linkedInvoices = (
    isCustomer ? customerSalesInvoices : vendorInvoices
  ).filter((invoice) => invoice.accountId === id)

  if (!account) {
    return (
      <section className={cx('not-found-panel')}>
        <Button
          sx={{ ...backButtonSx, mb: 2 }}
          component={RouterLink}
          startIcon={<ArrowLeft aria-hidden="true" size={16} />}
          to={listingPath}
        >
          Back to {kind}
        </Button>
        <Typography component="h1" sx={detailPageTitleSx}>
          Account not found
        </Typography>
        <Typography component="p" sx={pageDescriptionSx}>
          This {title.toLocaleLowerCase()} record is not in the example dataset.
        </Typography>
      </section>
    )
  }

  const location = [
    account.address.street,
    `${account.address.city}, ${account.address.region} ${account.address.postalCode}`,
    account.address.country,
  ]

  return (
    <div className={cx('detail-page')}>
      <Button
        sx={backButtonSx}
        component={RouterLink}
        startIcon={<ArrowLeft aria-hidden="true" size={16} />}
        to={listingPath}
      >
        All {kind}
      </Button>

      <section className={cx('detail-heading')}>
        <div className={cx('detail-heading-main')}>
          <span className={cx('detail-monogram')} aria-hidden="true">
            {initials(account.name)}
          </span>
          <div>
            <div className={cx('detail-identity')}>
              <Typography component="h1" sx={detailPageTitleSx}>
                {account.name}
              </Typography>
              <StatusBadge status={account.status} />
            </div>
            <div className={cx('detail-meta')}>
              <span className={cx('account-code')}>{account.code}</span>
              <span className={cx('meta-divider')} aria-hidden="true" />
              <span>
                {title} since {formatDate(account.createdAt)}
              </span>
            </div>
          </div>
        </div>
        <div className={cx('detail-updated')}>
          <CalendarDays aria-hidden="true" size={16} />
          <span>Last activity {formatDate(account.lastActivity)}</span>
        </div>
      </section>

      <Tabs
        aria-label={`${title} information`}
        sx={{
          minHeight: 42,
          mb: 2.125,
          borderBottom: 1,
          borderColor: 'divider',
          '& .MuiTabs-indicator': { height: 2, bgcolor: 'primary.main' },
        }}
        onChange={(_, value: number) => setActiveTab(value)}
        value={activeTab}
      >
        <Tab
          aria-controls="account-overview-panel"
          sx={accountTabSx}
          id="account-overview-tab"
          label="Overview"
        />
        <Tab
          aria-controls="account-delivery-addresses-panel"
          sx={accountTabSx}
          id="account-delivery-addresses-tab"
          label={
            <span className={cx('tab-label')}>
              Delivery addresses
              <span className={cx('tab-count')}>{linkedAddresses.length}</span>
            </span>
          }
        />
        <Tab
          aria-controls="account-invoicing-panel"
          sx={accountTabSx}
          id="account-invoicing-tab"
          label={
            <span className={cx('tab-label')}>
              Invoicing
              <span className={cx('tab-count')}>{linkedInvoices.length}</span>
            </span>
          }
        />
      </Tabs>

      <div
        aria-labelledby="account-overview-tab"
        className={cx('account-tab-panel')}
        id="account-overview-panel"
        role="tabpanel"
        hidden={activeTab !== 0}
      >
        <div className={cx('detail-columns')}>
          <div className={cx('detail-main-column')}>
            <section className={cx('detail-section')}>
              <div className={cx('detail-section-heading')}>
                <span className={cx('detail-section-icon')}>
                  <ShoppingBag aria-hidden="true" size={17} />
                </span>
                <div>
                  <Typography component="h2" sx={sectionTitleSx}>
                    Account profile
                  </Typography>
                  <Typography component="p" sx={sectionDescriptionSx}>
                    Commercial details and relationship information
                  </Typography>
                </div>
              </div>
              <div className={cx('property-grid')}>
                {customerAccount ? (
                  <>
                    <Property label="Customer segment">
                      {customerAccount.segment}
                    </Property>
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
                    <Property label="Vendor category">
                      {vendorAccount.category}
                    </Property>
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
                <Property label="Payment terms">
                  {account.paymentTerms}
                </Property>
                <Property label="Relationship started">
                  {formatDate(account.createdAt)}
                </Property>
              </div>
            </section>

            <section className={cx('detail-section')}>
              <div className={cx('detail-section-heading')}>
                <span className={cx('detail-section-icon')}>
                  <MapPin aria-hidden="true" size={17} />
                </span>
                <div>
                  <Typography component="h2" sx={sectionTitleSx}>
                    Billing address
                  </Typography>
                  <Typography component="p" sx={sectionDescriptionSx}>
                    Invoices and account statements are sent here
                  </Typography>
                </div>
              </div>
              <address className={cx('business-address')}>
                {location.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </section>
          </div>

          <aside className={cx('detail-side-column')}>
            <section className={cx('contact-panel')}>
              <Typography component="h2" sx={contactPanelTitleSx}>
                Primary contact
              </Typography>
              <div className={cx('contact-person')}>
                <span className={cx('contact-avatar')} aria-hidden="true">
                  {initials(account.contactName)}
                </span>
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

            <section className={cx('relationship-panel')}>
              <div className={cx('relationship-panel-heading')}>
                {isCustomer ? (
                  <ReceiptText aria-hidden="true" size={18} />
                ) : (
                  <Package aria-hidden="true" size={18} />
                )}
                <Typography component="h2" sx={relationshipHeadingSx}>
                  {isCustomer ? 'Order relationship' : 'Supply relationship'}
                </Typography>
              </div>
              <Typography
                component="p"
                sx={{
                  mt: 1.5,
                  mb: 1.875,
                  color: 'text.secondary',
                  fontSize: 11,
                  lineHeight: 1.65,
                }}
              >
                {isCustomer
                  ? 'A consistent partner in the Harbor Supply network.'
                  : 'A valued partner across the Northwest supply network.'}
              </Typography>
              <div className={cx('relationship-footer')}>
                <CreditCard aria-hidden="true" size={15} />
                <span>{account.paymentTerms}</span>
              </div>
            </section>
          </aside>
        </div>
      </div>

      <div
        aria-labelledby="account-delivery-addresses-tab"
        className={cx('account-tab-panel')}
        id="account-delivery-addresses-panel"
        role="tabpanel"
        hidden={activeTab !== 1}
      >
        <section className={cx('detail-section', 'linked-address-section')}>
          <div className={cx('detail-section-heading')}>
            <span className={cx('detail-section-icon')}>
              <MapPin aria-hidden="true" size={17} />
            </span>
            <div>
              <Typography component="h2" sx={sectionTitleSx}>
                Delivery addresses
              </Typography>
              <Typography component="p" sx={sectionDescriptionSx}>
                Receiving locations linked to {account.name}
              </Typography>
            </div>
          </div>
          <DeliveryAddressList addresses={linkedAddresses} />
        </section>
      </div>

      <div
        aria-labelledby="account-invoicing-tab"
        className={cx('account-tab-panel')}
        id="account-invoicing-panel"
        role="tabpanel"
        hidden={activeTab !== 2}
      >
        <section className={cx('detail-section', 'linked-address-section')}>
          <div className={cx('detail-section-heading')}>
            <span className={cx('detail-section-icon')}>
              <ReceiptText aria-hidden="true" size={17} />
            </span>
            <div>
              <Typography component="h2" sx={sectionTitleSx}>
                Invoicing
              </Typography>
              <Typography component="p" sx={sectionDescriptionSx}>
                Invoices linked to {account.name}
              </Typography>
            </div>
          </div>
          <InvoiceList
            invoices={linkedInvoices}
            ariaLabel={`Invoices for ${account.name}`}
          />
        </section>
      </div>
    </div>
  )
}

function Property({ label, children }: PropertyProps) {
  return (
    <div className={cx('property')}>
      <Typography
        component="span"
        sx={{ color: 'text.secondary', fontSize: 10, fontWeight: 550 }}
      >
        {label}
      </Typography>
      <Typography
        component="span"
        sx={{
          color: 'text.primary',
          fontSize: { xs: 11, sm: 12 },
          fontWeight: 650,
        }}
      >
        {children}
      </Typography>
    </div>
  )
}

interface ContactLinkProps {
  icon: ReactNode
  href: string
  label: string
  external?: boolean
}

function ContactLink({
  icon,
  href,
  label,
  external = false,
}: ContactLinkProps) {
  return (
    <div className={cx('contact-link-row')}>
      <span className={cx('contact-link-icon')}>{icon}</span>
      <MuiLink
        href={href}
        sx={contactLinkSx}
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
