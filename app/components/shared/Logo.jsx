import LogoIco from "@/app/assets/logo.svg";
const Logo = () => {
  return (
    <div className="flex items-center gap-3">
      <img src={LogoIco.src} alt='car logo' className="w-8 h-8" />
      <span className="text-black/90 font-semibold">Car Rental</span>
    </div>
  );
};
export default Logo;