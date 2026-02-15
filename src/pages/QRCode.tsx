import { DocsPage } from '../components/DocsPage';
import { qrDocs } from '../data/docs';

export function QRCode() {
    return <DocsPage title="کیو آر کوڈ" sections={qrDocs} />;
}
