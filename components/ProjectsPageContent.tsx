import { useTranslations } from 'next-intl'
import ProjectsClient, { type ProjectScope } from '@/components/ProjectsClient'

/** Shared by /projects, /development and /design: only the copy and the scope change */
export default function ProjectsPageContent({ scope }: { scope: ProjectScope }) {
  const t = useTranslations('projects')
  const prefix = scope === 'development' ? 'dev_' : scope === 'design' ? 'design_' : ''

  return (
    <ProjectsClient
      scope={scope}
      heading={t(`${prefix}heading`)}
      headingAccent={t(`${prefix}heading_accent`)}
      subheading={t(`${prefix}subheading`)}
      filterAll={t('filter_all')}
      filterUxui={t('filter_uxui')}
      filterDev={t('filter_dev')}
      filterDesign={t('filter_design')}
      filterReact={t('filter_react')}
      filterRN={t('filter_rn')}
      filterFlutter={t('filter_flutter')}
      filterAndroid={t('filter_android')}
      filterPractice={t('practice_tag')}
    />
  )
}
