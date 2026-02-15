import { DocsPage } from '../components/DocsPage';
import { contactsDocs } from '../data/docs';

export function Contacts() {
    return <DocsPage title="رابطے" sections={contactsDocs} />;
}
