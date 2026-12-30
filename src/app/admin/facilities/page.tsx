import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Facility } from "@/lib/models";
import { FacilityEditor, FacilityRow } from "@/components/AdminClient";
import { ser } from "@/lib/utils";

export const metadata = { title: "Facilities" };
type F = { _id: string; name: string; type: string; province: string; district: string; address?: string; phone?: string; website?: string; services: string[]; location: { coordinates: [number, number] }; verified: boolean; status: string };

export default async function Page() {
  await requireRole(["admin"], "/admin/facilities");
  await connectDB();
  const docs = ser(await Facility.find().sort({ createdAt: -1 }).limit(300).lean()) as F[];
  return (
    <div className="space-y-8">
      <div><h1 className="font-display text-4xl">Healthcare facilities</h1><p className="mt-1 max-w-2xl text-sm text-slate">Only add facilities you have confirmed. Mark a listing as verified once details have been checked by phone or visit. Unverified and OpenStreetMap results are always labelled as such for mothers.</p></div>
      <FacilityEditor />
      <div className="scrollx rounded-2xl bg-white"><table className="w-full min-w-[760px] text-left"><thead className="text-xs uppercase tracking-wider text-slate"><tr><th className="p-3">Facility</th><th className="p-3">Type</th><th className="p-3">Area</th><th className="p-3">Status</th><th className="p-3">Actions</th></tr></thead>
        <tbody>{docs.map((f) => <FacilityRow key={f._id} f={{ id: f._id, name: f.name, type: f.type, province: f.province, district: f.district, address: f.address ?? "", phone: f.phone ?? "", website: f.website ?? "", services: f.services ?? [], lat: String(f.location.coordinates[1]), lon: String(f.location.coordinates[0]), verified: f.verified, status: f.status }} />)}
          {!docs.length && <tr><td colSpan={5} className="p-6 text-center text-slate">No facilities yet.</td></tr>}</tbody></table></div>
    </div>
  );
}
