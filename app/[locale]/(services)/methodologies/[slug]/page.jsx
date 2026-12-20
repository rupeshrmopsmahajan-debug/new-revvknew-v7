import { createServicePage } from '@/components/servicePages/createServicePage';

const page = createServicePage('METHODOLOGY');

export const generateStaticParams = page.generateStaticParams;
export const generateMetadata = page.generateMetadata;
export default page.Page;
