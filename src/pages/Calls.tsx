import { DocsPage } from '../components/DocsPage';
import { callsDocs } from '../data/docs';

export function Calls() {
    return <DocsPage title="کالز" sections={callsDocs} />;
}
