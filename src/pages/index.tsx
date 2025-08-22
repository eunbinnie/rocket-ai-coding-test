import CartoonArea from '@/components/cartoon/CartoonArea';
import SajuResult from '@/components/sajuResult/SajuResult';

export default function Home() {
  return (
    <div className="pb-20">
      <CartoonArea />
      <div className="relative mx-auto mt-[-5.5%] w-[calc(100%-24px)]">
        <SajuResult />
      </div>
    </div>
  );
}
