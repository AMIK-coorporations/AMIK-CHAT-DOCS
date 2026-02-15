import { DocsPage } from '../components/DocsPage';
import { messagingDocs } from '../data/docs';

export function Messaging() {
    return <DocsPage title="پیغام رسانی" sections={messagingDocs} />;
}
