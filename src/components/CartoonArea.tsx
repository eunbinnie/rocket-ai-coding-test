import Divider from '@/assets/icons/divider.svg';
import Image from 'next/image';

const CartoonArea = () => {
  return (
    <section>
      {/* 만화 첫번째 컷 */}
      <div className="relative w-full">
        <img src="/images/cartoon1.png" alt="제 1장 나의 사주 팔자" />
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
      {/* 첫번째 말풍선 */}
      <div className="relative mt-[-66px] aspect-[257/181] w-[68.53%]">
        <Image
          src={'/images/speech-bubble-top.svg'}
          alt="말풍선"
          fill
          priority
          sizes="max-width:100%"
        />
        <p className="absolute bottom-[23.76%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[clamp(1px,4.25vw,18px)] leading-[1.5]">
          이제 본격적으로
          <br />
          은빈님의 사주팔자를
          <br />
          분석해볼 차례네요.
        </p>
      </div>
      {/* 만화 두번째 컷 */}
      <div className="mr-6 mt-5">
        <img src="/images/cartoon2.png" alt="슥슥 붓으로 글쓰는 이미지" />
      </div>
      {/* 만화 세번째 컷 */}
      <div className="relative mt-10">
        <img src="/images/cartoon3.png" alt="사주 안내해주는 이미지" />
        <div className="absolute bottom-0 aspect-[375/118] w-full bg-overlay-light-down" />
      </div>
    </section>
  );
};

export default CartoonArea;
