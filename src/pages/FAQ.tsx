import { DocsPage } from '../components/DocsPage';
import { faqDocs } from '../data/docs';

export function FAQ() {
    return <DocsPage title="عام سوالات" sections={faqDocs} />;
}
