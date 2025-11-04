import Link from "next/link";
import { ChangeEvent, ReactElement, useState } from "react";
import { NextPageWithLayout } from "../_app";
import Layout from "@/components/Layout";
import NestedLayout from "@/components/NestedLayout";

const Page: NextPageWithLayout = () => {
  const [slug, setSlug] = useState<string>("");

  

  return (
    <section>
      <p className="p-4">This application is for studying page router.</p>
      <div className="flex flex-col gap-2 items-center justify-center">
        <input
          type="text"
          className="px-4 py-1"
          placeholder="こちらにslugを入れてください。"
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setSlug(e.currentTarget.value)
          }
        />
        {slug ? (
          <Link
            className="px-4 py-1 rounded-xl hover:bg-gray-400 hover:text-white delay-200 transition-all duration-200"
            href={`about/${slug}`}
          >
            ページ遷移
          </Link>
        ) : null}

      </div>
    </section>
  );
};

Page.getLayout = function getLayout(page: ReactElement) {

  return (
    <Layout>
      <NestedLayout>{page}</NestedLayout>
    </Layout>
  );
};

export default Page;
