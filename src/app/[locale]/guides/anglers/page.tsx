import { createGuidesIndexRoute } from "@/lib/createGuidesIndexRoute";

const route = createGuidesIndexRoute("anglers");

export const generateMetadata = route.generateMetadata;
export const generateStaticParams = route.generateStaticParams;
export default route.Page;
