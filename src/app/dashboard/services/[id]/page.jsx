import ResourceEditor from "@/components/admin/ResourceEditor";

export default async function ViewServicePage({ params }) {
  const { id } = await params;

  return (
    <ResourceEditor
      resource="services"
      mode="view"
      recordId={id}
    />
  );
}