import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import type { IDevice } from '../types';
import { RenderMarker } from './RenderMarker';

interface DeviceMapProps {
	devices: IDevice[];
}

export const DeviceMap: React.FC<DeviceMapProps> = ({ devices }) => {
	return (
		<MapContainer
			center={[55.7558, 37.6173]}
			zoom={12}
			style={{ height: '100vh', width: '100%' }}
		>
			<TileLayer
				url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
				attribution='&copy; OpenStreetMap contributors'
			/>
			{devices.map(device => (
				<RenderMarker key={device.id} device={device} />
			))}
		</MapContainer>
	);
};
