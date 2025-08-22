import CartoonTitle from './CartoonTitle';
import Overlay from '../Overlay';
import SpeechBubble from './SpeechBubble';

// 말풍선에 들어갈 텍스트 정리
const FIRST_BUBBLE_TEXT = [
  '이제 본격적으로',
  '은빈님의 사주팔자를',
  '분석해볼 차례네요.',
];
const SECOND_BUBBLE_TEXT = [
  '제가 은빈님의 사주를',
  '보기 쉽게 표로 정리했어요',
];

const CartoonArea = () => {
  return (
    <section>
      <div className="relative w-full">
        <img
          src="/images/cartoon1.png"
          alt="사주 상담사가 허공을 바라보며 서 있는 장면"
        />
        <CartoonTitle chapter={1} title="나의 사주 팔자" />
        <Overlay color="black" className="top-0 aspect-[375/261]" />
        <Overlay color="white" className="bottom-0 aspect-[375/195]" />
      </div>

      <SpeechBubble
        imgSrc="/images/speech-bubble-top.svg"
        bubbleClassName="relative mt-[-15%] aspect-[257/181] w-[68.53%]"
        text={FIRST_BUBBLE_TEXT}
        textClassName="bottom-[23.76%]"
      />

      <div className="mr-6 mt-5">
        <img src="/images/cartoon2.png" alt="슥슥 붓으로 글쓰는 이미지" />
      </div>

      <div className="relative mt-10">
        <SpeechBubble
          imgSrc="/images/speech-bubble-bottom.svg"
          bubbleClassName="absolute left-0 top-[-38%] aspect-[239/138.78] w-[76.53%]"
          text={SECOND_BUBBLE_TEXT}
          textClassName="top-[28.8%]"
        />
        <img src="/images/cartoon3.png" alt="사주 안내해주는 이미지" />
        <Overlay color="white" className="bottom-0 aspect-[375/118]" />
      </div>
    </section>
  );
};

export default CartoonArea;
