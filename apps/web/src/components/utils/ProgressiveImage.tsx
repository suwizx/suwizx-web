"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { twMerge, type ClassNameValue } from "tailwind-merge";

const useProgressiveImg = (
	lowQualitySrc: string,
	highQualitySrc: string,
	ref: RefObject<HTMLImageElement | null>
): [string, { blur: boolean }] => {
	const [src, setSrc] = useState(lowQualitySrc);
	useEffect(() => {
		setSrc(lowQualitySrc);
		const element = ref.current;
		if (!element) return;
		const img = new Image();
		img.onload = () => {
			setSrc(highQualitySrc);
		};
		// Fetch the full image only near the viewport, so works hidden behind "Show more" cost nothing
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry?.isIntersecting) return;
				observer.disconnect();
				img.src = highQualitySrc;
			},
			{ rootMargin: "400px" }
		);
		observer.observe(element);
		return () => {
			observer.disconnect();
			img.onload = null;
		};
	}, [lowQualitySrc, highQualitySrc, ref]);
	return [src, { blur: src === lowQualitySrc }];
};

export default function ProgressiveImage({
	small,
	normal,
	alt,
	className,
}: {
	small: string;
	normal: string;
	alt: string;
	className?: ClassNameValue;
}) {
	const ref = useRef<HTMLImageElement>(null);
	const [src, { blur }] = useProgressiveImg(small, normal, ref);
	return (
		<img
			ref={ref}
			className={twMerge(className)}
			src={src}
			alt={alt}
			width={800}
			height={600}
			style={{
				filter: blur ? "blur(4px)" : "none",
				transition: blur ? "none" : "filter 0.3s ease-out",
			}}
		/>
	);
}
