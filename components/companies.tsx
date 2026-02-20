import CompanyTable from './CompanyTable';
import mockCompanies from '../lib/mockCompanies.json';

export default function CompaniesPage() {
    return (
        <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-blue-700">Companies</h2>
            <CompanyTable
                companies={mockCompanies.map(company => ({
                    ...company,
                    stage: (["Series A", "Seed", "Series B", "Growth", "Public", "Other"].includes(company.stage)
                        ? company.stage
                        : "Other") as "Series A" | "Seed" | "Series B" | "Growth" | "Public" | "Other"
                }))}
            />
        </div>
    );
}
