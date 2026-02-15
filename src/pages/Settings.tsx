import { DocsPage } from '../components/DocsPage';
import { settingsDocs } from '../data/docs';

export function Settings() {
    return <DocsPage title="ترتیبات" sections={settingsDocs} />;
}
