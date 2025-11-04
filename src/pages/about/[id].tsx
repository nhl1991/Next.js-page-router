import Link from 'next/link'
import { useRouter } from 'next/router'
import { NextPageWithLayout } from '../_app'
import Layout from '@/components/Layout'
import NestedLayout from '@/components/NestedLayout'
import { ReactElement } from 'react'
 
const Page:NextPageWithLayout = () => {
  const router = useRouter()
  console.log(router.query)
  return <section className='flex flex-col items-center justify-center'>

  <p>Parameter: {router.query.id}</p>
  <Link href={'/about'}>戻る</Link>
  </section> // ファイル名が[id]のため、id属性で接近。
}

Page.getLayout = function getLayout(page: ReactElement) {
  return (
    <Layout>
        <NestedLayout>{page}</NestedLayout>
    </Layout>
  )
}
export default Page;