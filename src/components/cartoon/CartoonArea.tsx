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
        bubbleClassName="relative mt-[calc(clamp(10px,16vw,60px)*-1)] aspect-[257/181] w-[clamp(30px,68.27vw,256px)]"
        text={FIRST_BUBBLE_TEXT}
        textClassName="bottom-[clamp(5px,10.67vw,40px)]"
      />

      <div className="mr-[clamp(4px,6.4vw,24px)] mt-[clamp(3px,5.3vw,20px)]">
        <img src="/images/cartoon2.png" alt="슥슥 붓으로 글쓰는 이미지" />
      </div>

      <div className="relative mt-[clamp(5px,10.67vw,40px)]">
        <SpeechBubble
          imgSrc="/images/speech-bubble-bottom.svg"
          bubbleClassName="absolute left-[clamp(0px,2.67vw,10px)] top-[calc(clamp(10px,29.87vw,112px)*-1)] aspect-[239/139] w-[clamp(30px,76.27vw,286px)]"
          text={SECOND_BUBBLE_TEXT}
          textClassName="top-[clamp(5px,11.2vw,42px)]"
        />
        <img src="/images/cartoon3.png" alt="사주 안내해주는 이미지" />
        <Overlay color="white" className="bottom-0 aspect-[375/118]" />
      </div>
    </section>
  );
};

export default CartoonArea;
