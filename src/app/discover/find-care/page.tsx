import type { Metadata } from "next";
import { getSessionUser } from "@/lib/auth";
import { FinderApp } from "@/components/FinderApp";

export const metadata: Metadata = { title: "Find maternity healthcare near you in Nepal", description: "Find maternity hospitals, birthing centres, gynaecology clinics, laboratories and hospitals near you in Nepal on an interactive OpenStreetMap map, with routes and directions.", alternates: { canonical: "/discover/find-care" } };

export default async function Page() {
  const user = await getSessionUser();
  return (
    <>
      <h1 className="sr-only">Nepal healthcare facility finder</h1>
      <FinderApp defaultProvince={user?.province} defaultDistrict={user?.district} />
      <p className="mx-auto max-w-4xl px-4 py-6 text-center text-xs text-slate">Map data © OpenStreetMap contributors. Routing by OpenRouteService when configured. Facility information may be incomplete or out of date; verified listings are checked by our team. This tool does not replace emergency services: call <b>102</b>.</p>
    </>
  );
}
