import { DocsPage } from '../components/DocsPage';
import { locationDocs } from '../data/docs';

export function LocationPage() {
    return <DocsPage title="مقام شیئرنگ" sections={locationDocs} />;
}
