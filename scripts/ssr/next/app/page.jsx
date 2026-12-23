import Workshop from './workshop'

export default async function Page({ searchParams }) {
  const { craft } = await searchParams
  return <Workshop initial={craft === 'batik' ? 'batik' : 'wau'} />
}
