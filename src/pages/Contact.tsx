import { DocsPage } from '../components/DocsPage';
import { contactDocs } from '../data/docs';

export function Contact() {
    return <DocsPage title="رابطہ اور مدد" sections={contactDocs} />;
}
