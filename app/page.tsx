"use client";

import { useEffect, useRef } from "react";

export default function HomePage() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current!;
		const ctx = canvas.getContext("2d")!;

		let width = (canvas.width = window.innerWidth);
		let height = (canvas.height = window.innerHeight);

		window.addEventListener("resize", () => {
			width = canvas.width = window.innerWidth;
			height = canvas.height = window.innerHeight;
		});

		class Particle {
			x!: number;
			y!: number;
			baseX!: number;
			baseY!: number;
			size!: number;
			opacity!: number;
			color!: string;
			floatSpeed!: number;
			offset!: number;
			constructor() {
				this.reset();
				this.offset = Math.random() * 1000;
			}
			reset() {
				this.x = Math.random() * width;
				this.y = Math.random() * height;
				this.baseX = this.x;
				this.baseY = this.y;
				this.size = 2 + Math.random() * 2;
				this.opacity = 0.2 + Math.random() * 0.6;
				this.color = `rgba(255,255,255,${this.opacity})`;
				this.floatSpeed = 0.5 + Math.random() * 0.5;
			}
			update() {
				const time = performance.now() / 1000;
				this.x = this.baseX + Math.sin(time + this.offset) * this.floatSpeed * 10;
				this.y = this.baseY + Math.cos(time + this.offset * 0.8) * this.floatSpeed * 10;
			}
			draw() {
				ctx.fillStyle = this.color;
				ctx.beginPath();
				ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
				ctx.fill();
			}
		}

		class ShootingStar {
			x!: number;
			y!: number;
			vx!: number;
			vy!: number;
			size!: number;
			color!: string;
			constructor() {
				this.reset();
			}
			reset() {
				this.x = Math.random() * width;
				this.y = Math.random() * height;
				const angle = Math.random() * Math.PI * 2;
				const speed = 3 + Math.random() * 3;
				this.vx = Math.cos(angle) * speed;
				this.vy = Math.sin(angle) * speed;
				this.size = 1 + Math.random() * 1.5;
				this.color = `rgba(255,255,255,${0.2 + Math.random() * 0.5})`;
			}
			update() {
				this.x += this.vx;
				this.y += this.vy;
				if (this.x < -50 || this.x > width + 50 || this.y < -50 || this.y > height + 50) this.reset();
			}
			draw() {
				ctx.fillStyle = this.color;
				ctx.beginPath();
				ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
				ctx.fill();
			}
		}

		const particles: Particle[] = [];
		const shootingStars: ShootingStar[] = [];
		for (let i = 0; i < 120; i++) particles.push(new Particle());
		for (let i = 0; i < 20; i++) shootingStars.push(new ShootingStar());

		let animationFrameId: number;

		function animate() {
			if (!ctx) return;
			ctx.clearRect(0, 0, width, height);
			shootingStars.forEach((s) => {
				s.update();
				s.draw();
			});
			particles.forEach((p) => {
				p.update();
				p.draw();
			});
			animationFrameId = requestAnimationFrame(animate);
		}

		animate();
		return () => window.cancelAnimationFrame(animationFrameId);
	}, []);

	return (
		<div className="relative w-full h-screen py-30 px-5">
			<canvas ref={canvasRef} />
			<div className="relative z-10 flex flex-col items-center justify-center h-full px-6 pt-36 pb-12 text-center content-box text-white">
				<h1 className="text-[100px] font-medium leading-none">COMING</h1>
				<h2>
					S
					<span className="pill-bg">
						<span className="circle circle1">O</span>
						<span className="circle" style={{ marginLeft: "12px" }}>
							O
						</span>{" "}
					</span>
					N
				</h2>
				<p className="mt-4 tracking-widest font-semibold text-sm sm:text-base">STAY TUNED WITH US..</p>
			</div>
		</div>
	);
}
