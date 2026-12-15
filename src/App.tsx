import {TradesTemplateShell} from './templates/shared/trades/TradesTemplateShell';
import {valleySmartHomeConfig} from './clients/valley-smart-home/config';
import {ValleyHomePage} from './clients/valley-smart-home/ValleyHomePage';

export default function App() {
  return (
    <TradesTemplateShell
      config={valleySmartHomeConfig}
      basePath=""
      HomeOverride={ValleyHomePage}
    />
  );
}
