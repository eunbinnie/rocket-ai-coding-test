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
        <div className="absolute top-0 aspect-[375/261] w-full bg-overlay-dark-top" />
        <div className="absolute bottom-0 aspect-[375/195] w-full bg-overlay-light-down" />
      </div>
    </section>
  );
};

export default CartoonArea;
