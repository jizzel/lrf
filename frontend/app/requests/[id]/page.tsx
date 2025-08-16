import LeaveRequestDetail from '@/components/LeaveRequestDetail';

export default async function RequestDetailPage({ params }: { params: { id: string } }) {
    // return <LeaveRequestDetail id={params.id} />;
    const resolvedParams = await params;
    return <LeaveRequestDetail id={resolvedParams.id} />;

}
