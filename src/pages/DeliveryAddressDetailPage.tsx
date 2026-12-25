import { Button, Link as MuiLink, Typography } from '@mui/material'
import { ArrowLeft, MapPin, Phone, Store, Truck } from 'lucide-react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import { deliveryAddresses, getDeliveryAddressOwner } from '../data/deliveryAddresses'

function DeliveryAddressDetailPage() {
  const { id } = useParams()
  const deliveryAddress = deliveryAddresses.find((record) => record.id === id)

  if (!deliveryAddress) {
    return (
      <section className="not-found-panel">
        <Button
          className="back-link"
          component={RouterLink}
          startIcon={<ArrowLeft aria-hidden="true" size={16} />}
          to="/delivery-addresses"
        >
          Back to delivery addresses
        </Button>
        <Typography component="h1" className="page-title">Delivery address not found</Typography>
        <Typography component="p" className="page-description">
          This location is not in the example dataset.
        </Typography>
      </section>
    )
  }

  const owner = getDeliveryAddressOwner(deliveryAddress)
  const location = [
    deliveryAddress.address.street,
    `${deliveryAddress.address.city}, ${deliveryAddress.address.region} ${deliveryAddress.address.postalCode}`,
    deliveryAddress.address.country,
  ]
  const OwnerIcon = owner.accountType === 'customer' ? Store : Truck

  return (
    <div className="delivery-detail-page">
      <Button
        className="back-link"
        component={RouterLink}
        startIcon={<ArrowLeft aria-hidden="true" size={16} />}
        to="/delivery-addresses"
      >
        All delivery addresses
      </Button>

      <section className="detail-heading">
        <div className="detail-heading-main">
          <span className="detail-monogram" aria-hidden="true">
            <MapPin size={23} strokeWidth={1.8} />
          </span>
          <div>
            <div className="detail-identity">
              <Typography component="h1" className="page-title">
                {deliveryAddress.name}
              </Typography>
              <span className="owner-type-label owner-type-badge">
                {owner.accountType} delivery location
              </span>
            </div>
            <div className="detail-meta">
              <span className="account-code">{deliveryAddress.code}</span>
              <span className="meta-divider" aria-hidden="true" />
              <span>Delivery address</span>
            </div>
          </div>
        </div>
      </section>

      <div className="delivery-detail-grid">
        <section className="detail-section">
          <div className="detail-section-heading">
            <span className="detail-section-icon"><MapPin aria-hidden="true" size={17} /></span>
            <div>
              <Typography component="h2" className="detail-section-title">Delivery location</Typography>
              <Typography component="p" className="detail-section-description">
                Receiving address and site instructions
              </Typography>
            </div>
          </div>
          <address className="business-address">
            {location.map((line) => <span key={line}>{line}</span>)}
          </address>
          <div className="delivery-instructions">
            <span className="property-label">Delivery instructions</span>
            <p>{deliveryAddress.instructions || 'No delivery instructions provided.'}</p>
          </div>
        </section>

        <aside className="detail-side-column">
          <section className="contact-panel">
            <Typography component="h2" className="contact-panel-title">Delivery contact</Typography>
            <div className="contact-person">
              <span className="contact-avatar" aria-hidden="true">
                {initials(deliveryAddress.contactName)}
              </span>
              <div>
                <strong>{deliveryAddress.contactName}</strong>
                <span>Receiving contact</span>
              </div>
            </div>
            <div className="contact-link-row">
              <span className="contact-link-icon"><Phone aria-hidden="true" size={16} /></span>
              <MuiLink href={`tel:${deliveryAddress.phone.replace(/[^\d+]/g, '')}`}>
                {deliveryAddress.phone}
              </MuiLink>
            </div>
          </section>

          <section className="relationship-panel">
            <div className="relationship-panel-heading">
              <OwnerIcon aria-hidden="true" size={18} />
              <Typography component="h2" className="contact-panel-title">
                Linked {owner.accountType} account
              </Typography>
            </div>
            <Typography component="p" className="relationship-description">
              This delivery address belongs to {owner.account.name}.
            </Typography>
            <MuiLink
              className="linked-account-button"
              component={RouterLink}
              to={owner.path}
              underline="none"
            >
              View {owner.account.name}
            </MuiLink>
          </section>
        </aside>
      </div>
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

export default DeliveryAddressDetailPage
