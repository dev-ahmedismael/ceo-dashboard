import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";

const Dashboardlayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LocaleParams;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <>
      <div className="flex p-1 gap-5">
        <Sidebar dict={dict} lang={lang} />
        <div className="w-full flex flex-col gap-5">
          <Navbar dict={dict} />
          {children}
        </div>
      </div>
    </>
  );
};

export default Dashboardlayout;
