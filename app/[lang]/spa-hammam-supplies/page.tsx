import { solutionRoute } from "@/components/content/SolutionRoute";

const route = solutionRoute("spa-hammam-supplies");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
