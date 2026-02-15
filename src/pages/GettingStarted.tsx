import { DocsPage } from '../components/DocsPage';
import { gettingStartedDocs } from '../data/docs';

export function GettingStarted() {
    return <DocsPage title="شروعات کی گائیڈ" sections={gettingStartedDocs} />;
}
