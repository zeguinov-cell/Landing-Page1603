export const SimplesRpidoWrapper = (): JSX.Element => {
  return (
    <div className="top-[2576px] bg-[linear-gradient(180deg,rgba(233,247,244,1)_0%,rgba(233,247,244,0)_100%)] flex flex-col w-[1440px] items-start justify-center gap-[60px] pl-28 pr-20 py-20 absolute left-0">
      <div className="flex flex-col items-center gap-6 relative self-stretch w-full flex-[0_0_auto]">
        <button className="all-[unset] box-border relative w-[124px] h-[30px]">
          <div className="w-[122px] h-[30px] bg-[#001d85] rounded-[32px] absolute top-0 left-0" />

          <div className="absolute top-[calc(50.00%_-_7px)] left-[calc(50.00%_-_38px)] [font-family:'Campton-Bold',Helvetica] font-bold text-[#ffffff] text-sm tracking-[0] leading-[normal] whitespace-nowrap">
            Na prática
          </div>
        </button>

        <div className="items-center gap-4 self-stretch w-full flex flex-col relative flex-[0_0_auto]">
          <div className="relative self-stretch mt-[-1.00px] [font-family:'Campton-Bold',Helvetica] font-bold text-black text-[40px] text-center tracking-[0] leading-[44.0px]">
            Simples. Rápido. Eficiente.
          </div>
        </div>

        <p className="relative self-stretch [font-family:'Roboto',Helvetica] font-normal text-black text-xl text-center tracking-[0] leading-[36.0px]">
          Resultados rápidos, sem mudar sua rotina.
        </p>
      </div>

      <div className="flex w-[1216px] items-center justify-center gap-8 relative flex-[0_0_auto]">
        <div className="flex-col w-96 justify-center relative flex items-center gap-4">
          <div className="relative w-[72px] h-[72px] rounded-xl shadow-[-4px_4px_7px_#0000000d] bg-[linear-gradient(180deg,rgba(213,245,235,1)_0%,rgba(237,255,249,1)_52%,rgba(213,245,235,1)_100%)]">
            <div className="relative top-4 left-4 w-10 h-10 flex aspect-[1]">
              <img
                className="flex-1 w-[30px]"
                alt="Vector"
                src="/img/vector-210.svg"
              />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 relative self-stretch w-full flex-[0_0_auto]">
            <div className="w-[191px] font-bold text-black text-2xl text-center leading-9 relative mt-[-1.00px] [font-family:'Roboto',Helvetica] tracking-[0]">
              Simples
            </div>

            <p className="relative self-stretch [font-family:'Roboto',Helvetica] font-normal text-grey text-base text-center tracking-[0] leading-6">
              O cliente escolhe como quer ser atendido: pelo digital ou
              continuando a ligação normalmente
            </p>
          </div>
        </div>

        <div className="flex-col w-[383px] justify-center relative flex items-center gap-4">
          <div className="relative w-[72px] h-[72px] rounded-xl shadow-[-4px_4px_7px_#0000000d] bg-[linear-gradient(180deg,rgba(213,245,235,1)_0%,rgba(237,255,249,1)_52%,rgba(213,245,235,1)_100%)]">
            <div className="relative top-4 left-4 w-10 h-10 flex aspect-[1]">
              <img
                className="flex-1 w-[33.33px]"
                alt="Vector"
                src="/img/vector-211.svg"
              />
            </div>
          </div>

          <div className="flex flex-col w-[279px] items-center justify-center gap-4 relative flex-[0_0_auto] overflow-hidden">
            <div className="w-[191px] font-bold text-black text-2xl text-center leading-9 relative mt-[-1.00px] [font-family:'Roboto',Helvetica] tracking-[0]">
              Rápido
            </div>

            <p className="w-[291px] ml-[-6.00px] mr-[-6.00px] [font-family:'Roboto',Helvetica] text-grey text-center relative font-normal text-base tracking-[0] leading-6">
              Comece seu teste em até 10 dias, sem precisar mexer em sistemas
            </p>
          </div>
        </div>

        <div className="flex-col w-96 justify-center relative flex items-center gap-4">
          <div className="relative w-[72px] h-[72px] rounded-xl shadow-[-4px_4px_7px_#0000000d] bg-[linear-gradient(180deg,rgba(213,245,235,1)_0%,rgba(237,255,249,1)_52%,rgba(213,245,235,1)_100%)]">
            <div className="relative top-4 left-4 w-10 h-10 flex aspect-[1]">
              <img
                className="flex-1 w-[37.67px]"
                alt="Vector"
                src="/img/vector-212.svg"
              />
            </div>
          </div>

          <div className="flex flex-col w-[279px] items-center justify-center gap-4 relative flex-[0_0_auto] overflow-hidden">
            <div className="w-[191px] font-bold text-black text-2xl text-center leading-9 relative mt-[-1.00px] [font-family:'Roboto',Helvetica] tracking-[0]">
              Eficiente
            </div>

            <p className="w-[291px] ml-[-6.00px] mr-[-6.00px] [font-family:'Roboto',Helvetica] text-grey text-center relative font-normal text-base tracking-[0] leading-6">
              Demandas simples vão para o digital. O que importa continua com
              você
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
