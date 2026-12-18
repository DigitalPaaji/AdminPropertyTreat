import ResourceEditor from "@/components/admin/ResourceEditor";

export const instant = false;

export default async function EditServicePage({ params }) {
  const { id } = await params;

  return (
    <ResourceEditor
      resource="services"
      mode="edit"
      recordId={id}
    />
  );
}