import { notFound } from 'next/navigation';
import mockCompanies from '../../../lib/mockCompanies.json';
import CompanyProfile from '../../../components/CompanyProfile';

export default function CompanyProfilePage({ params }: { params: { id: string } }) {
    const company = mockCompanies.find((c: any) => c.id === params.id);
    if (!company) return notFound();
    // Ensure the stage property matches the allowed union type
    const allowedStages = ["Seed", "Series A", "Series B", "Growth", "Public", "Other"] as const;
    const stage =
        allowedStages.includes(company.stage as any)
            ? (company.stage as typeof allowedStages[number])
            : "Other";
    return <CompanyProfile company={{ ...company, stage }} />;
}
