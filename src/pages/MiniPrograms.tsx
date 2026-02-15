import { DocsPage } from '../components/DocsPage';
import { miniProgramsDocs } from '../data/docs';

export function MiniPrograms() {
    return <DocsPage title="منی پروگرامز" sections={miniProgramsDocs} />;
}
