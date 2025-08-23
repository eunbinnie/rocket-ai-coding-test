import CartoonArea from '@/components/cartoon/CartoonArea';
import SajuResult from '@/components/sajuResult/SajuResult';

export default function Home() {
  return (
    <div className="pb-[clamp(20px,21.3vw,80px)]">
      <CartoonArea />
      <div className="relative mx-auto mt-[calc(clamp(5px,6.13vw,23px)*-1)] w-[calc(100%-(clamp(4px,6.4vw,24px)))]">
        <SajuResult />
      </div>
    </div>
  );
}
