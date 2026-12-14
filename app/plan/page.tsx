import PlannerDesktop from "./PlannerDesktop";
import PlannerMobileWizard from "./PlannerMobileWizard";
export default function PlanPage(){return <div className="bg-black min-h-screen text-white"><div className="lg:hidden"><PlannerMobileWizard/></div><div className="hidden lg:block"><PlannerDesktop/></div></div>;}
