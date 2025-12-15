import CmsPackagePage from "@/components/cmsPackage";

const CmsPackage = async ({ searchParams }) => {
  const place = await searchParams.place;
  return <CmsPackagePage query={place} />;
};
export default CmsPackage;
  