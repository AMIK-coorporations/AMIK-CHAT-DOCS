import { DocsPage } from '../components/DocsPage';
import { troubleshootingDocs } from '../data/docs';

export function Troubleshooting() {
    return <DocsPage title="مسائل کا حل" sections={troubleshootingDocs} />;
}
