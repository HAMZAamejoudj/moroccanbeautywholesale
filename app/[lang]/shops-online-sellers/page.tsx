import { solutionRoute } from "@/components/content/SolutionRoute";

const route = solutionRoute("shops-online-sellers");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
