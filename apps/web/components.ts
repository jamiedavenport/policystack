import { defineComponents } from "blume";
import SiteFooter from "./components/SiteFooter.astro";
import UsedBy from "./components/UsedBy.astro";

export default defineComponents({
	layout: { Footer: SiteFooter },
	mdx: { UsedBy },
});
