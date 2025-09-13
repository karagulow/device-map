import React from 'react';
import { Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

import type { IDevice } from '../types';

interface RenderMarkerProps {
	device: IDevice;
}

export const RenderMarker: React.FC<RenderMarkerProps> = ({ device }) => {
	const map = useMap();
	const position: [number, number] = [device.lat, device.lon];
	const isDraggable = device.id === 'draggable';

	const createIcon = (model: IDevice['model'], isChild: boolean = false) => {
		let color = '';
		switch (model) {
			case 'basic':
				color = 'blue';
				break;
			case 'advanced':
				color = 'green';
				break;
			case 'special':
				color = 'red';
				break;
		}
		const size = isChild ? 20 : 30;
		return L.divIcon({
			className: 'custom-icon',
			html: `<div style="background-color: ${color}; width: ${size}px; height: ${size}px; border-radius: 50%; border: 2px solid white;"></div>`,
			iconSize: [size, size],
			iconAnchor: [size / 2, size],
		});
	};

	const handleDblClick = () => {
		map.setView(position, 16, { animate: true });
	};

	const handleDragEnd = (e: L.DragEndEvent) => {
		const newPos = e.target.getLatLng();
		console.log(
			`New position for ${device.id}: lat=${newPos.lat}, lon=${newPos.lng}`
		);
	};

	return (
		<>
			<Marker
				position={position}
				icon={createIcon(device.model)}
				draggable={isDraggable}
				eventHandlers={{
					dblclick: handleDblClick,
					dragend: handleDragEnd,
				}}
			>
				<Popup>
					<div>
						<h3>{device.name}</h3>
						<p>Model: {device.model}</p>
						<p>Status: {device.status}</p>
					</div>
				</Popup>
			</Marker>
			{device.children?.map(child => (
				<Marker
					key={child.id}
					position={[child.lat, child.lon]}
					icon={createIcon(child.model, true)}
				>
					<Popup>
						<div>
							<h3>{child.name} (Child)</h3>
							<p>Model: {child.model}</p>
							<p>Status: {child.status}</p>
						</div>
					</Popup>
				</Marker>
			))}
		</>
	);
};
