import * as React from "react";

declare module "react" {
	namespace JSX {
		interface IntrinsicElements {
			"witzo-voice": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
				"agent-url"?: string;
				theme?: string;
			};
		}
	}
}
