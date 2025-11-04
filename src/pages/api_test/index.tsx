import { ReactElement, useState } from "react";
import { NextPageWithLayout } from "../_app";
import Layout from "@/components/Layout";
import NestedLayout from "@/components/NestedLayout";

const Page: NextPageWithLayout = () => {
  const [message, setMessage] = useState("");

  const handleOnClick = async () => {
    const response = await fetch("/api/hello");
    const { message } = await response.json();
    setMessage(message);
  };
  return (
    <>
      <p>{message === "" ? "下のボタンをクリックしてください。" : message}</p>
      <button className="px-4 py-2 rounded-xl hover:bg-sky-500 hover:text-white duration-100 delay-100 transition-all cursor-pointer" onClick={handleOnClick}>宇宙にメッセ時めせーじメセージを送信</button>
    </>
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