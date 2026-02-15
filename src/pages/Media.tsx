import { DocsPage } from '../components/DocsPage';
import { mediaDocs } from '../data/docs';

export function Media() {
    return <DocsPage title="میڈیا شیئرنگ" sections={mediaDocs} />;
}
