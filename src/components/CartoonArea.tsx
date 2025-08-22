import Divider from '@/assets/icons/divider.svg';

const CartoonArea = () => {
  return (
    <section>
      {/* 만화 첫번째 컷 */}
      <div className="relative w-full">
        <img
          src="/images/cartoon1.png"
          alt="제 1장 나의 사주 팔자"
          className="w-full"
        />
        <div className="absolute left-1/2 top-[10.78%] z-[1] grid w-full -translate-x-1/2 place-items-center gap-1 px-2 sm:gap-3">
          <span className="xs:text-xl text-sm text-white">제 1장</span>
          <div className="flex w-full max-w-[157px] justify-center overflow-hidden">
            <Divider />
          </div>
          <h1 className="xs:text-xl text-sm text-white">나의 사주 팔자</h1>
        </div>
        <div className="absolute top-0 aspect-[375/261] w-full bg-overlay-dark-top" />
        <div className="absolute bottom-0 aspect-[375/195] w-full bg-overlay-light-down" />
      </div>
    </section>
  );
};

export default CartoonArea;
