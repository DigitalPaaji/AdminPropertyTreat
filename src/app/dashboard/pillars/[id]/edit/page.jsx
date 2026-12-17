import ResourceEditor from "@/components/admin/ResourceEditor";

export default async function EditPillarPage({ params }) {
  const { id } = await params;

  return (
    <ResourceEditor
      resource="pillars"
      mode="edit"
      recordId={id}
    />
  );
}