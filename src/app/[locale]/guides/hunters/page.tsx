import { createGuidesIndexRoute } from "@/lib/createGuidesIndexRoute";

const route = createGuidesIndexRoute("hunters");

export const generateMetadata = route.generateMetadata;
export const generateStaticParams = route.generateStaticParams;
export default route.Page;
