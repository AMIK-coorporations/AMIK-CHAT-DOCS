import { DocsPage } from '../components/DocsPage';
import { gettingStartedDocs } from '../data/docs';

export function Profile() {
    const profileSections = gettingStartedDocs.filter(doc => doc.id === 'profile');
    return <DocsPage title="پروفائل کی ترتیبات" sections={profileSections} />;
}
