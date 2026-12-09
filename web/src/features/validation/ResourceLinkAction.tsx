import { useState } from 'react'
import { Button, Link, Stack, Typography } from '@mui/material'
import OpenInNew from '@mui/icons-material/OpenInNew'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { HttpError, type DashboardApi } from '../../api/dashboard'

export function ResourceLinkAction({ api, acronym, snapshot, identifier }: {
  api: DashboardApi; acronym: string; snapshot: number; identifier: string
}) {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const links = useQuery({ queryKey: ['resourceLinks', acronym, snapshot, identifier], enabled: false,
    queryFn: ({ signal }) => api.resourceLinks(acronym, snapshot, identifier, signal), retry: false })
  const urls = links.isError ? [] : links.data ?? []
  async function openFirst() {
    // Reserve the tab during the click while the original XML is read on demand.
    const tab = window.open('about:blank', '_blank')
    setBlocked(!tab)
    if (tab) tab.opener = null
    const result = await links.refetch()
    if (result.isSuccess && result.data[0] && tab) tab.location.replace(result.data[0])
    else tab?.close()
  }
  return <Stack alignItems="flex-start">
    <Button size="small" startIcon={<OpenInNew />} disabled={links.isFetching} onClick={() => void openFirst()}>{t('openResource')}</Button>
    {blocked && urls[0] && <Link href={urls[0]} rel="noopener noreferrer" target="_blank">{urls[0]}</Link>}
    {urls.length > 1 && <Button size="small" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      {t('resourceAlternatives', { count: urls.length - 1 })}</Button>}
    {expanded && urls.slice(1).map(url => <Link key={url} href={url} target="_blank" rel="noopener noreferrer" sx={{ overflowWrap: 'anywhere' }}>{url}</Link>)}
    {links.isSuccess && !urls.length && <Typography role="status" variant="caption">{t('resourceNoUrl')}</Typography>}
    {links.isError && <Typography role="alert" variant="caption">{t(links.error instanceof HttpError && links.error.code === 'RESOURCE_FORMAT_UNKNOWN'
      ? 'resourceFormatUnknown' : links.error instanceof HttpError && links.error.code === 'XML_UNAVAILABLE'
        ? 'xmlUnavailable' : 'resourceLinkError')}</Typography>}
  </Stack>
}
