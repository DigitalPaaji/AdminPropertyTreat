import ResourceEditor from "@/components/admin/ResourceEditor";

export default async function ViewPillarPage({ params }) {
  const { id } = await params;

  return (
    <ResourceEditor
      resource="pillars"
      mode="view"
      recordId={id}
    />
  );
}