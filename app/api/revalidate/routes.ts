import {revalidateTag} from 'next/cache'
import {type NextRequest, NextResponse} from 'next/server'
import {parseBody} from 'next-sanity/webhook'

export async function POST(req: NextRequest) {
  const {isValidSignature} = await parseBody(req, process.env.SANITY_REVALIDATE_SECRET)
  if (!isValidSignature) return new NextResponse('Invalid signature', {status: 401})
  for (const tag of ['products', 'categories', 'siteSettings', 'services']) {
    revalidateTag(tag, {expire: 0})
  }
  return NextResponse.json({ok: true})
}
