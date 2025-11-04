import { ReactElement } from "react"
import { NextPageWithLayout } from "./_app"
import NestedLayout from "@/components/NestedLayout"
import Layout from "@/components/Layout"


const Custom404:NextPageWithLayout = () => {



  return <h1>404 - Page Not Found</h1>
}


Custom404.getLayout = function getLayout(page: ReactElement) {
  return (
    <Layout>
        <NestedLayout>{page}</NestedLayout>
    </Layout>
  )
}

export default Custom404;