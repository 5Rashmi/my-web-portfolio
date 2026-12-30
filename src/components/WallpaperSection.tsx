import { bgImg } from "../datas/wallpaper.data";

type WallpaperSectionProps = {
  setBg?: (bg: string) => void;
};

const WallpaperSection: React.FC<WallpaperSectionProps> = ({ setBg }) => {
  return (
    <div>
      {/* Wallpaper Selection UI */}
      <div className="relative mx-auto grid grid-cols-5 compact:grid-cols-3 grid-flow-row auto-rows-max gap-4 bg-black/50 p-3 rounded-lg z-50">
        {bgImg.map((b, index) => (
          <div
            key={index}
            onClick={() => setBg?.(b)}
            style={{
              // Small previews from /wallpaper/thumbs, so Settings opens fast.
              backgroundImage: `url(${b.replace("/wallpaper/", "/wallpaper/thumbs/")})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="w-full h-12 compact:h-16 cursor-pointer border border-gray-500 rounded-md hover:opacity-80"
          ></div>
        ))}
      </div>
    </div>
  );
};

export default WallpaperSection;
