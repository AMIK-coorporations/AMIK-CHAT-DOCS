import { DocsPage } from '../components/DocsPage';
import { securityDocs } from '../data/docs';

export function Security() {
    return <DocsPage title="سیکیورٹی" sections={securityDocs} />;
}
