export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/support-policy', label: 'Support Policy', pageFile: 'SupportPolicyPage' },
  { path: '/legal-notices', label: 'Legal Notices', pageFile: 'LegalNoticesPage' },
];
