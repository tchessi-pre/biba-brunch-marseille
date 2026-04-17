'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
	MapPin,
	UtensilsCrossed,
	ChevronDown,
	Sparkles,
	Star,
	Users,
	BadgeCheck,
} from 'lucide-react';
import { arizonia, gugi } from '@/lib/fonts';
import { cn } from '@/lib/utils';
import { useEffect, useState, useRef } from 'react';

export function HeroSection() {
	const [isLoaded, setIsLoaded] = useState(false);
	const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
	const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
	const heroRef = useRef<HTMLElement>(null);
	const rafRef = useRef<number | null>(null);
	const pendingMousePositionRef = useRef({ x: 0, y: 0 });

	useEffect(() => {
		const id = requestAnimationFrame(() => setIsLoaded(true));
		return () => cancelAnimationFrame(id);
	}, []);

	useEffect(() => {
		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		const update = () => setPrefersReducedMotion(mediaQuery.matches);
		update();
		mediaQuery.addEventListener('change', update);
		return () => mediaQuery.removeEventListener('change', update);
	}, []);

	useEffect(() => {
		return () => {
			if (rafRef.current) cancelAnimationFrame(rafRef.current);
		};
	}, []);

	const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
		if (prefersReducedMotion) return;
		if (!heroRef.current) return;
		const rect = heroRef.current.getBoundingClientRect();
		const x = (e.clientX - rect.left) / rect.width - 0.5;
		const y = (e.clientY - rect.top) / rect.height - 0.5;
		pendingMousePositionRef.current = { x, y };

		if (rafRef.current) return;
		rafRef.current = requestAnimationFrame(() => {
			rafRef.current = null;
			setMousePosition(pendingMousePositionRef.current);
		});
	};

	return (
		<section
			ref={heroRef}
			className='relative min-h-screen flex items-center justify-center overflow-hidden'
			onMouseMove={handleMouseMove}
		>
			{/* Background Image with Parallax Effect */}
			<div className='absolute inset-0 z-0'>
				<video
					poster='/images/hero-brunch2.jpg'
					autoPlay={!prefersReducedMotion}
					loop={!prefersReducedMotion}
					muted
					playsInline
					preload='metadata'
					disablePictureInPicture
					aria-hidden='true'
					className={cn(
						'absolute inset-0 h-full w-full object-cover will-change-transform transition-transform duration-1000',
						isLoaded ? 'opacity-100' : 'opacity-0'
					)}
					style={{
						transform: `scale(${isLoaded ? 1.1 : 1.2}) translate(${(prefersReducedMotion ? 0 : mousePosition.x) * -15
							}px, ${(prefersReducedMotion ? 0 : mousePosition.y) * -15}px)`,
					}}
				>
					<source
						src='/vecteezy_a-hand-drizzling-chocolate-syrup-over-a-stack-of-fluffy_48096666.mp4'
						type='video/mp4'
					/>
				</video>
				<div className='absolute inset-0 bg-linear-to-b from-foreground/70 via-foreground/40 to-foreground/40' />
			</div>

			{/* Animated Background Elements */}
			<div className='absolute inset-0 z-1 overflow-hidden pointer-events-none'>
				<div
					className={cn(
						'absolute top-20 right-10 w-96 h-96 bg-primary/30 rounded-full blur-[100px] transition-all duration-1000 delay-300',
						isLoaded ? 'opacity-60 scale-100' : 'opacity-0 scale-50'
					)}
					style={{
						transform: `translate(${(prefersReducedMotion ? 0 : mousePosition.x) * 50
							}px, ${(prefersReducedMotion ? 0 : mousePosition.y) * 50}px)`,
					}}
				/>
				<div
					className={cn(
						'absolute bottom-40 left-10 w-72 h-72 bg-accent/30 rounded-full blur-[80px] transition-all duration-1000 delay-500',
						isLoaded ? 'opacity-60 scale-100' : 'opacity-0 scale-50'
					)}
					style={{
						transform: `translate(${(prefersReducedMotion ? 0 : mousePosition.x) * -40
							}px, ${(prefersReducedMotion ? 0 : mousePosition.y) * -40}px)`,
					}}
				/>
				<div
					className={cn(
						'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[120px] transition-all duration-1000 delay-700',
						isLoaded ? 'opacity-50 scale-100' : 'opacity-0 scale-50'
					)}
				/>

				{/* Floating particles */}
				{[...Array(6)].map((_, i) => (
					<div
						key={i}
						className={cn(
							'absolute w-2 h-2 bg-primary-foreground/40 rounded-full transition-all duration-1000',
							isLoaded ? 'opacity-100' : 'opacity-0'
						)}
						style={{
							top: `${20 + i * 15}%`,
							left: `${10 + i * 15}%`,
							animationDelay: `${i * 0.5}s`,
							animation: prefersReducedMotion
								? 'none'
								: `float ${5 + i}s ease-in-out infinite`,
							transform: `translate(${(prefersReducedMotion ? 0 : mousePosition.x) * (20 + i * 10)
								}px, ${(prefersReducedMotion ? 0 : mousePosition.y) * (20 + i * 10)
								}px)`,
						}}
					/>
				))}
			</div>

			{/* Content */}
			<div className='relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center pt-20'>
				{/* Badge */}
				<div
					className={cn(
						'inline-flex items-center gap-3 mb-8 transition-all duration-700',
						isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
					)}
				>
					<span className='flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-primary text-primary-foreground rounded-full shadow-lg shadow-primary/30'>
						<Sparkles className='h-4 w-4' />
						100% Halal
					</span>
					<span className='hidden sm:flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-white/10 text-white backdrop-blur-sm rounded-full border border-white/20'>
						<MapPin className='h-4 w-4' />
						Vieux-Port
					</span>
				</div>

				{/* Main Title */}
				<h1
					className={cn(
						'text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight text-balance transition-all duration-700 delay-150',
						isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
					)}
				>
					<span className={cn(arizonia.className, 'block font-semibold')}>Biba Brunch</span>
					<span
						className=
							'block mt-2 font-normal text-transparent bg-clip-text bg-linear-to-r from-primary-foreground via-primary-foreground/90 to-primary-foreground'
					>
						incontournable
					</span>
					<span className='block mt-2'>à Marseille</span>
				</h1>

				{/* Subtitle */}
				<p
					className={cn(
						'mt-8 text-lg sm:text-xl md:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed text-pretty transition-all duration-700 delay-300',
						isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
					)}
				>
					Brunch américain fait maison près du Vieux-Port.
					<span className='hidden sm:inline'>
						{' '}
						Pancakes, Eggs Benedict, Avocado Toast et bien plus encore.
					</span>
				</p>

				{/* CTA Buttons */}
				<div
					className={cn(
						'mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-500',
						isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
					)}
				>
					<Button
						asChild
						size='lg'
						className={cn(
							'rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-7 text-lg font-medium',
							'shadow-2xl shadow-primary/40 hover:shadow-primary/50',
							'hover:scale-105 active:scale-95 transition-all duration-300'
						)}
					>
						<Link href='/menu'>
							<UtensilsCrossed className='mr-2 h-5 w-5' />
							Voir la carte
						</Link>
					</Button>

					<Button
						asChild
						size='lg'
						variant='outline'
						className={cn(
							'rounded-full bg-white/5 border-white/30 text-white hover:bg-white/15 hover:text-white hover:border-white/50 px-10 py-7 text-lg font-medium backdrop-blur-md',
							'hover:scale-105 active:scale-95 transition-all duration-300'
						)}
					>
						<Link href='/contact'>
							<MapPin className='mr-2 h-5 w-5' />
							Nous trouver
						</Link>
					</Button>
				</div>

				{/* Trust indicators */}
				<div
					className={cn(
						'mt-10 flex flex-wrap items-center justify-center gap-3 text-sm transition-all duration-700 delay-700',
						isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
					)}
				>
					<div className='inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-white/5 border border-white/15 px-4 py-3 backdrop-blur-md text-white/80 shadow-lg shadow-black/10'>
						<div className='inline-flex items-center gap-2'>
							<div className='inline-flex items-center gap-0.5 text-yellow-300'>
								{[...Array(5)].map((_, i) => (
									<Star key={i} className='h-4 w-4 fill-current' />
								))}
							</div>
							<span className='font-medium text-white'>4.9</span>
							<span className='text-white/70'>sur Google</span>
						</div>

						<div className='hidden sm:block w-px h-4 bg-white/20' />

						<div className='inline-flex items-center gap-2'>
							<Users className='h-4 w-4 text-white/70' />
							<span className='font-medium text-white'>5000+</span>
							<span className='text-white/70'>clients satisfaits</span>
						</div>

						<div className='hidden sm:block w-px h-4 bg-white/20' />

						<div className='inline-flex items-center gap-2'>
							<BadgeCheck className='h-4 w-4 text-white/70' />
							<span className='text-white/70'>Fait maison</span>
						</div>
					</div>
				</div>
			</div>

			{/* Scroll Indicator */}
			{/* <button
				onClick={() => {
					document
						.getElementById('about')
						?.scrollIntoView({ behavior: 'smooth' });
				}}
				className={cn(
					'absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 group cursor-pointer transition-all duration-700 delay-[800ms]',
					isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
				)}
				aria-label='Défiler vers le bas'
			>
				<span className='text-white/70 text-sm font-medium group-hover:text-white transition-colors'>
					Découvrir
				</span>
				<div className='relative w-6 h-8 border-2 border-white/40 rounded-full flex justify-center group-hover:border-white/70 transition-all duration-300'>
					<div className='absolute top-2 w-1.5 h-1.5 bg-white/70 rounded-full animate-bounce group-hover:bg-white' />
				</div>
			</button> */}
		</section>
	);
}
