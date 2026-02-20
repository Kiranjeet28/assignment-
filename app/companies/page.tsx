import { Suspense } from "react";
import CompaniesPage from "../../components/companies";

export default function CompaniesPageWrapper() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CompaniesPage />
        </Suspense>
    );
}