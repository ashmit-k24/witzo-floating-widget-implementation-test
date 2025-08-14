"use client";

import SideBarForm from "@/components/Molecules/ContactForm/SideBarForm";
import { X } from "lucide-react";
import { useState } from "react";

export default function SidebarForm() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<button
				onClick={() => setIsOpen(true)}
				className="rc_trigger px-4 py-2 fixed md:top-[50%] text-base md:-right-9 z-[999999] cursor-pointer text-white bg-[#670faa]"
			>
				Request a Demo
			</button>

			{isOpen && <div onClick={() => setIsOpen(false)} className="fixed inset-0  backdrop-blur-[1px] z-[9999999]" />}

			<div
				className={`fixed top-1/2 translate-y-[-50%] rounded-[20px] md:rounded-[0] md:rounded-tl-[20px] md:rounded-bl-[20px] right-[2%] md:right-0 h-auto px-4 md:px-6 py-4 pb-7 w-[96%] sm:w-[60%] md:w-[55%] lg:w-[40%] xl:w-[30%] bg-midnightBlue/70 backdrop-blur-[20px] shadow-2xl  z-[9999999] transform transition-transform duration-300 ease-in-out ${
					isOpen ? "translate-x-0" : "translate-x-[105%] "
				}`}
			>
				<div className="flex justify-end items-center ">
					<button onClick={() => setIsOpen(false)} className="border cursor-pointer p-1">
						<X color="#fff" size={18} />
					</button>
				</div>
				<div className="flex items-center justify-center max-w-[893px] mx-auto mb-10">
					<div className="flex-1 flex items-center">
						<div className="w-full h-px bg-gradient-to-r from-transparent via-white to-white"></div>
						<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
					</div>

					<div className="mx-[16px]">
						<div className="p-[1px] rounded-full bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] hover:shadow-lg transition-all duration-300">
							<button className="bg-black text-white px-[12px] md:px-[20px] py-[8px] rounded-full font-normal text-[12px] md:text-[14px] hover:bg-gradient-to-r from-[#F9DAC3] via-[#FE4D3A] to-[#7908FB] transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none w-full">
								Book a demo to see Our AI Agent in action
							</button>
						</div>
					</div>

					<div className="flex-1 flex items-center">
						<div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
						<div className="w-full h-px bg-gradient-to-l from-transparent via-white to-white"></div>
					</div>
				</div>

				<div className="contact-form-container">
					<SideBarForm />
				</div>
			</div>
		</>
	);
}
