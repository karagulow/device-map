import { DeviceMap } from './components/DeviceMap';
import devicesData from './data/devices.json';

import type { IDevice } from './types';

const devices: IDevice[] = devicesData as IDevice[];

function App() {
	return (
		<div className='App'>
			<DeviceMap devices={devices} />
		</div>
	);
}

export default App;
