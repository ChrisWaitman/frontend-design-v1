import { Box, Button, Link as MuiLink, Typography } from '@mui/material'
import { ArrowLeft, MapPin, Phone, Store, Truck } from 'lucide-react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import {
  sharedBackButtonSx,
  sharedContactAvatarSx,
  sharedDetailHeadingSx,
  sharedDetailSectionSx,
  sharedDetailSectionHeadingSx,
  sharedDetailTitleSx,
  sharedPageDescriptionSx,
  sharedPanelSx,
  sharedSectionIconSx,
  sharedSectionDescriptionSx,
  sharedSectionTitleSx,
} from '../../../components/sharedSx'
import {
  deliveryAddresses,
  getDeliveryAddressOwner,
} from './data/deliveryAddresses'
import { masterdataClassNames as cx } from '../styles'
import {
  contactLinkSx,
  contactPanelTitleSx,
  relationshipHeadingSx,
} from '../sx'

export function DeliveryAddressDetailPage() {
  const { id } = useParams()
  const deliveryAddress = deliveryAddresses.find((record) => record.id === id)

  if (!deliveryAddress) {
    return (
      <Box component="section" sx={{ ...sharedPanelSx, p: 3 }}>
        <Button
          sx={{ ...sharedBackButtonSx, mb: 2 }}
          component={RouterLink}
          startIcon={<ArrowLeft aria-hidden="true" size={16} />}
          to="/delivery-addresses"
        >
          Back to delivery addresses
        </Button>
        <Typography component="h1" sx={sharedDetailTitleSx}>
          Delivery address not found
        </Typography>
        <Typography component="p" sx={sharedPageDescriptionSx}>
          This location is not in the example dataset.
        </Typography>
      </Box>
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
    <div className={cx('delivery-detail-page')}>
      <Button
        sx={sharedBackButtonSx}
        component={RouterLink}
        startIcon={<ArrowLeft aria-hidden="true" size={16} />}
        to="/delivery-addresses"
      >
        All delivery addresses
      </Button>

      <Box component="section" sx={sharedDetailHeadingSx}>
        <div className={cx('detail-heading-main')}>
          <span className={cx('detail-monogram')} aria-hidden="true">
            <MapPin size={23} strokeWidth={1.8} />
          </span>
          <div>
            <div className={cx('detail-identity')}>
              <Typography component="h1" sx={sharedDetailTitleSx}>
                {deliveryAddress.name}
              </Typography>
              <span className={cx('owner-type-label', 'owner-type-badge')}>
                {owner.accountType} delivery location
              </span>
            </div>
            <div className={cx('detail-meta')}>
              <span className={cx('account-code')}>{deliveryAddress.code}</span>
              <span className={cx('meta-divider')} aria-hidden="true" />
              <span>Delivery address</span>
            </div>
          </div>
        </div>
      </Box>

      <div className={cx('delivery-detail-grid')}>
        <Box
          component="section"
          className={cx('detail-section')}
          sx={sharedDetailSectionSx}
        >
          <Box sx={sharedDetailSectionHeadingSx}>
            <Box component="span" sx={sharedSectionIconSx}>
              <MapPin aria-hidden="true" size={17} />
            </Box>
            <div>
              <Typography component="h2" sx={sharedSectionTitleSx}>
                Delivery location
              </Typography>
              <Typography component="p" sx={sharedSectionDescriptionSx}>
                Receiving address and site instructions
              </Typography>
            </div>
          </Box>
          <address className={cx('business-address')}>
            {location.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <div className={cx('delivery-instructions')}>
            <span className={cx('property-label')}>Delivery instructions</span>
            <p>
              {deliveryAddress.instructions ||
                'No delivery instructions provided.'}
            </p>
          </div>
        </Box>

        <aside className={cx('detail-side-column')}>
          <Box
            component="section"
            className={cx('contact-panel')}
            sx={sharedPanelSx}
          >
            <Typography component="h2" sx={contactPanelTitleSx}>
              Delivery contact
            </Typography>
            <div className={cx('contact-person')}>
              <Box
                component="span"
                aria-hidden="true"
                sx={sharedContactAvatarSx}
              >
                {initials(deliveryAddress.contactName)}
              </Box>
              <div>
                <strong>{deliveryAddress.contactName}</strong>
                <span>Receiving contact</span>
              </div>
            </div>
            <div className={cx('contact-link-row')}>
              <span className={cx('contact-link-icon')}>
                <Phone aria-hidden="true" size={16} />
              </span>
              <MuiLink
                href={`tel:${deliveryAddress.phone.replace(/[^\d+]/g, '')}`}
                sx={contactLinkSx}
              >
                {deliveryAddress.phone}
              </MuiLink>
            </div>
          </Box>

          <Box
            component="section"
            className={cx('relationship-panel')}
            sx={sharedPanelSx}
          >
            <div className={cx('relationship-panel-heading')}>
              <OwnerIcon aria-hidden="true" size={18} />
              <Typography component="h2" sx={relationshipHeadingSx}>
                Linked {owner.accountType} account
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
              This delivery address belongs to {owner.account.name}.
            </Typography>
            <MuiLink
              component={RouterLink}
              to={owner.path}
              underline="none"
              sx={{
                display: 'inline-flex',
                px: 1.25,
                py: 0.875,
                color: 'common.white',
                bgcolor: 'primary.main',
                borderRadius: 0.625,
                fontSize: 10,
                fontWeight: 700,
                '&:hover': {
                  color: 'common.white',
                  bgcolor: 'primary.dark',
                },
              }}
            >
              View {owner.account.name}
            </MuiLink>
          </Box>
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
