import { cleanCampaign, milunoApps, milunoDestination } from '@/lib/apps'

// Short links for social posts: /1001/guardia?c=ig-bio sends the visitor to the
// App Store with that campaign, so App Store Connect counts downloads per post.
export async function getServerSideProps({ params, query, res }) {
  const app = milunoApps.find((entry) => entry.slug === params.app)
  if (!app) return { notFound: true }

  res.setHeader('Cache-Control', 'no-store')
  return {
    redirect: {
      destination: milunoDestination(app, cleanCampaign(query.c)),
      permanent: false,
    },
  }
}

export default function MilunoAppRedirect() {
  return null
}
