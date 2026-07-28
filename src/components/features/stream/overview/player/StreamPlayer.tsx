import { useTracks } from '@livekit/components-react';
import { RemoteParticipant, Track } from 'livekit-client';
import { useEffect, useRef, useState } from 'react';
import { useEventListener } from 'usehooks-ts';

import FullScreenControl from './FullScreenControl';
import VolumeControl from './VolumeControl';

type Props = {
	partecipant: RemoteParticipant;
};

export default function StreamPlayer({ partecipant }: Props) {
	const videoRef = useRef<HTMLVideoElement>(null);
	const audioRef = useRef<HTMLAudioElement>(null);

	const wrapperRef = useRef<HTMLDivElement>(null);

	const [volume, setVolume] = useState(0);
	const [isFullScreen, setIsFullScreen] = useState(false);

	useEffect(() => {
		onValueChange(0);
	}, []);

	useEventListener(
		'fullscreenchange' as keyof WindowEventMap,
		handleFullScreenChange
	);

	function onValueChange(value: number) {
		setVolume(+value);

		if (videoRef.current) {
			videoRef.current.muted = value === 0;
			videoRef.current.volume = +value * 0.01;
		}
	}

	function toggleMute() {
		const isMuted = volume === 0;

		setVolume(isMuted ? 50 : 0);

		if (videoRef.current) {
			videoRef.current.muted = isMuted;
			videoRef.current.volume = isMuted ? 0.5 : 0;
		}
	}

	function toggleFullScreen() {
		if (isFullScreen) {
			document.exitFullscreen();
		} else if (wrapperRef.current) {
			wrapperRef.current.requestFullscreen();
		}
	}

	function handleFullScreenChange() {
		const isCurrentlyFullScreen = document.fullscreenElement !== null;

		setIsFullScreen(isCurrentlyFullScreen);
	}
	const tracks = useTracks([
		Track.Source.Camera,
		Track.Source.Microphone
	]).filter(t => t.participant.identity === partecipant.identity);

	const videoTrack = tracks.find(t => t.source === Track.Source.Camera)
		?.publication.track;

	const audioTrack = tracks.find(t => t.source === Track.Source.Microphone)
		?.publication.track;

	useEffect(() => {
		if (videoTrack && videoRef.current) {
			videoTrack.attach(videoRef.current);
		}

		if (audioTrack && audioRef.current) {
			audioTrack.attach(audioRef.current);
		}

		return () => {
			videoTrack?.detach(videoRef.current!);
			audioTrack?.detach(audioRef.current!);
		};
	}, [videoTrack, audioTrack]);

	useTracks([Track.Source.Camera, Track.Source.Microphone]).filter(
		track => track.participant.identity === partecipant.identity
	);

	return (
		<div ref={wrapperRef} className='relative h-full w-full'>
			<div className='h-full w-full'>
				<video
					ref={videoRef}
					autoPlay
					playsInline
					muted
					className='h-full w-full bg-black object-cover'
				/>
				<audio ref={audioRef} autoPlay />
			</div>
			<div className='absolute top-0 h-full w-full opacity-0 hover:opacity-100'>
				<div className='absolute bottom-0 flex h-16 w-full items-center justify-between px-4'>
					<VolumeControl
						onChange={onValueChange}
						onToggle={toggleMute}
						value={volume}
					/>
					<FullScreenControl
						isFullScreen={isFullScreen}
						onToggle={toggleFullScreen}
					/>
				</div>
			</div>
		</div>
	);
}
