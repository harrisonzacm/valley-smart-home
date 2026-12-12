import {TradesTemplateShell} from './templates/shared/trades/TradesTemplateShell';
import {valleySmartHomeConfig} from './clients/valley-smart-home/config';

export default function App() {
  return <TradesTemplateShell config={valleySmartHomeConfig} basePath="" />;
}
